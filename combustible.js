const CATALOGO_FLOTA_BASE = {
  "13": { desc: "BGG-840 SCANIA 113-360 ROJO/BLANCO", permitido: 41, tipo: "RUTA" },
  "24": { desc: "BNF-905 MAZDA BT-50 BLANCO", permitido: 13, tipo: "RUTA" },
  "25": { desc: "BOC-356 MAZDA BT-50 BLANCO", permitido: 13, tipo: "RUTA" },
  "33": { desc: "CAMIONETA / UTILITARIO", permitido: 10, tipo: "RUTA" },
  "40": { desc: "A/D BIGGE EQUIPEMENT GROVE CRANE RT635C", permitido: 0, tipo: "GRUA" },
  "41": { desc: "SCANIA / CAMIÓN PESADO", permitido: 41, tipo: "RUTA" },
  "43": { desc: "CEC-265 SCANIA CELESTE/BLANCO", permitido: 41, tipo: "RUTA" },
  "53": { desc: "HBD-911 ISUZU NPL71 BLANCO", permitido: 18, tipo: "RUTA" },
  "54": { desc: "HAE-976 ISUZU TFS BLANCO", permitido: 14, tipo: "RUTA" },
  "63": { desc: "BTJ-960 MITSUBISHI CANTER BLANCO", permitido: 15, tipo: "RUTA" },
  "70": { desc: "HCF-865 KIA RIO BLANCO", permitido: 10, tipo: "RUTA" },
  "71": { desc: "AGGB-875 ISUZU NQR71L BLANCO", permitido: 18, tipo: "RUTA" },
  "72": { desc: "AAGR-101 HYUNDAI H100 BLANCO", permitido: 10, tipo: "RUTA" },
  "73": { desc: "HDB-619 VOLKSWAGEN BLANCO", permitido: 10, tipo: "RUTA" },
  "74": { desc: "AANH-467 HYUNDAI H 100 BLANCO", permitido: 10, tipo: "RUTA" },
  "75": { desc: "AATC-955 VOLKSWAGEN SAVEIRO ROBUST", permitido: 10, tipo: "RUTA" },
  "76": { desc: "AATC-957 VOLKSWAGEN SAVEIRO ROBUST", permitido: 10, tipo: "RUTA" },
  "77": { desc: "AATD-059 HYUNDAI H-100 PORTER BLANCO", permitido: 10, tipo: "RUTA" },
  "78": { desc: "AATD-062 HYUNDAI H-100 PORTER BLANCO", permitido: 10, tipo: "RUTA" },
  "83": { desc: "AAVV-681 ISUZU NQR71L BLANCO", permitido: 18, tipo: "RUTA" },
  "84": { desc: "AAYO-808 ISUZU NQR71L BLANCO", permitido: 20.875, tipo: "RUTA" },
  "85": { desc: "AAVV-728 SCANIA R440 BLANCO", permitido: 41, tipo: "RUTA" },
  "86": { desc: "AAVV-723 SCANIA R440 BLANCO", permitido: 41, tipo: "RUTA" },
  "87": { desc: "AAVV-724 SCANIA R440 BLANCO", permitido: 41, tipo: "RUTA" },
  "88": { desc: "AAVX-157 SCANIA R440 BLANCO", permitido: 41, tipo: "RUTA" },
  "89": { desc: "AAVX-158 SCANIA R440 BLANCO", permitido: 41, tipo: "RUTA" },
  "90": { desc: "AAVX-167 SCANIA R440 BLANCO", permitido: 41, tipo: "RUTA" }
};

let catalogoFlota = JSON.parse(localStorage.getItem("mv_catalogo_flota") || "null") || { ...CATALOGO_FLOTA_BASE };

const ORDEN_MESES = {
  "enero": 1, "febrero": 2, "marzo": 3, "abril": 4, "mayo": 5, "junio": 6,
  "julio": 7, "agosto": 8, "septiembre": 9, "octubre": 10, "noviembre": 11, "diciembre": 12
};

const NUM_A_MES = {
  "01": "Enero", "02": "Febrero", "03": "Marzo", "04": "Abril", "05": "Mayo", "06": "Junio",
  "07": "Julio", "08": "Agosto", "09": "Septiembre", "10": "Octubre", "11": "Noviembre", "12": "Diciembre"
};

function limpiarNumeroMovil(raw) {
  return String(raw || "").replace(/movil/i, "").replace(/móvil/i, "").trim();
}

