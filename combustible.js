function normalizarClaveTexto(v){return String(v??"").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");}
function normalizarNombreMes(val) {
  const s = normalizarClaveTexto(val);
  if (!s) return "";
  const mapa = {
    "1": "Enero", "01": "Enero", "ene": "Enero", "enero": "Enero",
    "2": "Febrero", "02": "Febrero", "feb": "Febrero", "febrero": "Febrero",
    "3": "Marzo", "03": "Marzo", "mar": "Marzo", "marzo": "Marzo",
    "4": "Abril", "04": "Abril", "abr": "Abril", "abril": "Abril",
    "5": "Mayo", "05": "Mayo", "may": "Mayo", "mayo": "Mayo",
    "6": "Junio", "06": "Junio", "jun": "Junio", "junio": "Junio",
    "7": "Julio", "07": "Julio", "jul": "Julio", "julio": "Julio",
    "8": "Agosto", "08": "Agosto", "ago": "Agosto", "agosto": "Agosto",
    "9": "Septiembre", "09": "Septiembre", "sep": "Septiembre", "set": "Septiembre", "septiembre": "Septiembre", "setiembre": "Septiembre",
    "10": "Octubre", "oct": "Octubre", "octubre": "Octubre",
    "11": "Noviembre", "nov": "Noviembre", "noviembre": "Noviembre",
    "12": "Diciembre", "dic": "Diciembre", "diciembre": "Diciembre"
  };
  if (mapa[s]) return mapa[s];
  const mesAnio = s.match(/^([a-z]+)\s+20\d{2}$/);
  if (mesAnio && mapa[mesAnio[1]]) return mapa[mesAnio[1]];
  const mIso = s.match(/\d{4}[-/](\d{1,2})/);
  if (mIso && mapa[String(parseInt(mIso[1], 10))]) return mapa[String(parseInt(mIso[1], 10))];
  const mLat = s.match(/^\d{1,2}[-/](\d{1,2})[-/]\d{2,4}$/);
  if (mLat && mapa[String(parseInt(mLat[2], 10))]) return mapa[String(parseInt(mLat[2], 10))];
  return String(val).trim();
}

function extraerAnioRegistro(reg) {
  if (reg && reg.anio !== undefined && reg.anio !== null && String(reg.anio).trim() !== "") {
    const mAnio = String(reg.anio).trim().match(/\b(20\d{2})\b/);
    if (mAnio) return mAnio[1];
  }
  const candidatos = [reg?.fecha, reg?.periodo, reg?.mes, reg?.created_at];
  for (const c of candidatos) {
    if (!c) continue;
    const m = String(c).match(/\b(20\d{2})\b/);
    if (m) return m[1];
  }
  return "2026";
}

function resumirMetricasConjunto(listaMetricas) {
  let gasto = 0, litros = 0, km = 0, litrosDesv = 0, sobrecostoGs = 0, ahorroGs = 0, impactoNetoGs = 0;
  let evaluables = 0, enRango = 0, excedidos = 0, gruas = 0;
  const movilesUnicos = new Set();

  listaMetricas.forEach(m => {
    gasto += m.importe;
    litros += m.litros;
    km += m.km;
    litrosDesv += m.litrosDesvio;
    impactoNetoGs += m.impactoGs;
    movilesUnicos.add(m.movNum);

    if (m.impactoGs > 0) sobrecostoGs += m.impactoGs;
    else if (m.impactoGs < 0) ahorroGs += Math.abs(m.impactoGs);

    if (m.esGruaSinKm) {
      gruas++;
    } else {
      evaluables++;
      if (m.estado === "EXCEDIDO") excedidos++;
      else enRango++;
    }
  });

  const cumplimientoPct = evaluables > 0 ? (enRango / evaluables) * 100 : 0;
  const precioProm = litros > 0 ? gasto / litros : 0;
  const costoKm = km > 0 ? gasto / km : 0;
  const validKm = listaMetricas.filter(m=>!m.esGruaSinKm&&m.unidad!=="L/h").reduce((a,m)=>a+m.km,0);
  const rendPonderado = validKm > 0 ? listaMetricas.filter(m=>!m.esGruaSinKm&&m.unidad!=="L/h").reduce((a,m)=>a+m.litros,0)/validKm*100 : 0;

  return {
    gasto,
    litros,
    km,
    litrosDesv,
    sobrecostoGs,
    ahorroGs,
    impactoNetoGs,
    evaluables,
    enRango,
    excedidos,
    gruas,
    unidadesUnicas: movilesUnicos.size,
    cumplimientoPct,
    precioProm,
    costoKm,
    rendPonderado
  };
}

let mvFlota=[], mvCombTab='General', mvCombPeriodo='Enero 2026', mvCombFiltro='', mvCombEstado='Todos', mvCombBusy=false, mvCombOpen=false, mvCombSort='Móvil';
async function mvCombLeer(){let all=[];for(let i=0;;i+=500){const r=await supabaseClient.from('combustible').select('*').order('id').range(i,i+499);if(r.error)return r;all.push(...r.data);if(r.data.length<500)break;}return {data:all,error:null};}
function calcularMetricasCombustible(r){const h=r.unidad_medicion==='h', km=Number(r.distancia_km)||0, horas=Number(r.horas_grua)||0, litros=Number(r.litros??r.combustible_l)||0, importe=Number(r.importe_gs)||0, permitido=Number(r.permitido??r.promedio_permitido)||0, medida=h?horas:km, ok=medida>0&&permitido>0&&litros>0, rendReal=ok?litros/medida*(h?1:100):0, litrosDesvio=ok?litros-medida*permitido/(h?1:100):0, precio=litros?importe/litros:0;return {movNum:String(r.movil).replace(/^MOVIL/i,''),desc:r.descripcion||r.movil,anio:extraerAnioRegistro(r),mes:normalizarNombreMes(r.mes),km,horas,litros,importe,permitido,rendReal,esGruaSinKm:!ok,estado:!ok?'REVISAR':rendReal>permitido?'EXCEDIDO':'EN RANGO',litrosDesvio,impactoGs:litrosDesvio*precio,unidad:h?'L/h':'L/100 km'};}
const mvC=(tag,t)=>{const e=document.createElement(tag);if(t!==undefined)e.textContent=t;return e;}, mvN=n=>Number(n).toLocaleString('es-PY',{maximumFractionDigits:2}), mvB=(t,fn)=>{const b=mvC('button',t);b.type='button';b.onclick=fn;return b;};
function mvSelect(values,value,fn){const s=mvC('select');for(const v of values){const o=mvC('option',v);o.value=v;s.append(o);}if(values.includes(value))s.value=value;s.onchange=()=>fn(s.value);return s;}
async function mvCombRun(fn){if(mvCombBusy)return;mvCombBusy=true;try{await fn();await cargarDatosDesdeSupabase();}catch(e){alert(e.message||String(e));}finally{mvCombBusy=false;}}
function mvCheck(r){if(r.error)throw r.error;return r.data;}
async function mvCombMaster(){mvFlota=mvCheck(await supabaseClient.from('flota_moviles').select('*').order('id'));}
function mvDialog(title){const d=mvC('dialog');d.className='mv-comb-dialog';d.append(mvC('h2',title),mvB('Cerrar',()=>d.close()));document.body.append(d);d.onclose=()=>d.remove();d.showModal();return d;}
function mvField(d,label,value,type='text'){const l=mvC('label',label),i=mvC('input');i.type=type;i.value=value??'';if(type==='number'){i.min='0';i.step='any';}l.append(i);d.append(l);return i;}
function mvPayload(f,period,l,k,h,c,obs,old){if(!f||! /^(Enero|Febrero|Marzo|Abril|Mayo|Junio|Julio|Agosto|Septiembre|Octubre|Noviembre|Diciembre) 20\d\d$/.test(period)||[l,k,h,c].some(x=>!Number.isFinite(x)||x<0))throw Error('Verificá período y valores numéricos.');const unit=old?.unidad_medicion||f.unidad, target=old?.permitido??f.permitido;return {movil:f.id,mes:period,litros:l,combustible_l:l,distancia_km:unit==='km'?k:0,horas_grua:unit==='h'?h:0,importe_gs:c,permitido:target,promedio_permitido:target,unidad_medicion:unit,descripcion:old?.descripcion||f.descripcion,observacion:obs,cargado_por:usuarioActual};}
function mvEdit(r){const d=mvDialog(r?'Editar registro':'Nuevo registro'),sel=mvSelect(mvFlota.filter(f=>f.activo!==false||f.id===r?.movil).map(f=>f.id),r?.movil||mvFlota[0]?.id,()=>{});sel.disabled=!!r;d.append(sel);const p=mvField(d,'Período (ej. Enero 2026)',r?.mes||mvCombPeriodo),l=mvField(d,'Litros',r?.litros??0,'number'),k=mvField(d,'Kilómetros',r?.distancia_km??0,'number'),h=mvField(d,'Horas grúa',r?.horas_grua??0,'number'),c=mvField(d,'Importe Gs.',r?.importe_gs??0,'number'),o=mvField(d,'Observación',r?.observacion);function unit(){const u=r?.unidad_medicion||mvFlota.find(f=>f.id===sel.value)?.unidad;k.parentNode.hidden=u==='h';h.parentNode.hidden=u!=='h';}sel.onchange=unit;unit();d.append(mvB('Guardar',()=>mvCombRun(async()=>{const payload=mvPayload(mvFlota.find(f=>f.id===sel.value),p.value,+l.value,+k.value,+h.value,+c.value,o.value,r);const q=r?supabaseClient.from('combustible').update(payload).eq('id',r.id):supabaseClient.from('combustible').insert(payload);mvCheck(await q.select('id').single());d.close();})));}
function mvMasterEdit(f){const d=mvDialog(f?'Editar vehículo':'Nuevo vehículo'),id=mvField(d,'Código (MOVIL + número)',f?.id),desc=mvField(d,'Descripción',f?.descripcion),u=mvSelect(['km','h'],f?.unidad||'km',()=>{}),p=mvField(d,'Consumo permitido',f?.permitido,'number'),a=mvSelect(['Por confirmar','Activo','Inactivo'],f?.activo===true?'Activo':f?.activo===false?'Inactivo':'Por confirmar',()=>{});id.disabled=!!f;d.append(u,a,mvB('Guardar',()=>mvCombRun(async()=>{const v={id:id.value.trim().toUpperCase(),descripcion:desc.value.trim(),unidad:u.value,permitido:+p.value,activo:a.value==='Por confirmar'?null:a.value==='Activo'};if(!/^MOVIL\d+$/.test(v.id)||!v.descripcion||!(v.permitido>0))throw Error('Datos inválidos');mvCheck(await (f?supabaseClient.from('flota_moviles').update(v).eq('id',f.id):supabaseClient.from('flota_moviles').insert(v)).select('id').single());d.close();})));}
function mvHistory(f){const d=mvDialog(f.id+' · '+f.descripcion);d.classList.add('mv17-drawer');const nav=mvC('div');nav.className='mv17-tabs';const content=mvC('section');d.append(nav,content);const records=registrosCombustible.filter(r=>r.movil===f.id).sort((a,b)=>mv17Period(b).localeCompare(mv17Period(a)));function show(t){content.replaceChildren();for(const b of nav.children)b.setAttribute('aria-pressed',String(b.textContent===t));if(t==='Ficha'){content.append(mvC('h3','Promedio permitido actual'),mvC('p',mvN(f.permitido)+' '+(f.unidad==='h'?'L/h':'L/100 km')),mvC('p',f.activo===true?'Activo':f.activo===false?'Inactivo':'Por confirmar'),mvB('Editar parámetros',()=>{d.close();mvMasterEdit(f);}));}else if(t==='Historial'){content.append(mvB('Exportar historial',()=>mvExport(records)));mv17Table(content,['Período','Recorrido','Litros','Gasto (Gs.)','Real / permitido','Acción'],records.map(r=>{const m=calcularMetricasCombustible(r);return [r.mes,m.unidad==='L/h'?mvN(m.horas)+' h':mvN(m.km)+' km',mvN(m.litros),mvN(m.importe),(m.esGruaSinKm?'—':mvN(m.rendReal))+' / '+mvN(m.permitido)+' '+m.unidad,mvB('Editar',()=>{d.close();mvEdit(r);})];}));content.append(mvC('p','Detalle según registros almacenados; no representa viajes ni cargas individuales si solo existen totales mensuales.'));}else if(t==='Rendimiento'){mv17Table(content,['Período','Real / permitido','Desviación','Exceso (L)'],records.map(r=>{const m=calcularMetricasCombustible(r);return [r.mes,(m.esGruaSinKm?'—':mvN(m.rendReal))+' / '+mvN(m.permitido)+' '+m.unidad,m.esGruaSinKm?'Por validar':mvN((m.rendReal/m.permitido-1)*100)+'%',m.esGruaSinKm?'—':mvN(Math.max(0,m.litrosDesvio))];}));}else{content.append(mvC('p','Consultar Auditoría general para movimientos registrados. No se dispone de una consulta individual de auditoría verificada.'));}}for(const t of ['Ficha','Historial','Rendimiento','Auditoría'])nav.append(mvB(t,()=>show(t)));show('Ficha');}
function mvExport(rows){const w=XLSX.utils.book_new();XLSX.utils.book_append_sheet(w,XLSX.utils.json_to_sheet(rows.map(r=>({...r,id:String(r.id)}))),'Combustible');XLSX.writeFile(w,'Combustible.xlsx');}
function mvImport(){const d=mvDialog('Importar Excel'),i=mvC('input');i.type='file';i.accept='.xlsx,.xls';d.append(mvC('p','Columnas: Movil, Mes, Año, Litros, Dist. en km, Importe. Horas grúa opcional; nunca se toma la distancia como horas.'),i);i.onchange=async()=>{try{const w=XLSX.read(await i.files[0].arrayBuffer()),rows=XLSX.utils.sheet_to_json(w.Sheets[w.SheetNames[0]]),seen=new Set(),payload=rows.map((r,n)=>{const f=mvFlota.find(f=>f.id===String(r.Movil??r['Móvil']).trim().toUpperCase());if(!f||f.activo===false)throw Error('Móvil desconocido o inactivo en fila '+(n+2));const p=normalizarNombreMes(r.Mes)+' '+r['Año'],key=f.id+'|'+p;if(seen.has(key)||registrosCombustible.some(x=>x.movil===f.id&&x.mes===p))throw Error('Duplicado: '+key);seen.add(key);return mvPayload(f,p,Number(r.Litros),f.unidad==='km'?Number(r['Dist. en km']):0,f.unidad==='h'?Number(r['Horas grúa']??0):0,Number(r.Importe),'Importación Excel');});if(!payload.length)throw Error('Archivo vacío');d.append(mvC('p',`${payload.length} registros · Gs. ${mvN(payload.reduce((a,r)=>a+r.importe_gs,0))}`));for(const r of payload)d.append(mvC('p',`${r.movil} · ${r.mes} · ${mvN(r.litros)} L · ${r.unidad_medicion==='h'?r.horas_grua+' h':r.distancia_km+' km'}`));i.disabled=true;d.append(mvB('Confirmar importación',()=>mvCombRun(async()=>{mvCheck(await supabaseClient.from('combustible').insert(payload));d.close();})));}catch(e){alert(e.message);}};}
function mvDraw(){const root=document.getElementById('mvCombNuevo');if(!root)return;root.replaceChildren();if(!esAdmin()){root.append(mvC('p','Acceso restringido según los permisos actuales de Supabase.'));return;}const header=mvC('header');header.className='mv-c-header';const title=mvC('div');title.className='mv-c-title';title.append(mvIcon('fuel'));const text=mvC('div');text.append(mvC('h2','Combustibles'),mvC('small','Control de consumo de la flota de vehículos y equipos'));title.append(text);header.append(title);root.append(header);const tools=mvC('div');tools.className='mv-comb-tools mv17-nav';for(const t of ['General','Análisis','Registros','Vehículos']){const b=mvB(t,()=>{mvCombTab=t;mvDraw();});b.prepend(mvIcon(({General:'grid',Registros:'list',Vehículos:'truck',Análisis:'chart'})[t]));b.setAttribute('aria-pressed',String(t===mvCombTab));tools.append(b);}const periods=[...new Set([mvCombPeriodo,...registrosCombustible.map(r=>r.mes)])];header.append(mvSelect(periods,mvCombPeriodo,v=>{mvCombPeriodo=v;mvDraw();}));root.append(tools);const rows=registrosCombustible.filter(r=>r.mes===mvCombPeriodo),ms=rows.map(calcularMetricasCombustible),sum=resumirMetricasConjunto(ms);if(mvCombTab==='Análisis'){mv17Analysis(root,rows);return;}if(mvCombTab==='General'){
const missing=mvFlota.filter(f=>f.activo!==false&&!rows.some(r=>r.movil===f.id)).length;
const pending=ms.length-sum.evaluables,k=mvC('div');k.className='mv-comb-kpis';
for(const [a,b,sub,tone] of [['Gasto mensual','Gs. '+mvN(sum.gasto),mvN(sum.litros)+' litros','neutral'],['Cumplimiento',sum.evaluables?mvN(sum.cumplimientoPct)+'%':'—',sum.enRango+' de '+sum.evaluables+' evaluables','neutral'],['Excedidos',sum.excedidos,'Móviles fuera del límite','bad'],['Por validar',pending,'Mediciones pendientes','warn']]){const c=mvC('div');c.dataset.tone=tone;const content=mvC('div');content.append(mvC('span',a),mvC('strong',b),mvC('small',sub));c.append(mvIcon(({ 'Gasto mensual':'wallet',Cumplimiento:'gauge',Excedidos:'chart','Por validar':'check'})[a]),content);if(a==='Cumplimiento'){const track=mvC('div');track.className='mv-c-progress';const fill=mvC('i');fill.style.width=sum.cumplimientoPct+'%';track.append(fill);content.append(track);}mv17Clickable(c,()=>mv17Filter(({ 'Gasto mensual':'Todos',Cumplimiento:'EN RANGO',Excedidos:'EXCEDIDO','Por validar':'REVISAR'})[a]));k.append(c);}root.append(k);
const panels=mvC('div');panels.className='mv-c-panels';root.append(panels);const panel=mvC('section');panel.className='mv-comb-summary';panel.append(mvC('h3','Situación mensual de la flota'));const bar=mvC('div');bar.className='mv-comb-bar';const legend=mvC('div');legend.className='mv-comb-legend';const groups=[['En rango',sum.enRango,'good'],['Excedidos',sum.excedidos,'bad'],['Por validar',pending,'warn'],['Sin registro',missing,'none']];const total=groups.reduce((a,g)=>a+g[1],0);for(const [label,n,tone] of groups){const seg=mvC('span');seg.dataset.tone=tone;seg.style.flexGrow=n;seg.hidden=!n;seg.textContent=n&&total?mvN(n/total*100)+'%':'';mv17Clickable(seg,()=>mv17Filter(mv17State(label)));bar.append(seg);const item=mvC('span',label+' · '+n);item.dataset.tone=tone;mv17Clickable(item,()=>mv17Filter(mv17State(label)));legend.append(item);}if(total)panel.append(bar);panel.append(legend);panels.append(panel);
const details=mvC('section');details.className='mv-comb-summary';details.append(mvC('h3','Análisis del sobreconsumo'));const excess=ms.filter(m=>m.estado==='EXCEDIDO');const econ=mvC('div');econ.className='mv-c-econ';for(const [label,value] of [['Litros en exceso',mvN(excess.reduce((a,m)=>a+m.litrosDesvio,0))+' L'],['Costo estimado','Gs. '+mvN(Math.round(sum.sobrecostoGs))]]){const v=mvC('div');v.append(mvC('small',label),mvC('strong',value));econ.append(v);}details.append(econ);details.title='Solo registros evaluables; costo medio por litro, sin compensar ahorros.';mv17Clickable(details,()=>{mvCombTab='Análisis';mvDraw();});panels.append(details);root.append(mvB(mvCombOpen?'Ocultar registros':'Consultar registros del período',()=>{mvCombOpen=!mvCombOpen;mvDraw();}));if(!mvCombOpen)return;
}const actions=mvC('div');actions.className='mv-comb-tools';const search=mvC('input');search.placeholder='Buscar móvil o descripción…';search.value=mvCombFiltro;search.oninput=()=>{mvCombFiltro=search.value;const pos=search.selectionStart;mvDraw();const next=root.querySelector('input[type=text],input:not([type])');if(next){next.focus();next.setSelectionRange(pos,pos);}};actions.append(search);if(mvCombTab==='Registros'){actions.append(mvB('Nuevo registro',()=>mvEdit()),mvB('Importar Excel',mvImport),mvB('Exportar período',()=>mvExport(rows)),mvB('Vaciar historial',()=>{if(prompt('Escribí VACIAR para eliminar todo el historial')==='VACIAR')mvCombRun(async()=>{mvCheck(await supabaseClient.from('combustible').delete().not('id','is',null));});}));}if(mvCombTab==='Vehículos')actions.append(mvB('Nuevo vehículo',()=>mvMasterEdit()));else actions.append(mvSelect(['Todos','EXCEDIDO','EN RANGO','REVISAR','Sin registro'],mvCombEstado,v=>{mvCombEstado=v;mvDraw();}));actions.append(mvSelect(['Móvil','Mayor gasto','Mayor consumo','Mayor desviación','Mayor sobrecosto'],mvCombSort,v=>{mvCombSort=v;mvDraw();}),mvB('Restablecer',()=>{mvCombFiltro='';mvCombEstado='Todos';mvCombSort='Móvil';mvDraw();}));const wrap=mvC('div');wrap.className='mv-comb-table';const tableHeader=mvC('div');tableHeader.className='mv-c-tablehead';tableHeader.append(mvC('strong',mvCombTab==='Vehículos'?'Maestro de vehículos':'Registros del período ('+rows.length+')'),actions);wrap.append(tableHeader);const table=mvC('table'),head=mvC('thead'),tr=mvC('tr'),body=mvC('tbody');for(const t of (mvCombTab==='Vehículos'?['Móvil','Descripción','Meta','Estado','Acciones']:['Móvil','Descripción','Real / permitido','Litros','Gasto','Estado','Acciones']))tr.append(mvC('th',t));head.append(tr);table.append(head,body);wrap.append(table);root.append(wrap);const selected=[];for(const f of mv17Sorted(rows)){const r=rows.find(x=>x.movil===f.id),m=r&&calcularMetricasCombustible(r),state=m?.estado||'Sin registro';if(!(`${f.id} ${f.descripcion}`.toLowerCase().includes(mvCombFiltro.toLowerCase())))continue;if(mvCombTab!=='Vehículos'&&(mvCombEstado!=='Todos'&&mvCombEstado!==state||mvCombTab==='Registros'&&!r||mvCombTab==='General'&&f.activo===false&&!r))continue;const tr=mvC('tr'),values=mvCombTab==='Vehículos'?[f.id,f.descripcion,`${f.permitido} ${f.unidad==='h'?'L/h':'L/100 km'}`,f.activo===null?'Por confirmar':f.activo?'Activo':'Inactivo']:[f.id,f.descripcion,m?`${m.esGruaSinKm?'—':mvN(m.rendReal)} / ${m.permitido} ${m.unidad}`:'—',m?mvN(m.litros):'—',m?'Gs. '+mvN(m.importe):'—',state];for(const [idx,v] of values.entries()){const cell=mvC('td',v);if(idx===values.length-1){const badge=mvC('span',v==='REVISAR'?'Por validar':v);cell.replaceChildren(badge);badge.className='mv-comb-state';badge.dataset.tone=v==='EXCEDIDO'?'bad':v==='REVISAR'?'warn':v==='EN RANGO'?'good':'none';}tr.append(cell);}const td=mvC('td');td.append(mvIconButton('eye','Ver ficha',()=>mvHistory(f)));if(r&&mvCombTab==='General'){td.append(mvIconButton('edit','Editar registro',()=>mvEdit(r)),mvIconButton('more','Más opciones',()=>{const d=mvDialog(f.id+' · '+r.mes);d.append(mvB('Eliminar registro',()=>{if(confirm('Eliminar '+f.id+' '+r.mes+'?'))mvCombRun(async()=>{mvCheck(await supabaseClient.from('combustible').delete().eq('id',r.id).select('id').single());d.close();});}));}));}if(mvCombTab==='Vehículos')td.append(mvB('Editar',()=>mvMasterEdit(f)));if(r&&mvCombTab==='Registros'){const ch=mvC('input');ch.type='checkbox';ch.setAttribute('aria-label','Seleccionar '+f.id);selected.push([ch,r.id]);td.append(ch,mvB('Editar',()=>mvEdit(r)),mvB('Eliminar',()=>{if(confirm('Eliminar '+f.id+' '+r.mes+'?'))mvCombRun(async()=>{mvCheck(await supabaseClient.from('combustible').delete().eq('id',r.id).select('id').single());});}));}tr.append(td);tr.firstChild.replaceChildren(mvB(f.id,()=>mvHistory(f)));body.append(tr);}if(mvCombTab==='Registros')actions.append(mvB('Eliminar seleccionados',()=>{const ids=selected.filter(([c])=>c.checked).map(([,id])=>id);if(ids.length&&confirm('Eliminar '+ids.length+' registros?'))mvCombRun(async()=>{mvCheck(await supabaseClient.from('combustible').delete().in('id',ids));});}));}
window.renderCombustible=async()=>{if(!esAdmin()){mvDraw();return;}try{await mvCombMaster();mvDraw();}catch(e){const root=document.getElementById('mvCombNuevo');if(root)root.textContent='No se pudo cargar el maestro: '+e.message;}};

function mvIcon(name){const paths={fuel:'M3 22V4h12v18M2 22h14M3 10h12M15 13h3v5a2 2 0 0 0 4 0V9l-4-4',grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',list:'M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1',truck:'M2 5h13v12H2z M15 9h4l3 4v4h-7M5 17a2 2 0 1 0 4 0M17 17a2 2 0 1 0 4 0',chart:'M3 18l6-6 4 4 8-10M15 6h6v6',wallet:'M3 6h17v15H3z M3 6l13-3v3M20 11h-6v5h6',gauge:'M3 18a9 9 0 1 1 18 0M12 15l5-6M5 13h2M12 5v2M19 13h-2',check:'M8 4H4v17h16V4h-4M8 2h8v5H8z M8 13l3 3 5-6',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6',edit:'M4 16L16 4l4 4L8 20H4z M13 7l4 4',more:'M4 12h1M11 12h1M19 12h1'};const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.7');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',paths[name]||paths.list);svg.append(path);return svg;}
function mvIconButton(icon,label,fn){const b=mvB('',fn);b.title=label;b.setAttribute('aria-label',label);b.append(mvIcon(icon));return b;}

