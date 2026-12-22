window.renderResumenGerencial = () => {
  if (!tieneAccesoTotal()) return;
  const mesGer = document.getElementById("filtroMesGerencia").value;

  const totalItems = inventario.length;
  const contados = inventario.filter(i => i.cantidadFisica !== "" && i.cantidadFisica !== null && i.cantidadFisica !== undefined);
  const sinDiferencia = contados.filter(i => Number(i.cantidadFisica) === Number(i.stockF9 || 0));
  const conDiferencia = contados.length - sinDiferencia.length;

  const exactitudPct = contados.length > 0 ? ((sinDiferencia.length / contados.length) * 100).toFixed(1) : null;
  const avancePct = totalItems > 0 ? ((contados.length / totalItems) * 100).toFixed(1) : null;

  document.getElementById("gerExactitud").textContent = exactitudPct === null ? "—" : exactitudPct + "%";
  document.getElementById("gerExactitudSub").textContent = `${conDiferencia} ítems con diferencia sobre ${contados.length} registrados`;
  document.getElementById("gerAvanceConteo").textContent = avancePct === null ? "—" : avancePct + "%";
  document.getElementById("gerAvanceSub").textContent = `${contados.length} de ${totalItems} ítems totales`;

  const remMes = mesGer ? remisiones.filter(r => String(r.fecha || "").startsWith(mesGer)) : remisiones;
  const pendGlobal = remisiones.filter(r => !r.devuelta_firmada);
  const atrasadas5d = pendGlobal.filter(r => calcularDiasTranscurridos(r.fecha) > 5);

  document.getElementById("gerTotalRemMes").textContent = remMes.length;
  document.getElementById("gerRemAtrasadas").textContent = atrasadas5d.length;
  document.getElementById("gerRemPendGlobal").textContent = `${pendGlobal.length} pendientes de firma en total`;

  document.getElementById("tablaGerenciaSectores").innerHTML = ["LOGISTICA", "MANTENIMIENTO", "DEPOSITO"].map(sec => {
    const lista = remMes.filter(r => r.sector === sec);
    const dev = lista.filter(r => r.devuelta_firmada).length;
    const pend = lista.length - dev;
    const pct = lista.length > 0 ? Math.round((dev / lista.length) * 100) : null;
    return `
      <tr>
        <td class="py-2.5 px-3 font-bold text-slate-800">${NOMBRES_SECTOR[sec]}</td>
        <td class="py-2.5 px-3 text-center font-semibold">${lista.length}</td>
        <td class="py-2.5 px-3 text-center text-emerald-700 font-bold">${dev}</td>
        <td class="py-2.5 px-3 text-center text-amber-600 font-bold">${pend}</td>
        <td class="py-2.5 px-3 text-right font-extrabold text-[#04218a]">${pct === null ? "Sin datos" : pct + "%"}</td>
      </tr>`;
  }).join("");

  const conteoPersonas = {};
  pendGlobal.forEach(r => {
    const nombre = String(r.observacion || "").trim() || "SIN ESPECIFICAR";
    const clave = `${nombre}|||${r.sector}`;
    conteoPersonas[clave] = (conteoPersonas[clave] || 0) + 1;
  });

  const ranking = Object.entries(conteoPersonas)
    .map(([k, count]) => {
      const [persona, sec] = k.split("|||");
      return { persona, sector: NOMBRES_SECTOR[sec] || sec, count };
    })
    .sort((a, b) => b.count - a.count);

  const tbodyRank = document.getElementById("tablaGerenciaRanking");
  if (ranking.length === 0) {
    tbodyRank.innerHTML = `<tr><td colspan="3" class="py-4 text-center text-xs text-emerald-700 font-semibold">✅ No hay remisiones pendientes de devolución.</td></tr>`;
  } else {
    tbodyRank.innerHTML = ranking.map(item => `
      <tr>
        <td class="py-2 px-3 font-medium text-slate-800">${mv5Escape(item.persona)}</td>
        <td class="py-2 px-3 text-center text-xs text-slate-600">${mv5Escape(item.sector)}</td>
        <td class="py-2 px-3 text-center font-bold text-red-600">${item.count}</td>
      </tr>`).join("");
  }
  mv5Render(mesGer, totalItems, contados.length, conDiferencia);
  window.mvActualizarIndicadores?.("mvInvGerencia",mesGer);
};

