(()=>{'use strict';
const $=id=>document.getElementById(id),root=$('modulo-galvamax'),home=$('gv-home');if(!root||!home)return;
const e=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=x=>String(x??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase().replace(/\s+/g,' ');
const blank=x=>x===null||x===undefined||String(x).trim()==='';
const counted=x=>x.fisico!==null&&x.fisico!==undefined;
const number=v=>Number(v).toLocaleString('es-PY',{maximumFractionDigits:12});
const diff=x=>counted(x)?Number((Number(x.fisico)-Number(x.unidades)).toPrecision(15)):null;
const signed=v=>v===null?'—':(v>0?'+':'')+number(v);
const time=v=>v?new Intl.DateTimeFormat('es-PY',{dateStyle:'short',timeStyle:'medium',timeZone:'America/Asuncion'}).format(new Date(v)):'—';
const panel=document.createElement('section');panel.id='cf-panel';panel.hidden=true;root.append(panel);
const btn=document.createElement('button');btn.type='button';btn.innerHTML='<span>▤</span><strong>Inventario colaborativo</strong><small>Conteo físico en vivo y control de diferencias</small>';home.prepend(btn);
let empresa='',inv=null,items=[],logs=[],channel=null,timer=null,debounce=null,busy=false,hide=false,filter='',userfilter='',query='',epoch=0,refreshPromise=null,refreshToken=null,preview=null,importVersion=0,historyOpen=false,historyItem='',historyPage=0,pageNum=0,updatedAt='',syncText='',lastByItem=new Map(),countByItem=new Map();
const drafts=new Map(),uncertain=new Map(),pageSize=100,historySize=40;
const admin=()=>esAdmin(),msg=t=>{const n=panel.querySelector('#cf-msg');if(n)n.textContent=t;};
const guide=`<div class="cf-import-guide"><div><strong>Formato de la planilla colaborativa</strong><p>Primera hoja de Excel, con un artículo por código. Columnas obligatorias:</p><div class="cf-guide-cols"><span>Código</span><span>Descripción de Producto</span><span>UM</span><span>Stock F9</span><span>Cantidad Física</span></div><p>Stock F9 = saldo del sistema. Cantidad Física vacía = pendiente; <b>0 = conteo confirmado</b>. Las columnas Ubicación y Observaciones son opcionales en Excel y editables en MVCI. Diferencia = Cantidad Física − Stock F9.</p><p>Una cantidad ya informada en Excel se registra como conteo importado por la cuenta que carga el archivo, no como una identificación del contador original.</p></div><button type="button" data-act="template">Descargar plantilla Excel</button></div>`;
function codeAt(sheet,row,col,raw){const cell=sheet[XLSX.utils.encode_cell({r:row,c:col})];return typeof raw==='number'&&cell?.w?String(cell.w).trim():String(raw??'').trim();}
function parseRows(rows,codeValue=(r,c,v)=>String(v??'').trim()){
  const h=rows.findIndex(r=>r.map(norm).includes('codigo')&&r.map(norm).includes('descripcion de producto'));
  if(h<0)throw Error('No se encontró la fila de encabezados Código y Descripción de Producto.');
  const keys=rows[h].map(norm);
  const stockKey=keys.includes('stock f9')?'stock f9':keys.includes('unidades')?'unidades':'stock f9';
  const legacy=stockKey==='unidades';
  const required=['codigo','descripcion de producto','um',stockKey,...(legacy&&!keys.includes('cantidad fisica')?[]:['cantidad fisica'])];
  const missing=required.filter(k=>!keys.includes(k));
  if(missing.length)throw Error('Faltan columnas: '+missing.map(k=>({'codigo':'Código','descripcion de producto':'Descripción de Producto','um':'UM','stock f9':'Stock F9','cantidad fisica':'Cantidad Física'}[k]||k)).join(', '));
  if(required.some(k=>keys.filter(x=>x===k).length>1))throw Error('Hay encabezados repetidos.');
  const col=k=>keys.indexOf(k),codeCol=col('codigo'),get=(r,k)=>r[col(k)];
  const seen=new Set(),out=[];
  for(let n=h+1;n<rows.length;n++){
    const r=rows[n];if(!r||r.every(blank))continue;
    const codigo=codeValue(n,codeCol,get(r,'codigo')),descripcion=String(get(r,'descripcion de producto')??'').trim(),um=String(get(r,'um')??'').trim();
    const stock=get(r,stockKey),fisico=get(r,'cantidad fisica'),ubicacion=String(get(r,'ubicacion')??'').trim(),observacion=String(get(r,'observaciones')??get(r,'observacion')??'').trim();
    if(!codigo||!descripcion||!um)throw Error('Fila '+(n+1)+': Código, Descripción de Producto y UM son obligatorios.');
    if(seen.has(norm(codigo)))throw Error('Código duplicado en fila '+(n+1)+': '+codigo+'. Consolida el artículo antes de importar.');
    if(typeof stock!=='number'||!Number.isFinite(stock))throw Error('Fila '+(n+1)+' ('+codigo+'): Stock F9 debe ser numérico.');
    if(!blank(fisico)&&(typeof fisico!=='number'||!Number.isFinite(fisico)||fisico<0))throw Error('Fila '+(n+1)+' ('+codigo+'): Cantidad Física debe estar vacía o ser un número no negativo.');
    seen.add(norm(codigo));out.push({codigo,descripcion,um,unidades:stock,fisico:blank(fisico)?null:fisico,ubicacion,observacion});
  }
  if(!out.length)throw Error('La planilla no contiene artículos.');
  return {rows:out,legacy};
}
async function parse(file){
 const w=XLSX.read(await file.arrayBuffer(),{type:'array'}),sheet=w.Sheets[w.SheetNames[0]];
 if(!sheet?.['!ref'])throw Error('La primera hoja está vacía.');
 const end=XLSX.utils.decode_range(sheet['!ref']).e;
 const rows=XLSX.utils.sheet_to_json(sheet,{header:1,defval:null,raw:true,range:{s:{r:0,c:0},e:end}});
 return parseRows(rows,(row,col,raw)=>codeAt(sheet,row,col,raw));
}
function template(){
 const w=XLSX.utils.book_new(),s=XLSX.utils.aoa_to_sheet([['Código','Descripción de Producto','UM','Stock F9','Cantidad Física','Ubicación','Observaciones']]);
 s['!cols']=[{wch:18},{wch:44},{wch:10},{wch:15},{wch:18},{wch:24},{wch:36}];
 XLSX.utils.book_append_sheet(w,s,'Inventario');XLSX.writeFile(w,'Plantilla_Inventario_Colaborativo.xlsx');
}
async function rpc(p){
 const key=String(typeof usuarioActual==='undefined'?'':usuarioActual)+'|'+JSON.stringify(p),req=uncertain.get(key)||crypto.randomUUID();uncertain.set(key,req);
 try{
  const {data,error}=await supabaseClient.rpc('ci_fisico_accion_v19',{p:{...p,solicitud:req}});
  if(error){
   if(error.code==='PGRST202'||error.code==='42883'){uncertain.delete(key);throw Error('Falta actualizar Supabase. Ejecuta Actualizacion_MVCI_V19.sql antes de guardar.');}
   if(error.code&&(/^[0-9A-Z]{5}$/.test(error.code)&&!error.code.startsWith('08')||/^PGRST/.test(error.code)))uncertain.delete(key);
   throw Error(error.message+(uncertain.has(key)?' · Si se interrumpió la conexión, verifica el historial y reintenta la misma operación.':''));
  }
  uncertain.delete(key);return data;
 }catch(err){throw err;}
}
function stopSync(){
 epoch++;importVersion++;if(channel)supabaseClient.removeChannel(channel);channel=null;clearInterval(timer);timer=null;clearTimeout(debounce);debounce=null;refreshPromise=null;refreshToken=null;busy=false;
}
function stop(){stopSync();inv=null;items=[];logs=[];drafts.clear();panel.hidden=true;}
const orig=window.cambiarModulo;window.cambiarModulo=id=>{stop();empresa=({galvamax:'Galvamax',rackpar:'Rackpar',inventario:'Metalúrgica Vera',mvreport:'Metalúrgica Vera'})[id]||'';return orig(id);};
const oh=window.mvHome;window.mvHome=()=>{stop();return oh();};
btn.onclick=()=>{if(!empresa)return;home.hidden=true;panel.hidden=false;try{hide=localStorage.getItem('cf-hide-'+usuarioActual)==='1';}catch{}list();};
async function fetchPaged(make,token){
 const out=[],seen=new Set();const size=500;
 for(let from=0;;from+=size){
  const {data,error}=await make().range(from,from+size-1);
  if(token!==epoch)return null;
  if(error)throw Error(error.message);
  for(const row of data||[])if(!seen.has(String(row.id))){seen.add(String(row.id));out.push(row);}
  if(!data||data.length<size)break;
 }
 return out;
}
async function fetchLogs(id,token,after){
 const out=[];let cursor=after;
 for(;;){
  let q=supabaseClient.from('ci_fisico_log').select('*').eq('inventario',id);
  if(cursor!==undefined)q=q.gt('id',cursor);
  const {data,error}=await q.order('id',{ascending:true}).range(0,499);
  if(token!==epoch)return null;if(error)throw Error(error.message);
  if(!data?.length)break;
  out.push(...data);cursor=data[data.length-1].id;if(data.length<500)break;
 }
 return out;
}
async function list(){
 stopSync();inv=null;items=[];logs=[];drafts.clear();preview=null;panel.hidden=false;const token=epoch;
 panel.innerHTML=`<div class="cf-titlebar"><button data-act="back">← Volver</button><div><h2>Inventario colaborativo</h2><small>${e(empresa)}</small></div></div><div id="cf-msg" role="status" aria-live="polite"></div>${admin()?`<details class="cf-create" open><summary>Crear inventario</summary>${guide}<div class="cf-create-fields"><label>Nombre del inventario<input id="cf-name" placeholder="Inventario general"></label><label>Sector<input id="cf-sector" placeholder="Depósito central"></label><label>Planilla Excel<input id="cf-file" type="file" accept=".xlsx,.xls"></label></div><div id="cf-import-preview" aria-live="polite"></div><button data-act="create" disabled>Crear inventario</button></details>`:''}<h3 class="cf-section-title">Inventarios registrados</h3><div id="cf-list">Cargando…</div>`;
 try{
  const company=empresa,rows=await fetchPaged(()=>supabaseClient.from('ci_fisico').select('*').eq('empresa',company).order('creado',{ascending:false}).order('id',{ascending:false}),token);
  if(token!==epoch||!rows)return;
  panel.querySelector('#cf-list').innerHTML=rows.length?rows.map(x=>`<button class="cf-list-row" data-act="open" data-id="${e(x.id)}"><div><strong>${e(x.nombre)}</strong><small>${e(x.sector)} · ${e(time(x.creado))}</small></div><span class="cf-badge ${x.cerrado?'cf-good':'cf-neutral'}">${x.cerrado?'Finalizado':'En curso'}</span></button>`).join(''):'<p class="cf-empty">No hay inventarios registrados.</p>';
 }catch(err){if(token===epoch)msg('No se pudo consultar: '+err.message);}
}
async function previewFile(file){
 const token=epoch,version=++importVersion;preview=null;const target=panel.querySelector('#cf-import-preview'),create=panel.querySelector('[data-act="create"]');if(!target||!create)return;
 create.disabled=true;if(!file){target.innerHTML='';return;}
 target.textContent='Validando planilla…';
 try{
  const p=await parse(file);
  if(token!==epoch||version!==importVersion)return;
  preview=p;const total=p.rows.length,done=p.rows.filter(counted).length;
  target.innerHTML=`<div class="cf-import-ok"><strong>Planilla válida · ${e(file.name)}</strong><span>${total} artículos · ${done} con cantidad física · ${total-done} pendientes</span>${p.legacy?'<span>Formato anterior detectado: Unidades se utiliza como Stock F9.</span>':''}</div><div class="cf-scroll cf-preview"><table><thead><tr><th>Código</th><th>Descripción</th><th>UM</th><th>Stock F9</th><th>Físico</th><th>Diferencia</th></tr></thead><tbody>${p.rows.slice(0,6).map(x=>`<tr><td>${e(x.codigo)}</td><td>${e(x.descripcion)}</td><td>${e(x.um)}</td><td>${number(x.unidades)}</td><td>${counted(x)?number(x.fisico):'Pendiente'}</td><td>${signed(diff(x))}</td></tr>`).join('')}</tbody></table></div>`;
  create.disabled=false;
 }catch(err){if(token===epoch&&version===importVersion){target.innerHTML='<p class="cf-error">'+e(err.message)+'</p>';}}
}
function rebuildAudit(){
 lastByItem=new Map();countByItem=new Map();
 for(const log of logs){
  if(!log.item)continue;
  const k=String(log.item);
  if(!lastByItem.has(k))lastByItem.set(k,log);
  if(['sumar','corregir','importar_conteo'].includes(log.operacion)&&!countByItem.has(k))countByItem.set(k,log);
 }
}
function scheduleRefresh(token){clearTimeout(debounce);debounce=setTimeout(()=>refresh(token),250);}
async function open(id){
 stopSync();inv={id};items=[];logs=[];lastByItem.clear();countByItem.clear();drafts.clear();filter=userfilter=query='';historyOpen=false;historyItem='';historyPage=pageNum=0;updatedAt='';syncText='';
 const token=epoch;panel.innerHTML='<div class="cf-bar"><button data-act="list">← Inventarios</button><div id="cf-msg" role="status">Cargando…</div></div>';
 await refresh(token,true);if(token!==epoch)return;
 channel=supabaseClient.channel('cf-'+id+'-'+token).on('postgres_changes',{event:'*',schema:'public',table:'ci_fisico_item',filter:'inventario=eq.'+id},()=>scheduleRefresh(token)).on('postgres_changes',{event:'*',schema:'public',table:'ci_fisico',filter:'id=eq.'+id},()=>scheduleRefresh(token)).on('postgres_changes',{event:'INSERT',schema:'public',table:'ci_fisico_log',filter:'inventario=eq.'+id},()=>scheduleRefresh(token)).subscribe();
 timer=setInterval(()=>refresh(token),8000);
}
function editing(){const a=document.activeElement;return panel.contains(a)&&a.matches('.cf-qty,[data-field],#cf-query,select');}
async function refresh(token=epoch,force=false){
 if(token!==epoch||!inv||panel.hidden)return false;
 if(refreshPromise&&refreshToken===token){if(!force)return refreshPromise;await refreshPromise;if(token!==epoch)return false;return refresh(token,false);}
 const id=inv.id,company=empresa;
 const work=(async()=>{
  try{
   const maxId=logs[0]?.id;
   const rs=await Promise.all([
    supabaseClient.from('ci_fisico').select('*').eq('id',id).eq('empresa',company).single(),
    fetchPaged(()=>supabaseClient.from('ci_fisico_item').select('*').eq('inventario',id).order('codigo').order('id'),token),
    fetchLogs(id,token,maxId)
   ]);
   if(token!==epoch)return false;
   if(rs[0].error)throw Error(rs[0].error.message);
   inv=rs[0].data;items=rs[1]||[];
   logs=[...new Map([...(rs[2]||[]),...logs].map(l=>[String(l.id),l])).values()].sort((a,b)=>Number(b.id)-Number(a.id));
   rebuildAudit();updatedAt=new Date().toLocaleTimeString('es-PY',{timeZone:'America/Asuncion'});syncText='Actualizado '+updatedAt;
   if(force||!editing())render();else msg(syncText+' · Los cambios se mostrarán al salir de la celda.');
   return true;
  }catch(err){if(token===epoch){syncText='Sin sincronización: '+err.message;msg(syncText);}return false;}
 })();
 refreshPromise=work;refreshToken=token;
 try{return await work;}finally{if(refreshPromise===work){refreshPromise=null;refreshToken=null;}}
}
function state(x){return x.reconteo?'Reconteo':!counted(x)?'Pendiente':diff(x)===0?'Correcto':diff(x)<0?'Faltante':'Sobrante';}
const labels={sumar:'Aporte de conteo',corregir:'Corrección de total',importar_conteo:'Conteo importado',importar_articulo:'Artículo importado',ubicacion:'Ubicación',observacion:'Observación',notas:'Ubicación / observaciones',reconteo:'Solicitó reconteo',validar:'Validó reconteo',agregar:'Agregó artículo',crear:'Creó inventario',cerrar:'Finalizó inventario',reabrir:'Reabrió inventario'};
function auditCell(log,isCount=false){
 if(!log)return '<span class="cf-muted">—</span>';
 return `<div class="cf-audit"><strong>${e(log.usuario)}</strong><small>${e(time(log.fecha))}</small><small>${e(labels[log.operacion]||log.operacion)}${isCount&&log.operacion==='sumar'?' · +'+number(Number(log.nuevo?.fisico??0)-Number(log.anterior?.fisico??0)):''}</small></div>`;
}
function logDetail(l){
 if(['sumar','corregir','importar_conteo'].includes(l.operacion))return (l.anterior?.fisico==null?'Pendiente':number(l.anterior.fisico))+' → '+(l.nuevo?.fisico==null?'Pendiente':number(l.nuevo.fisico))+(l.operacion==='sumar'?' (aporte +'+number(Number(l.nuevo?.fisico??0)-Number(l.anterior?.fisico??0))+')':'');
 if(['notas','ubicacion','observacion'].includes(l.operacion)){
  const changes=[];for(const [k,label] of [['ubicacion','Ubicación'],['observacion','Observaciones']])if(l.anterior?.[k]!==l.nuevo?.[k])changes.push(label+': '+(l.anterior?.[k]||'—')+' → '+(l.nuevo?.[k]||'—'));
  return changes.join(' · ')||'Sin cambios de texto';
 }
 return l.motivo||'—';
}
function kpis(){
 const total=items.length,done=items.filter(counted).length,dif=items.filter(x=>counted(x)&&diff(x)!==0).length,recounts=items.filter(x=>x.reconteo).length;
 return `<div class="cf-kpis"><div><small>Artículos</small><strong>${total}</strong></div><div><small>Contados</small><strong>${done}</strong></div><div><small>Pendientes</small><strong>${total-done}</strong></div>${hide?'':`<div><small>Con diferencias</small><strong>${dif}</strong></div>`}<div><small>Reconteos</small><strong>${recounts}</strong></div></div><div class="cf-progress"><div><span>Avance del conteo</span><strong>${total?Math.round(done*100/total):0}%</strong></div><progress value="${done}" max="${Math.max(1,total)}"></progress></div>`;
}
function draft(x){return drafts.get(String(x.id))||{q:'',notes:{}};}
function rowHTML(x){
 const d=draft(x),id=e(x.id),closed=inv.cerrado,st=state(x),lastCount=countByItem.get(String(x.id)),last=lastByItem.get(String(x.id)),delta=diff(x),shownState=hide&&counted(x)&&!x.reconteo?'Contado':st;
 const note=(field)=>e(d.notes[field]?.value??x[field]??'');
 const editingNotes=Object.keys(d.notes).length>0;
 return `<tr data-id="${id}"><td class="cf-code">${e(x.codigo)}</td><td class="cf-description">${e(x.descripcion)}</td><td>${e(x.um)}</td>${hide?'':`<td class="cf-num">${number(x.unidades)}</td>`}<td class="cf-count"><strong>${counted(x)?number(x.fisico):'—'}</strong>${closed?'':`<div class="cf-count-entry"><input class="cf-qty" type="number" min="0" step="any" inputmode="decimal" value="${e(d.q)}" placeholder="Cantidad" aria-label="Aporte para ${e(x.codigo)}"><button data-act="sumar" title="Registrar aporte de conteo">+</button></div>`}</td>${hide?'':`<td class="cf-num ${delta<0?'cf-neg':delta>0?'cf-pos':''}">${signed(delta)}</td>`}<td><input data-field="ubicacion" aria-label="Ubicación de ${e(x.codigo)}" value="${note('ubicacion')}" ${closed?'disabled':''}></td><td><input data-field="observacion" aria-label="Observaciones de ${e(x.codigo)}" value="${note('observacion')}" ${closed?'disabled':''}></td><td><span class="cf-badge ${shownState==='Correcto'||shownState==='Contado'?'cf-good':shownState==='Faltante'?'cf-bad':shownState==='Sobrante'?'cf-good':shownState==='Reconteo'?'cf-warn':'cf-neutral'}">${shownState}</span></td><td>${auditCell(lastCount,true)}</td><td>${auditCell(last)}</td><td><div class="cf-row-actions"><button data-act="history">Historial</button>${closed?'':`<button data-act="save-notes" ${editingNotes?'':'disabled'}>Guardar notas</button><button data-act="discard-notes" ${editingNotes?'':'hidden'}>Descartar</button><button data-act="reconteo" ${x.reconteo?'disabled':''}>Reconteo</button>${admin()?`<button data-act="corregir">Fijar total</button>${x.reconteo?'<button data-act="validar">Validar</button>':''}`:''}`}</div></td></tr>`;
}
function renderHistory(){
 const box=panel.querySelector('#cf-history');if(!box)return;box.hidden=!historyOpen;if(!historyOpen)return;
 const selected=historyItem?items.find(x=>String(x.id)===historyItem):null,subset=logs.filter(l=>!historyItem||String(l.item)===historyItem);
 const pages=Math.max(1,Math.ceil(subset.length/historySize));historyPage=Math.max(0,Math.min(historyPage,pages-1));
 const itemMap=new Map(items.map(x=>[String(x.id),x]));
 box.innerHTML=`<div class="cf-bar"><h3>Historial de movimientos${selected?' · '+e(selected.codigo):''}</h3><button data-act="history-all">Todos los artículos</button><button data-act="history-close">Cerrar</button></div><p class="cf-muted">Hora de Paraguay · Registro de servidor · ${subset.length} movimientos</p><div class="cf-scroll cf-history-scroll"><table><thead><tr><th>Fecha y hora</th><th>Usuario</th><th>Código</th><th>Operación</th><th>Detalle</th></tr></thead><tbody>${subset.slice(historyPage*historySize,(historyPage+1)*historySize).map(l=>`<tr><td>${e(time(l.fecha))}</td><td>${e(l.usuario)}</td><td>${e(itemMap.get(String(l.item))?.codigo||'—')}</td><td>${e(labels[l.operacion]||l.operacion)}</td><td class="cf-description">${e(logDetail(l))}${l.motivo&&l.operacion==='corregir'?'<small>'+e(l.motivo)+'</small>':''}</td></tr>`).join('')||'<tr><td colspan="5">Sin movimientos todavía.</td></tr>'}</tbody></table></div><div class="cf-pagination"><button data-act="hist-prev" ${historyPage===0?'disabled':''}>Anterior</button><span>${historyPage+1} / ${pages}</span><button data-act="hist-next" ${historyPage>=pages-1?'disabled':''}>Siguiente</button></div>`;
}
function render(){
 if(!inv?.nombre||panel.hidden)return;
 const before=panel.querySelector('.cf-scroll:not(.cf-history-scroll)'),scroll=[before?.scrollLeft||0,before?.scrollTop||0],historyScroll=panel.querySelector('.cf-history-scroll')?.scrollTop||0;
 const searchFocused=document.activeElement?.id==='cf-query',pos=searchFocused?document.activeElement.selectionStart:0;
 const closed=inv.cerrado;
 const shown=items.filter(x=>(!filter||state(x)===filter)&&(!userfilter||countByItem.get(String(x.id))?.usuario===userfilter)&&norm(x.codigo+' '+x.descripcion+' '+x.ubicacion).includes(norm(query)));
 const pages=Math.max(1,Math.ceil(shown.length/pageSize));pageNum=Math.max(0,Math.min(pageNum,pages-1));
 const users=[...new Set([...countByItem.values()].map(l=>l.usuario))].sort();
 panel.innerHTML=`<div class="cf-titlebar"><button data-act="list">← Inventarios</button><div><h2>${e(inv.nombre)}</h2><small>${e(empresa)} · ${e(inv.sector)}</small></div><span class="cf-badge ${closed?'cf-good':'cf-neutral'}">${closed?'Finalizado':'En curso'}</span>${admin()?`<button data-act="${closed?'reabrir':'cerrar'}">${closed?'Reabrir':'Finalizar'} inventario</button>`:''}</div><div id="cf-msg" role="status" aria-live="polite">${e(syncText)}</div>${kpis()}<div class="cf-bar cf-tools"><input id="cf-query" placeholder="Buscar código, descripción o ubicación" value="${e(query)}"><select id="cf-filter" aria-label="Estado"><option value="">Todos los estados</option>${['Pendiente','Correcto','Faltante','Sobrante','Reconteo'].filter(s=>!hide||['Pendiente','Reconteo'].includes(s)).map(s=>`<option ${filter===s?'selected':''}>${s}</option>`).join('')}</select><select id="cf-user" aria-label="Último usuario de conteo"><option value="">Último contador: todos</option>${users.map(u=>`<option value="${e(u)}" ${userfilter===u?'selected':''}>${e(u)}</option>`).join('')}</select><label class="cf-toggle"><input id="cf-hide" type="checkbox" ${hide?'checked':''}> Ocultar Stock F9 y diferencia</label><button data-act="refresh">Actualizar</button><button data-act="export">Exportar Excel</button><button data-act="history-all">Historial general</button>${closed?'':'<button data-act="agregar">Agregar artículo</button>'}</div>${closed?'':'<p class="cf-hint">Registra cada aporte con <b>+</b> (incluido cero). La suma se realiza en el servidor. Ubicación y observaciones se guardan con <b>Guardar notas</b>.</p>'}<div class="cf-scroll"><table><thead><tr><th>Código</th><th>Descripción de Producto</th><th>UM</th>${hide?'':'<th class="cf-num">Stock F9</th>'}<th>Cantidad Física</th>${hide?'':'<th class="cf-num">Diferencia</th>'}<th>Ubicación</th><th>Observaciones</th><th>Estado</th><th>Último conteo</th><th>Último cambio</th><th>Acciones</th></tr></thead><tbody>${shown.slice(pageNum*pageSize,(pageNum+1)*pageSize).map(rowHTML).join('')||`<tr><td colspan="${hide?10:12}">No hay artículos para estos filtros.</td></tr>`}</tbody></table></div><div class="cf-pagination"><span>${shown.length} artículos · Página ${pageNum+1} de ${pages}</span><button data-act="prev" ${pageNum===0?'disabled':''}>Anterior</button><button data-act="next" ${pageNum>=pages-1?'disabled':''}>Siguiente</button></div><section id="cf-history" hidden></section>`;
 const after=panel.querySelector('.cf-scroll');if(after){after.scrollLeft=scroll[0];after.scrollTop=scroll[1];}
 renderHistory();const hs=panel.querySelector('.cf-history-scroll');if(hs)hs.scrollTop=historyScroll;
 if(searchFocused){const input=panel.querySelector('#cf-query');input.focus();input.setSelectionRange(pos,pos);}
}
async function action(a,p={},afterSuccess=()=>{}){
 if(busy||!inv)return;const token=epoch,id=inv.id;busy=true;const controls=[...panel.querySelectorAll('.cf-qty:not(:disabled),[data-field]:not(:disabled)')];controls.forEach(el=>el.disabled=true);
 try{await rpc({accion:a,inventario:id,...p});if(token!==epoch)return;afterSuccess();await refresh(token,true);if(token===epoch)msg('Guardado · '+syncText);}
 catch(err){if(token===epoch){syncText=err.message;msg(syncText);}}
 finally{if(token===epoch){busy=false;controls.forEach(el=>{if(el.isConnected&&!inv?.cerrado)el.disabled=false;});}}
}
function exportExcel(){
 const itemMap=new Map(items.map(x=>[String(x.id),x])),w=XLSX.utils.book_new();
 const data=items.map(x=>{const c=countByItem.get(String(x.id)),l=lastByItem.get(String(x.id));return {'Código':x.codigo,'Descripción de Producto':x.descripcion,UM:x.um,...(hide?{}:{'Stock F9':x.unidades}), 'Cantidad Física':x.fisico,...(hide?{}:{Diferencia:diff(x)}),Ubicación:x.ubicacion,Observaciones:x.observacion,Estado:hide&&counted(x)&&!x.reconteo?'Contado':state(x),'Usuario último conteo':c?.usuario||'','Fecha último conteo':c?time(c.fecha):'','Tipo de conteo':c?labels[c.operacion]:'','Usuario último cambio':l?.usuario||'','Fecha último cambio':l?time(l.fecha):''};});
 XLSX.utils.book_append_sheet(w,XLSX.utils.json_to_sheet(data),'Inventario');
 XLSX.utils.book_append_sheet(w,XLSX.utils.json_to_sheet(logs.map(l=>({Usuario:l.usuario,Fecha:time(l.fecha),Operación:labels[l.operacion]||l.operacion,Código:itemMap.get(String(l.item))?.codigo||'',Detalle:logDetail(l),Motivo:l.motivo||''}))), 'Historial');
 XLSX.writeFile(w,'Inventario_Colaborativo_'+empresa.replace(/\s+/g,'_')+'.xlsx');
}
panel.addEventListener('input',ev=>{
 const t=ev.target;
 if(t.matches('.cf-qty,[data-field]')){
  const row=t.closest('tr'),item=String(row.dataset.id),x=items.find(i=>String(i.id)===item);if(!x)return;
  const d=drafts.get(item)||{q:'',notes:{}};
  if(t.matches('.cf-qty'))d.q=t.value;
  else{
   const k=t.dataset.field,original=d.notes[k]?.original??String(x[k]??'');
   if(t.value===original)delete d.notes[k];else d.notes[k]={original,value:t.value};
   row.querySelector('[data-act="save-notes"]').disabled=!Object.keys(d.notes).length;
   row.querySelector('[data-act="discard-notes"]').hidden=!Object.keys(d.notes).length;
  }
  drafts.set(item,d);
 }
 if(t.id==='cf-query'){query=t.value;pageNum=0;render();}
});
panel.addEventListener('change',ev=>{
 const t=ev.target;
 if(t.id==='cf-file')previewFile(t.files[0]);
 else if(t.id==='cf-hide'){hide=t.checked;filter='';pageNum=0;try{localStorage.setItem('cf-hide-'+usuarioActual,hide?'1':'0');}catch{}render();}
 else if(t.id==='cf-filter'){filter=t.value;pageNum=0;render();}
 else if(t.id==='cf-user'){userfilter=t.value;pageNum=0;render();}
});
panel.addEventListener('keydown',ev=>{if(ev.key==='Enter'&&ev.target.matches('.cf-qty')){ev.preventDefault();ev.target.closest('tr').querySelector('[data-act="sumar"]').click();}});
panel.addEventListener('focusout',()=>{const token=epoch;setTimeout(()=>{if(token===epoch&&inv?.nombre&&!editing()&&!busy&&syncText.startsWith('Actualizado'))render();},350);});
panel.addEventListener('click',async ev=>{
 const b=ev.target.closest('[data-act]');if(!b||busy)return;
 const a=b.dataset.act,row=b.closest('tr'),item=row?.dataset.id,x=items.find(i=>String(i.id)===String(item)),token=epoch;
 try{
  if(a==='back'){stop();home.hidden=false;}
  else if(a==='list'){if([...drafts.values()].some(d=>d.q!==''||Object.keys(d.notes).length)&&!confirm('Hay cantidades o notas sin guardar. ¿Volver igualmente?'))return;await list();}
  else if(a==='open')await open(b.dataset.id);
  else if(a==='template')template();
  else if(a==='create'){
   const nombre=panel.querySelector('#cf-name').value.trim(),sector=panel.querySelector('#cf-sector').value.trim();
   if(!preview||!nombre||!sector)throw Error('Completa el nombre, sector y selecciona una planilla válida.');
   const rows=preview.rows,done=rows.filter(counted).length;
   if(!confirm('Crear '+nombre+' con '+rows.length+' artículos ('+done+' conteos importados y '+(rows.length-done)+' pendientes)?'))return;
   busy=true;b.disabled=true;
   try{const id=await rpc({accion:'crear',empresa,nombre,sector,items:rows});if(token===epoch)await open(id);}
   finally{if(token===epoch){busy=false;b.disabled=false;}}
  }else if(a==='sumar'){
   const q=row.querySelector('.cf-qty').value;if(q===''||!Number.isFinite(Number(q))||Number(q)<0)throw Error('Ingresa un aporte numérico no negativo; utiliza 0 para confirmar un conteo sin existencias.');
   await action(a,{item,cantidad:Number(q)},()=>{const d=drafts.get(String(item));if(d)d.q='';});
  }else if(a==='save-notes'){
   const d=drafts.get(String(item));if(!d||!Object.keys(d.notes).length)return;
   const changes={item};for(const [k,v] of Object.entries(d.notes)){changes[k]=v.value;changes[k+'_anterior']=v.original;}
   await action('notas',changes,()=>{d.notes={};});
  }else if(a==='discard-notes'){const d=drafts.get(String(item));if(d)d.notes={};render();}
  else if(a==='corregir'){
   const q=prompt('Cantidad física TOTAL (sustituye el conteo actual)',counted(x)?String(x.fisico):'');if(q===null)return;if(q.trim()===''||!Number.isFinite(Number(q))||Number(q)<0)throw Error('Cantidad inválida');
   const motivo=prompt('Motivo de la corrección');if(motivo?.trim())await action(a,{item,cantidad:Number(q),fisico_anterior:x.fisico,motivo:motivo.trim()});
  }else if(a==='cerrar'){
   if([...drafts.values()].some(d=>d.q!==''||Object.keys(d.notes).length))throw Error('Hay datos sin guardar en esta sesión.');
   if(confirm('¿Finalizar inventario? Verifica con el equipo que todos hayan guardado los conteos.'))await action(a);
  }else if(a==='reabrir'){const motivo=prompt('Motivo de reapertura');if(motivo?.trim())await action(a,{motivo:motivo.trim()});}
  else if(a==='agregar'){const codigo=prompt('Código'),descripcion=prompt('Descripción'),um=prompt('UM');if(codigo?.trim()&&descripcion?.trim()&&um?.trim())await action(a,{codigo:codigo.trim(),descripcion:descripcion.trim(),um:um.trim()});}
  else if(a==='history'||a==='history-all'){historyItem=a==='history'?String(item):'';historyPage=0;historyOpen=true;renderHistory();panel.querySelector('#cf-history')?.scrollIntoView({behavior:'smooth',block:'nearest'});}
  else if(a==='history-close'){historyOpen=false;renderHistory();}
  else if(a==='hist-prev'||a==='hist-next'){historyPage+=a==='hist-next'?1:-1;renderHistory();}
  else if(a==='prev'||a==='next'){pageNum+=a==='next'?1:-1;render();}
  else if(a==='refresh')await refresh(epoch,true);
  else if(a==='export')exportExcel();
  else if(a==='reconteo'||a==='validar')await action(a,{item});
 }catch(err){if(token===epoch)msg(err.message);}
});
})();
