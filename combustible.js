const MESES_ORDEN = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

let flotaCatalogo = [
  { movil: "12", descripcion: "KIA K2700", permitido: 12 },
  { movil: "13", descripcion: "CAMIÓN - BGG-840 - SCANIA 113-360", permitido: 35 },
  { movil: "21", descripcion: "CARROCERÍA MERCEDES BENZ - ACT 875", permitido: 24 },
  { movil: "22", descripcion: "GRÚA - XBS 127", permitido: 0 },
  { movil: "24", descripcion: "CAMIONETA - BNF 905 - MAZDA BT-50 BLANCO", permitido: 13 },
  { movil: "25", descripcion: "CAMIONETA - BOC 356 - MAZDA BT-50 BLANCO", permitido: 13 },
  { movil: "33", descripcion: "CAMIONETA / UTILITARIO", permitido: 10 },
  { movil: "40", descripcion: "GRÚA - GROVE CRANE RT635C", permitido: 0 },
  { movil: "41", descripcion: "CAMIÓN - MÓVIL 41", permitido: 41 },
  { movil: "43", descripcion: "CAMIÓN - AADT 730 - SCANIA 114L - TRACTO CAMIÓN", permitido: 41 },
  { movil: "44", descripcion: "CAMIÓN - AAEV 100 - VOLVO FH 460", permitido: 35 },
  { movil: "46", descripcion: "CAMIÓN - AAEU 838 - SCANIA 124G", permitido: 35 },
  { movil: "49", descripcion: "CAMIÓN - AABV 663 - VOLVO FH 12460", permitido: 35 },
  { movil: "50", descripcion: "CAMIÓN - AAFO 771 - SCANIA 124G 420", permitido: 35 },
  { movil: "52", descripcion: "CAMIÓN - AABM 800 - VOLKSWAGEN 17-180", permitido: 23 },
  { movil: "53", descripcion: "CAMIÓN - HBD 911 - ISUZU NPL71 BLANCO", permitido: 18 },
  { movil: "54", descripcion: "CAMIONETA - HAE 976 - IZUSU TFS BLANCO", permitido: 14 },
  { movil: "56", descripcion: "CAMIÓN - AAIO 416 - VOLKSWAGEN", permitido: 26 },
  { movil: "57", descripcion: "CAMIONETA - AAJK 570 - MAZDA BT-50", permitido: 13 },
  { movil: "58", descripcion: "GRÚA - OBQ 878", permitido: 0 },
  { movil: "59", descripcion: "GRÚA - BLP 135", permitido: 0 },
  { movil: "60", descripcion: "GRÚA - XBS 129", permitido: 0 },
  { movil: "61", descripcion: "GRÚA - HDK 651", permitido: 0 },
  { movil: "63", descripcion: "CAMIÓN - BTJ 960 - MITSUBISHI CANTER BLANCO", permitido: 15 },
  { movil: "64", descripcion: "CAMIÓN - AAMJ 575 - SCANIA R114", permitido: 35 },
  { movil: "65", descripcion: "CAMIÓN - BPN 371 - VOLKSWAGEN", permitido: 25 },
  { movil: "66", descripcion: "CAMIÓN - AANF 682 - SCANIA", permitido: 35 },
  { movil: "67", descripcion: "CAMIÓN - AAOY 236 - SCANIA G420", permitido: 35 },
  { movil: "69", descripcion: "CAMIONETA - AAPY 319 - MAXUS T60", permitido: 13 },
  { movil: "70", descripcion: "CAMIÓN - AAPY 336 - JAC HFC1040K", permitido: 10 },
  { movil: "71", descripcion: "CAMIÓN - AAPY 339 - JAC HFC1040K", permitido: 18 },
  { movil: "72", descripcion: "GRÚA / MAQUINARIA - MÓVIL 72", permitido: 10 },
  { movil: "73", descripcion: "CAMIÓN - AAQI 445 - JAC HFC 1134KR1", permitido: 10 },
  { movil: "74", descripcion: "CAMIONETA - AAQM 282 - MAXUS T60", permitido: 10 },
  { movil: "75", descripcion: "CAMIONETA - AAQM 279 - MAXUS T60", permitido: 10 },
  { movil: "76", descripcion: "CAMIONETA - AAQM 276 - MAXUS T60", permitido: 10 },
  { movil: "77", descripcion: "CAMIÓN - AARI 991 - SCANIA R420", permitido: 10 },
  { movil: "78", descripcion: "CAMIÓN - AASA 892 - VOLKSWAGEN", permitido: 10 },
  { movil: "79", descripcion: "CAMIONETA - AASK 074 - TOYOTA FORTUNER", permitido: 13 },
  { movil: "80", descripcion: "CAMIONETA - AAUG 383 - VOLKSWAGEN SAVEIRO", permitido: 10 },
  { movil: "81", descripcion: "CAMIÓN - AAUJ 285 - SINOTRUK", permitido: 35 },
  { movil: "82", descripcion: "CAMIONETA - AAUZ 360 - MAXUS T60", permitido: 13 },
  { movil: "83", descripcion: "CAMIONETA - AAUZ 363 - MAXUS T60", permitido: 18 },
  { movil: "84", descripcion: "CAMIONETA - AAUZ 361 - MAXUS T60", permitido: 21 },
  { movil: "85", descripcion: "CAMIÓN - AAVI 168 - VOLKSWAGEN", permitido: 41 },
  { movil: "86", descripcion: "CAMIÓN - AAVI 167 - VOLKSWAGEN", permitido: 41 },
  { movil: "87", descripcion: "CAMIONETA - AAWI 836 - CHEVROLET S10", permitido: 41 },
  { movil: "88", descripcion: "CAMIÓN - MÓVIL 88", permitido: 41 },
  { movil: "89", descripcion: "CAMIÓN - MÓVIL 89", permitido: 41 },
  { movil: "90", descripcion: "CAMIÓN - MÓVIL 90", permitido: 41 }
];

let filtrosExcelComb = {};
let ordenExcelComb = { col: "mes", dir: "ASC" };
let colExcelCombActiva = null;

