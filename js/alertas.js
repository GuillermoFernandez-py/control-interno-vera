/* Alertas de solo lectura. No realiza operaciones de escritura. */
let mv6Generation=0, mv6Ready={}, mv6Loading=false;
function mv6Reset(){const n=document.getElementById('mvInvAlertas');if(n){n.mvToken=null;n.textContent='';}mv6Generation++;mv6Ready={};mv6Loading=false;for(const id of ['mv6List','mv6Summary','mv6Status'])document.getElementById(id).textContent='';document.getElementById('mv6Count').textContent='—';}
function mv6Start(){if(!tieneAccesoTotal())return null;mv6Ready={};mv6Loading=true;const token=++mv6Generation;renderAlertasAuditoria();return token;}
function mv6Mark(token,key,ok){if(token===mv6Generation)mv6Ready[key]=ok;}
function mv6Finish(token){if(token!==mv6Generation)return;mv6Loading=false;renderAlertasAuditoria();}
function mv6Build(inv,rem,comb,desc,ready){
 const rows=[];const add=(module,priority,title,count,note,target)=>{if(count>0)rows.push({module,priority,title,count,note,target});};
 const missing=i=>i.cantidadFisica==null||String(i.cantidadFisica).trim()==='';
 const valid=i=>!missing(i)&&Number.isFinite(Number(i.cantidadFisica))&&Number.isFinite(Number(i.stockF9||0));
 if(ready.inventario){add('Inventarios','Alta','Faltantes registrados',inv.filter(i=>valid(i)&&Number(i.cantidadFisica)<Number(i.stockF9||0)).length,'Diferencia negativa; verificar conteo físico.','inventario');add('Inventarios','Media','Sobrantes registrados',inv.filter(i=>valid(i)&&Number(i.cantidadFisica)>Number(i.stockF9||0)).length,'Diferencia positiva respecto al stock F9.','inventario');add('Inventarios','Media','Sin cantidad registrada',inv.filter(missing).length,'Un cero registrado no acredita conteo físico.','inventario');}
 if(ready.remisiones){const pending=rem.filter(r=>!r.devuelta_firmada);add('Remisiones','Alta','Remisiones atrasadas',pending.filter(r=>calcularDiasTranscurridos(r.fecha)>5).length,'Pendientes de firma con más de 5 días.','remisiones');add('Remisiones','Alta','Responsable sin especificar',pending.filter(r=>!String(r.observacion||'').trim()||String(r.observacion).trim().toUpperCase()==='SIN ESPECIFICAR').length,'Pendientes sin responsable declarado en observación.','remisiones');}
 if(ready.combustible){const ms=comb.map(calcularMetricasCombustible),exc=ms.filter(m=>m.estado==='EXCEDIDO'),sin=ms.filter(m=>m.estado==='REVISAR');add('Combustibles','Media','Consumo medido sobre referencia',exc.length,'Solo mediciones con saldo inicial y final; revisar la causa.','combustible');add('Combustibles','Media','Registros por revisar',sin.length,'Distancia sin recargas, actividad sin litros o saldos incompletos; no implica exceso de consumo.','combustible');}
 if(ready.descuentos){const pending=desc.filter(d=>d.estado==='PENDIENTE');const gs=pending.reduce((s,d)=>s+(Number(d.cantidad)||0)*(Number(d.precio_un)||0),0);add('Descuentos','Media','Casos pendientes de recupero',pending.length,'Importe original: Gs. '+Math.round(gs).toLocaleString('es-PY')+'.','descuentos');add('Descuentos','Media','Casos en cuotas',desc.filter(d=>d.estado==='EN CUOTAS').length,'Revisar seguimiento; saldo real no disponible.','descuentos');}
 return rows.sort((a,b)=>Number(b.priority==='Alta')-Number(a.priority==='Alta'));
}
function renderAlertasAuditoria(){
 const list=document.getElementById('mv6List'),summary=document.getElementById('mv6Summary'),status=document.getElementById('mv6Status'),count=document.getElementById('mv6Count');
 if(!tieneAccesoTotal()){list.replaceChildren();summary.replaceChildren();status.textContent='';count.textContent='—';return;}
 list.replaceChildren();summary.replaceChildren();
 if(mv6Loading){status.textContent='Actualizando datos…';count.textContent='—';return;}
 window.mvActualizarIndicadores?.("mvInvAlertas");
 const complete=['inventario','remisiones','combustible','descuentos'].every(k=>mv6Ready[k]);
 const rows=mv6Build(inventario,remisiones,registrosCombustible,descuentos,mv6Ready);count.textContent=complete?String(rows.length):'—';status.textContent=complete?'Datos disponibles de la última carga':'Carga incompleta o no realizada; resultados parciales.';
 const card=(parent,label,value,priority)=>{const el=document.createElement('article');el.className='mv6-card';el.dataset.priority=priority;const title=document.createElement('div');title.textContent=label;const num=document.createElement('strong');num.textContent=value;el.append(title,num);parent.append(el);return el;};
 for(const [label,value,priority] of [['Tipos de alertas',rows.length,''],['Prioridad alta',rows.filter(r=>r.priority==='Alta').length,'Alta'],['Prioridad media',rows.filter(r=>r.priority==='Media').length,'Media']])card(summary,label,complete?value:value+' (parcial)',priority);
 const filter=document.getElementById('mv6Filter').value;const shown=rows.filter(r=>filter==='Todas'||r.priority===filter||r.module===filter);
 for(const r of shown){const el=card(list,r.module+' · '+r.priority,r.count,r.priority);const title=document.createElement('h3');title.textContent=r.title;title.className='font-bold';const note=document.createElement('p');note.textContent=r.note;const btn=document.createElement('button');btn.type='button';btn.textContent='Abrir módulo';btn.onclick=()=>{if(tieneAccesoTotal())cambiarModulo(r.target);};el.append(title,note,btn);}
 if(!shown.length)list.textContent=complete?'No hay alertas para este filtro.':'No hay alertas disponibles para este filtro; verificar carga.';
}
