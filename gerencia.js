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
};

window.descargarBackupCompleto = () => {
  if (!tieneAccesoTotal()) return;
  const wb = XLSX.utils.book_new();

  const wsInv = XLSX.utils.json_to_sheet(inventario.map(i => {
    const tieneFisico = i.cantidadFisica !== "" && i.cantidadFisica !== null && i.cantidadFisica !== undefined;
    return {
      "Codigo": i.codigo,
      "Descripción de Producto": i.descripcion,
      "UM": i.um,
      "Unidades": i.unidades,
      "Stock F9": i.stockF9,
      "Diferencia": tieneFisico ? (Number(i.cantidadFisica) - Number(i.stockF9 || 0)) : "",
      "Cantidad Fisica": tieneFisico ? i.cantidadFisica : "",
      "Ubicación": i.ubicacion || ""
    };
  }));
  XLSX.utils.book_append_sheet(wb, wsInv, "Inventario");

  const wsKar = XLSX.utils.json_to_sheet(movimientos.map(m => ({
    "Fecha": m.fecha, "Tipo": m.tipo, "Codigo": m.codigo, "Descripcion": m.descripcion,
    "Cantidad": m.cantidad, "Saldo": m.saldo, "Motivo": m.motivo || "", "Responsable": m.responsable || ""
  })));
  XLSX.utils.book_append_sheet(wb, wsKar, "Kardex_Movimientos");

  ["LOGISTICA", "MANTENIMIENTO", "DEPOSITO"].forEach(sec => {
    const listaSec = remisiones.filter(r => r.sector === sec).map(r => ({
      "ITEM": r.item, "Nº REMISION": r.nro_remision, "Nº REG.": r.nro_reg || "", "FECHA": formatearFechaPY(r.fecha),
      "CANT. REM. ARCH.": r.cant_arch ?? 0, "OBSERVACION": r.observacion || "",
      "ESTADO FIRMA": r.devuelta_firmada ? `DEVUELTA (${r.confirmado_por || 'OK'})` : "PENDIENTE", "CARGADO POR": r.cargado_por || ""
    }));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(listaSec), "Rem_" + NOMBRES_SECTOR[sec]);
  });

  const wsComb = XLSX.utils.json_to_sheet(registrosCombustible.map(r => {
    const m = calcularMetricasCombustible(r);
    return {
      "Móvil N°": m.movNum, "Vehículo / Chapa": m.desc, "Mes": r.mes, "Distancia (km)": m.km,
      "Combustible (L)": Number(m.litros.toFixed(3)), "Rendimiento Real": Number(m.rendReal.toFixed(2)),
      "Permitido": m.permitido, "Litros Desvio": Number(m.litrosDesvio.toFixed(3)), "Estado": m.estado,
      "Importe Total (Gs.)": Math.round(m.importe), "Impacto Desvio (Gs.)": Math.round(m.impactoGs)
    };
  }));
  XLSX.utils.book_append_sheet(wb, wsComb, "Combustible_Flota");

  XLSX.writeFile(wb, `RESPALDO_TOTAL_ControlInterno_MV_${new Date().toISOString().slice(0, 10)}.xlsx`);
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
  set("gerCombGasto",gs(r.gasto));set("gerCombLitros",fmt(r.litros)+" L · "+ms.length+" registros");set("gerCombImpacto",gs(r.impactoNetoGs));set("gerCombBalanceL",fmt(r.litrosDesv)+" L de desvío estimado");
  const imp=document.getElementById("gerCombImpacto");imp.classList.remove("text-red-600","text-emerald-700","text-slate-600");imp.classList.add(r.impactoNetoGs>0?"text-red-600":r.impactoNetoGs<0?"text-emerald-700":"text-slate-600");
  const mov=new Map();for(const m of ms){const a=mov.get(m.movNum)||{id:m.movNum,desc:m.desc,neto:0};a.neto+=m.impactoGs;mov.set(m.movNum,a);}
  const peor=[...mov.values()].filter(m=>m.neto>0).sort((a,b)=>b.neto-a.neto);const mejor=[...mov.values()].filter(m=>m.neto<0).sort((a,b)=>a.neto-b.neto);
  set("gerCombPeorMovil",peor.length?peor[0].id:"—");set("gerCombPeorDetalle",peor.length?gs(peor[0].neto):ms.length?"Sin desvío neto positivo":"Sin registros del período");
  for(const [id,lista] of [["gerRankingCombMejor",mejor],["gerRankingCombPeor",peor]]) document.getElementById(id).innerHTML=lista.slice(0,5).map(m=>`<div class="flex justify-between gap-2"><span>${mv5Escape(m.id)} · ${mv5Escape(m.desc)}</span><strong>${gs(Math.abs(m.neto))}</strong></div>`).join("")||"Sin registros aplicables";
  const max=Math.max(r.sobrecostoGs,r.ahorroGs,1);document.getElementById("mv5CombBars").innerHTML=[["Exceso estimado",r.sobrecostoGs,"#b91c1c"],["Ahorro estimado",r.ahorroGs,"#078747"]].map(([k,v,c])=>`<div class="flex justify-between text-xs"><span>${k}</span><strong>${gs(v)}</strong></div><div class="mv5-bar"><span style="width:${v/max*100}%;background:${c}"></span></div>`).join("");
}