function cargarCatalogoLocal() {
  const guardado = localStorage.getItem("mv_flota_catalogo_v2");
  if (guardado) {
    try { flotaCatalogo = JSON.parse(guardado); } catch (e) {}
  }
}
cargarCatalogoLocal();

function guardarCatalogoLocal() {
  localStorage.setItem("mv_flota_catalogo_v2", JSON.stringify(flotaCatalogo));
}

function obtenerInfoMovil(movilRaw) {
  const m = String(movilRaw || "").trim();
  const item = flotaCatalogo.find(f => String(f.movil).trim() === m);
  return item || { movil: m, descripcion: `MÓVIL ${m}`, permitido: 0 };
}

function parsearCeldaMovil(textoMovil) {
  const txt = String(textoMovil || "").trim();
  const matchMovil = txt.match(/m[oó]vil\s*0*(\d+)/i);
  if (matchMovil) {
    const movNum = matchMovil[1];
    const idxDespuesMovil = matchMovil.index + matchMovil[0].length;
    const restoDesc = txt.slice(idxDespuesMovil).replace(/^[\s\-:]+/, "").trim();
    return { movNum, descExtraida: restoDesc };
  }
  const matchSoloNum = txt.match(/^0*(\d+)$/);
  if (matchSoloNum) {
    return { movNum: matchSoloNum[1], descExtraida: "" };
  }
  return { movNum: "", descExtraida: "" };
}

function parsearNumeroFlexible(val) {
  if (typeof val === "number") return isNaN(val) ? 0 : val;
  if (val === null || val === undefined || val === "") return 0;
  let s = String(val).trim().replace(/[^\d.,-]/g, "");
  if (s.includes(",") && s.includes(".")) {
    if (s.lastIndexOf(",") > s.lastIndexOf(".")) {
      s = s.replace(/\./g, "").replace(",", ".");
    } else {
      s = s.replace(/,/g, "");
    }
  } else if (s.includes(",")) {
    s = s.replace(",", ".");
  }
  const n = Number(s);
  return isNaN(n) ? 0 : n;
}

function extraerMesAnioDeFecha(valFecha, mesDefecto, anioDefecto) {
  if (valFecha === null || valFecha === undefined || valFecha === "") {
    return { mes: mesDefecto, anio: anioDefecto };
  }
  // Si Excel devuelve número serial de fecha
  if (typeof valFecha === "number" && valFecha > 20000) {
    const d = new Date(Math.round((valFecha - 25569) * 86400 * 1000));
    if (!isNaN(d.getTime())) {
      return {
        mes: MESES_ORDEN[d.getUTCMonth()] || mesDefecto,
        anio: String(d.getUTCFullYear())
      };
    }
  }
  const s = String(valFecha).trim();
  // Formato ISO: 2026-11-27 09:08:42
  const mIso = s.match(/(20\d{2})[-/](\d{1,2})[-/](\d{1,2})/);
  if (mIso) {
    const mesIdx = Number(mIso[2]) - 1;
    return {
      mes: MESES_ORDEN[mesIdx] || mesDefecto,
      anio: mIso[1]
    };
  }
  // Formato latino: 27/11/2026
  const mLat = s.match(/(\d{1,2})[-/](\d{1,2})[-/](20\d{2})/);
  if (mLat) {
    const mesIdx = Number(mLat[2]) - 1;
    return {
      mes: MESES_ORDEN[mesIdx] || mesDefecto,
      anio: mLat[3]
    };
  }
  return { mes: mesDefecto, anio: anioDefecto };
}

function separarMesYAnio(mesRaw) {
  const txt = String(mesRaw || "").trim();
  const matchAnio = txt.match(/(20\d{2})/);
  const anio = matchAnio ? matchAnio[1] : "2026";
  let mesLimpio = txt.replace(/20\d{2}/g, "").replace(/[-_/]/g, " ").trim();
  const encontrado = MESES_ORDEN.find(m => m.toLowerCase() === mesLimpio.toLowerCase());
  return {
    mes: encontrado || mesLimpio || "Enero",
    anio
  };
}

function calcularMetricasCombustible(reg) {
  const km = parsearNumeroFlexible(reg.distancia_km ?? reg.km ?? 0);
  const litros = parsearNumeroFlexible(reg.litros ?? reg.litros_consumidos ?? 0);
  const importe = parsearNumeroFlexible(reg.importe_gs ?? reg.importe ?? 0);
  const info = obtenerInfoMovil(reg.movil);
  const permReg = parsearNumeroFlexible(reg.permitido);
  const permitido = permReg > 0 ? permReg : (Number(info.permitido) || 0);
  const descripcion = (reg.descripcion && reg.descripcion !== `MÓVIL ${reg.movil}`) ? reg.descripcion : info.descripcion;

  const { mes, anio } = separarMesYAnio(reg.mes);

  const precioLitro = litros > 0 ? importe / litros : 0;
  const rendReal = (km > 0 && litros > 0) ? (litros / km) * 100 : 0;

  let desvioL100 = 0;
  let litrosDesvio = 0;
  let impactoGs = 0;
  let estado = "SIN_DATOS";

  if (permitido === 0 && litros > 0) {
    estado = "GRUA";
  } else if (km > 0 && litros > 0 && permitido > 0) {
    desvioL100 = rendReal - permitido;
    const litrosEsperados = (km / 100) * permitido;
    litrosDesvio = litros - litrosEsperados;
    impactoGs = litrosDesvio * precioLitro;
    estado = desvioL100 > 0.05 ? "EXCEDIDO" : "OK";
  }

  return {
    ...reg,
    descripcion,
    mes,
    anio,
    km,
    litros,
    importe,
    permitido,
    precioLitro,
    rendReal,
    desvioL100,
    litrosDesvio,
    impactoGs,
    estado
  };
}

function formatearNumComb(n, dec = 2) {
  return Number(n || 0).toLocaleString("es-PY", { minimumFractionDigits: dec, maximumFractionDigits: dec });
}

function formatearEnteroComb(n) {
  return Math.round(Number(n || 0)).toLocaleString("es-PY");
}