function mv17Clickable(e,fn){e.tabIndex=0;e.setAttribute('role','button');e.classList.add('mv17-click');e.onclick=fn;e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();fn();}};}
function mv17State(s){return ({'En rango':'EN RANGO','Excedidos':'EXCEDIDO','Por validar':'REVISAR'})[s]||s;}
function mv17Filter(s){mvCombEstado=s;mvCombFiltro='';mvCombOpen=true;mvDraw();}
function mv17Period(r){const months=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];return extraerAnioRegistro(r)+'-'+String(months.indexOf(normalizarNombreMes(r.mes))+1).padStart(2,'0');}
function mv17Sorted(rows){const map=new Map(rows.map(r=>[r.movil,calcularMetricasCombustible(r)]));const score=f=>{const m=map.get(f.id);if(!m)return -Infinity;return mvCombSort==='Mayor gasto'?m.importe:mvCombSort==='Mayor consumo'?m.litros:mvCombSort==='Mayor sobrecosto'?m.impactoGs:m.esGruaSinKm?-Infinity:m.rendReal/m.permitido-1;};return [...mvFlota].sort((a,b)=>mvCombSort==='Móvil'?a.id.localeCompare(b.id,undefined,{numeric:true}):score(b)-score(a));}
function mv17Table(root,headers,rows){const wrap=mvC('div');wrap.className='mv-comb-table';const table=mvC('table'),head=mvC('thead'),tr=mvC('tr'),body=mvC('tbody');headers.forEach(h=>tr.append(mvC('th',h)));head.append(tr);for(const row of rows){const tr=mvC('tr');for(const v of row){const td=mvC('td');td.append(v instanceof Node?v:document.createTextNode(String(v)));tr.append(td);}body.append(tr);}table.append(head,body);wrap.append(table);root.append(wrap);if(!rows.length)root.append(mvC('p','Sin registros disponibles.'));}
function mv17Analysis(root,rows){const ms=rows.map(calcularMetricasCombustible);const panel=mvC('section');panel.className='mv17-analysis';panel.append(mvC('h3','Prioridades por impacto económico'));const ranked=ms.filter(m=>m.estado==='EXCEDIDO').sort((a,b)=>b.impactoGs-a.impactoGs);mv17Table(panel,['Móvil','Desviación','Exceso (L)','Sobrecosto estimado (Gs.)'],ranked.map(m=>[mvB(m.movNum,()=>{const f=mvFlota.find(f=>f.id==='MOVIL'+m.movNum);if(f)mvHistory(f);}),mvN((m.rendReal/m.permitido-1)*100)+'%',mvN(m.litrosDesvio),mvN(Math.round(m.impactoGs))]));root.append(panel);const hist=mvC('section');hist.className='mv17-analysis';hist.append(mvC('h3','Evolución mensual'));const groups=new Map();for(const r of registrosCombustible){const key=mv17Period(r);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(calcularMetricasCombustible(r));}mv17Table(hist,['Período','Litros','Gasto (Gs.)','Sobrecosto (Gs.)','Cumplimiento'],[...groups].sort((a,b)=>b[0].localeCompare(a[0])).map(([k,v])=>{const s=resumirMetricasConjunto(v);return [k,mvN(s.litros),mvN(Math.round(s.gasto)),mvN(Math.round(s.sobrecostoGs)),s.evaluables?mvN(s.cumplimientoPct)+'%':'—'];}));root.append(hist);const q=mvC('section');q.className='mv17-analysis';q.append(mvC('h3','Calidad de información'),mvC('p',ms.filter(m=>m.esGruaSinKm).length+' registros por validar'),mvB('Consultar pendientes',()=>{mvCombTab='General';mv17Filter('REVISAR');}),mvB('Consultar sin registro',()=>{mvCombTab='General';mv17Filter('Sin registro');}));root.append(q);}