function calcularMetricasCombustible(r) {
  const movNum = limpiarNumeroMovil(r.movil);
  const infoCat = catalogoFlota[movNum] || { desc: "", permitido: 0, tipo: "RUTA" };

  const km = Number(r.distancia_km || 0);
  const litros = Number(r.combustible_l || 0);
  const permitido = Number(r.promedio_permitido || infoCat.permitido || 0);
  const importe = Number(r.importe_gs || 0);
  const desc = (r.descripcion || infoCat.desc || "").trim();

  const esGrua = infoCat.tipo === "GRUA" || desc.toUpperCase().includes("CRANE") || desc.toUpperCase().includes("GRUA");
  const rendReal = km > 0 ? (litros / km) * 100 : 0;
  const precioProm = litros > 0 ? importe / litros : 0;

  if (esGrua) {
    return { movNum, desc, km, litros, permitido: 0, importe, rendReal, desvioRend: 0, litrosDesvio: 0, precioProm, impactoGs: 0, estado: "Grúa / Horómetro" };
  }

  const desvioRend = (km > 0 && permitido > 0) ? rendReal - permitido : 0;
  const litrosDesvio = (km > 0 && permitido > 0) ? litros - (km * permitido / 100) : 0;
  const impactoGs = litrosDesvio * precioProm;

  let estado = "Sin datos";
  if (km > 0 && litros > 0) {
    if (permitido <= 0) estado = "Sin límite";
    else estado = litrosDesvio > 0.001 ? "Excedido" : "OK - En rango";
  }

  return { movNum, desc, km, litros, permitido, importe, rendReal, desvioRend, litrosDesvio, precioProm, impactoGs, estado };
}

window.autocompletarDatosMovilForm = () => {
  const movNum = limpiarNumeroMovil(document.getElementById("combMovil").value);
  const info = catalogoFlota[movNum];
  if (info) {
    document.getElementById("combDescripcion").value = info.desc;
    document.getElementById("combPermitido").value = info.permitido;
  }
};

window.cambiarTabCombustible = (tab) => {
  ["detalle", "resumen", "parametros"].forEach(t => {
    document.getElementById("view-comb-" + t).classList.toggle("hidden", t !== tab);
    document.getElementById("tab-comb-" + t).className = t === tab
      ? "px-3.5 py-1.5 rounded-md text-xs font-bold bg-[#0275d8] text-white shadow-sm"
      : "px-3.5 py-1.5 rounded-md text-xs font-bold text-slate-700 hover:bg-slate-100";
  });
  document.getElementById("formCargaCombustible").classList.toggle("hidden", tab === "parametros");
  if (tab === "parametros") renderParametrosFlota();
};

window.limpiarFiltrosCombustible = () => {
  document.getElementById("fCombMovil").value = "";
  document.getElementById("fCombDesc").value = "";
  document.getElementById("fCombMes").value = "TODOS";
  document.getElementById("fCombKm").value = "TODOS";
  document.getElementById("fCombPerm").value = "";
  document.getElementById("fCombDesvio").value = "TODOS";
  document.getElementById("fCombEstado").value = "TODOS";
  document.getElementById("fCombOrden").value = "MES_MOVIL";
  renderCombustible();
};

window.actualizarPermitidoFila = async (id, nuevoPerm) => {
  const { error } = await supabaseClient.from("combustible").update({ promedio_permitido: Number(nuevoPerm) || 0 }).eq("id", id);
  if (error) return alert("Error actualizando límite permitido: " + error.message);
  await cargarDatosDesdeSupabase();
};

window.agregarCombustible = async () => {
  const movil = limpiarNumeroMovil(document.getElementById("combMovil").value);
  const descripcion = document.getElementById("combDescripcion").value.trim().toUpperCase();
  const mes = document.getElementById("combMes").value;
  const distancia_km = Number(document.getElementById("combKm").value) || 0;
  const combustible_l = Number(document.getElementById("combLitros").value) || 0;
  const promedio_permitido = Number(document.getElementById("combPermitido").value) || (catalogoFlota[movil]?.permitido || 0);
  const importe_gs = Number(document.getElementById("combImporte").value) || 0;

  if (!movil || !mes) return alert("Completa al menos el N° de Móvil y el Mes.");

  const { error } = await supabaseClient.from("combustible").insert([{
    movil, descripcion, mes, distancia_km, combustible_l, promedio_permitido, importe_gs, cargado_por: usuarioActual
  }]);

  if (error) return alert("Error guardando combustible: " + error.message);

  document.getElementById("combMovil").value = "";
  document.getElementById("combDescripcion").value = "";
  document.getElementById("combKm").value = "";
  document.getElementById("combLitros").value = "";
  document.getElementById("combImporte").value = "";
  await cargarDatosDesdeSupabase();
};