window.descargarBackupCompleto = async () => {
  if (!tieneAccesoTotal()) return alert('Acceso restringido.');
  const boton = document.getElementById('btnRespaldoTotal');
  if (boton?.disabled) return;
  const texto = boton?.textContent;
  if (boton) { boton.disabled = true; boton.textContent = 'Generando respaldo…'; }
  const inicio = new Date();
  const admin = esAdmin(), responsable = usuarioActual, rol = rolActual;
  const tablas = [
    ['inv_depositos','Depositos','id,tipo,nombre,sector,activo'],
    ['inv_conteos','Conteos','id,deposito_id,fecha,tipo,estado,evidencia,creado_por'],
    ['inv_detalles','Detalle_Conteos','id,conteo_id,codigo,descripcion,um,unidades,stock_f9,fisico,estado,descuento_id,observacion'],
    ['inventario','Inventario','id,codigo,descripcion,um,unidades,stock_f9,cantidad_fisica,ubicacion,actualizado_por,updated_at'],
    ['movimientos','Kardex_Movimientos','id,timestamp,fecha,tipo,codigo,descripcion,cantidad,saldo,motivo,responsable'],
    ['remisiones','Remisiones','id,sector,item,nro_remision,nro_reg,fecha,cant_arch,observacion,devuelta_firmada,confirmado_por,cargado_por,created_at,pdf_url'],
    ['flota_moviles','Maestro_Flota','id,descripcion,unidad,permitido,activo'],
    ['combustible','Combustible_Flota','id,movil,mes,distancia_km,combustible_l,promedio_permitido,importe_gs,cargado_por,created_at,descripcion,litros,permitido,horas_grua,unidad_medicion,observacion,ci_saldo_inicio_l,ci_saldo_cierre_l,ci_recargas_n,ci_importe_verificado,ci_gps_km,ci_gps_litros,ci_v20_excluido'],
    ['descuentos','Descuentos','id,fecha,nombre,sector,codigo,articulo,motivo,cantidad,precio_un,cuotas,mes_descuento,estado,respaldo,observacion,cargado_por,created_at'],
    ['perfiles','Perfiles','id,usuario,rol,sector'],
    ['bitacora_auditoria','Bitacora','id,fecha_hora,esquema,tabla,registro_id,operacion,usuario_id,usuario,rol,sector,datos_anteriores,datos_nuevos,campos_modificados,origen']
  ];
  try {
    const {data: auth, error: authError} = await supabaseClient.auth.getUser();
    if (authError || !auth?.user) throw new Error('Sesión no válida.');
    const uid = auth.user.id;
    const comprobarSesion = async () => {
      const {data, error} = await supabaseClient.auth.getUser();
      if (error || data?.user?.id !== uid || rolActual !== rol || usuarioActual !== responsable || !tieneAccesoTotal()) throw new Error('La sesión cambió durante el respaldo.');
    };
    const wb = XLSX.utils.book_new();
    const control = [['Tabla','Hoja','Registros visibles','Estado']];
    const hojas = [];
    for (const [tabla, hoja, campos] of tablas) {
      if (!admin && ['perfiles','bitacora_auditoria'].includes(tabla)) {
        control.push([tabla,hoja,null,'NO AUTORIZADO']); continue;
      }
      const columnas = campos.split(',');
      const filas = []; const ids = new Set();
      let esperado = null;
      while (true) {
        const desde = filas.length;
        const {data,error,count} = await supabaseClient.from(tabla).select(campos,{count:'exact'}).order('id',{ascending:true}).range(desde,desde+499);
        if (error) throw new Error(tabla + ': ' + error.message);
        if (!Array.isArray(data) || !Number.isInteger(count)) throw new Error(tabla + ': respuesta incompleta');
        if (esperado === null) esperado = count;
        if (count !== esperado) throw new Error(tabla + ': cambió la cantidad durante la exportación; reintente.');
        for (const fila of data) {
          if (fila.id == null || ids.has(String(fila.id))) throw new Error(tabla + ': identificador ausente o repetido');
          ids.add(String(fila.id)); filas.push(fila);
        }
        if (filas.length === esperado) break;
        if (!data.length || filas.length > esperado) throw new Error(tabla + ': cantidad inconsistente');
      }
      const valores = filas.map(f => columnas.map(c => {
        const v = f[c];
        if (v == null) return null;
        if (typeof v === 'number' && Number.isInteger(v) && !Number.isSafeInteger(v)) throw new Error(tabla + ': número fuera de precisión segura');
        const valor = typeof v === 'object' ? JSON.stringify(v) : (c === 'id' || c === 'timestamp') ? String(v) : v;
        if (typeof valor === 'string' && valor.length > 32767) throw new Error(tabla + ': texto excede el límite de Excel');
        return valor;
      }));
      if (filas.length > 1048575) throw new Error(tabla + ': excede el límite de filas de Excel');
      hojas.push([hoja,XLSX.utils.aoa_to_sheet([columnas,...valores])]);
      control.push([tabla,hoja,filas.length,'EXPORTADO (visible por RLS)']);
    }
    await comprobarSesion();
    const local = d => new Intl.DateTimeFormat('es-PY',{timeZone:'America/Asuncion',dateStyle:'short',timeStyle:'medium'}).format(d);
    const fecha = new Intl.DateTimeFormat('en-CA',{timeZone:'America/Asuncion',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(inicio);
    const parte = t => fecha.find(p=>p.type===t).value;
    const resumen = [['RESPALDO OPERATIVO - CONTROL INTERNO'],['Inicio Paraguay',local(inicio)],['Fin Paraguay',local(new Date())],['Usuario',responsable],['Rol',rol],['Total registros exportados',control.slice(1).reduce((s,r)=>s+(r[2]||0),0)],['Alcance','Datos visibles por RLS; no es una copia técnica ni una instantánea transaccional.'],['PDF','Solo referencias; no archivos.'],['Fechas de datos','Formato original de Supabase.'],[],...control];
    XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(resumen),'Control_Respaldo');
    for (const [nombre,ws] of hojas) XLSX.utils.book_append_sheet(wb,ws,nombre);
    XLSX.writeFile(wb,`RESPALDO_${admin?'ADMIN':'OPERATIVO'}_ControlInterno_MV_${parte('year')}-${parte('month')}-${parte('day')}.xlsx`);
  } catch (e) {
    alert('No se generó el respaldo: ' + (e?.message || String(e)));
  } finally {
    if (boton) { boton.disabled = false; boton.textContent = texto; }
  }
};

function mv5Escape(v) { return String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function mv5Render(periodo, total, registrados, diferencias) {
  const set = (id,v) => { const el=document.getElementById(id); if(el) el.textContent=v; };
  const fmt = v => Number(v).toLocaleString("es-PY",{maximumFractionDigits:2});
  const gs = v => "Gs. " + fmt(Math.round(v));
  const bar = document.getElementById("mv5InvBar");
  const grupos = [[registrados-diferencias,"#078747"],[diferencias,"#d97706"],[total-registrados,"#94a3b8"]];
  bar.innerHTML=grupos.map(([n,c])=>`<span style="width:${total?n/total*100:0}%;background:${c}"></span>`).join("");
  const nota=`${registrados-diferencias} sin diferencia · ${diferencias} con diferencia · ${total-registrados} sin cantidad. Un cero registrado no acredita conteo físico.`;
  bar.setAttribute("aria-label",nota); set("mv5InvNote",nota);
  const ds=descuentos.filter(d=>(!periodo||String(d.fecha||"").startsWith(periodo))&&d.estado!=="ANULADO");
  document.getElementById("mv5Desc").innerHTML=[["Casos no anulados",ds.length],["Pendientes",gs(ds.filter(d=>d.estado==="PENDIENTE").reduce((s,d)=>s+(Number(d.cantidad)||0)*(Number(d.precio_un)||0),0))],["En cuotas (original)",gs(ds.filter(d=>d.estado==="EN CUOTAS").reduce((s,d)=>s+(Number(d.cantidad)||0)*(Number(d.precio_un)||0),0))],["Descontados",gs(ds.filter(d=>d.estado==="DESCONTADO").reduce((s,d)=>s+(Number(d.cantidad)||0)*(Number(d.precio_un)||0),0))]].map(([k,v])=>`<div class="mv-kpi-card"><span>${k}</span><strong>${v}</strong></div>`).join("");
  const [anio,mes]=periodo.split("-");
  const ms=registrosCombustible.map(calcularMetricasCombustible).filter(m=>!periodo||(String(m.anio)===anio&&m.mes===normalizarNombreMes(mes)));
  const r=resumirMetricasConjunto(ms);
  set("gerCombPeriodoBadge",periodo||"Todo el historial");
  set("gerCombEficiencia",r.evaluables?fmt(r.cumplimientoPct)+"%":"—");set("gerCombEficienciaSub",`${r.enRango} de ${r.evaluables} evaluables · ${ms.length-r.evaluables} no evaluables`);
  set("gerCombGasto",r.costosVerificados?gs(r.gasto):"—");set("gerCombLitros",fmt(r.litrosVial)+" L viales · "+r.costosVerificados+" importes verificados");set("gerCombImpacto",r.impactosEvaluables?gs(r.impactoNetoGs):"—");set("gerCombBalanceL",r.evaluables?fmt(r.litrosDesv)+" L de desvío medido":"Sin saldos de tanque evaluables");
  const imp=document.getElementById("gerCombImpacto");imp.classList.remove("text-red-600","text-emerald-700","text-slate-600");imp.classList.add(r.impactoNetoGs>0?"text-red-600":r.impactoNetoGs<0?"text-emerald-700":"text-slate-600");
  const mov=new Map();for(const m of ms){const a=mov.get(m.movNum)||{id:m.movNum,desc:m.desc,neto:0};a.neto+=m.impactoGs;mov.set(m.movNum,a);}
  const peor=[...mov.values()].filter(m=>m.neto>0).sort((a,b)=>b.neto-a.neto);const mejor=[...mov.values()].filter(m=>m.neto<0).sort((a,b)=>a.neto-b.neto);
  set("gerCombPeorMovil",peor.length?peor[0].id:"—");set("gerCombPeorDetalle",peor.length?gs(peor[0].neto):r.impactosEvaluables?"Sin desvío neto positivo":"Sin impacto económico evaluable");
  for(const [id,lista] of [["gerRankingCombMejor",mejor],["gerRankingCombPeor",peor]]) document.getElementById(id).innerHTML=lista.slice(0,5).map(m=>`<div class="flex justify-between gap-2"><span>${mv5Escape(m.id)} · ${mv5Escape(m.desc)}</span><strong>${gs(Math.abs(m.neto))}</strong></div>`).join("")||"Sin registros aplicables";
  const max=Math.max(r.sobrecostoGs,r.ahorroGs,1);document.getElementById("mv5CombBars").innerHTML=!r.impactosEvaluables?"Sin consumo medido con costo verificado.":[["Exceso estimado",r.sobrecostoGs,"#b91c1c"],["Ahorro estimado",r.ahorroGs,"#078747"]].map(([k,v,c])=>`<div class="flex justify-between text-xs"><span>${k}</span><strong>${gs(v)}</strong></div><div class="mv5-bar"><span style="width:${v/max*100}%;background:${c}"></span></div>`).join("");
}
