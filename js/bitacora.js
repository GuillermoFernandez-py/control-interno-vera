(() => {
  const $ = id => document.getElementById(id);
  const size = 50;
  let page = 0, rows = [], total = 0, token = 0, filters = {};
  const dateFmt = new Intl.DateTimeFormat('es-PY', {timeZone:'America/Asuncion',dateStyle:'short',timeStyle:'medium'});
  const ids = ['bitDesde','bitHasta','bitTabla','bitOp','bitUsuario','bitRegistro'];
  function clear() {
    rows=[]; total=0; $('bitRows').replaceChildren(); $('bitKpi').replaceChildren();
    $('bitDetalle').classList.add('hidden'); ['bitOld','bitNew','bitMeta','bitPagina'].forEach(id=>$(id).textContent='');
    ['bitPrev','bitNext','bitExport'].forEach(id=>$(id).disabled=true);
  }
  window.bitacoraReset = () => {token++; page=0; filters={}; clear(); $('bitEstado').textContent=''; ids.forEach(id=>$(id).value='');};
  function active(){return esAdmin() && !$('modulo-bitacora').classList.contains('hidden');}
  function detail(r){if(!active())return; $('bitMeta').textContent=`ID bitácora: ${r.id} · Origen: ${r.origen} · UUID: ${r.usuario_id ?? '—'}`; $('bitOld').textContent=JSON.stringify(r.datos_anteriores,null,2); $('bitNew').textContent=JSON.stringify(r.datos_nuevos,null,2); $('bitDetalle').classList.remove('hidden'); $('bitDetalle').scrollIntoView({block:'nearest'});}
  function render(){
    for(const [label,value] of [['Total filtrado',total],['Creaciones en página',rows.filter(r=>r.operacion==='INSERT').length],['Modificaciones en página',rows.filter(r=>r.operacion==='UPDATE').length],['Eliminaciones en página',rows.filter(r=>r.operacion==='DELETE').length]]){
      const card=document.createElement('div');card.className='mv-kpi-card';const s=document.createElement('span');s.textContent=label;const v=document.createElement('strong');v.textContent=value;card.append(s,v);$('bitKpi').append(card);
    }
    for(const r of rows){const tr=document.createElement('tr'); for(const v of [dateFmt.format(new Date(r.fecha_hora)),r.tabla,r.operacion,r.registro_id,r.usuario??'Sin usuario',`${r.rol??'—'} / ${r.sector??'—'}`,(r.campos_modificados??[]).join(', ')||'—']){const td=document.createElement('td');td.className='p-3 break-all';td.textContent=v;tr.append(td);}const td=document.createElement('td');td.className='p-3';const b=document.createElement('button');b.type='button';b.className='border px-3 py-1';b.textContent='Ver';b.onclick=()=>detail(r);td.append(b);tr.append(td);$('bitRows').append(tr);}
    $('bitPagina').textContent=`Página ${page+1} de ${Math.max(1,Math.ceil(total/size))}`; $('bitPrev').disabled=page===0; $('bitNext').disabled=(page+1)*size>=total; $('bitExport').disabled=!rows.length;
    $('bitEstado').textContent=total?`${rows.length} registros en esta página.`:'No hay registros visibles para los filtros y permisos actuales.';
  }
  async function load(){if(!active())return;const t=++token;clear();$('bitEstado').textContent='Consultando…';try{
    let q=supabaseClient.from('bitacora_auditoria').select('id,fecha_hora,tabla,operacion,registro_id,usuario,usuario_id,rol,sector,origen,campos_modificados,datos_anteriores,datos_nuevos',{count:'exact'});
    if(filters.bitDesde)q=q.gte('fecha_hora',filters.bitDesde+'T00:00:00-03:00');
    if(filters.bitHasta){const d=new Date(filters.bitHasta+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+1);q=q.lt('fecha_hora',d.toISOString().slice(0,10)+'T00:00:00-03:00');}
    for(const [id,col] of [['bitTabla','tabla'],['bitOp','operacion'],['bitUsuario','usuario'],['bitRegistro','registro_id']])if(filters[id])q=q.eq(col,filters[id]);
    const {data,error,count}=await q.order('fecha_hora',{ascending:false}).order('id',{ascending:false}).range(page*size,(page+1)*size-1);
    if(t!==token||!active())return;if(error)throw error;rows=data??[];total=count??0;render();
  }catch(e){if(t===token&&active())$('bitEstado').textContent='No se pudo consultar la bitácora: '+(e.message??'Error desconocido');}}
  window.cargarBitacora=()=>{page=0;filters=Object.fromEntries(ids.map(id=>[id,$(id).value.trim()]));if(filters.bitDesde&&filters.bitHasta&&filters.bitDesde>filters.bitHasta){token++;clear();$('bitEstado').textContent='El rango de fechas no es válido.';return;}return load();};
  $('bitForm').onsubmit=e=>{e.preventDefault();cargarBitacora();};$('bitLimpiar').onclick=()=>{bitacoraReset();cargarBitacora();};$('bitPrev').onclick=()=>{if(page>0){page--;load();}};$('bitNext').onclick=()=>{if((page+1)*size<total){page++;load();}};$('bitCerrar').onclick=()=>{$('bitDetalle').classList.add('hidden');};
  $('bitExport').onclick=()=>{if(!active()||!rows.length)return;const data=rows.map(r=>Object.fromEntries(Object.entries(r).map(([k,v])=>[k,v===null?'':typeof v==='object'?JSON.stringify(v):String(v)])));const ws=XLSX.utils.json_to_sheet(data);const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'Bitácora');XLSX.writeFile(wb,'Bitacora_pagina_'+(page+1)+'.xlsx');};
})();