window.eliminarCombustible = async (id, movil, mes) => {
  if (!esAdmin()) return alert("Permiso denegado: Solo el Administrador (Guillermo) puede eliminar registros de combustible.");
  if (!confirm(`¿Eliminar registro de combustible del Móvil ${movil} (${mes})?`)) return;

  const { error } = await supabaseClient.from("combustible").delete().eq("id", id);
  if (error) return alert("Error al eliminar: " + error.message);
  await cargarDatosDesdeSupabase();
};

window.renderCombustible = () => {
  const fMovil = document.getElementById("fCombMovil").value.trim().toLowerCase();
  const fDesc = document.getElementById("fCombDesc").value.trim().toLowerCase();
  const fMes = document.getElementById("fCombMes").value;
  const fKm = document.getElementById("fCombKm").value;
  const fPerm = document.getElementById("fCombPerm").value.trim();
  const fDesvio = document.getElementById("fCombDesvio").value;
  const fEstado = document.getElementById("fCombEstado").value;
  const fOrden = document.getElementById("fCombOrden").value;

  const fmtGs = (n) => Math.round(n || 0).toLocaleString("es-PY");
  const fmtDec = (n, d = 2) => Number(n || 0).toLocaleString("es-PY", { minimumFractionDigits: d, maximumFractionDigits: d });

  let filtrados = registrosCombustible.map(r => ({ raw: r, m: calcularMetricasCombustible(r) })).filter(({ raw, m }) => {
    if (fMovil && !m.movNum.toLowerCase().includes(fMovil)) return false;
    if (fDesc && !m.desc.toLowerCase().includes(fDesc)) return false;
    if (fMes !== "TODOS" && String(raw.mes || "").toLowerCase() !== fMes.toLowerCase()) return false;
    if (fKm === "CON_KM" && m.km <= 0) return false;
    if (fKm === "SIN_KM" && m.km > 0) return false;
    if (fPerm && !String(m.permitido).includes(fPerm)) return false;
    if (fDesvio === "ALTO" && m.desvioRend <= 3) return false;
    if (fDesvio === "POSITIVO" && m.desvioRend <= 0) return false;
    if (fDesvio === "NEGATIVO" && m.desvioRend > 0) return false;
    if (fEstado === "EXCEDIDO" && m.estado !== "Excedido") return false;
    if (fEstado === "OK" && m.estado !== "OK - En rango") return false;
    if (fEstado === "GRUA" && m.estado !== "Grúa / Horómetro") return false;
    if (fEstado === "SIN_DATOS" && m.estado !== "Sin datos") return false;
    return true;
  });

  filtrados.sort((a, b) => {
    if (fOrden === "MAYOR_EXCESO") return b.m.impactoGs - a.m.impactoGs;
    if (fOrden === "MAYOR_AHORRO") return a.m.impactoGs - b.m.impactoGs;
    if (fOrden === "MAYOR_GASTO") return b.m.importe - a.m.importe;
    const mesA = ORDEN_MESES[String(a.raw.mes || "").toLowerCase()] || 99;
    const mesB = ORDEN_MESES[String(b.raw.mes || "").toLowerCase()] || 99;
    if (mesA !== mesB) return mesA - mesB;
    return String(a.m.movNum).localeCompare(String(b.m.movNum), undefined, { numeric: true });
  });

  document.getElementById("kpiCombReg").textContent = filtrados.length;

  let totKm = 0, totL = 0, totLitrosDesvio = 0, totGasto = 0, totImpacto = 0;
  filtrados.forEach(({ m }) => {
    totKm += m.km; totL += m.litros; totLitrosDesvio += m.litrosDesvio; totGasto += m.importe; totImpacto += m.impactoGs;
  });

  document.getElementById("kpiCombKm").textContent = fmtGs(totKm) + " km";
  document.getElementById("kpiCombLitros").textContent = fmtDec(totL, 2) + " L";

  const lDesvEl = document.getElementById("kpiCombLitrosDesvio");
  lDesvEl.textContent = (totLitrosDesvio > 0 ? "+" : "") + fmtDec(totLitrosDesvio, 2) + " L";
  lDesvEl.className = totLitrosDesvio > 0 ? "text-lg sm:text-xl font-bold text-red-600 mt-0.5" : "text-lg sm:text-xl font-bold text-emerald-700 mt-0.5";

  document.getElementById("kpiCombGasto").textContent = "Gs. " + fmtGs(totGasto);
  const impEl = document.getElementById("kpiCombImpacto");
  impEl.textContent = (totImpacto > 0 ? "+Gs. " : "Gs. ") + fmtGs(totImpacto);
  impEl.className = totImpacto > 0 ? "text-lg sm:text-xl font-bold text-red-600 mt-0.5" : "text-lg sm:text-xl font-bold text-emerald-700 mt-0.5";

  const tbodyDet = document.getElementById("tablaCombustibleDetalle");
  if (filtrados.length === 0) {
    tbodyDet.innerHTML = `<tr><td colspan="14" class="py-6 text-center text-xs text-slate-500">No hay registros de combustible para los filtros seleccionados.</td></tr>`;
  } else {
    tbodyDet.innerHTML = filtrados.map(({ raw, m }) => {
      const esExc = m.estado === "Excedido";
      const esOk = m.estado === "OK - En rango";
      const esGrua = m.estado === "Grúa / Horómetro";

      let badgeEstado = `<span class="px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 text-slate-500">${m.estado}</span>`;
      if (esExc) badgeEstado = `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-800 border border-red-300">Excedido</span>`;
      else if (esOk) badgeEstado = `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">OK - En rango</span>`;
      else if (esGrua) badgeEstado = `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-300">Grúa / Horóm.</span>`;

      const btnBorrar = esAdmin()
        ? `<button type="button" onclick="eliminarCombustible(${raw.id}, '${m.movNum}', '${raw.mes}')" class="text-red-600 hover:text-red-800 font-bold px-1.5 py-0.5 rounded hover:bg-red-50">✕</button>`
        : `<span class="text-slate-300">🔒</span>`;

      return `
        <tr class="hover:bg-blue-50/50 ${esExc ? 'bg-red-50/25' : ''}">
          <td class="py-1.5 px-2 text-center font-mono font-bold text-[#04218a] border-r border-slate-200">${m.movNum}</td>
          <td class="py-1.5 px-2.5 text-[11px] font-medium text-slate-700 border-r border-slate-200 whitespace-nowrap">${m.desc || "-"}</td>
          <td class="py-1.5 px-2 font-medium border-r border-slate-200">${raw.mes}</td>
          <td class="py-1.5 px-2 text-right border-r border-slate-200">${fmtGs(m.km)}</td>
          <td class="py-1.5 px-2 text-right font-semibold border-r border-slate-200">${fmtDec(m.litros, 3)}</td>
          <td class="py-1.5 px-2 text-right font-bold border-r border-slate-200">${fmtDec(m.rendReal, 2)}</td>
          <td class="py-1 px-1.5 text-center border-r border-slate-200">
            <input type="number" step="any" value="${m.permitido}" onchange="actualizarPermitidoFila(${raw.id}, this.value)" class="cream-input w-16 px-1.5 py-0.5 text-right rounded text-xs font-semibold">
          </td>
          <td class="py-1.5 px-2 text-right font-semibold border-r border-slate-200 ${m.desvioRend > 0 ? 'text-red-700' : 'text-emerald-700'}">${m.desvioRend > 0 ? '+' : ''}${fmtDec(m.desvioRend, 2)}</td>
          <td class="py-1.5 px-2 text-right font-bold border-r border-slate-200 ${m.litrosDesvio > 0 ? 'text-red-700' : 'text-emerald-700'}">${m.litrosDesvio > 0 ? '+' : ''}${fmtDec(m.litrosDesvio, 2)}</td>
          <td class="py-1.5 px-2 text-center border-r border-slate-200 whitespace-nowrap">${badgeEstado}</td>
          <td class="py-1.5 px-2 text-right text-slate-600 border-r border-slate-200">${fmtGs(m.precioProm)}</td>
          <td class="py-1.5 px-2 text-right font-semibold border-r border-slate-200">${fmtGs(m.importe)}</td>
          <td class="py-1.5 px-2 text-right font-bold border-r border-slate-200 ${m.impactoGs > 0 ? 'bg-red-50 text-red-700' : (m.impactoGs < 0 ? 'bg-emerald-50 text-emerald-700' : '')}">${m.impactoGs > 0 ? '+' : ''}${fmtGs(m.impactoGs)}</td>
          <td class="no-print py-1.5 px-1.5 text-center">${btnBorrar}</td>
        </tr>`;
    }).join("");
  }

  const mapaMoviles = new Map();
  registrosCombustible.forEach(r => {
    const m = calcularMetricasCombustible(r);
    if (fMovil && !m.movNum.toLowerCase().includes(fMovil)) return;
    if (fDesc && !m.desc.toLowerCase().includes(fDesc)) return;

    if (!mapaMoviles.has(m.movNum)) {
      mapaMoviles.set(m.movNum, {
        movil: m.movNum, desc: m.desc, meses: 0, km: 0, litros: 0, permitidoSum: 0, permitidoCount: 0,
        balanceLitros: 0, mesesExcedidos: 0, gastoTotal: 0, sobrecostoGs: 0, ahorroGs: 0, impactoNetoGs: 0
      });
    }
    const acc = mapaMoviles.get(m.movNum);
    if (!acc.desc && m.desc) acc.desc = m.desc;
    if (m.km > 0 || m.litros > 0) acc.meses += 1;
    acc.km += m.km; acc.litros += m.litros;
    if (m.permitido > 0) { acc.permitidoSum += m.permitido; acc.permitidoCount += 1; }
    acc.balanceLitros += m.litrosDesvio;
    if (m.estado === "Excedido") acc.mesesExcedidos += 1;
    acc.gastoTotal += m.importe;
    if (m.impactoGs > 0) acc.sobrecostoGs += m.impactoGs;
    if (m.impactoGs < 0) acc.ahorroGs += m.impactoGs;
    acc.impactoNetoGs += m.impactoGs;
  });

  const listaResumen = Array.from(mapaMoviles.values()).sort((a, b) => String(a.movil).localeCompare(String(b.movil), undefined, { numeric: true }));
  document.getElementById("tablaCombustibleResumen").innerHTML = listaResumen.map(v => {
    const rendProm = v.km > 0 ? (v.litros / v.km) * 100 : 0;
    const permProm = v.permitidoCount > 0 ? (v.permitidoSum / v.permitidoCount) : 0;
    return `
      <tr class="hover:bg-blue-50/50">
        <td class="py-2 px-2.5 text-center font-mono font-bold text-[#04218a] border-r border-slate-200">${v.movil}</td>
        <td class="py-2 px-2.5 text-[11px] font-medium text-slate-700 border-r border-slate-200">${v.desc || "-"}</td>
        <td class="py-2 px-2 text-center border-r border-slate-200">${v.meses}</td>
        <td class="py-2 px-2.5 text-right border-r border-slate-200">${fmtGs(v.km)}</td>
        <td class="py-2 px-2.5 text-right font-semibold border-r border-slate-200">${fmtDec(v.litros, 2)}</td>
        <td class="py-2 px-2.5 text-right font-bold border-r border-slate-200">${fmtDec(rendProm, 2)}</td>
        <td class="py-2 px-2.5 text-right text-slate-600 border-r border-slate-200">${fmtDec(permProm, 2)}</td>
        <td class="py-2 px-2.5 text-right font-bold border-r border-slate-200 ${v.balanceLitros > 0 ? 'text-red-700' : 'text-emerald-700'}">${v.balanceLitros > 0 ? '+' : ''}${fmtDec(v.balanceLitros, 2)}</td>
        <td class="py-2 px-2 text-center font-bold border-r border-slate-200">${v.mesesExcedidos}</td>
        <td class="py-2 px-2.5 text-right font-semibold border-r border-slate-200">${fmtGs(v.gastoTotal)}</td>
        <td class="py-2 px-2.5 text-right text-red-700 border-r border-slate-200">${fmtGs(v.sobrecostoGs)}</td>
        <td class="py-2 px-2.5 text-right text-emerald-700 border-r border-slate-200">${fmtGs(v.ahorroGs)}</td>
        <td class="py-2 px-2.5 text-right font-extrabold ${v.impactoNetoGs > 0 ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-700'}">${v.impactoNetoGs > 0 ? '+' : ''}${fmtGs(v.impactoNetoGs)}</td>
      </tr>`;
  }).join("");
};

