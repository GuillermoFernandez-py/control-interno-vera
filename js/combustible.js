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

function mvIcon(name){const paths={fuel:'M3 22V4h12v18M2 22h14M3 10h12M15 13h3v5a2 2 0 0 0 4 0V9l-4-4',grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',list:'M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1',truck:'M2 5h13v12H2z M15 9h4l3 4v4h-7M5 17a2 2 0 1 0 4 0M17 17a2 2 0 1 0 4 0',chart:'M3 18l6-6 4 4 8-10M15 6h6v6',wallet:'M3 6h17v15H3z M3 6l13-3v3M20 11h-6v5h6',gauge:'M3 18a9 9 0 1 1 18 0M12 15l5-6M5 13h2M12 5v2M19 13h-2',check:'M8 4H4v17h16V4h-4M8 2h8v5H8z M8 13l3 3 5-6',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6',edit:'M4 16L16 4l4 4L8 20H4z M13 7l4 4',more:'M4 12h1M11 12h1M19 12h1'};const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.7');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',paths[name]||paths.list);svg.append(path);return svg;}
function mvIconButton(icon,label,fn){const b=mvB('',fn);b.title=label;b.setAttribute('aria-label',label);b.append(mvIcon(icon));return b;}


/* MVCI V20 — cierre mensual. Recargas y consumo medido no son equivalentes.
   Los datos GPS de las grúas se conservan como respaldo, nunca como horas ni combustible de control. */
