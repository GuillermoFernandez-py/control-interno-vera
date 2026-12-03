window.renderResumenGerencial = () => {
  if (!tieneAccesoTotal()) return;
  const mesGer = document.getElementById("filtroMesGerencia").value;

  const totalItems = inventario.length;
  const contados = inventario.filter(i => i.cantidadFisica !== "" && i.cantidadFisica !== null && i.cantidadFisica !== undefined);
  const sinDiferencia = contados.filter(i => Number(i.cantidadFisica) === Number(i.stockF9 || 0));
  const conDiferencia = contados.length - sinDiferencia.length;

  const exactitudPct = contados.length > 0 ? ((sinDiferencia.length / contados.length) * 100).toFixed(1) : "100.0";
  const avancePct = totalItems > 0 ? ((contados.length / totalItems) * 100).toFixed(1) : "0.0";

  document.getElementById("gerExactitud").textContent = exactitudPct + "%";
  document.getElementById("gerExactitudSub").textContent = `${conDiferencia} ítems con diferencia sobre ${contados.length} auditados`;
  document.getElementById("gerAvanceConteo").textContent = avancePct + "%";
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
    const pct = lista.length > 0 ? Math.round((dev / lista.length) * 100) : 100;
    return `
      <tr>
        <td class="py-2.5 px-3 font-bold text-slate-800">${NOMBRES_SECTOR[sec]}</td>
        <td class="py-2.5 px-3 text-center font-semibold">${lista.length}</td>
        <td class="py-2.5 px-3 text-center text-emerald-700 font-bold">${dev}</td>
        <td class="py-2.5 px-3 text-center text-amber-600 font-bold">${pend}</td>
        <td class="py-2.5 px-3 text-right font-extrabold text-[#04218a]">${pct}%</td>
      </tr>`;
  }).join("");

  const conteoPersonas = {};
  pendGlobal.forEach(r => {
    const nombre = (r.observacion || "SIN ESPECIFICAR").trim();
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
        <td class="py-2 px-3 font-medium text-slate-800">${item.persona}</td>
        <td class="py-2 px-3 text-center text-xs text-slate-600">${item.sector}</td>
        <td class="py-2 px-3 text-center font-bold text-red-600">${item.count}</td>
      </tr>`).join("");
  }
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