window.renderParametrosFlota = () => {
  const entradas = Object.entries(catalogoFlota).sort((a, b) => String(a[0]).localeCompare(String(b[0]), undefined, { numeric: true }));
  document.getElementById("tablaParametrosFlota").innerHTML = entradas.map(([mov, info]) => `
    <tr class="hover:bg-blue-50/40">
      <td class="py-2 px-3 text-center font-mono font-bold text-[#04218a] border-r border-slate-200">${mov}</td>
      <td class="py-2 px-3 font-medium text-slate-800 border-r border-slate-200">${info.desc}</td>
      <td class="py-2 px-3 text-center border-r border-slate-200">
        <select onchange="editarParametroFlota('${mov}', 'tipo', this.value)" class="px-2 py-1 text-xs border rounded bg-white">
          <option value="RUTA" ${info.tipo === 'RUTA' ? 'selected' : ''}>🚚 Ruta (L/100 km)</option>
          <option value="GRUA" ${info.tipo === 'GRUA' ? 'selected' : ''}>🏗️ Grúa / Horómetro</option>
        </select>
      </td>
      <td class="py-2 px-3 text-center">
        <input type="number" step="any" value="${info.permitido}" onchange="editarParametroFlota('${mov}', 'permitido', this.value)" class="cream-input w-24 px-2 py-1 text-right rounded font-bold text-xs">
      </td>
    </tr>
  `).join("");
};