const MV20_MONTHS=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
const mv20Id=v=>{const m=String(v??'').trim().match(/^(?:MOVIL\s*)?(\d+)$/i);return m?'MOVIL'+Number(m[1]):'';};
const mv20Num=v=>v===null||v===undefined||String(v).trim()===''?null:(Number.isFinite(Number(v))&&Number(v)>=0?Number(v):null);
const mv20Period=r=>{const m=normalizarNombreMes(r.mes),y=extraerAnioRegistro(r);return MV20_MONTHS.includes(m)?m+' '+y:String(r.mes??'');};
const mv20Key=r=>{const p=mv20Period(r),m=normalizarNombreMes(p);return extraerAnioRegistro({mes:p})+'-'+String(MV20_MONTHS.indexOf(m)+1).padStart(2,'0');};
const mv20Grua=(r)=>['MOVIL13','MOVIL40'].includes(mv20Id(r.movil??r.id))||r.unidad_medicion==='h'||r.unidad==='h';
function calcularMetricasCombustible(r){
 const movNum=mv20Id(r.movil).replace('MOVIL','')||String(r.movil??''),h=mv20Grua(r),km=h?0:(mv20Num(r.distancia_km)??0),horas=h?(mv20Num(r.horas_grua)??0):0,
  raw=mv20Num(r.litros??r.combustible_l),litros=raw??0,actividad=h?horas:km,
  inicio=mv20Num(r.ci_saldo_inicio_l),cierre=mv20Num(r.ci_saldo_cierre_l),
  balances=inicio!==null&&cierre!==null,consumo=balances&&raw!==null?inicio+litros-cierre:null,
  medido=consumo!==null&&consumo>=0,permitido=h&&['13','40'].includes(movNum)?5:(mv20Num(r.permitido??r.promedio_permitido)??0),
  base=medido?consumo:(litros>0?litros:null),rendReal=actividad>0&&base!==null?base/actividad*(h?1:100):null,
  rendKmL=!h&&actividad>0&&base>0?actividad/base:null,
  evaluable=medido&&rendReal!==null&&permitido>0,
  litrosPermitidos=evaluable?actividad*permitido/(h?1:100):null,
  litrosDesvio=evaluable?consumo-litrosPermitidos:0,
  importeConfirmado=r.ci_importe_verificado===true&&mv20Num(r.importe_gs)!==null,
  importe=importeConfirmado?Number(r.importe_gs):0,
  impactoGs=evaluable&&importeConfirmado&&litros>0?litrosDesvio*importe/litros:0;
 let estado,detalle;
 if(balances&&(!medido)||(inicio===null)!==(cierre===null)){estado='REVISAR';detalle='Saldos de tanque incompletos o inconsistentes';}
 else if(actividad===0&&base>0){estado='REVISAR';detalle=h?'Litros sin horas':'Litros sin km';}
 else if(evaluable){estado=rendReal>permitido?'EXCEDIDO':'EN RANGO';detalle='Consumo medido con saldo de tanque';}
 else if(medido&&actividad>0){estado='MEDIDO';detalle='Sin referencia confirmada';}
 else if(rendReal!==null){estado='ESTIMADO';detalle='Rendimiento según litros registrados, no consumo real';}
 else if(actividad>0){estado='REVISAR';detalle=h?'Horas sin litros':'Sin recargas; saldo inicial desconocido';}
 else if(h){estado='SIN REGISTRO';detalle='Sin horas ni litros de control';}
 else{estado='SIN ACTIVIDAD';detalle='Sin actividad registrada en el período';}
 return {movNum,desc:r.descripcion||r.movil,anio:extraerAnioRegistro(r),mes:normalizarNombreMes(r.mes),km,horas,litros,raw,actividad,consumo:medido?consumo:null,medido,evaluable,importe,importeConfirmado,permitido,rendReal,rendKmL,litrosPermitidos,esGruaSinKm:!evaluable,estado,detalle,litrosDesvio,impactoGs,unidad:h?'L/h':'L/100 km',tipoFlota:h?'GRUA':'VIAL',tieneKm:km>0,desviacionPct:rendReal!==null&&permitido>0?(rendReal/permitido-1)*100:null};
}
function resumirMetricasConjunto(ms){
 const sum=(fn)=>ms.reduce((a,m)=>a+fn(m),0),vial=ms.filter(m=>m.tipoFlota==='VIAL'),gr=ms.filter(m=>m.tipoFlota==='GRUA'),valid=ms.filter(m=>m.evaluable),
  enRango=valid.filter(m=>m.estado==='EN RANGO').length,excedidos=valid.length-enRango;
 return {gasto:sum(m=>m.importe),costosVerificados:ms.filter(m=>m.importeConfirmado).length,litros:sum(m=>m.litros),km:sum(m=>m.km),litrosVial:vial.reduce((a,m)=>a+m.litros,0),litrosGrua:gr.reduce((a,m)=>a+m.litros,0),horas:sum(m=>m.horas),sinRecargas:vial.filter(m=>m.km>0&&m.litros===0&&!m.medido).length,estimados:ms.filter(m=>m.estado==='ESTIMADO').length,evaluables:valid.length,enRango,excedidos,gruas:gr.length,unidadesUnicas:new Set(ms.map(m=>m.movNum)).size,cumplimientoPct:valid.length?enRango/valid.length*100:0,litrosDesv:sum(m=>m.litrosDesvio),sobrecostoGs:sum(m=>Math.max(0,m.impactoGs)),ahorroGs:sum(m=>Math.max(0,-m.impactoGs)),impactoNetoGs:sum(m=>m.impactoGs),impactosEvaluables:ms.filter(m=>m.evaluable&&m.importeConfirmado&&m.litros>0).length};
}
let mvFlota=[],mvCombTab='General',mvCombPeriodo='Enero 2026',mvCombFiltro='',mvCombEstado='Todos',mvCombBusy=false,mvCombLoadError='';
const mvC=(tag,t)=>{const e=document.createElement(tag);if(t!==undefined)e.textContent=t;return e;};
const mvN=n=>n===null||n===undefined||!Number.isFinite(Number(n))?'—':Number(n).toLocaleString('es-PY',{maximumFractionDigits:2});
const mvB=(t,fn)=>{const b=mvC('button',t);b.type='button';b.onclick=fn;return b;};
function mvCheck(r){if(r.error)throw Error(r.error.message||String(r.error));return r.data;}
async function mvCombLeer(){
 let all=[];mvCombLoadError='';
 for(let i=0;;i+=500){
  const r=await supabaseClient.from('combustible').select('*').eq('ci_v20_excluido',false).order('id').range(i,i+499);
  if(r.error){mvCombLoadError='No se pudieron cargar los datos. Verificá que la actualización SQL V20 esté instalada. '+r.error.message;return r;}
  all.push(...r.data);if(r.data.length<500)break;
 }
 return {data:all,error:null};
}
async function mvCombMaster(){mvFlota=mvCheck(await supabaseClient.from('flota_moviles').select('*').order('id'));}
function mvSelect(values,value,fn){const s=mvC('select');for(const v of values){const o=mvC('option',v);o.value=v;s.append(o);}if(values.includes(value))s.value=value;s.onchange=()=>fn(s.value);return s;}
async function mvCombRun(fn){if(mvCombBusy)return;mvCombBusy=true;try{await fn();await cargarDatosDesdeSupabase();}catch(e){alert(e.message||String(e));}finally{mvCombBusy=false;}}
function mvDialog(title){const d=mvC('dialog');d.className='mv-comb-dialog mv20-dialog';const top=mvC('div');top.className='mv20-dialog-head';top.append(mvC('h2',title),mvB('Cerrar',()=>d.close()));d.append(top);document.body.append(d);d.onclose=()=>d.remove();d.showModal();return d;}
function mvField(d,label,value,type='text'){const l=mvC('label',label),i=mvC('input');i.type=type;i.value=value??'';if(type==='number'){i.min='0';i.step='any';}l.append(i);d.append(l);return i;}
function mv20Label(d,label,e){const l=mvC('label',label);l.append(e);d.append(l);return e;}
function mv20Input(v,label,optional=false){if(optional&&(v===null||v===undefined||String(v).trim()===''))return null;const n=mv20Num(v);if(n===null)throw Error(label+': valor numérico no válido.');return n;}
function mv20Payload(f,p,l,k,h,c,obs,old={},extra={}){
 const p0=String(p??'').trim();if(!f||! /^(Enero|Febrero|Marzo|Abril|Mayo|Junio|Julio|Agosto|Septiembre|Octubre|Noviembre|Diciembre) 20\d\d$/.test(p0))throw Error('Móvil o período inválido. Usá Enero 2026, por ejemplo.');
 const unit=mv20Grua(f)?'h':'km',ref=unit==='h'&&['MOVIL13','MOVIL40'].includes(f.id)?5:(mv20Num(old.permitido)||mv20Num(f.permitido)||null);
 const pendiente=f.id==='MOVIL90'&&p0==='Enero 2026'&&ref===null;
 if(ref===null&&!pendiente)throw Error('Confirmá primero la referencia de consumo de '+f.id+' en Vehículos.');
 const target=pendiente?null:ref;
 const inicio=mv20Input(extra.inicio,'Saldo inicial',true),cierre=mv20Input(extra.cierre,'Saldo final',true);
 l=mv20Input(l,'Litros');k=mv20Input(k,'Distancia');h=mv20Input(h,'Horas');c=mv20Input(c,'Importe',true);
 if(inicio!==null&&cierre!==null&&inicio+l<cierre)throw Error('El saldo final no puede superar el saldo inicial más las recargas.');
 const n=mv20Input(extra.n,'Número de recargas',true);if(n!==null&&!Number.isInteger(n))throw Error('Número de recargas debe ser entero.');
 const confirmado=!!extra.importeConfirmado&&c!==null;
 return {movil:f.id,mes:p0,litros:l,combustible_l:l,distancia_km:unit==='km'?k:0,horas_grua:unit==='h'?h:0,importe_gs:c??0,permitido:target,promedio_permitido:target,unidad_medicion:unit,descripcion:old.descripcion||f.descripcion,observacion:obs||'',cargado_por:usuarioActual,ci_saldo_inicio_l:inicio,ci_saldo_cierre_l:cierre,ci_recargas_n:n,ci_importe_verificado:confirmado,ci_gps_km:mv20Input(extra.gpsKm,'Km GPS',true),ci_gps_litros:mv20Input(extra.gpsL,'Litros GPS',true),ci_v20_excluido:false};
}
function mv20Duplicado(p,old){return registrosCombustible.some(r=>r.id!==old?.id&&mv20Id(r.movil)===p.movil&&mv20Period(r)===p.mes);}
function mvEdit(r){
 const d=mvDialog(r?'Editar registro mensual':'Nuevo registro mensual');
 const sel=mv20Label(d,'Móvil',mvSelect(mvFlota.filter(f=>f.activo!==false||f.id===r?.movil).map(f=>f.id),r?.movil||mvFlota[0]?.id,()=>{}));sel.disabled=!!r;
 const p=mvField(d,'Período (mes y año)',r?mv20Period(r):mvCombPeriodo),
 l=mvField(d,'Litros registrados (no consumo real)',r?.litros??r?.combustible_l??0,'number'),k=mvField(d,'Distancia (km)',r?.distancia_km??0,'number'),h=mvField(d,'Horas de grúa',r?.horas_grua??0,'number'),
 n=mvField(d,'Cantidad de recargas (opcional)',r?.ci_recargas_n,'number'),ini=mvField(d,'Saldo inicial de tanque (L, opcional)',r?.ci_saldo_inicio_l,'number'),fin=mvField(d,'Saldo final de tanque (L, opcional)',r?.ci_saldo_cierre_l,'number'),
 c=mvField(d,'Importe documentado (Gs., opcional)',r?.ci_importe_verificado?r.importe_gs:'','number'),confirmado=mvC('input');confirmado.type='checkbox';confirmado.checked=r?.ci_importe_verificado===true;mv20Label(d,'Importe verificado',confirmado);
 const gk=mvField(d,'GPS km (solo respaldo grúa)',r?.ci_gps_km,'number'),gl=mvField(d,'GPS litros (solo respaldo grúa)',r?.ci_gps_litros,'number'),o=mvField(d,'Observación',r?.observacion);
 const tip=mvC('p','Sin ambos saldos, el rendimiento se estima a partir de litros registrados. Las grúas se controlan por horas.');d.append(tip);
 function unit(){const f=mvFlota.find(f=>f.id===sel.value),isH=mv20Grua(f||{});k.parentNode.hidden=isH;h.parentNode.hidden=!isH;gk.parentNode.hidden=!isH;gl.parentNode.hidden=!isH;}sel.onchange=unit;unit();
 const a=mvC('div');a.className='mv20-actions';a.append(mvB('Guardar',()=>mvCombRun(async()=>{
   const f=mvFlota.find(f=>f.id===sel.value);if(!f)throw Error('Móvil no disponible en el maestro.');
   const payload=mv20Payload(f,p.value,l.value,k.value,h.value,c.value,o.value,r||{},{inicio:ini.value,cierre:fin.value,n:n.value,importeConfirmado:confirmado.checked,gpsKm:gk.value,gpsL:gl.value});
   if(mv20Duplicado(payload,r))throw Error('Ya existe un registro del móvil y mes. Editá el existente.');
   if(!confirmado.checked&&r&&r.importe_gs!=null&&c.value==='')payload.importe_gs=r.importe_gs; // preserva importe anterior, sin atribuirlo al consumo
   mvCheck(await (r?supabaseClient.from('combustible').update(payload).eq('id',r.id):supabaseClient.from('combustible').insert(payload)).select('id').single());d.close();
 })));d.append(a);
}
function mvMasterEdit(f){
 const d=mvDialog(f?'Editar vehículo':'Nuevo vehículo'),id=mvField(d,'Código',f?.id),desc=mvField(d,'Descripción',f?.descripcion),u=mv20Label(d,'Unidad de control',mvSelect(['km','h'],f?.unidad||'km',()=>{})),p=mvField(d,'Referencia: L/100 km o L/h',f?.permitido,'number'),a=mv20Label(d,'Situación',mvSelect(['Por confirmar','Activo','Inactivo'],f?.activo===true?'Activo':f?.activo===false?'Inactivo':'Por confirmar',()=>{}));id.disabled=!!f;
 d.append(mvB('Guardar',()=>mvCombRun(async()=>{const code=mv20Id(id.value),gr=['MOVIL13','MOVIL40'].includes(code),v={id:code,descripcion:desc.value.trim(),unidad:gr?'h':u.value,permitido:gr?5:mv20Input(p.value,'Referencia'),activo:a.value==='Por confirmar'?null:a.value==='Activo'};if(!code||!v.descripcion||!(v.permitido>0))throw Error('Código, descripción y referencia positiva son obligatorios en el maestro actual.');mvCheck(await (f?supabaseClient.from('flota_moviles').update(v).eq('id',f.id):supabaseClient.from('flota_moviles').insert(v)).select('id').single());d.close();})));
}
function mv20Status(m){if(!m)return 'Sin registro';if(m.movNum==='90'&&!(m.permitido>0))return 'Por validar';if(m.estado==='ESTIMADO')return m.tipoFlota==='GRUA'&&m.desviacionPct!==null&&m.desviacionPct>0?'Sobre referencia (est.)':'Con registros (est.)';return {REVISAR:m.actividad>0&&m.litros===0&&!m.medido?(m.tipoFlota==='GRUA'?'Horas sin litros':'Sin recargas'):'Por validar','SIN ACTIVIDAD':'Sin actividad','SIN REGISTRO':'Sin registro',MEDIDO:'Medido',EXCEDIDO:'Excedido','EN RANGO':'En rango'}[m.estado]||m.estado;}
function mv20Badge(m){const el=mvC('span',mv20Status(m));el.className='mv-comb-state';el.dataset.tone=!m||m.estado.startsWith('SIN')?'none':m.estado==='EXCEDIDO'?'bad':m.estado==='REVISAR'||(m.movNum==='90'&&!(m.permitido>0))||(m.tipoFlota==='GRUA'&&m.estado==='ESTIMADO'&&m.desviacionPct>0)?'warn':'good';if(m)el.title=m.detalle+(m.movNum==='90'&&!(m.permitido>0)?' · Referencia de consumo pendiente':'');return el;}
function mv20Rend(m){return m&&m.rendReal!==null?mvN(m.rendReal)+' '+m.unidad+(m.medido?'':' (est.)'):'—';}
function mv20Table(root,headers,rows,title){
 const wrap=mvC('section');wrap.className='mv-comb-table mv20-table';if(title){const h=mvC('div');h.className='mv-c-tablehead';h.append(mvC('strong',title));wrap.append(h);}
 const scroll=mvC('div');scroll.className='mv20-scroll';const table=mvC('table'),head=mvC('thead'),tr=mvC('tr'),body=mvC('tbody');
 headers.forEach(h=>tr.append(mvC('th',h)));head.append(tr);
 for(const row of rows){const tr=mvC('tr');for(const v of row){const td=mvC('td');if(v instanceof Node)td.append(v);else td.textContent=String(v??'—');tr.append(td);}body.append(tr);}table.append(head,body);scroll.append(table);wrap.append(scroll);if(!rows.length)wrap.append(mvC('p','Sin registros para esta vista.'));root.append(wrap);return wrap;
}
function mvExport(rows){
 const data=rows.map(r=>{const m=calcularMetricasCombustible(r);return {'Móvil':r.movil,Descripción:r.descripcion,Mes:normalizarNombreMes(r.mes),'Año':extraerAnioRegistro(r),'Dist. en km':m.km,'Horas grúa':m.horas,Litros:m.litros,'Nro. recargas':r.ci_recargas_n??null,'Saldo inicial (L)':r.ci_saldo_inicio_l??null,'Saldo final (L)':r.ci_saldo_cierre_l??null,'Consumo medido (L)':m.consumo,'L/100 km':m.tipoFlota==='VIAL'?m.rendReal:null,'Km/L':m.rendKmL,'L/h':m.tipoFlota==='GRUA'?m.rendReal:null,'Base':m.medido?'Saldos de tanque':m.rendReal!==null?'Estimado por registros':'No evaluable','Estado':mv20Status(m),Importe:m.importeConfirmado?m.importe:null,'GPS km respaldo':r.ci_gps_km??null,'GPS litros respaldo':r.ci_gps_litros??null,Observación:r.observacion};});
 const w=XLSX.utils.book_new();XLSX.utils.book_append_sheet(w,XLSX.utils.json_to_sheet(data),'Combustible');XLSX.writeFile(w,'Combustible_'+mvCombPeriodo.replace(' ','_')+'.xlsx');
}
function mv20RefLabel(f){return mv20Num(f.permitido)>0?mvN(f.permitido)+' '+(mv20Grua(f)?'L/h':'L/100 km'):'Pendiente de validación';}
function mvHistory(f){
 const d=mvDialog(f.id+' · '+f.descripcion),records=registrosCombustible.filter(r=>mv20Id(r.movil)===f.id).sort((a,b)=>mv20Key(b).localeCompare(mv20Key(a)));
 d.append(mvC('p','Referencia: '+mv20RefLabel(f)),mvB('Exportar historial',()=>mvExport(records)));
 mv20Table(d,['Período','Actividad','Litros','Rendimiento','Estado','Acción'],records.map(r=>{const m=calcularMetricasCombustible(r);return [mv20Period(r),mvN(m.actividad)+(m.tipoFlota==='GRUA'?' h':' km'),mvN(m.litros),mv20Rend(m),mv20Badge(m),mvB('Editar',()=>{d.close();mvEdit(r);})];}));
}