function obtenerRegistrosPorAnio() {
  const anioSel = document.getElementById("filtroAnioComb")?.value || "2026";
  const todos = registrosCombustible.map(calcularMetricasCombustible);
  if (anioSel === "TODOS") return todos;
  return todos.filter(m => m.anio === anioSel);
}

function obtenerValorVisibleColComb(m, col) {
  if (col === "movil") return String(m.movil || "");
  if (col === "descripcion") return String(m.descripcion || "");
  if (col === "anio") return String(m.anio || "2026");
  if (col === "mes") return String(m.mes || "");
  if (col === "distancia_km") return m.km > 0 ? formatearEnteroComb(m.km) : "0";
  if (col === "litros") return formatearNumComb(m.litros, 2);
  if (col === "rend_real") return m.rendReal > 0 ? formatearNumComb(m.rendReal, 2) : "-";
  if (col === "permitido") return m.permitido > 0 ? String(m.permitido) : "0 (Grúa)";
  if (col === "desvio") return m.estado === "SIN_DATOS" || m.estado === "GRUA" ? "-" : `${m.desvioL100 > 0 ? "+" : ""}${formatearNumComb(m.desvioL100, 2)}`;
  if (col === "litros_desvio") return m.estado === "SIN_DATOS" || m.estado === "GRUA" ? "-" : `${m.litrosDesvio > 0 ? "+" : ""}${formatearNumComb(m.litrosDesvio, 2)}`;
  if (col === "estado") {
    if (m.estado === "EXCEDIDO") return "🔴 Excedido";
    if (m.estado === "OK") return "🟢 OK - En rango";
    if (m.estado === "GRUA") return "🏗️ Grúa / Horómetro";
    return "⚪ Sin datos";
  }
  if (col === "precio") return m.precioLitro > 0 ? formatearEnteroComb(m.precioLitro) : "-";
  if (col === "importe_gs") return formatearEnteroComb(m.importe);
  if (col === "impacto_gs") return m.estado === "SIN_DATOS" || m.estado === "GRUA" ? "-" : `${m.impactoGs > 0 ? "+" : ""}${formatearEnteroComb(m.impactoGs)}`;
  return "";
}

function actualizarIconosFiltroExcelComb() {
  const cols = ["movil", "descripcion", "anio", "mes", "distancia_km", "litros", "rend_real", "permitido", "desvio", "litros_desvio", "estado", "precio", "importe_gs", "impacto_gs"];
  cols.forEach(c => {
    const btn = document.getElementById("btnCombFilter-" + c);
    if (!btn) return;
    const tieneFiltro = Boolean(filtrosExcelComb[c]);
    const tieneOrden = ordenExcelComb.col === c;

    if (tieneFiltro) {
      btn.textContent = "🔽";
      btn.className = "no-print px-1 py-0.5 rounded bg-amber-400 text-slate-900 text-[10px] leading-none font-bold shadow-sm";
    } else if (tieneOrden) {
      btn.textContent = ordenExcelComb.dir === "ASC" ? "▲" : "▼";
      btn.className = "no-print px-1 py-0.5 rounded bg-emerald-400 text-slate-900 text-[10px] leading-none font-bold";
    } else {
      btn.textContent = "▼";
      btn.className = "no-print px-1 py-0.5 rounded bg-white/20 hover:bg-white/35 text-[10px] leading-none text-white";
    }
  });
}