window.editarParametroFlota = (mov, campo, val) => {
  if (!catalogoFlota[mov]) return;
  if (campo === "permitido") catalogoFlota[mov].permitido = Number(val) || 0;
  else catalogoFlota[mov].tipo = val;
  localStorage.setItem("mv_catalogo_flota", JSON.stringify(catalogoFlota));
  renderCombustible();
};

window.agregarParametroFlota = () => {
  const mov = limpiarNumeroMovil(document.getElementById("nuevoParamMovil").value);
  const desc = document.getElementById("nuevoParamDesc").value.trim().toUpperCase();
  const perm = Number(document.getElementById("nuevoParamPerm").value) || 0;
  if (!mov) return alert("Ingresa el N° de Móvil.");

  catalogoFlota[mov] = { desc: desc || `MÓVIL ${mov}`, permitido: perm, tipo: "RUTA" };
  localStorage.setItem("mv_catalogo_flota", JSON.stringify(catalogoFlota));
  document.getElementById("nuevoParamMovil").value = "";
  document.getElementById("nuevoParamDesc").value = "";
  document.getElementById("nuevoParamPerm").value = "";
  renderParametrosFlota();
  renderCombustible();
};

window.abrirModalCombustible = () => document.getElementById("modalImportarComb").classList.replace("hidden", "flex");
window.cerrarModalCombustible = () => document.getElementById("modalImportarComb").classList.replace("flex", "hidden");