/* Excel mensual consolidado o par de reportes GPS. Los subtotales GPS no se suman. */
function mv20ParseGPS(dist,rec,period){
 const toCell=v=>String(v??'').trim(),key=MV20_MONTHS.indexOf(normalizarNombreMes(period))+1,year=extraerAnioRegistro({mes:period});
 if(!key||!/^20\d{2}$/.test(year))throw Error('Período inválido.');
 const di=dist.findIndex(row=>row.some(v=>normalizarClaveTexto(v)==='movil')&&row.some(v=>/dist.*km/.test(normalizarClaveTexto(v))));
 if(di<0)throw Error('No se encontró el encabezado de distancias.');
 const dh=dist[di].map(normalizarClaveTexto),idx=dh.indexOf('movil'),dk=dh.findIndex(v=>/dist.*km/.test(v)),D=new Map();
 for(const row of dist.slice(di+1)){const id=mv20Id(row[idx]);if(!id)continue;if(D.has(id))throw Error('Distancia duplicada: '+id);D.set(id,mv20Input(row[dk],id+' km'));}
 const ri=rec.findIndex(row=>row.some(v=>normalizarClaveTexto(v)==='fecha')&&row.some(v=>normalizarClaveTexto(v)==='litros'));
 if(ri<0||!D.size)throw Error('No se encontraron los encabezados o distancias.');
 const rh=rec[ri].map(normalizarClaveTexto),fi=rh.indexOf('fecha'),li=rh.indexOf('litros'),R=new Map();let current=null;
 for(const row of rec.slice(ri+1)){
   const found=toCell(row[0]).match(/\bMOVIL\s*(\d+)\b/i);if(found){current=mv20Id(found[0]);continue;}
   const raw=row[fi];if(raw===undefined||raw===null||toCell(raw)==='')continue; // subtotales sin fecha
   if(/^\*?nota:/i.test(toCell(row[0])))continue;
   if(mv20Num(row[li])===null)throw Error('Litros inválidos en una operación de recarga de '+(current||'móvil desconocido')+'.');
   let y,m;
   if(raw instanceof Date){y=raw.getFullYear();m=raw.getMonth()+1;}
   else if(typeof raw==='number'){const dt=XLSX.SSF.parse_date_code(raw);if(dt){y=dt.y;m=dt.m;}}
   else{const str=toCell(raw),iso=str.match(/^(20\d{2})[-/](\d{1,2})[-/]\d{1,2}/),lat=str.match(/^\d{1,2}[-/](\d{1,2})[-/](20\d{2})/);if(iso){y=+iso[1];m=+iso[2];}else if(lat){y=+lat[2];m=+lat[1];}}
   if(!y||!m)throw Error('Fecha de recarga no reconocida: '+toCell(raw));
   if(y!==Number(year)||m!==key)throw Error('La fecha de una recarga no corresponde a '+period+'.');
   if(!current)throw Error('Recarga sin móvil identificado.');
   if(!D.has(current))throw Error('Recarga sin móvil en reporte de distancias: '+current);
   const a=R.get(current)||{l:0,n:0};a.l+=mv20Input(row[li],current+' litros');a.n++;R.set(current,a);
 }
 return [...D].map(([id,km])=>{const f=mvFlota.find(x=>x.id===id),a=R.get(id)||{l:0,n:0};if(!f)throw Error('Móvil no registrado en maestro: '+id);if(f.activo===false)throw Error('Móvil marcado inactivo: '+id+'. Revisá el maestro antes de importar.');
  const gr=mv20Grua(f);return mv20Payload(f,period,gr?0:Math.round(a.l*100)/100,gr?0:km,0,null,gr?'Datos GPS conservados solo como respaldo; completar horas y litros de control.':'Importación GPS mensual',{}, {n:gr?null:a.n,gpsKm:gr?km:null,gpsL:gr?Math.round(a.l*100)/100:null});
 });
}
/* Requisitos y plantilla: una sola definición de encabezados para el importador. */
const MV21_COLS=['Móvil','Mes','Año','Dist. en km','Litros','Horas grúa','Nro. recargas','Saldo inicial (L)','Saldo final (L)','Importe','Observación','GPS km respaldo','GPS litros respaldo'];
const mv21Blank=v=>v===null||v===undefined||String(v).trim()==='';
function mv21DownloadTemplate(){
 if(typeof XLSX==='undefined'){alert('No se pudo cargar la biblioteca Excel. Recargá la página.');return;}
 const w=XLSX.utils.book_new(),data=XLSX.utils.aoa_to_sheet([MV21_COLS]);
 data['!cols']=MV21_COLS.map(h=>({wch:Math.max(14,h.length+4)}));
 data['!autofilter']={ref:'A1:M1'};
 XLSX.utils.book_append_sheet(w,data,'Registros');
 const guide=[
  ['Cómo completar la planilla (no se importa esta hoja)'],
  ['Primera hoja: Registros. Conservá los encabezados de la fila 1; una fila por móvil y período.'],
  ['Móvil','Código existente en Vehículos (MOVIL53 o 53).'],
  ['Mes / Año','Opcionales: si se completan, deben coincidir con el período seleccionado. Mes: Febrero; Año: 2026.'],
  ['Dist. en km','Obligatorio para vehículos viales. Para grúas dejar 0 o vacío.'],
  ['Litros','Obligatorio. Total recargado en el mes o litros de control de grúa. 0 sólo si no hay recargas registradas.'],
  ['Horas grúa','Obligatorio para grúas; 0 si no hay horas registradas. Para vehículos dejar 0 o vacío.'],
  ['Nro. recargas','Opcional; entero no negativo.'],
  ['Saldo inicial (L) / Saldo final (L)','Opcionales. Ambos permiten calcular consumo real, no sólo rendimiento estimado.'],
  ['Importe','Opcional, guaraníes sin símbolos. Completar sólo con respaldo documental.'],
  ['Observación','Opcional; incidencias, falta de datos, etc.'],
  ['GPS km respaldo / GPS litros respaldo','Opcionales; datos automáticos de grúas sólo para trazabilidad.'],
  ['Ejemplos ilustrativos — copiar sólo si corresponden a datos reales'],
  MV21_COLS,
  ['MOVIL53','Febrero',2026,1500,300,0,5,null,null,null,'Ejemplo ilustrativo',null,null],
  ['MOVIL13','Febrero',2026,0,125,25,null,null,null,null,'Ejemplo ilustrativo',null,null]
 ];
 const g=XLSX.utils.aoa_to_sheet(guide);g['!cols']=[{wch:40},{wch:95},...MV21_COLS.slice(2).map(h=>({wch:Math.max(14,h.length+3)}))];XLSX.utils.book_append_sheet(w,g,'Instrucciones');
 XLSX.writeFile(w,'Plantilla_Combustible_MVCI.xlsx');
}
function mv21Guide(mode){
 const box=mvC('div');box.className='mv21-guide';
 if(mode==='Dos reportes GPS'){
  box.append(mvC('strong','Reportes originales del GPS (.xls o .xlsx)'));
  const ul=mvC('ul');
  for(const t of ['Distancias: reporte mensual, con columnas Móvil y Dist. en km.','Recargas: reporte por móvil, con encabezados Fecha y Litros y operaciones con fecha real. No modificar su estructura.','Ambos archivos deben corresponder al mismo período. Los subtotales sin fecha no se suman.','Grúas 13 y 40: el GPS queda como respaldo; completar horas y litros de control manualmente.'])ul.append(mvC('li',t));
  box.append(ul);
 }else{
  box.append(mvC('strong','Formato de la planilla mensual (.xls o .xlsx)'));
  const dl=mvC('dl');for(const [name,desc] of [
    ['Móvil · Litros','Obligatorios. Código existente y litros registrados; no usar símbolos ni texto.'],
    ['Dist. en km · Horas grúa','Km obligatorios para vehículos viales; horas obligatorias para grúas. En la unidad no aplicable: 0 o vacío.'],
    ['Mes · Año','Opcionales. Si se informan, deben coincidir con el período seleccionado.'],
    ['Nro. recargas · Saldo inicial (L) · Saldo final (L)','Opcionales. Los dos saldos permiten medir el consumo real.'],
    ['Importe · Observación','Opcionales. Importe en guaraníes, sólo con respaldo documental.'],
    ['GPS km respaldo · GPS litros respaldo','Opcionales; trazabilidad de grúas.']
  ]){dl.append(mvC('dt',name),mvC('dd',desc));}box.append(dl,mvB('Descargar plantilla Excel',mv21DownloadTemplate));
 }
 box.append(mvC('p',mode==='Dos reportes GPS'?'Verificá que los móviles estén registrados y cuenten con referencia confirmada para los nuevos períodos.':'Una fila por móvil y período. No duplicar registros ni incluir filas de totales. Usá 0 sólo cuando no haya actividad o recargas registradas; no significa consumo real cero. Confirmá las referencias pendientes en Vehículos antes de importar nuevos períodos.'));
 return box;
}
function mv21ImportHelp(root){
 const panel=mvC('section');panel.className='mv21-import-help';
 const copy=mvC('div');copy.append(mvC('strong','Importación de nuevos períodos'),mvC('p','Usá la plantilla mensual o los dos reportes GPS originales. En la planilla mensual, conservá los encabezados de la primera fila. Revisá el período antes de cargar.'));
 const actions=mvC('div');actions.className='mv21-help-actions';actions.append(mvB('Descargar plantilla Excel',mv21DownloadTemplate));
 const details=mvC('details');details.append(mvC('summary','Ver requisitos de importación'),mv21Guide('Planilla mensual consolidada'),mv21Guide('Dos reportes GPS'));
 panel.append(copy,actions,details);root.append(panel);
}
function mv21ParseConsolidated(matrix,period){
 if(!matrix.length)throw Error('La planilla está vacía.');
 const names=matrix[0].map(normalizarClaveTexto);
 const ix=Object.fromEntries(MV21_COLS.map(h=>[h,names.indexOf(normalizarClaveTexto(h))]));
 for(const h of ['Móvil','Litros'])if(ix[h]<0)throw Error('Falta el encabezado "'+h+'" en la primera fila. Descargá la plantilla Excel.');
 for(const h of MV21_COLS){const key=normalizarClaveTexto(h);if(names.filter(n=>n===key).length>1)throw Error('Encabezado duplicado: '+h);}
 const result=[],p0=period.trim(),year=extraerAnioRegistro({mes:p0}),month=normalizarNombreMes(p0);
 for(let i=1;i<matrix.length;i++){
  const row=matrix[i];if(row.every(mv21Blank))continue;
  const v=h=>ix[h]<0?null:row[ix[h]];
  try{
   const f=mvFlota.find(f=>f.id===mv20Id(v('Móvil')));if(!f||f.activo===false)throw Error('Móvil desconocido o inactivo: '+(v('Móvil')??'vacío'));
   if(!mv21Blank(v('Mes'))&&(normalizarNombreMes(v('Mes'))!==month||(/20\d{2}/.test(String(v('Mes')))&&extraerAnioRegistro({mes:v('Mes')})!==year)))throw Error('Mes distinto al período seleccionado.');
   if(!mv21Blank(v('Año'))&&String(v('Año')).trim()!==year)throw Error('Año distinto al período seleccionado.');
   const gr=mv20Grua(f),required=gr?'Horas grúa':'Dist. en km',na=gr?'Dist. en km':'Horas grúa';
   if(ix[required]<0||mv21Blank(v(required)))throw Error('Falta "'+required+'" para '+f.id+'.');
   if(mv21Blank(v('Litros')))throw Error('Faltan los litros registrados.');
   if(!mv21Blank(v(na))&&mv20Input(v(na),na)!==0)throw Error('La columna "'+na+'" no aplica a '+f.id+'; debe ser 0 o quedar vacía.');
   result.push(mv20Payload(f,p0,v('Litros'),gr?0:v('Dist. en km'),gr?v('Horas grúa'):0,v('Importe'),v('Observación')||'Importación mensual',{}, {inicio:v('Saldo inicial (L)'),cierre:v('Saldo final (L)'),n:v('Nro. recargas'),importeConfirmado:!mv21Blank(v('Importe')),gpsKm:v('GPS km respaldo'),gpsL:v('GPS litros respaldo')}));
  }catch(e){throw Error('Fila '+(i+1)+': '+e.message);}
 }
 return result;
}