window.abrirFiltroExcelComb = (event, col, titulo) => {
  event.stopPropagation();
  const pop = document.getElementById("combExcelFilterPopover");

  if (colExcelCombActiva === col && !pop.classList.contains("hidden")) {
    cerrarFiltroExcelComb();
    return;
  }

  colExcelCombActiva = col;
  document.getElementById("combExcelFilterTitle").textContent = titulo;
  document.getElementById("combExcelFilterSearch").value = "";

  const baseAnio = obtenerRegistrosPorAnio();
  const valoresUnicos = Array.from(new Set(baseAnio.map(m => obtenerValorVisibleColComb(m, col)))).sort((a, b) => {
    if (col === "mes") return MESES_ORDEN.indexOf(a) - MESES_ORDEN.indexOf(b);
    const nA = Number(a.replace(/\./g, "").replace(",", ".").replace(/[^\d.-]/g, ""));
    const nB = Number(b.replace(/\./g, "").replace(",", ".").replace(/[^\d.-]/g, ""));
    if (!isNaN(nA) && !isNaN(nB) && /^[\+\-\d\.,]+$/.test(a) && /^[\+\-\d\.,]+$/.test(b)) return nA - nB;
    return a.localeCompare(b, "es", { numeric: true });
  });

  const seleccionadosActuales = filtrosExcelComb[col];
  const listEl = document.getElementById("combExcelFilterList");

  listEl.innerHTML = valoresUnicos.map(val => {
    const checked = !seleccionadosActuales || seleccionadosActuales.has(val) ? "checked" : "";
    const esc = val.replace(/"/g, "&quot;");
    return `
      <label class="comb-excel-filter-item flex items-center gap-1.5 py-0.5 px-1 rounded hover:bg-slate-100 cursor-pointer" data-val="${esc.toLowerCase()}">
        <input type="checkbox" class="comb-excel-filter-cb" value="${esc}" ${checked} onchange="actualizarEstadoSelectAllExcelComb()">
        <span class="truncate">${val}</span>
      </label>`;
  }).join("");

  actualizarEstadoSelectAllExcelComb();

  const rect = event.currentTarget.getBoundingClientRect();
  pop.classList.remove("hidden");
  const popWidth = 256;
  const leftPos = Math.min(window.innerWidth - popWidth - 12, Math.max(12, rect.left - popWidth + 28));
  pop.style.top = `${rect.bottom + 4}px`;
  pop.style.left = `${leftPos}px`;
};

window.cerrarFiltroExcelComb = () => {
  const pop = document.getElementById("combExcelFilterPopover");
  if (pop) pop.classList.add("hidden");
  colExcelCombActiva = null;
};

window.filtrarCheckboxesExcelComb = () => {
  const q = document.getElementById("combExcelFilterSearch").value.trim().toLowerCase();
  document.querySelectorAll(".comb-excel-filter-item").forEach(el => {
    const txt = el.getAttribute("data-val") || "";
    el.style.display = txt.includes(q) ? "flex" : "none";
  });
};

window.toggleSelectAllExcelComb = (checked) => {
  document.querySelectorAll(".comb-excel-filter-item").forEach(el => {
    if (el.style.display !== "none") {
      const cb = el.querySelector(".comb-excel-filter-cb");
      if (cb) cb.checked = checked;
    }
  });
};

window.actualizarEstadoSelectAllExcelComb = () => {
  const cbs = Array.from(document.querySelectorAll(".comb-excel-filter-cb"));
  const allChecked = cbs.length > 0 && cbs.every(cb => cb.checked);
  document.getElementById("combExcelFilterSelectAll").checked = allChecked;
};

window.ordenarDesdeExcelComb = (dir) => {
  if (!colExcelCombActiva) return;
  ordenExcelComb = { col: colExcelCombActiva, dir };
  cerrarFiltroExcelComb();
  renderCombustible();
};

window.aplicarFiltroExcelComb = () => {
  if (!colExcelCombActiva) return;
  const cbs = Array.from(document.querySelectorAll(".comb-excel-filter-cb"));
  const marcados = cbs.filter(cb => cb.checked).map(cb => cb.value);

  if (marcados.length === cbs.length) {
    delete filtrosExcelComb[colExcelCombActiva];
  } else {
    filtrosExcelComb[colExcelCombActiva] = new Set(marcados);
  }

  cerrarFiltroExcelComb();
  renderCombustible();
};

window.limpiarColumnaExcelComb = () => {
  if (!colExcelCombActiva) return;
  delete filtrosExcelComb[colExcelCombActiva];
  cerrarFiltroExcelComb();
  renderCombustible();
};

document.addEventListener("click", (e) => {
  const pop = document.getElementById("combExcelFilterPopover");
  if (!pop || pop.classList.contains("hidden")) return;
  if (!pop.contains(e.target) && !e.target.closest("[id^='btnCombFilter-']")) {
    cerrarFiltroExcelComb();
  }
});

window.cambiarTabCombustible = (tab) => {
  ["detalle", "resumen", "parametros"].forEach(t => {
    document.getElementById("view-comb-" + t).classList.toggle("hidden", t !== tab);
    document.getElementById("tab-comb-" + t).className = t === tab
      ? "px-3.5 py-1.5 rounded-md text-xs font-bold bg-[#0275d8] text-white shadow-sm"
      : "px-3.5 py-1.5 rounded-md text-xs font-bold text-slate-700 hover:bg-slate-100";
  });
  if (tab === "parametros") renderParametrosFlota();
};

window.limpiarFiltrosCombustible = () => {
  filtrosExcelComb = {};
  ordenExcelComb = { col: "mes", dir: "ASC" };
  cerrarFiltroExcelComb();
  renderCombustible();
  if (typeof limpiarTodosLosAutofiltrosGlobales === "function") limpiarTodosLosAutofiltrosGlobales();
};

window.vaciarDatosCombustible = async () => {
  if (!esAdmin()) return alert("Permiso denegado: Solo el Administrador (Guillermo) puede vaciar los datos.");
  if (!confirm("⚠️ ¿Estás seguro de BORRAR TODOS los registros cargados en el módulo de Combustible? Las columnas y filtros quedarán intactos para que subas tu Excel limpio.")) return;

  const { error } = await supabaseClient.from("combustible").delete().neq("id", 0);
  if (error) return alert("Error al vaciar datos: " + error.message);

  await cargarDatosDesdeSupabase();
  alert("Los datos de combustible fueron borrados correctamente. Ya puedes importar tu Excel limpio.");
};

window.actualizarPermitidoComb = async (id, nuevoPerm) => {
  const val = nuevoPerm === "" ? 0 : Number(nuevoPerm);
  if (isNaN(val) || val < 0) return;
  const reg = registrosCombustible.find(r => r.id === id);
  if (!reg) return;
  reg.permitido = val;

  const { error } = await supabaseClient.from("combustible").update({ permitido: val }).eq("id", id);
  if (error) return alert("Error actualizando permitido: " + error.message);
  renderCombustible();
};

window.eliminarCombustible = async (id, movil, mes) => {
  if (!esAdmin()) return alert("Permiso denegado: Solo el Administrador (Guillermo) puede eliminar registros.");
  if (!confirm(`¿Seguro que deseas eliminar el registro del Móvil ${movil} (${mes})?`)) return;

  const { error } = await supabaseClient.from("combustible").delete().eq("id", id);
  if (error) return alert("Error al eliminar: " + error.message);
  await cargarDatosDesdeSupabase();
};

window.renderCombustible = () => {
  const columnasFiltradas = Object.keys(filtrosExcelComb);
  const baseAnio = obtenerRegistrosPorAnio();

  const filtrados = baseAnio.filter(m => {
    for (const col of columnasFiltradas) {
      const val = obtenerValorVisibleColComb(m, col);
      if (!filtrosExcelComb[col].has(val)) return false;
    }
    return true;
  });

  filtrados.sort((a, b) => {
    const factor = ordenExcelComb.dir === "ASC" ? 1 : -1;
    const col = ordenExcelComb.col;

    if (col === "mes") {
      if (a.anio !== b.anio) return a.anio.localeCompare(b.anio) * factor;
      const idxA = MESES_ORDEN.indexOf(a.mes);
      const idxB = MESES_ORDEN.indexOf(b.mes);
      if (idxA !== idxB) return (idxA - idxB) * factor;
      return String(a.movil).localeCompare(String(b.movil), undefined, { numeric: true });
    }
    if (col === "movil") {
      return String(a.movil).localeCompare(String(b.movil), undefined, { numeric: true }) * factor;
    }
    if (col === "distancia_km") return (a.km - b.km) * factor;
    if (col === "litros") return (a.litros - b.litros) * factor;
    if (col === "rend_real") return (a.rendReal - b.rendReal) * factor;
    if (col === "permitido") return (a.permitido - b.permitido) * factor;
    if (col === "desvio") return (a.desvioL100 - b.desvioL100) * factor;
    if (col === "litros_desvio") return (a.litrosDesvio - b.litrosDesvio) * factor;
    if (col === "precio") return (a.precioLitro - b.precioLitro) * factor;
    if (col === "importe_gs") return (a.importe - b.importe) * factor;
    if (col === "impacto_gs") return (a.impactoGs - b.impactoGs) * factor;

    const sA = obtenerValorVisibleColComb(a, col);
    const sB = obtenerValorVisibleColComb(b, col);
    return sA.localeCompare(sB, "es", { numeric: true }) * factor;
  });

  actualizarIconosFiltroExcelComb();

  let totKm = 0, totLitros = 0, totLitrosDesvio = 0, totGasto = 0, totImpacto = 0;
  filtrados.forEach(m => {
    totKm += m.km;
    totLitros += m.litros;
    totGasto += m.importe;
    if (m.estado === "EXCEDIDO" || m.estado === "OK") {
      totLitrosDesvio += m.litrosDesvio;
      totImpacto += m.impactoGs;
    }
  });

  document.getElementById("kpiCombReg").textContent = filtrados.length;
  document.getElementById("kpiCombKm").textContent = `${formatearEnteroComb(totKm)} km`;
  document.getElementById("kpiCombLitros").textContent = `${formatearNumComb(totLitros, 2)} L`;

  const elLitDesv = document.getElementById("kpiCombLitrosDesvio");
  elLitDesv.textContent = `${totLitrosDesvio > 0 ? "+" : ""}${formatearNumComb(totLitrosDesvio, 2)} L`;
  elLitDesv.className = `text-lg sm:text-xl font-bold mt-0.5 ${totLitrosDesvio > 0 ? "text-red-600" : "text-emerald-700"}`;

  document.getElementById("kpiCombGasto").textContent = `Gs. ${formatearEnteroComb(totGasto)}`;

  const elImp = document.getElementById("kpiCombImpacto");
  elImp.textContent = `${totImpacto > 0 ? "+" : ""}Gs. ${formatearEnteroComb(totImpacto)}`;
  elImp.className = `text-lg sm:text-xl font-bold mt-0.5 ${totImpacto > 0 ? "text-red-600" : "text-emerald-700"}`;

  const tbody = document.getElementById("tablaCombustibleDetalle");
  if (filtrados.length === 0) {
    tbody.innerHTML = `<tr><td colspan="15" class="py-6 text-center text-xs text-slate-500">No hay registros de combustible para el año/filtros seleccionados.</td></tr>`;
  } else {
    tbody.innerHTML = filtrados.map(m => {
      let badgeEstado = `<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-600">Sin datos</span>`;
      if (m.estado === "EXCEDIDO") badgeEstado = `<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-red-100 text-red-800 border border-red-300">Excedido</span>`;
      else if (m.estado === "OK") badgeEstado = `<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">OK - En rango</span>`;
      else if (m.estado === "GRUA") badgeEstado = `<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 border border-amber-300">Grúa / Horóm.</span>`;

      const colorDesvio = m.desvioL100 > 0.05 ? "text-red-700 font-bold" : (m.estado === "OK" ? "text-emerald-700 font-semibold" : "text-slate-400");
      const bgImpacto = m.impactoGs > 0 ? "bg-red-50/80 text-red-700 font-bold" : (m.impactoGs < 0 ? "bg-emerald-50/80 text-emerald-700 font-bold" : "text-slate-400");

      const btnBorrar = esAdmin()
        ? `<button type="button" onclick="eliminarCombustible(${m.id}, '${m.movil}', '${m.mes} ${m.anio}')" class="text-red-600 hover:text-red-800 font-bold text-xs px-2 py-0.5 rounded hover:bg-red-50">✕</button>`
        : `<span class="text-slate-300 text-xs">🔒</span>`;

      return `
        <tr class="hover:bg-blue-50/50">
          <td class="py-1.5 px-2 text-center font-bold text-[#04218a] border-r border-slate-200">${m.movil}</td>
          <td class="py-1.5 px-2.5 font-medium text-slate-800 border-r border-slate-200">${m.descripcion}</td>
          <td class="py-1.5 px-2 text-center font-semibold text-slate-600 border-r border-slate-200">${m.anio}</td>
          <td class="py-1.5 px-2 text-slate-700 border-r border-slate-200">${m.mes}</td>
          <td class="py-1.5 px-2 text-right font-mono border-r border-slate-200">${m.km > 0 ? formatearEnteroComb(m.km) : "0"}</td>
          <td class="py-1.5 px-2 text-right font-mono font-semibold border-r border-slate-200">${formatearNumComb(m.litros, 2)}</td>
          <td class="py-1.5 px-2 text-right font-mono font-bold border-r border-slate-200">${m.rendReal > 0 ? formatearNumComb(m.rendReal, 2) : "-"}</td>
          <td class="py-1 px-1.5 text-center border-r border-slate-200">
            <input type="number" step="any" min="0" value="${m.permitido}"
              onchange="actualizarPermitidoComb(${m.id}, this.value)"
              class="cream-input w-14 px-1 py-0.5 text-center font-semibold rounded text-xs">
          </td>
          <td class="py-1.5 px-2 text-right font-mono border-r border-slate-200 ${colorDesvio}">
            ${m.estado === "SIN_DATOS" || m.estado === "GRUA" ? "-" : (m.desvioL100 > 0 ? "+" : "") + formatearNumComb(m.desvioL100, 2)}
          </td>
          <td class="py-1.5 px-2 text-right font-mono border-r border-slate-200 ${colorDesvio}">
            ${m.estado === "SIN_DATOS" || m.estado === "GRUA" ? "-" : (m.litrosDesvio > 0 ? "+" : "") + formatearNumComb(m.litrosDesvio, 2)}
          </td>
          <td class="py-1.5 px-2 text-center border-r border-slate-200">${badgeEstado}</td>
          <td class="py-1.5 px-2 text-right font-mono text-slate-600 border-r border-slate-200">${m.precioLitro > 0 ? formatearEnteroComb(m.precioLitro) : "-"}</td>
          <td class="py-1.5 px-2 text-right font-mono font-semibold border-r border-slate-200">${formatearEnteroComb(m.importe)}</td>
          <td class="py-1.5 px-2 text-right font-mono border-r border-slate-200 ${bgImpacto}">
            ${m.estado === "SIN_DATOS" || m.estado === "GRUA" ? "-" : (m.impactoGs > 0 ? "+" : "") + formatearEnteroComb(m.impactoGs)}
          </td>
          <td class="no-print py-1.5 px-1.5 text-center">${btnBorrar}</td>
        </tr>`;
    }).join("");
  }

  renderResumenFlota(baseAnio);
};

function renderResumenFlota(baseAnio) {
  const todos = baseAnio || obtenerRegistrosPorAnio();
  const mapa = new Map();

  todos.forEach(m => {
    if (!mapa.has(m.movil)) {
      mapa.set(m.movil, {
        movil: m.movil,
        descripcion: m.descripcion,
        meses: 0,
        km: 0,
        litros: 0,
        litrosConKm: 0,
        permitido: m.permitido,
        balanceLitros: 0,
        mesesExc: 0,
        gasto: 0,
        sobrecosto: 0,
        ahorro: 0,
        impactoNeto: 0
      });
    }
    const obj = mapa.get(m.movil);
    obj.meses++;
    obj.km += m.km;
    obj.litros += m.litros;
    obj.gasto += m.importe;
    if (m.permitido > 0) obj.permitido = m.permitido;
    if (m.km > 0) obj.litrosConKm += m.litros;

    if (m.estado === "EXCEDIDO" || m.estado === "OK") {
      obj.balanceLitros += m.litrosDesvio;
      obj.impactoNeto += m.impactoGs;
      if (m.impactoGs > 0) {
        obj.sobrecosto += m.impactoGs;
        obj.mesesExc++;
      } else {
        obj.ahorro += m.impactoGs;
      }
    }
  });

  const lista = Array.from(mapa.values()).sort((a, b) => String(a.movil).localeCompare(String(b.movil), undefined, { numeric: true }));
  const tbody = document.getElementById("tablaCombustibleResumen");

  if (lista.length === 0) {
    tbody.innerHTML = `<tr><td colspan="13" class="py-6 text-center text-xs text-slate-500">Sin datos acumulados para este año.</td></tr>`;
    return;
  }

  tbody.innerHTML = lista.map(f => {
    const rendProm = f.km > 0 ? (f.litrosConKm / f.km) * 100 : 0;
    const colorNeto = f.impactoNeto > 0 ? "text-red-700 font-bold bg-red-50/70" : (f.impactoNeto < 0 ? "text-emerald-700 font-bold bg-emerald-50/70" : "text-slate-500");

    return `
      <tr class="hover:bg-blue-50/50">
        <td class="py-2 px-2.5 text-center font-bold text-[#04218a] border-r border-slate-200">${f.movil}</td>
        <td class="py-2 px-2.5 font-medium text-slate-800 border-r border-slate-200">${f.descripcion}</td>
        <td class="py-2 px-2 text-center border-r border-slate-200">${f.meses}</td>
        <td class="py-2 px-2.5 text-right font-mono border-r border-slate-200">${formatearEnteroComb(f.km)}</td>
        <td class="py-2 px-2.5 text-right font-mono font-semibold border-r border-slate-200">${formatearNumComb(f.litros, 2)}</td>
        <td class="py-2 px-2.5 text-right font-mono font-bold border-r border-slate-200">${rendProm > 0 ? formatearNumComb(rendProm, 2) : "-"}</td>
        <td class="py-2 px-2.5 text-right font-mono border-r border-slate-200">${f.permitido > 0 ? f.permitido : "Grúa"}</td>
        <td class="py-2 px-2.5 text-right font-mono border-r border-slate-200 ${f.balanceLitros > 0 ? 'text-red-600 font-bold' : 'text-emerald-700'}">
          ${f.permitido > 0 ? (f.balanceLitros > 0 ? "+" : "") + formatearNumComb(f.balanceLitros, 2) : "-"}
        </td>
        <td class="py-2 px-2 text-center font-bold border-r border-slate-200 ${f.mesesExc > 0 ? 'text-red-600' : 'text-slate-500'}">${f.mesesExc}</td>
        <td class="py-2 px-2.5 text-right font-mono font-semibold border-r border-slate-200">${formatearEnteroComb(f.gasto)}</td>
        <td class="py-2 px-2.5 text-right font-mono text-red-700 border-r border-slate-200">${f.sobrecosto > 0 ? "+" + formatearEnteroComb(f.sobrecosto) : "0"}</td>
        <td class="py-2 px-2.5 text-right font-mono text-emerald-700 border-r border-slate-200">${f.ahorro < 0 ? formatearEnteroComb(f.ahorro) : "0"}</td>
        <td class="py-2 px-2.5 text-right font-mono ${colorNeto}">
          ${f.permitido > 0 ? (f.impactoNeto > 0 ? "+" : "") + formatearEnteroComb(f.impactoNeto) : "-"}
        </td>
      </tr>`;
  }).join("");
}

window.renderParametrosFlota = () => {
  const tbody = document.getElementById("tablaParametrosFlota");
  const ordenados = [...flotaCatalogo].sort((a, b) => String(a.movil).localeCompare(String(b.movil), undefined, { numeric: true }));

  tbody.innerHTML = ordenados.map(item => `
    <tr class="hover:bg-blue-50/50">
      <td class="py-2 px-3 text-center font-bold text-[#04218a] border-r border-slate-200">${item.movil}</td>
      <td class="py-2 px-3 font-medium text-slate-800 border-r border-slate-200">${item.descripcion}</td>
      <td class="py-2 px-3 text-center border-r border-slate-200">
        ${item.permitido > 0
          ? `<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-100 text-blue-800">Control por Km (L/100)</span>`
          : `<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-800">Grúa / Horómetro</span>`}
      </td>
      <td class="py-1.5 px-3 text-center">
        <input type="number" step="any" min="0" value="${item.permitido}"
          onchange="actualizarParametroCatalogo('${item.movil}', this.value)"
          class="cream-input w-20 px-2 py-1 text-center font-bold rounded text-xs">
      </td>
    </tr>
  `).join("");
};

window.actualizarParametroCatalogo = (movil, val) => {
  const item = flotaCatalogo.find(f => String(f.movil) === String(movil));
  if (item) {
    item.permitido = Number(val) || 0;
    guardarCatalogoLocal();
    renderParametrosFlota();
  }
};

window.agregarParametroFlota = () => {
  const movil = document.getElementById("nuevoParamMovil").value.trim();
  const descripcion = document.getElementById("nuevoParamDesc").value.trim().toUpperCase();
  const permitido = Number(document.getElementById("nuevoParamPerm").value) || 0;
  if (!movil || !descripcion) return alert("Completa el N° de Móvil y la Chapa / Descripción.");

  const idx = flotaCatalogo.findIndex(f => String(f.movil) === movil);
  if (idx >= 0) flotaCatalogo[idx] = { movil, descripcion, permitido };
  else flotaCatalogo.push({ movil, descripcion, permitido });

  guardarCatalogoLocal();
  document.getElementById("nuevoParamMovil").value = "";
  document.getElementById("nuevoParamDesc").value = "";
  document.getElementById("nuevoParamPerm").value = "";
  renderParametrosFlota();
};

window.abrirModalCombustible = () => document.getElementById("modalImportarComb").classList.replace("hidden", "flex");
window.cerrarModalCombustible = () => document.getElementById("modalImportarComb").classList.replace("flex", "hidden");

function detectarMesDesdeTexto(texto) {
  const t = String(texto || "").toLowerCase();
  for (const m of MESES_ORDEN) {
    if (t.includes(m.toLowerCase())) return m;
  }
  return null;
}

// =========================================================================
// IMPORTACIÓN DIRECTA (SOPORTA REPORTE AGRUPADO POR MOVIL Y PLANILLA PLANA)
// =========================================================================
window.procesarArchivoCombustible = () => {
  const file = document.getElementById("inputArchivoComb")?.files?.[0];
  if (!file) return alert("Selecciona un archivo Excel de combustible.");

  const modo = document.querySelector('input[name="modoComb"]:checked')?.value || "agregar";
  if (modo === "reemplazar" && !esAdmin()) {
    return alert("Solo el Administrador (Guillermo) puede reemplazar todo el historial.");
  }

  const anioSeleccionado = document.getElementById("importCombAnioSelector")?.value || "2026";
  const mesSeleccionado = document.getElementById("importCombMesSelector")?.value || "AUTO";
  const mesPorNombreArchivo = detectarMesDesdeTexto(file.name) || "Noviembre";

  const reader = new FileReader();
  reader.onload = async (e) => {
    const wb = XLSX.read(e.target.result, { type: "binary" });
    const sheetName = wb.SheetNames.find(n =>
      /control|detalle|consumo|combustible/i.test(n)
    ) || wb.SheetNames[0];

    const rawRows = XLSX.utils.sheet_to_json(wb.Sheets[sheetName], { header: 1, defval: "" });

    const norm = (txt) => String(txt || "")
      .replace(/\r?\n/g, " ")
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    let headerIdx = rawRows.findIndex(r => r.some(c => {
      const h = norm(c);
      return h === "id" || h.includes("movil");
    }));
    if (headerIdx === -1) headerIdx = 0;

    const headers = rawRows[headerIdx].map(norm);

    const col = {
      id:      headers.findIndex(h => h === "id"),
      movil:   headers.findIndex(h => h.includes("movil")),
      fecha:   headers.findIndex(h => h === "fecha"),
      desc:    headers.findIndex(h => h.includes("vehiculo") || h.includes("descripcion") || h.includes("chapa")),
      anio:    headers.findIndex(h => h === "anio" || h === "ano"),
      mes:     headers.findIndex(h => h === "mes" || h.startsWith("mes ")),
      km:      headers.findIndex(h => h.includes("distancia") || h.includes("recorrida") || h.includes("(km)")),
      litros:  headers.findIndex(h => h.includes("combustible cargado") || h.includes("litros") || h.includes("(l)")),
      perm:    headers.findIndex(h => h.includes("permitido")),
      importe: headers.findIndex(h => h.includes("importe total") || h.includes("importe") || h.includes("gasto"))
    };

    const nuevosRegistros = [];

    // CASO 1: Formato agrupado por bloques (Columna "ID" con filas "MOVIL13", cargas con "Fecha", y fila subtotal vacía)
    if (col.id !== -1 && col.fecha !== -1 && col.litros !== -1) {
      let bloqueActual = null;

      const cerrarBloque = () => {
        if (!bloqueActual || !bloqueActual.movNum) return;
        const datos = bloqueActual.filaSubtotal || {
          km: bloqueActual.sumaKm,
          litros: bloqueActual.sumaLitros,
          importe: bloqueActual.sumaImporte
        };
        if (datos.km === 0 && datos.litros === 0 && datos.importe === 0) return;

        const infoCat = obtenerInfoMovil(bloqueActual.movNum);
        const mesFinal = mesSeleccionado !== "AUTO" ? mesSeleccionado : (bloqueActual.mes || mesPorNombreArchivo);
        const anioFinal = bloqueActual.anio || anioSeleccionado;

        nuevosRegistros.push({
          movil: bloqueActual.movNum,
          descripcion: infoCat.descripcion,
          mes: `${mesFinal} ${anioFinal}`,
          distancia_km: datos.km,
          litros: datos.litros,
          permitido: infoCat.permitido,
          importe_gs: datos.importe,
          cargado_por: usuarioActual
        });
      };

      for (let i = headerIdx + 1; i < rawRows.length; i++) {
        const r = rawRows[i];
        const idVal = String(r[col.id] || "").trim();
        const fechaVal = r[col.fecha];
        const km = col.km >= 0 ? parsearNumeroFlexible(r[col.km]) : 0;
        const litros = parsearNumeroFlexible(r[col.litros]);
        const importe = col.importe >= 0 ? parsearNumeroFlexible(r[col.importe]) : 0;

        if (idVal && /m[oó]vil/i.test(idVal)) {
          cerrarBloque();
          const { movNum } = parsearCeldaMovil(idVal);
          bloqueActual = {
            movNum,
            mes: null,
            anio: null,
            sumaKm: 0,
            sumaLitros: 0,
            sumaImporte: 0,
            filaSubtotal: null
          };
          continue;
        }

        if (!bloqueActual) continue;

        if (fechaVal !== "" && fechaVal !== null && fechaVal !== undefined) {
          // Fila de carga individual
          const { mes, anio } = extraerMesAnioDeFecha(fechaVal, mesPorNombreArchivo, anioSeleccionado);
          if (!bloqueActual.mes) bloqueActual.mes = mes;
          if (!bloqueActual.anio) bloqueActual.anio = anio;
          bloqueActual.sumaKm += km;
          bloqueActual.sumaLitros += litros;
          bloqueActual.sumaImporte += importe;
        } else if (litros > 0 || km > 0 || importe > 0) {
          // Fila de subtotal del bloque (ID vacío y Fecha vacía)
          bloqueActual.filaSubtotal = { km, litros, importe };
        }
      }
      cerrarBloque();
    } else {
      // CASO 2: Planilla plana tradicional con columna "Móvil"
      if (col.movil === -1 || col.litros === -1) {
        return alert("El archivo Excel debe incluir las columnas 'ID' / 'Móvil' y 'Litros'.");
      }

      for (let i = headerIdx + 1; i < rawRows.length; i++) {
        const r = rawRows[i];
        const movRaw = String(r[col.movil] || "").trim();
        if (!movRaw || /total/i.test(movRaw)) continue;

        const { movNum, descExtraida } = parsearCeldaMovil(movRaw);
        if (!movNum) continue;

        const infoCat = obtenerInfoMovil(movNum);
        const descExcel = col.desc >= 0 ? String(r[col.desc] || "").trim() : "";

        let descripcion = infoCat.descripcion;
        if (descExcel && !/^sin descripci/i.test(descExcel) && !/^m[oó]vil\s/i.test(descExcel)) {
          descripcion = descExcel;
        } else if (descExtraida) {
          descripcion = descExtraida;
        }

        const anioFila = (col.anio >= 0 && String(r[col.anio] || "").trim())
          ? String(r[col.anio]).trim()
          : anioSeleccionado;

        let mesSolo = mesPorNombreArchivo;
        if (mesSeleccionado !== "AUTO") {
          mesSolo = mesSeleccionado;
        } else if (col.mes >= 0 && String(r[col.mes] || "").trim()) {
          mesSolo = detectarMesDesdeTexto(r[col.mes]) || separarMesYAnio(r[col.mes]).mes;
        }

        const km = col.km >= 0 ? parsearNumeroFlexible(r[col.km]) : 0;
        const litros = parsearNumeroFlexible(r[col.litros]);
        const permExcel = col.perm >= 0 ? parsearNumeroFlexible(r[col.perm]) : 0;
        const permitido = permExcel > 0 ? permExcel : infoCat.permitido;
        const importe = col.importe >= 0 ? parsearNumeroFlexible(r[col.importe]) : 0;

        if (km === 0 && litros === 0 && importe === 0) continue;

        nuevosRegistros.push({
          movil: movNum,
          descripcion,
          mes: `${mesSolo} ${anioFila}`,
          distancia_km: km,
          litros,
          permitido,
          importe_gs: importe,
          cargado_por: usuarioActual
        });
      }
    }

    if (nuevosRegistros.length === 0) {
      return alert("No se encontraron filas válidas de vehículos en el archivo.");
    }

    if (modo === "reemplazar") {
      const { error: delErr } = await supabaseClient.from("combustible").delete().neq("id", 0);
      if (delErr) return alert("Error limpiando historial anterior: " + delErr.message);
    }

    const { error } = await supabaseClient.from("combustible").insert(nuevosRegistros);
    if (error) return alert("Error importando combustible: " + error.message);

    const filtroAnio = document.getElementById("filtroAnioComb");
    if (filtroAnio) filtroAnio.value = anioSeleccionado;

    await cargarDatosDesdeSupabase();
    cerrarModalCombustible();
    alert(`¡Listo! Se cargaron ${nuevosRegistros.length} registros del año ${anioSeleccionado}.`);
  };

  reader.readAsBinaryString(file);
};

window.exportarCombustibleExcel = () => {
  const baseAnio = obtenerRegistrosPorAnio();
  const anioSel = document.getElementById("filtroAnioComb")?.value || "2026";
  const ws = XLSX.utils.json_to_sheet(baseAnio.map(m => ({
    "Móvil N°": m.movil,
    "Vehículo / Chapa": m.descripcion,
    "Año": m.anio,
    "Mes": m.mes,
    "Distancia Recorrida (km)": m.km,
    "Combustible Cargado (L)": Number(m.litros.toFixed(3)),
    "Rendimiento Real (L/100 km)": m.rendReal > 0 ? Number(m.rendReal.toFixed(2)) : "",
    "Promedio Permitido (L/100 km)": m.permitido,
    "Desvío Consumo (L/100 km)": (m.estado === "EXCEDIDO" || m.estado === "OK") ? Number(m.desvioL100.toFixed(2)) : "",
    "Litros Excedidos / Ahorrados (L)": (m.estado === "EXCEDIDO" || m.estado === "OK") ? Number(m.litrosDesvio.toFixed(3)) : "",
    "Estado de Rendimiento": m.estado,
    "Precio Promedio (Gs./L)": m.precioLitro > 0 ? Math.round(m.precioLitro) : "",
    "Importe Total (Gs.)": Math.round(m.importe),
    "Impacto Desvío (Gs.)": (m.estado === "EXCEDIDO" || m.estado === "OK") ? Math.round(m.impactoGs) : ""
  })));
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Control de Combustible");
  XLSX.writeFile(wb, `Control_Combustible_${anioSel}_MV_${new Date().toISOString().slice(0, 10)}.xlsx`);
};