function detectarMesDesdeArchivo(fileName) {
  const match = fileName.match(/20\d{2}(0[1-9]|1[0-2])/);
  if (match && NUM_A_MES[match[1]]) return NUM_A_MES[match[1]];

  const lower = fileName.toLowerCase();
  for (const mesKey of Object.keys(ORDEN_MESES)) {
    if (lower.includes(mesKey)) return mesKey.charAt(0).toUpperCase() + mesKey.slice(1);
  }
  return NUM_A_MES[String(new Date().getMonth() + 1).padStart(2, "0")];
}

window.procesarArchivoCombustible = () => {
  const file = document.getElementById("inputArchivoComb").files[0];
  if (!file) return alert("Selecciona el archivo Excel de combustible.");
  const modo = document.querySelector('input[name="modoComb"]:checked').value;
  const mesSelector = document.getElementById("importCombMesSelector").value;

  if (modo === "reemplazar" && !esAdmin()) return alert("Solo el Administrador (Guillermo) puede reemplazar el historial completo.");

  const mesDetectado = mesSelector === "AUTO" ? detectarMesDesdeArchivo(file.name) : mesSelector;

  const reader = new FileReader();
  reader.onload = async (e) => {
    const wb = XLSX.read(e.target.result, { type: "binary" });
    const sheetName = wb.SheetNames.includes("Control de Combustible") ? "Control de Combustible" : wb.SheetNames[0];
    const rawMatrix = XLSX.utils.sheet_to_json(wb.Sheets[sheetName], { header: 1, defval: "" });

    let headerRowIdx = rawMatrix.findIndex(row => row.some(cell => String(cell).toLowerCase().includes("móvil") || String(cell).toLowerCase().includes("movil")));
    if (headerRowIdx === -1) headerRowIdx = 0;

    const headers = rawMatrix[headerRowIdx].map(h => String(h).trim().toLowerCase());
    const esFormatoSurtidor = headers.some(h => h.includes("descrip")) && !headers.some(h => h === "mes");

    const nuevas = [];

    for (let i = headerRowIdx + 1; i < rawMatrix.length; i++) {
      const row = rawMatrix[i];
      const movilRaw = String(row[0] ?? "").trim();
      if (!movilRaw || movilRaw.toUpperCase().includes("TOTAL")) continue;

      const movNum = limpiarNumeroMovil(movilRaw);
      const catInfo = catalogoFlota[movNum] || { desc: "", permitido: 0, tipo: "RUTA" };

      if (esFormatoSurtidor) {
        const descExcel = String(row[1] ?? "").trim().toUpperCase();
        const km = Number(row[2]) || 0;
        const litros = Number(row[3]) || 0;
        const importe = Number(row[4]) || 0;

        if (descExcel && !catalogoFlota[movNum]) {
          catalogoFlota[movNum] = { desc: descExcel, permitido: 0, tipo: descExcel.includes("CRANE") ? "GRUA" : "RUTA" };
          localStorage.setItem("mv_catalogo_flota", JSON.stringify(catalogoFlota));
        } else if (descExcel && catalogoFlota[movNum]) {
          catalogoFlota[movNum].desc = descExcel;
          localStorage.setItem("mv_catalogo_flota", JSON.stringify(catalogoFlota));
        }

        nuevas.push({
          movil: movNum, descripcion: descExcel || catInfo.desc, mes: mesDetectado,
          distancia_km: km, combustible_l: litros, promedio_permitido: catInfo.permitido || 0,
          importe_gs: importe, cargado_por: usuarioActual
        });
      } else {
        const mesRaw = String(row[1] ?? "").trim();
        if (!mesRaw) continue;

        nuevas.push({
          movil: movNum, descripcion: catInfo.desc, mes: mesRaw,
          distancia_km: Number(row[2]) || 0, combustible_l: Number(row[3]) || 0,
          promedio_permitido: Number(row[5]) || catInfo.permitido || 0,
          importe_gs: Number(row[10]) || 0, cargado_por: usuarioActual
        });
      }
    }

    if (nuevas.length === 0) return alert("No se encontraron filas válidas en el archivo Excel.");
    if (modo === "reemplazar") await supabaseClient.from("combustible").delete().neq("id", 0);

    const { error } = await supabaseClient.from("combustible").insert(nuevas);
    if (error) return alert("Error importando combustible: " + error.message);

    await cargarDatosDesdeSupabase();
    cerrarModalCombustible();
    alert(`¡Cálculo completado! Se importaron ${nuevas.length} móviles.`);
  };
  reader.readAsBinaryString(file);
};

window.exportarCombustibleExcel = () => {
  const ws = XLSX.utils.json_to_sheet(registrosCombustible.map(r => {
    const m = calcularMetricasCombustible(r);
    return {
      "Móvil N°": m.movNum,
      "Vehículo / Chapa": m.desc,
      "Mes": r.mes,
      "Distancia Recorrida (km)": m.km,
      "Combustible Cargado (L)": Number(m.litros.toFixed(3)),
      "Rendimiento Real (L/100 km)": Number(m.rendReal.toFixed(2)),
      "Promedio Permitido (L/100 km)": m.permitido,
      "Desvío Consumo (L/100 km)": Number(m.desvioRend.toFixed(2)),
      "Litros Excedidos / Ahorrados (L)": Number(m.litrosDesvio.toFixed(3)),
      "Estado de Rendimiento": m.estado,
      "Precio Promedio (Gs./L)": Math.round(m.precioProm),
      "Importe Total (Gs.)": Math.round(m.importe),
      "Impacto Desvío (Gs.)": Math.round(m.impactoGs)
    };
  }));
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Control_Combustible");
  XLSX.writeFile(wb, `Combustible_Flota_MV_${new Date().toISOString().slice(0,10)}.xlsx`);
};