function mvImport(){
 const d=mvDialog('Importar cierre mensual'),mode=mv20Label(d,'Origen',mvSelect(['Planilla mensual consolidada','Dos reportes GPS'],'Planilla mensual consolidada',()=>toggle())),period=mvField(d,'Período',mvCombPeriodo);
 const one=mvField(d,'Distancias / planilla consolidada',null,'file'),two=mvField(d,'Recargas GPS',null,'file');one.accept=two.accept='.xls,.xlsx';
 const guide=mvC('div');guide.className='mv21-dialog-guide';
 const preview=mvC('div');preview.className='mv20-preview';d.append(guide,preview);
 const toggle=()=>{two.parentNode.hidden=mode.value!=='Dos reportes GPS';guide.replaceChildren(mv21Guide(mode.value));preview.replaceChildren();};toggle();
 one.onchange=two.onchange=period.oninput=()=>preview.replaceChildren();
 const read=async file=>{const w=XLSX.read(await file.arrayBuffer(),{type:'array',cellDates:true});return w.Sheets[w.SheetNames[0]];};
 const build=mvB('Revisar importación',async()=>{try{
  if(!one.files[0]||(!two.files[0]&&mode.value==='Dos reportes GPS'))throw Error('Seleccioná los archivos requeridos.');
  if(!MV20_MONTHS.includes(normalizarNombreMes(period.value.trim()))||! / 20\d{2}$/.test(period.value.trim()))throw Error('Ingresá mes y año válidos.');
  let rows;
  if(mode.value==='Dos reportes GPS'){
   rows=mv20ParseGPS(XLSX.utils.sheet_to_json(await read(one.files[0]),{header:1,defval:null}),XLSX.utils.sheet_to_json(await read(two.files[0]),{header:1,defval:null}),period.value.trim());
  }else{
   rows=mv21ParseConsolidated(XLSX.utils.sheet_to_json(await read(one.files[0]),{header:1,defval:null,blankrows:true}),period.value.trim());
  }
  if(!rows.length)throw Error('No hay registros para importar.');
  const seen=new Set();for(const row of rows){if(seen.has(row.movil)||mv20Duplicado(row))throw Error('Registro duplicado o existente: '+row.movil+' · '+row.mes+'. Editá el existente.');seen.add(row.movil);}
  const reviewedPeriod=period.value.trim();preview.replaceChildren(mvC('h3',rows.length+' registros para '+reviewedPeriod));
  mv20Table(preview,['Móvil','Actividad','Litros','Estado'],rows.map(r=>{const m=calcularMetricasCombustible(r);return[r.movil,mvN(m.actividad)+(m.tipoFlota==='GRUA'?' h':' km'),mvN(m.litros),mv20Badge(m)];}));
  preview.append(mvB('Confirmar importación',()=>mvCombRun(async()=>{for(const r of rows)if(mv20Duplicado(r))throw Error('Registro ya existente: '+r.movil);mvCheck(await supabaseClient.from('combustible').insert(rows));mvCombPeriodo=reviewedPeriod;d.close();})));
 }catch(e){preview.replaceChildren();alert(e.message);}});
 d.insertBefore(build,preview);
}
function mv20Filter(status){mvCombEstado=status;mvCombTab='General';mvCombFiltro='';mvDraw();}
function mv20Cards(root,sum,ms){
 const k=mvC('div');k.className='mv-comb-kpis mv20-kpis';
 for(const [label,value,sub,icon,tone,filter] of [
  ['Distancia recorrida',mvN(sum.km)+' km','Vehículos de carretera','gauge','neutral','Todos'],
  ['Litros registrados',mvN(sum.litrosVial)+' L','Vehículos de carretera','fuel','neutral','Todos'],
  ['Por revisar',sum.sinRecargas+' móviles','Con km y sin recargas','check','warn','Sin recargas viales'],
  ['Horas de grúas',mvN(sum.horas)+' h',mvN(sum.litrosGrua)+' L de control','truck','neutral','Gruas']
 ]){const c=mvC('div');c.dataset.tone=tone;const txt=mvC('div');txt.append(mvC('span',label),mvC('strong',value),mvC('small',sub));c.append(mvIcon(icon),txt);c.tabIndex=0;c.setAttribute('role','button');c.onclick=()=>mv20Filter(filter);c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();c.onclick();}};k.append(c);}root.append(k);
 const note=mvC('p','Las recargas no equivalen al consumo real sin saldo inicial y final. Los móviles sin recargas no se clasifican como eficientes.');note.className='mv20-note';root.append(note);
}
function mv20Analysis(root,rows){
 const ms=rows.map(calcularMetricasCombustible),s=resumirMetricasConjunto(ms);
 mv20Table(root,['Móvil','Actividad','Litros de control','L/h','Referencia','Diferencia'],ms.filter(m=>m.tipoFlota==='GRUA').map(m=>[m.movNum,mvN(m.horas)+' h',m.estado==='SIN REGISTRO'?'—':mvN(m.litros)+' L',mv20Rend(m),mvN(m.permitido)+' L/h',m.desviacionPct===null?'—':mvN(m.desviacionPct)+'%'+(m.medido?'':' (est.)')]),'Control independiente de grúas');
 const groups=new Map();for(const r of registrosCombustible){const key=mv20Period(r);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(calcularMetricasCombustible(r));}
 mv20Table(root,['Mes','Km viales','Litros viales','Horas grúas','Litros grúas','Sin recargas'],[...groups.entries()].sort((a,b)=>mv20Key({mes:b[0]}).localeCompare(mv20Key({mes:a[0]}))).map(([p,arr])=>{const q=resumirMetricasConjunto(arr);return[p,mvN(q.km),mvN(q.litrosVial),mvN(q.horas),mvN(q.litrosGrua),q.sinRecargas];}),'Evolución mensual');
 const valid=ms.filter(m=>m.evaluable);mv20Table(root,['Móvil','Consumo medido','Permitido','Desvío','Estado'],valid.map(m=>[m.movNum,mvN(m.consumo)+' L',mvN(m.litrosPermitidos)+' L',mvN(m.litrosDesvio)+' L',mv20Badge(m)]),'Consumo medido vs. referencia');
 const note=mvC('p',valid.length?s.enRango+' de '+s.evaluables+' mediciones evaluables.':'No hay mediciones de consumo real con ambos saldos de tanque.');note.className='mv20-note';root.append(note);
}
function mvDraw(){
 const root=document.getElementById('mvCombNuevo');if(!root)return;root.replaceChildren();
 if(!esAdmin()){root.append(mvC('p','Acceso restringido según los permisos actuales de Supabase.'));return;}
 if(mvCombLoadError){root.append(mvC('p',mvCombLoadError));return;}
 const header=mvC('header');header.className='mv-c-header';const title=mvC('div');title.className='mv-c-title';
 const txt=mvC('div');txt.append(mvC('h2','Combustibles'),mvC('small','Control mensual de vehículos y equipos'));title.append(mvIcon('fuel'),txt);header.append(title);
 const periods=[...new Set([mvCombPeriodo,...Array.from({length:12},(_,i)=>MV20_MONTHS[i]+' 2026'),...registrosCombustible.map(mv20Period)])].filter(Boolean).sort((a,b)=>mv20Key({mes:b}).localeCompare(mv20Key({mes:a})));
 header.append(mvSelect(periods,mvCombPeriodo,v=>{mvCombPeriodo=v;mvCombEstado='Todos';mvDraw();}));root.append(header);
 const tools=mvC('div');tools.className='mv-comb-tools mv17-nav';for(const t of ['General','Análisis','Registros','Vehículos']){const b=mvB(t,()=>{mvCombTab=t;mvCombEstado='Todos';mvDraw();});b.prepend(mvIcon(({General:'grid',Registros:'list',Vehículos:'truck',Análisis:'chart'})[t]));b.setAttribute('aria-pressed',String(t===mvCombTab));tools.append(b);}root.append(tools);
 const rows=registrosCombustible.filter(r=>mv20Period(r)===mvCombPeriodo),ms=rows.map(calcularMetricasCombustible),sum=resumirMetricasConjunto(ms);
 if(mvCombTab==='Análisis'){mv20Analysis(root,rows);return;}
 if(mvCombTab==='General')mv20Cards(root,sum,ms);
 const actions=mvC('div');actions.className='mv-comb-tools mv20-actions';
 const search=mvC('input');search.placeholder='Buscar móvil o descripción…';search.setAttribute('aria-label','Buscar móvil');search.value=mvCombFiltro;search.oninput=()=>{mvCombFiltro=search.value;const pos=search.selectionStart;mvDraw();const next=root.querySelector('input');if(next){next.focus();next.setSelectionRange(pos,pos);}};actions.append(search);
 if(mvCombTab!=='Vehículos'){actions.append(mvSelect(['Todos','Sin recargas viales','REVISAR','ESTIMADO','EXCEDIDO','EN RANGO','SIN ACTIVIDAD','SIN REGISTRO','Gruas'],mvCombEstado,v=>{mvCombEstado=v;mvDraw();}),mvB('Exportar período',()=>mvExport(rows)));}
 if(mvCombTab==='Registros')actions.append(mvB('Nuevo registro',()=>mvEdit()),mvB('Importar Excel',mvImport));
 if(mvCombTab==='Vehículos')actions.append(mvB('Nuevo vehículo',()=>mvMasterEdit()));
 root.append(actions);
 if(mvCombTab==='Registros')mv21ImportHelp(root);
 const map=new Map(rows.map(r=>[mv20Id(r.movil),r])),flota=[...mvFlota];for(const r of rows){if(!flota.some(f=>f.id===mv20Id(r.movil)))flota.push({id:mv20Id(r.movil),descripcion:r.descripcion,unidad:mv20Grua(r)?'h':'km',permitido:r.permitido,activo:null});}
 const filtered=flota.sort((a,b)=>a.id.localeCompare(b.id,undefined,{numeric:true})).filter(f=>(f.id+' '+f.descripcion).toLowerCase().includes(mvCombFiltro.toLowerCase()));
 if(mvCombTab==='Vehículos'){
  mv20Table(root,['Móvil','Descripción','Referencia','Situación','Acciones'],filtered.map(f=>[mvB(f.id,()=>mvHistory(f)),f.descripcion,mv20RefLabel(f),f.activo===true?'Activo':f.activo===false?'Inactivo':'Por confirmar',mvB('Editar',()=>mvMasterEdit(f))]),'Maestro de vehículos');return;
 }
 const list=[];
 for(const f of filtered){
  const r=map.get(f.id),m=r&&calcularMetricasCombustible(r),estado=m?.estado||'SIN REGISTRO';
  if(mvCombTab==='Registros'&&!r||!r&&f.activo===false)continue;
  if(mvCombEstado!=='Todos'&&(mvCombEstado==='Gruas'?!mv20Grua(f):mvCombEstado==='Sin recargas viales'?!(m&&m.tipoFlota==='VIAL'&&m.km>0&&m.litros===0&&!m.medido):mvCombEstado!==estado))continue;
  const act=mvC('div');act.className='mv20-row-actions';act.append(mvIconButton('eye','Ver ficha',()=>mvHistory(f)));
  if(r)act.append(mvIconButton('edit','Editar registro',()=>mvEdit(r)));
  if(r&&mvCombTab==='Registros')act.append(mvB('Eliminar',()=>{if(confirm('Eliminar '+f.id+' · '+mv20Period(r)+'?'))mvCombRun(async()=>{mvCheck(await supabaseClient.from('combustible').delete().eq('id',r.id).select('id').single());});}));
  list.push([mvB(f.id,()=>mvHistory(f)),f.descripcion,m?mvN(m.actividad)+(m.tipoFlota==='GRUA'?' h':' km'):'—',m&&m.estado!=='SIN REGISTRO'?mvN(m.litros):'—',mv20Rend(m),m&&m.rendKmL!==null?mvN(m.rendKmL):'—',mv20Badge(m),act]);
 }
 mv20Table(root,['Móvil','Descripción','Actividad','Litros','Rendimiento','km/L','Registro','Acciones'],list,'Resumen por móvil · '+mvCombPeriodo);
}
window.renderCombustible=async()=>{if(typeof window.mv22RefreshHome==='function')window.mv22RefreshHome();if(!esAdmin()){mvDraw();return;}try{await mvCombMaster();mvDraw();}catch(e){const root=document.getElementById('mvCombNuevo');if(root)root.textContent='No se pudo cargar el maestro: '+e.message;}};
