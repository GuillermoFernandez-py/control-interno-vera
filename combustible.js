const MESES_ORDEN = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

let flotaCatalogo = [
  { movil: "12", descripcion: "KIA K2700", permitido: 12 },
  { movil: "21", descripcion: "CARROCERÍA MERCEDES BENZ - ACT 875", permitido: 24 },
  { movil: "22", descripcion: "GRÚA - XBS 127", permitido: 0 },
  { movil: "24", descripcion: "CAMIONETA - BNF 905 - MAZDA BT-50 BLANCO", permitido: 13 },
  { movil: "25", descripcion: "CAMIONETA - BOC 356 - MAZDA BT-50 BLANCO", permitido: 13 },
  { movil: "33", descripcion: "CAMIONETA / UTILITARIO", permitido: 10 },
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
let filtroBusquedaComb = "";
let filtroBusquedaParam = "";
let registrosPendientesImport = null;

function cargarCatalogoLocal() {
  const guardado = localStorage.getItem("mv_flota_catalogo_v3");
  if (guardado) {
    try { flotaCatalogo = JSON.parse(guardado); } catch (e) {}
  }
}
cargarCatalogoLocal();

function guardarCatalogoLocal() {
  localStorage.setItem("mv_flota_catalogo_v3", JSON.stringify(flotaCatalogo));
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

function detectarAnioDesdeTexto(texto) {
  const m = String(texto || "").match(/(20\d{2})/);
  return m ? m[1] : null;
}

function detectarMesDesdeTexto(texto) {
  const t = String(texto || "").toLowerCase();
  for (const m of MESES_ORDEN) {
    if (t.includes(m.toLowerCase())) return m;
  }
  return null;
}

function extraerMesAnioDeFecha(valFecha, mesDefecto, anioDefecto) {
  if (valFecha === null || valFecha === undefined || valFecha === "") {
    return { mes: mesDefecto, anio: anioDefecto };
  }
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
  const mIso = s.match(/(20\d{2})[-/](\d{1,2})[-/](\d{1,2})/);
  if (mIso) {
    const mesIdx = Number(mIso[2]) - 1;
    return {
      mes: MESES_ORDEN[mesIdx] || mesDefecto,
      anio: mIso[1]
    };
  }
  const mLat = s.match(/(\d{1,2})[-/](\d{1,2})[-/](20\d{2})/);
  if (mLat) {
    const mesIdx = Number(mLat[2]) - 1;
    return {
      mes: MESES_ORDEN[mesIdx] || mesDefecto,
      anio: mLat[3]
    };
  }
  return {
    mes: detectarMesDesdeTexto(s) || mesDefecto,
    anio: detectarAnioDesdeTexto(s) || anioDefecto
  };
}

function separarMesYAnio(mesRaw) {
  const txt = String(mesRaw || "").trim();
  const matchAnio = txt.match(/(20\d{2})/);
  const anio = matchAnio ? matchAnio[1] : String(new Date().getFullYear());
  let mesLimpio = txt.replace(/20\d{2}/g, "").replace(/[-_/]/g, " ").trim();
  const encontrado = MESES_ORDEN.find(m => m.toLowerCase() === mesLimpio.toLowerCase());
  return {
    mes: encontrado || mesLimpio || "Enero",
    anio
  };
}

function clasificarTipoUnidad(descripcion) {
  const descUp = String(descripcion || "").toUpperCase();
  if (descUp.includes("GRÚA") || descUp.includes("GRUA")) return "GRUA";
  if (descUp.includes("CAMIONETA") || descUp.includes("SAVEIRO") || descUp.includes("FORTUNER") || descUp.includes("K2700")) return "CAMIONETA";
  return "CAMION";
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
    tipoUnidad: clasificarTipoUnidad(descripcion),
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

function sincronizarOpcionesAnioComb(todos) {
  const aniosDisponibles = Array.from(new Set(todos.map(t => t.anio).filter(Boolean))).sort();
  if (aniosDisponibles.length === 0) return;

  ["filtroAnioComb", "filtroKpiCombAnio"].forEach(id => {
    const sel = document.getElementById(id);
    if (!sel) return;
    const actual = sel.value;
    sel.innerHTML = `<option value="TODOS">Todos los años</option>` +
      aniosDisponibles.map(a => `<option value="${a}">${a}</option>`).join("");
    if (actual === "TODOS" || aniosDisponibles.includes(actual)) {
      sel.value = actual;
    } else {
      sel.value = "TODOS";
    }
  });
}

function sincronizarOpcionesMovilKpi(todos) {
  const sel = document.getElementById("filtroKpiCombMovil");
  if (!sel) return;
  const actual = sel.value;

  const mapaMoviles = new Map();
  todos.forEach(m => {
    const key = String(m.movil || "").trim();
    if (key && !mapaMoviles.has(key)) {
      mapaMoviles.set(key, m.descripcion || `MÓVIL ${key}`);
    }
  });

  const ordenados = Array.from(mapaMoviles.entries()).sort((a, b) =>
    a[0].localeCompare(b[0], undefined, { numeric: true })
  );

  sel.innerHTML = `<option value="TODOS">Todos los móviles (${ordenados.length})</option>` +
    ordenados.map(([num, desc]) => {
      const etiqueta = `M${num} - ${desc}`.slice(0, 42);
      return `<option value="${num}">${etiqueta}</option>`;
    }).join("");

  if (actual === "TODOS" || mapaMoviles.has(actual)) {
    sel.value = actual;
  } else {
    sel.value = "TODOS";
  }
}

window.sincronizarFiltroAnioComb = (origen) => {
  const selTabla = document.getElementById("filtroAnioComb");
  const selKpi = document.getElementById("filtroKpiCombAnio");
  if (origen === "tabla" && selTabla && selKpi) {
    selKpi.value = selTabla.value;
  } else if (origen === "kpi" && selTabla && selKpi) {
    selTabla.value = selKpi.value;
  }
  if (typeof window.renderCombustible === "function") {
    window.renderCombustible();
  }
};

window.resetearFiltrosKpiComb = () => {
  const selAnio = document.getElementById("filtroKpiCombAnio");
  const selMes = document.getElementById("filtroKpiCombMes");
  const selTipo = document.getElementById("filtroKpiCombTipo");
  const selMovil = document.getElementById("filtroKpiCombMovil");
  if (selAnio) selAnio.value = "TODOS";
  if (selMes) selMes.value = "TODOS";
  if (selTipo) selTipo.value = "TODOS";
  if (selMovil) selMovil.value = "TODOS";
  sincronizarFiltroAnioComb("kpi");
};

function obtenerRegistrosPorAnio() {
  const base = Array.isArray(window.registrosCombustible) ? window.registrosCombustible : [];
  const todos = base.map(calcularMetricasCombustible);
  sincronizarOpcionesAnioComb(todos);
  const anioSel = document.getElementById("filtroAnioComb")?.value || "TODOS";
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
    if (m.estado === "OK") return "🟢 En Rango";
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
  const triggerBtn = event.currentTarget;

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
  pop.classList.remove("hidden");

  if (typeof window.ajustarPosicionPopoverExcel === "function") {
    window.ajustarPosicionPopoverExcel(pop, triggerBtn);
  }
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
  ["detalle", "kpis", "resumen", "parametros"].forEach(t => {
    const viewEl = document.getElementById("view-comb-" + t);
    const tabEl = document.getElementById("tab-comb-" + t);
    if (viewEl) viewEl.classList.toggle("hidden", t !== tab);
    if (tabEl) {
      tabEl.className = t === tab
        ? "px-3.5 py-1.5 rounded-md text-xs font-bold bg-[#0275d8] text-white shadow-sm"
        : "px-3.5 py-1.5 rounded-md text-xs font-bold text-slate-700 hover:bg-slate-100";
    }
  });
  if (tab === "kpis") renderKpisCombustible();
  if (tab === "resumen") renderCombustibleResumen();
  if (tab === "parametros") renderParametrosFlota();
};

window.limpiarFiltrosCombustible = () => {
  filtrosExcelComb = {};
  ordenExcelComb = { col: "mes", dir: "ASC" };
  filtroBusquedaComb = "";
  const inputBusq = document.querySelector("#view-comb-detalle input[oninput*='filtrarBusquedaCombustible']");
  if (inputBusq) inputBusq.value = "";
  cerrarFiltroExcelComb();
  renderCombustible();
  if (typeof limpiarTodosLosAutofiltrosGlobales === "function") limpiarTodosLosAutofiltrosGlobales();
};

window.vaciarDatosCombustible = async () => {
  if (typeof esAdmin === "function" && !esAdmin()) {
    return alert("Permiso denegado: Solo el Administrador (Guillermo) puede vaciar los datos.");
  }
  if (!confirm("⚠️ ¿Estás seguro de BORRAR TODOS los registros cargados en el módulo de Combustible? Las columnas y filtros quedarán intactos para que subas tu Excel limpio.")) return;

  const { error } = await supabaseClient.from("combustible").delete().neq("id", 0);
  if (error) return alert("Error al vaciar datos: " + error.message);

  await cargarDatosDesdeSupabase();
  alert("Los datos de combustible fueron borrados correctamente. Ya puedes importar tu Excel limpio.");
};

window.actualizarPermitidoComb = async (id, nuevoPerm) => {
  const val = nuevoPerm === "" ? 0 : Number(nuevoPerm);
  if (isNaN(val) || val < 0) return;
  const base = Array.isArray(window.registrosCombustible) ? window.registrosCombustible : [];
  const reg = base.find(r => r.id === id);
  if (!reg) return;
  reg.permitido = val;

  const { error } = await supabaseClient.from("combustible").update({ permitido: val }).eq("id", id);
  if (error) return alert("Error actualizando permitido: " + error.message);
  renderCombustible();
};

window.eliminarCombustible = async (id, movil, mes) => {
  if (typeof esAdmin === "function" && !esAdmin()) {
    return alert("Permiso denegado: Solo el Administrador (Guillermo) puede eliminar registros.");
  }
  if (!confirm(`¿Seguro que deseas eliminar el registro del Móvil ${movil} (${mes})?`)) return;

  const { error } = await supabaseClient.from("combustible").delete().eq("id", id);
  if (error) return alert("Error al eliminar: " + error.message);
  await cargarDatosDesdeSupabase();
};

function obtenerPeriodoAnteriorComb(anioSel, mesSel, todos) {
  if (!mesSel || mesSel === "TODOS") return null;
  const idxMes = MESES_ORDEN.indexOf(mesSel);
  if (idxMes === -1) return null;

  let anioRef = anioSel;
  if (!anioRef || anioRef === "TODOS") {
    const aniosConMes = Array.from(new Set(
      todos.filter(t => t.mes === mesSel).map(t => t.anio)
    )).sort();
    anioRef = aniosConMes[aniosConMes.length - 1] || String(new Date().getFullYear());
  }

  if (idxMes === 0) {
    return { anio: String(Number(anioRef) - 1), mes: "Diciembre" };
  }
  return { anio: anioRef, mes: MESES_ORDEN[idxMes - 1] };
}

function formatearBadgeVariacion(actual, anterior, invertirColor = true) {
  if (anterior === null || anterior === undefined || anterior === 0) return "";
  const pct = ((actual - anterior) / Math.abs(anterior)) * 100;
  if (Math.abs(pct) < 0.1) return `<span class="text-slate-400">0%</span>`;

  const subio = pct > 0;
  const flecha = subio ? "▲" : "▼";
  const esPositivo = invertirColor ? !subio : subio;
  const color = esPositivo ? "text-emerald-600" : "text-red-600";
  return `<span class="${color}" title="Variación respecto al mes anterior">${flecha} ${Math.abs(pct).toFixed(1)}%</span>`;
}

function calcularRankingFlota(registros) {
  const mapa = new Map();
  registros.forEach(m => {
    if (m.estado !== "EXCEDIDO" && m.estado !== "OK") return;
    if (!mapa.has(m.movil)) {
      mapa.set(m.movil, {
        movil: m.movil,
        descripcion: m.descripcion,
        km: 0,
        litros: 0,
        permitido: m.permitido,
        litrosDesvio: 0,
        impactoGs: 0
      });
    }
    const obj = mapa.get(m.movil);
    obj.km += m.km;
    obj.litros += m.litros;
    if (m.permitido > 0) obj.permitido = m.permitido;
    obj.litrosDesvio += m.litrosDesvio;
    obj.impactoGs += m.impactoGs;
  });

  const lista = Array.from(mapa.values()).map(v => ({
    ...v,
    rendProm: v.km > 0 ? (v.litros / v.km) * 100 : 0
  }));

  const mejores = lista
    .filter(v => v.impactoGs < -1000)
    .sort((a, b) => a.impactoGs - b.impactoGs)
    .slice(0, 5);

  const peores = lista
    .filter(v => v.impactoGs > 1000)
    .sort((a, b) => b.impactoGs - a.impactoGs)
    .slice(0, 5);

  return { mejores, peores };
}

function renderListasRankingHTML(mejores, peores, idMejor, idPeor) {
  const elMejor = document.getElementById(idMejor);
  const elPeor = document.getElementById(idPeor);

  if (elMejor) {
    const maxAhorro = mejores.length > 0 ? Math.max(...mejores.map(m => Math.abs(m.impactoGs)), 1) : 1;
    elMejor.innerHTML = mejores.length === 0
      ? `<p class="text-[11px] text-slate-500 py-4 text-center">Sin móviles con ahorro registrado en este filtro.</p>`
      : mejores.map((v, idx) => {
        const pctBar = Math.max(8, Math.round((Math.abs(v.impactoGs) / maxAhorro) * 100));
        return `
        <div class="comb-rank-card bg-white p-2.5 rounded-lg border border-emerald-200/80 shadow-2xs space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <div class="min-w-0 flex-1 flex items-center gap-1.5">
              <span class="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-extrabold text-[10px] shrink-0">#${idx + 1} M${v.movil}</span>
              <span class="font-bold text-slate-800 truncate text-xs">${v.descripcion}</span>
            </div>
            <span class="font-mono font-extrabold text-emerald-700 text-xs shrink-0">-Gs. ${formatearEnteroComb(Math.abs(v.impactoGs))}</span>
          </div>
          <div class="w-full bg-emerald-100/70 h-1.5 rounded-full overflow-hidden">
            <div class="bg-emerald-500 h-full rounded-full" style="width: ${pctBar}%"></div>
          </div>
          <div class="flex justify-between text-[10px] text-slate-500">
            <span>Real: <b>${formatearNumComb(v.rendProm, 1)} L/100</b> (Perm: ${v.permitido})</span>
            <span class="font-semibold text-emerald-700">${formatearNumComb(v.litrosDesvio, 1)} L ahorrados</span>
          </div>
        </div>`;
      }).join("");
  }

  if (elPeor) {
    const maxExceso = peores.length > 0 ? Math.max(...peores.map(p => p.impactoGs), 1) : 1;
    elPeor.innerHTML = peores.length === 0
      ? `<p class="text-[11px] text-slate-500 py-4 text-center">Sin móviles excedidos en este filtro.</p>`
      : peores.map((v, idx) => {
        const pctBar = Math.max(8, Math.round((v.impactoGs / maxExceso) * 100));
        return `
        <div class="comb-rank-card bg-white p-2.5 rounded-lg border border-red-200/80 shadow-2xs space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <div class="min-w-0 flex-1 flex items-center gap-1.5">
              <span class="px-1.5 py-0.5 rounded bg-red-100 text-red-800 font-extrabold text-[10px] shrink-0">#${idx + 1} M${v.movil}</span>
              <span class="font-bold text-slate-800 truncate text-xs">${v.descripcion}</span>
            </div>
            <span class="font-mono font-extrabold text-red-700 text-xs shrink-0">+Gs. ${formatearEnteroComb(v.impactoGs)}</span>
          </div>
          <div class="w-full bg-red-100/70 h-1.5 rounded-full overflow-hidden">
            <div class="bg-red-500 h-full rounded-full" style="width: ${pctBar}%"></div>
          </div>
          <div class="flex justify-between text-[10px] text-slate-500">
            <span>Real: <b>${formatearNumComb(v.rendProm, 1)} L/100</b> (Perm: ${v.permitido})</span>
            <span class="font-semibold text-red-700">+${formatearNumComb(v.litrosDesvio, 1)} L exceso</span>
          </div>
        </div>`;
      }).join("");
  }
}

window.renderKpisCombustible = () => {
  const base = Array.isArray(window.registrosCombustible) ? window.registrosCombustible : [];
  const todos = base.map(calcularMetricasCombustible);
  sincronizarOpcionesAnioComb(todos);
  sincronizarOpcionesMovilKpi(todos);

  const anioSel = document.getElementById("filtroKpiCombAnio")?.value || "TODOS";
  const mesSel = document.getElementById("filtroKpiCombMes")?.value || "TODOS";
  const tipoSel = document.getElementById("filtroKpiCombTipo")?.value || "TODOS";
  const movilSel = document.getElementById("filtroKpiCombMovil")?.value || "TODOS";

  const filtrarConjunto = (anioFiltro, mesFiltro) => todos.filter(m => {
    if (anioFiltro !== "TODOS" && m.anio !== anioFiltro) return false;
    if (mesFiltro !== "TODOS" && m.mes !== mesFiltro) return false;
    if (tipoSel !== "TODOS" && m.tipoUnidad !== tipoSel) return false;
    if (movilSel !== "TODOS" && String(m.movil).trim() !== movilSel) return false;
    return true;
  });

  const filtrados = filtrarConjunto(anioSel, mesSel);

  const resumirMetricas = (lista) => {
    let cantOk = 0, cantExc = 0, cantGrua = 0, sinKm = 0;
    let litCamion = 0, litCamioneta = 0, litGrua = 0;
    let totKm = 0, totLitros = 0, totLitrosDesvio = 0, totGasto = 0;
    let sobrecosto = 0, ahorro = 0, impactoNeto = 0;
    let gastoConKm = 0;
    const movilesUnicos = new Set();

    lista.forEach(m => {
      movilesUnicos.add(m.movil);
      totKm += m.km;
      totLitros += m.litros;
      totGasto += m.importe;
      if (m.km > 0) gastoConKm += m.importe;

      if (m.estado === "OK") cantOk++;
      else if (m.estado === "EXCEDIDO") cantExc++;
      else if (m.estado === "GRUA") cantGrua++;
      else if (m.litros > 0 && m.km === 0) sinKm++;

      if (m.estado === "EXCEDIDO" || m.estado === "OK") {
        totLitrosDesvio += m.litrosDesvio;
        impactoNeto += m.impactoGs;
        if (m.impactoGs > 0) sobrecosto += m.impactoGs;
        else ahorro += m.impactoGs;
      }

      if (m.tipoUnidad === "GRUA") litGrua += m.litros;
      else if (m.tipoUnidad === "CAMIONETA") litCamioneta += m.litros;
      else litCamion += m.litros;
    });

    return {
      cantOk, cantExc, cantGrua, sinKm,
      litCamion, litCamioneta, litGrua,
      totKm, totLitros, totLitrosDesvio, totGasto,
      sobrecosto, ahorro, impactoNeto,
      gastoConKm, movilesUnicos
    };
  };

  const act = resumirMetricas(filtrados);

  const alertaAud = document.getElementById("alertaAuditoriaCombKpi");
  const txtAud = document.getElementById("textoAuditoriaCombKpi");
  if (alertaAud && txtAud) {
    if (act.sinKm > 0) {
      alertaAud.classList.remove("hidden");
      txtAud.textContent = `Se detectaron ${act.sinKm} registro(s) con combustible cargado pero 0 km recorridos (no se incluyen en el cálculo de eficiencia L/100).`;
    } else {
      alertaAud.classList.add("hidden");
    }
  }

  const periodoPrev = obtenerPeriodoAnteriorComb(anioSel, mesSel, todos);
  let prev = null;
  const elVarPeriodo = document.getElementById("kpiCombVarPeriodo");
  if (periodoPrev) {
    const listaPrev = filtrarConjunto(periodoPrev.anio, periodoPrev.mes);
    if (listaPrev.length > 0) {
      prev = resumirMetricas(listaPrev);
      if (elVarPeriodo) elVarPeriodo.textContent = `Comparado vs. ${periodoPrev.mes} ${periodoPrev.anio}`;
    } else if (elVarPeriodo) {
      elVarPeriodo.textContent = `Sin datos en ${periodoPrev.mes} ${periodoPrev.anio}`;
    }
  } else if (elVarPeriodo) {
    elVarPeriodo.textContent = movilSel !== "TODOS" ? `Historial completo Móvil ${movilSel}` : "Selecciona un mes para comparar ▲/▼";
  }

  const evaluados = act.cantOk + act.cantExc;
  const eficiencia = evaluados > 0 ? Math.round((act.cantOk / evaluados) * 100) : 0;
  const costoKm = act.totKm > 0 ? act.gastoConKm / act.totKm : 0;
  const precioProm = act.totLitros > 0 ? act.totGasto / act.totLitros : 0;

  document.getElementById("kpiCombGasto").textContent = `Gs. ${formatearEnteroComb(act.totGasto)}`;
  document.getElementById("kpiCombPrecioProm").textContent = `Precio prom: Gs. ${formatearEnteroComb(precioProm)}/L`;

  document.getElementById("kpiCombLitros").textContent = `${formatearNumComb(act.totLitros, 2)} L`;
  const elLitDesv = document.getElementById("kpiCombLitrosDesvio");
  elLitDesv.textContent = `Desvío neto: ${act.totLitrosDesvio > 0 ? "+" : ""}${formatearNumComb(act.totLitrosDesvio, 2)} L`;
  elLitDesv.className = `text-[11px] font-bold mt-1 ${act.totLitrosDesvio > 0 ? "text-red-600" : "text-emerald-700"}`;

  document.getElementById("kpiCombKm").textContent = `${formatearEnteroComb(act.totKm)} km`;
  document.getElementById("kpiCombCostoKm").textContent = `Costo: Gs. ${formatearEnteroComb(costoKm)} / km`;

  document.getElementById("kpiCombSobrecosto").textContent = `+Gs. ${formatearEnteroComb(act.sobrecosto)}`;
  document.getElementById("kpiCombAhorroSub").textContent = `Ahorro compensado: -Gs. ${formatearEnteroComb(Math.abs(act.ahorro))}`;

  const elImp = document.getElementById("kpiCombImpacto");
  elImp.textContent = `${act.impactoNeto > 0 ? "+" : ""}Gs. ${formatearEnteroComb(act.impactoNeto)}`;
  elImp.className = `text-xl font-extrabold mt-1 ${act.impactoNeto > 0 ? "text-red-600" : "text-emerald-700"}`;
  document.getElementById("kpiCombCumplimientoTxt").textContent = `Cumplimiento: ${eficiencia}% (${act.cantOk}/${evaluados} ok)`;

  const elGasVar = document.getElementById("kpiCombGastoVar");
  const elLitVar = document.getElementById("kpiCombLitrosVar");
  const elKmVar = document.getElementById("kpiCombKmVar");
  const elImpVar = document.getElementById("kpiCombImpactoVar");
  if (elGasVar) elGasVar.innerHTML = prev ? formatearBadgeVariacion(act.totGasto, prev.totGasto, true) : "";
  if (elLitVar) elLitVar.innerHTML = prev ? formatearBadgeVariacion(act.totLitros, prev.totLitros, true) : "";
  if (elKmVar) elKmVar.innerHTML = prev ? formatearBadgeVariacion(act.totKm, prev.totKm, false) : "";
  if (elImpVar) elImpVar.innerHTML = prev ? formatearBadgeVariacion(act.impactoNeto, prev.impactoNeto, true) : "";

  document.getElementById("kpiCombFlotaTotal").textContent = act.movilesUnicos.size;
  document.getElementById("kpiCombFlotaOk").textContent = act.cantOk;
  document.getElementById("kpiCombFlotaExc").textContent = act.cantExc;
  document.getElementById("kpiCombFlotaGrua").textContent = act.cantGrua;

  const gaugeEl = document.getElementById("combGaugeChart");
  if (gaugeEl) {
    const angle = -90 + (eficiencia / 100) * 180;
    const colorPct = eficiencia >= 75 ? "#16a34a" : (eficiencia >= 50 ? "#f59e0b" : "#dc2626");
    gaugeEl.innerHTML = `
      <svg viewBox="0 0 180 105" class="w-36 h-24 overflow-visible">
        <path d="M 20 90 A 70 70 0 0 1 65 25" fill="none" stroke="#ef4444" stroke-width="18" stroke-linecap="butt"/>
        <path d="M 65 25 A 70 70 0 0 1 115 25" fill="none" stroke="#f59e0b" stroke-width="18" stroke-linecap="butt"/>
        <path d="M 115 25 A 70 70 0 0 1 160 90" fill="none" stroke="#16a34a" stroke-width="18" stroke-linecap="butt"/>
        <g transform="translate(90,90) rotate(${angle})">
          <polygon points="-3,0 0,-60 3,0" fill="#0f172a"/>
          <circle cx="0" cy="0" r="6" fill="#0f172a"/>
        </g>
      </svg>
      <div class="text-center -mt-1">
        <p class="text-2xl font-extrabold leading-none" style="color:${colorPct}">${eficiencia}%</p>
        <p class="text-[10px] font-bold text-slate-500 uppercase mt-0.5">En Rango</p>
      </div>`;
  }

  const donutEl = document.getElementById("combDonutChart");
  if (donutEl) {
    const totalL = act.litCamion + act.litCamioneta + act.litGrua;
    const pCam = totalL > 0 ? (act.litCamion / totalL) * 100 : 0;
    const pCta = totalL > 0 ? (act.litCamioneta / totalL) * 100 : 0;
    const pGru = totalL > 0 ? (act.litGrua / totalL) * 100 : 0;

    const r = 34;
    const c = 2 * Math.PI * r;
    const dCam = (pCam / 100) * c;
    const dCta = (pCta / 100) * c;
    const dGru = (pGru / 100) * c;

    donutEl.innerHTML = `
      <svg viewBox="0 0 100 100" class="w-24 h-24 shrink-0 -rotate-90">
        <circle cx="50" cy="50" r="${r}" fill="none" stroke="#e2e8f0" stroke-width="14"/>
        ${totalL > 0 ? `
          <circle cx="50" cy="50" r="${r}" fill="none" stroke="#f59e0b" stroke-width="14" stroke-dasharray="${dCam} ${c}" stroke-dashoffset="0"/>
          <circle cx="50" cy="50" r="${r}" fill="none" stroke="#0275d8" stroke-width="14" stroke-dasharray="${dCta} ${c}" stroke-dashoffset="${-dCam}"/>
          <circle cx="50" cy="50" r="${r}" fill="none" stroke="#16a34a" stroke-width="14" stroke-dasharray="${dGru} ${c}" stroke-dashoffset="${-(dCam + dCta)}"/>
        ` : ""}
      </svg>
      <div class="space-y-1.5 text-xs flex-1">
        <div class="flex justify-between items-center">
          <span class="inline-flex items-center gap-1.5 text-slate-700 font-semibold"><span class="w-2.5 h-2.5 rounded-full bg-amber-500"></span>Camiones</span>
          <span class="font-bold text-slate-900">${Math.round(pCam)}% <span class="text-[10px] text-slate-500 font-normal">(${formatearEnteroComb(act.litCamion)} L)</span></span>
        </div>
        <div class="flex justify-between items-center">
          <span class="inline-flex items-center gap-1.5 text-slate-700 font-semibold"><span class="w-2.5 h-2.5 rounded-full bg-[#0275d8]"></span>Camionetas</span>
          <span class="font-bold text-slate-900">${Math.round(pCta)}% <span class="text-[10px] text-slate-500 font-normal">(${formatearEnteroComb(act.litCamioneta)} L)</span></span>
        </div>
        <div class="flex justify-between items-center">
          <span class="inline-flex items-center gap-1.5 text-slate-700 font-semibold"><span class="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>Grúas</span>
          <span class="font-bold text-slate-900">${Math.round(pGru)}% <span class="text-[10px] text-slate-500 font-normal">(${formatearEnteroComb(act.litGrua)} L)</span></span>
        </div>
      </div>`;
  }

  const comboEl = document.getElementById("combMonthlyComboChart");
  if (comboEl) {
    const porMes = new Map();
    filtrados.forEach(m => {
      const key = `${m.anio}-${String(MESES_ORDEN.indexOf(m.mes)).padStart(2, "0")}`;
      if (!porMes.has(key)) {
        porMes.set(key, { label: `${m.mes.slice(0, 3)} ${m.anio.slice(2)}`, litros: 0, km: 0, litrosKm: 0, permPond: 0 });
      }
      const item = porMes.get(key);
      item.litros += m.litros;
      if (m.km > 0 && m.permitido > 0) {
        item.km += m.km;
        item.litrosKm += m.litros;
        item.permPond += (m.km / 100) * m.permitido;
      }
    });

    const serie = Array.from(porMes.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([, v]) => ({
        ...v,
        rend: v.km > 0 ? (v.litrosKm / v.km) * 100 : 0,
        permMeta: v.km > 0 ? (v.permPond / v.km) * 100 : 0
      }));

    if (serie.length === 0) {
      comboEl.innerHTML = `<p class="text-xs text-slate-500 py-10 text-center">Sin datos mensuales para el filtro seleccionado.</p>`;
    } else {
      const maxL = Math.max(...serie.map(s => s.litros), 1);
      const maxR = Math.max(...serie.map(s => Math.max(s.rend, s.permMeta)), 1);
      const minR = Math.max(0, Math.min(...serie.filter(s => s.rend > 0).map(s => Math.min(s.rend, s.permMeta))) * 0.8);
      const spanR = Math.max(maxR - minR, 1);

      const colW = Math.max(58, Math.floor(640 / serie.length));
      const W = Math.max(640, serie.length * colW + 40);
      const H = 250;

      const lineTop = 24;
      const lineBottom = 86;
      const lineH = lineBottom - lineTop;

      const barTop = 128;
      const barBottom = 222;
      const barMaxH = barBottom - barTop;

      const puntosLinea = [];
      const puntosMeta = [];

      const elementosSVG = serie.map((s, idx) => {
        const xCenter = 20 + idx * colW + colW / 2;
        const barW = Math.min(32, colW * 0.56);
        const barH = Math.max(4, (s.litros / maxL) * barMaxH);
        const barY = barBottom - barH;

        if (s.rend > 0) {
          const rendY = lineBottom - ((s.rend - minR) / spanR) * lineH;
          puntosLinea.push({ x: xCenter, y: rendY, rend: s.rend, excede: s.rend > s.permMeta + 0.05 });
          const metaY = lineBottom - ((s.permMeta - minR) / spanR) * lineH;
          puntosMeta.push({ x: xCenter, y: metaY });
        }

        const litrosFmt = s.litros >= 10000
          ? `${(s.litros / 1000).toFixed(1)}k`
          : Math.round(s.litros).toLocaleString("es-PY");

        return `
          <line x1="${xCenter}" y1="14" x2="${xCenter}" y2="${barBottom}" stroke="#e2e8f0" stroke-dasharray="2,3" stroke-width="1"/>
          <rect x="${xCenter - barW / 2}" y="${barY}" width="${barW}" height="${barH}" rx="4" fill="#f59e0b" opacity="0.9"/>
          <text x="${xCenter}" y="${barY - 5}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">${litrosFmt}</text>
          <text x="${xCenter}" y="240" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">${s.label}</text>
        `;
      }).join("");

      const polyReal = puntosLinea.map(p => `${p.x},${p.y}`).join(" ");
      const polyMeta = puntosMeta.map(p => `${p.x},${p.y}`).join(" ");

      const nodosSVG = puntosLinea.map(p => {
        const pillW = 34;
        const pillH = 15;
        const strokeCol = p.excede ? "#dc2626" : "#0275d8";
        return `
          <circle cx="${p.x}" cy="${p.y}" r="4" fill="#ffffff" stroke="${strokeCol}" stroke-width="2.3"/>
          <rect class="svg-pill-bg" x="${p.x - pillW / 2}" y="${p.y - 21}" width="${pillW}" height="${pillH}" rx="4" fill="#ffffff" stroke="${strokeCol}" stroke-width="1"/>
          <text x="${p.x}" y="${p.y - 10.5}" text-anchor="middle" font-size="9.5" font-weight="800" fill="${strokeCol}">${p.rend.toFixed(1)}</text>
        `;
      }).join("");

      comboEl.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" class="w-full h-60">
          <line x1="12" y1="104" x2="${W - 12}" y2="104" stroke="#cbd5e1" stroke-width="1"/>
          <line x1="12" y1="${barBottom}" x2="${W - 12}" y2="${barBottom}" stroke="#94a3b8" stroke-width="1.2"/>
          ${elementosSVG}
          ${puntosMeta.length > 1 ? `<polyline fill="none" stroke="#16a34a" stroke-dasharray="4,3" stroke-width="1.5" points="${polyMeta}"/>` : ""}
          ${puntosLinea.length > 1 ? `<polyline fill="none" stroke="#0275d8" stroke-width="2.4" points="${polyReal}"/>` : ""}
          ${nodosSVG}
        </svg>`;
    }
  }

  const { mejores, peores } = calcularRankingFlota(filtrados);
  renderListasRankingHTML(mejores, peores, "rankingCombMejor", "rankingCombPeor");
};

window.actualizarSeccionCombustibleEnGerencia = () => {
  const base = Array.isArray(window.registrosCombustible) ? window.registrosCombustible : [];
  const todos = base.map(calcularMetricasCombustible);
  if (todos.length === 0) return;

  const anios = Array.from(new Set(todos.map(t => t.anio))).sort();
  const anioRef = anios[anios.length - 1] || "2026";
  const delAnio = todos.filter(t => t.anio === anioRef);

  const badge = document.getElementById("gerCombPeriodoBadge");
  if (badge) badge.textContent = `Año ${anioRef} (${delAnio.length} reg.)`;

  let ok = 0, exc = 0, litTot = 0, gastoTot = 0, impNeto = 0, litDesv = 0;
  delAnio.forEach(m => {
    litTot += m.litros;
    gastoTot += m.importe;
    if (m.estado === "OK") ok++;
    if (m.estado === "EXCEDIDO") exc++;
    if (m.estado === "OK" || m.estado === "EXCEDIDO") {
      impNeto += m.impactoGs;
      litDesv += m.litrosDesvio;
    }
  });

  const evalTot = ok + exc;
  const efic = evalTot > 0 ? Math.round((ok / evalTot) * 100) : 0;

  const elEf = document.getElementById("gerCombEficiencia");
  if (elEf) {
    elEf.textContent = `${efic}%`;
    elEf.className = `text-2xl font-extrabold mt-0.5 ${efic >= 75 ? "text-emerald-700" : (efic >= 50 ? "text-amber-600" : "text-red-600")}`;
  }
  const elEfSub = document.getElementById("gerCombEficienciaSub");
  if (elEfSub) elEfSub.textContent = `${ok} de ${evalTot} en rango`;

  const elGasto = document.getElementById("gerCombGasto");
  if (elGasto) elGasto.textContent = `Gs. ${formatearEnteroComb(gastoTot)}`;
  const elLit = document.getElementById("gerCombLitros");
  if (elLit) elLit.textContent = `${formatearNumComb(litTot, 1)} L cargados`;

  const elImp = document.getElementById("gerCombImpacto");
  if (elImp) {
    elImp.textContent = `${impNeto > 0 ? "+" : ""}Gs. ${formatearEnteroComb(impNeto)}`;
    elImp.className = `text-xl font-extrabold mt-0.5 ${impNeto > 0 ? "text-red-600" : "text-emerald-700"}`;
  }
  const elBal = document.getElementById("gerCombBalanceL");
  if (elBal) elBal.textContent = `${litDesv > 0 ? "+" : ""}${formatearNumComb(litDesv, 1)} L desvío`;

  const { mejores, peores } = calcularRankingFlota(delAnio);
  const elPeorM = document.getElementById("gerCombPeorMovil");
  const elPeorD = document.getElementById("gerCombPeorDetalle");
  if (elPeorM && elPeorD) {
    if (peores.length > 0) {
      elPeorM.textContent = `Móvil ${peores[0].movil} (+Gs. ${formatearEnteroComb(peores[0].impactoGs)})`;
      elPeorD.textContent = peores[0].descripcion;
    } else {
      elPeorM.textContent = "Sin excesos";
      elPeorD.textContent = "Toda la flota en rango";
    }
  }

  renderListasRankingHTML(mejores, peores, "gerRankingCombMejor", "gerRankingCombPeor");
};

function setEstadoBotonImportar(procesando, texto = "Cruzar, Calcular y Previsualizar") {
  const btn = document.getElementById("btnConfirmarImportComb") ||
    document.querySelector("#modalImportarComb button[onclick*='procesarArchivoCombustible']");
  if (!btn) return;
  btn.disabled = procesando;
  btn.classList.toggle("opacity-60", procesando);
  btn.classList.toggle("cursor-not-allowed", procesando);
  btn.textContent = procesando ? "Procesando..." : texto;
}

window.filtrarBusquedaCombustible = (val) => {
  filtroBusquedaComb = String(val || "").trim().toLowerCase();
  renderCombustible();
};

window.filtrarBusquedaParametrosFlota = (val) => {
  filtroBusquedaParam = String(val || "").trim().toLowerCase();
  renderParametrosFlota();
};

window.renderCombustible = () => {
  const tbody = document.getElementById("tablaCombustibleDetalle");
  const baseAnio = obtenerRegistrosPorAnio();

  const kpiReg = document.getElementById("kpiCombReg");
  if (kpiReg) kpiReg.textContent = baseAnio.length;

  let filas = baseAnio.filter(m => {
    if (filtroBusquedaComb) {
      const texto = `${m.movil} ${m.descripcion} ${m.mes} ${m.anio}`.toLowerCase();
      if (!texto.includes(filtroBusquedaComb)) return false;
    }
    for (const [col, setVals] of Object.entries(filtrosExcelComb)) {
      if (setVals && !setVals.has(obtenerValorVisibleColComb(m, col))) {
        return false;
      }
    }
    return true;
  });

  filas.sort((a, b) => {
    const dir = ordenExcelComb.dir === "DESC" ? -1 : 1;
    const col = ordenExcelComb.col;
    if (col === "mes") {
      const d = MESES_ORDEN.indexOf(a.mes) - MESES_ORDEN.indexOf(b.mes);
      if (d !== 0) return d * dir;
      return String(a.movil).localeCompare(String(b.movil), undefined, { numeric: true });
    }
    const vA = obtenerValorVisibleColComb(a, col);
    const vB = obtenerValorVisibleColComb(b, col);
    const nA = Number(vA.replace(/\./g, "").replace(",", ".").replace(/[^\d.-]/g, ""));
    const nB = Number(vB.replace(/\./g, "").replace(",", ".").replace(/[^\d.-]/g, ""));
    if (!isNaN(nA) && !isNaN(nB) && /^[\+\-\d\.,]+$/.test(vA) && /^[\+\-\d\.,]+$/.test(vB)) {
      return (nA - nB) * dir;
    }
    return vA.localeCompare(vB, "es", { numeric: true }) * dir;
  });

  actualizarIconosFiltroExcelComb();

  if (tbody) {
    if (filas.length === 0) {
      tbody.innerHTML = `<tr><td colspan="15" class="py-8 text-center text-slate-500">No hay registros de combustible para los filtros seleccionados.</td></tr>`;
    } else {
      tbody.innerHTML = filas.map(m => {
        const badgeEstado = m.estado === "EXCEDIDO"
          ? `<span class="px-2 py-0.5 rounded-full bg-red-100 text-red-700 font-bold text-[10px]">🔴 Excedido</span>`
          : m.estado === "OK"
            ? `<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">🟢 En Rango</span>`
            : m.estado === "GRUA"
              ? `<span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold text-[10px]">🏗️ Grúa</span>`
              : `<span class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-bold text-[10px]">⚪ Sin datos</span>`;

        const desvTexto = (m.estado === "SIN_DATOS" || m.estado === "GRUA")
          ? `<span class="text-slate-400">-</span>`
          : `<span class="font-mono font-bold ${m.desvioL100 > 0 ? "text-red-600" : "text-emerald-700"}">${m.desvioL100 > 0 ? "+" : ""}${formatearNumComb(m.desvioL100, 2)}</span>`;

        const litDesvTexto = (m.estado === "SIN_DATOS" || m.estado === "GRUA")
          ? `<span class="text-slate-400">-</span>`
          : `<span class="font-mono font-bold ${m.litrosDesvio > 0 ? "text-red-600" : "text-emerald-700"}">${m.litrosDesvio > 0 ? "+" : ""}${formatearNumComb(m.litrosDesvio, 2)}</span>`;

        const impDesvTexto = (m.estado === "SIN_DATOS" || m.estado === "GRUA")
          ? `<span class="text-slate-400">-</span>`
          : `<span class="font-mono font-bold ${m.impactoGs > 0 ? "text-red-600" : "text-emerald-700"}">${m.impactoGs > 0 ? "+" : ""}${formatearEnteroComb(m.impactoGs)}</span>`;

        const idEsc = String(m.id ?? "").replace(/'/g, "\\'");
        const movEsc = String(m.movil ?? "").replace(/'/g, "\\'");
        const mesEsc = String(`${m.mes} ${m.anio}`).replace(/'/g, "\\'");

        return `
          <tr class="hover:bg-blue-50/40">
            <td class="py-2 px-2 text-center font-bold text-[#04218a] border-r border-slate-100">${m.movil}</td>
            <td class="py-2 px-2.5 font-medium text-slate-800 border-r border-slate-100">${m.descripcion}</td>
            <td class="py-2 px-2 text-center text-slate-700 border-r border-slate-100">${m.anio}</td>
            <td class="py-2 px-2 text-slate-700 border-r border-slate-100">${m.mes}</td>
            <td class="py-2 px-2 text-right font-mono border-r border-slate-100">${m.km > 0 ? formatearEnteroComb(m.km) : "0"}</td>
            <td class="py-2 px-2 text-right font-mono font-semibold border-r border-slate-100">${formatearNumComb(m.litros, 2)}</td>
            <td class="py-2 px-2 text-right font-mono border-r border-slate-100">${m.rendReal > 0 ? formatearNumComb(m.rendReal, 2) : "-"}</td>
            <td class="py-2 px-2 text-right border-r border-slate-100">
              <input type="number" step="any" min="0" value="${m.permitido}"
                onchange="actualizarPermitidoComb('${idEsc}', this.value)"
                class="w-16 px-1.5 py-0.5 text-right font-mono text-xs border border-slate-300 rounded bg-white">
            </td>
            <td class="py-2 px-2 text-right border-r border-slate-100">${desvTexto}</td>
            <td class="py-2 px-2 text-right border-r border-slate-100">${litDesvTexto}</td>
            <td class="py-2 px-2 text-center border-r border-slate-100 whitespace-nowrap">${badgeEstado}</td>
            <td class="py-2 px-2 text-right font-mono border-r border-slate-100">${m.precioLitro > 0 ? formatearEnteroComb(m.precioLitro) : "-"}</td>
            <td class="py-2 px-2 text-right font-mono font-bold text-slate-900 border-r border-slate-100">${formatearEnteroComb(m.importe)}</td>
            <td class="py-2 px-2 text-right border-r border-slate-100">${impDesvTexto}</td>
            <td class="no-print py-2 px-1.5 text-center">
              <button type="button" onclick="eliminarCombustible('${idEsc}', '${movEsc}', '${mesEsc}')" class="text-red-600 hover:text-red-800 font-bold px-1.5 py-0.5 rounded hover:bg-red-50" title="Eliminar registro">✕</button>
            </td>
          </tr>`;
      }).join("");
    }
  }

  if (!document.getElementById("view-comb-kpis")?.classList.contains("hidden")) {
    renderKpisCombustible();
  }
  if (!document.getElementById("view-comb-resumen")?.classList.contains("hidden")) {
    renderCombustibleResumen();
  }
  if (!document.getElementById("view-comb-parametros")?.classList.contains("hidden")) {
    renderParametrosFlota();
  }
  actualizarSeccionCombustibleEnGerencia();
};

window.renderCombustibleResumen = () => {
  const tbody = document.getElementById("tablaCombustibleResumen");
  if (!tbody) return;

  const baseAnio = obtenerRegistrosPorAnio();
  const mapa = new Map();

  baseAnio.forEach(m => {
    const key = String(m.movil || "").trim();
    if (!key) return;
    if (!mapa.has(key)) {
      mapa.set(key, {
        movil: key,
        descripcion: m.descripcion,
        meses: new Set(),
        km: 0,
        litros: 0,
        permitido: m.permitido,
        litrosDesvio: 0,
        mesesExc: 0,
        importe: 0,
        sobrecosto: 0,
        ahorro: 0,
        impactoGs: 0
      });
    }
    const obj = mapa.get(key);
    obj.meses.add(`${m.mes} ${m.anio}`);
    obj.km += m.km;
    obj.litros += m.litros;
    if (m.permitido > 0) obj.permitido = m.permitido;
    obj.importe += m.importe;
    if (m.estado === "OK" || m.estado === "EXCEDIDO") {
      obj.litrosDesvio += m.litrosDesvio;
      obj.impactoGs += m.impactoGs;
      if (m.impactoGs > 0) obj.sobrecosto += m.impactoGs;
      else obj.ahorro += m.impactoGs;
    }
    if (m.estado === "EXCEDIDO") obj.mesesExc++;
  });

  const filas = Array.from(mapa.values()).sort((a, b) =>
    a.movil.localeCompare(b.movil, undefined, { numeric: true })
  );

  if (filas.length === 0) {
    tbody.innerHTML = `<tr><td colspan="13" class="py-8 text-center text-slate-500">Sin datos para el resumen por móvil.</td></tr>`;
    return;
  }

  tbody.innerHTML = filas.map(v => {
    const rendProm = v.km > 0 ? (v.litros / v.km) * 100 : 0;
    return `
      <tr class="hover:bg-blue-50/40">
        <td class="py-2 px-2.5 text-center font-bold text-[#04218a] border-r border-slate-100">${v.movil}</td>
        <td class="py-2 px-2.5 font-medium text-slate-800 border-r border-slate-100">${v.descripcion}</td>
        <td class="py-2 px-2 text-center border-r border-slate-100">${v.meses.size}</td>
        <td class="py-2 px-2.5 text-right font-mono border-r border-slate-100">${formatearEnteroComb(v.km)}</td>
        <td class="py-2 px-2.5 text-right font-mono border-r border-slate-100">${formatearNumComb(v.litros, 2)}</td>
        <td class="py-2 px-2.5 text-right font-mono border-r border-slate-100">${rendProm > 0 ? formatearNumComb(rendProm, 2) : "-"}</td>
        <td class="py-2 px-2.5 text-right font-mono border-r border-slate-100">${v.permitido > 0 ? formatearNumComb(v.permitido, 1) : "0 (Grúa)"}</td>
        <td class="py-2 px-2.5 text-right font-mono font-bold border-r border-slate-100 ${v.litrosDesvio > 0 ? "text-red-600" : "text-emerald-700"}">${v.litrosDesvio > 0 ? "+" : ""}${formatearNumComb(v.litrosDesvio, 2)}</td>
        <td class="py-2 px-2 text-center font-bold border-r border-slate-100 ${v.mesesExc > 0 ? "text-red-600" : "text-slate-600"}">${v.mesesExc}</td>
        <td class="py-2 px-2.5 text-right font-mono font-bold border-r border-slate-100">${formatearEnteroComb(v.importe)}</td>
        <td class="py-2 px-2.5 text-right font-mono text-red-600 border-r border-slate-100">+${formatearEnteroComb(v.sobrecosto)}</td>
        <td class="py-2 px-2.5 text-right font-mono text-emerald-700 border-r border-slate-100">-${formatearEnteroComb(Math.abs(v.ahorro))}</td>
        <td class="py-2 px-2.5 text-right font-mono font-extrabold ${v.impactoGs > 0 ? "text-red-600" : "text-emerald-700"}">${v.impactoGs > 0 ? "+" : ""}${formatearEnteroComb(v.impactoGs)}</td>
      </tr>`;
  }).join("");
};

window.renderParametrosFlota = () => {
  const tbody = document.getElementById("tablaParametrosFlota");
  if (!tbody) return;

  const lista = flotaCatalogo
    .filter(f => {
      if (!filtroBusquedaParam) return true;
      return `${f.movil} ${f.descripcion} ${f.permitido}`.toLowerCase().includes(filtroBusquedaParam);
    })
    .sort((a, b) => String(a.movil).localeCompare(String(b.movil), undefined, { numeric: true }));

  tbody.innerHTML = lista.map(f => {
    const perm = Number(f.permitido) || 0;
    const tipoControl = perm === 0 ? "Grúa / Horómetro" : "Rendimiento L/100 km";
    const movEsc = String(f.movil).replace(/'/g, "\\'");
    return `
      <tr class="hover:bg-blue-50/40">
        <td class="py-2 px-3 text-center font-bold text-[#04218a] border-r border-slate-100">${f.movil}</td>
        <td class="py-2 px-3 border-r border-slate-100">
          <input type="text" value="${String(f.descripcion || "").replace(/"/g, "&quot;")}"
            onchange="editarDescripcionParametro('${movEsc}', this.value)"
            class="w-full px-2 py-1 text-xs border border-slate-200 rounded bg-white">
        </td>
        <td class="py-2 px-3 text-center text-slate-600 border-r border-slate-100">${tipoControl}</td>
        <td class="py-2 px-3 text-center border-r border-slate-100">
          <input type="number" step="any" min="0" value="${perm}"
            onchange="editarPermitidoParametro('${movEsc}', this.value)"
            class="w-24 px-2 py-1 text-right font-mono text-xs border border-slate-300 rounded bg-white">
        </td>
        <td class="no-print py-2 px-2 text-center">
          <button type="button" onclick="eliminarParametroFlota('${movEsc}')" class="text-red-600 hover:text-red-800 font-bold px-1.5 py-0.5 rounded hover:bg-red-50">✕</button>
        </td>
      </tr>`;
  }).join("");
};

window.agregarParametroFlota = () => {
  const mov = String(document.getElementById("nuevoParamMovil")?.value || "").trim();
  const desc = String(document.getElementById("nuevoParamDesc")?.value || "").trim();
  const perm = parsearNumeroFlexible(document.getElementById("nuevoParamPerm")?.value || 0);
  if (!mov || !desc) return alert("Ingresa el número de móvil y la descripción/chapa.");

  const idx = flotaCatalogo.findIndex(f => String(f.movil).trim() === mov);
  if (idx >= 0) {
    flotaCatalogo[idx] = { movil: mov, descripcion: desc, permitido: perm };
  } else {
    flotaCatalogo.push({ movil: mov, descripcion: desc, permitido: perm });
  }
  guardarCatalogoLocal();
  document.getElementById("nuevoParamMovil").value = "";
  document.getElementById("nuevoParamDesc").value = "";
  document.getElementById("nuevoParamPerm").value = "";
  renderParametrosFlota();
  renderCombustible();
};

window.editarDescripcionParametro = (mov, nuevaDesc) => {
  const item = flotaCatalogo.find(f => String(f.movil).trim() === String(mov).trim());
  if (!item) return;
  item.descripcion = String(nuevaDesc || "").trim();
  guardarCatalogoLocal();
  renderCombustible();
};

window.editarPermitidoParametro = (mov, nuevoPerm) => {
  const item = flotaCatalogo.find(f => String(f.movil).trim() === String(mov).trim());
  if (!item) return;
  item.permitido = parsearNumeroFlexible(nuevoPerm);
  guardarCatalogoLocal();
  renderCombustible();
};

window.eliminarParametroFlota = (mov) => {
  if (!confirm(`¿Quitar el Móvil ${mov} del catálogo de parámetros?`)) return;
  flotaCatalogo = flotaCatalogo.filter(f => String(f.movil).trim() !== String(mov).trim());
  guardarCatalogoLocal();
  renderParametrosFlota();
};

function asegurarPanelVistaPreviaImport() {
  const modal = document.getElementById("modalImportarComb");
  if (!modal) return null;
  let panel = document.getElementById("combVistaPreviaBox");
  if (!panel) {
    panel = document.createElement("div");
    panel.id = "combVistaPreviaBox";
    panel.className = "hidden mt-3 p-3 rounded-lg border border-blue-200 bg-blue-50/70 text-xs space-y-2";
    const body = modal.querySelector(".space-y-4") || modal.querySelector("form") || modal;
    body.appendChild(panel);
  }
  return panel;
}

function mostrarVistaPreviaImportacion(nuevosRegistros, aniosArr, modo) {
  registrosPendientesImport = { nuevosRegistros, aniosArr, modo };
  const panel = asegurarPanelVistaPreviaImport();
  if (!panel) return;

  const sinCatalogo = Array.from(new Set(
    nuevosRegistros
      .filter(r => !flotaCatalogo.some(f => String(f.movil).trim() === String(r.movil).trim()))
      .map(r => r.movil)
  ));

  const totalLitros = nuevosRegistros.reduce((acc, r) => acc + (Number(r.litros) || 0), 0);
  const totalKm = nuevosRegistros.reduce((acc, r) => acc + (Number(r.distancia_km) || 0), 0);

  const muestra = nuevosRegistros.slice(0, 6).map(r => `
    <tr class="border-t border-blue-100">
      <td class="py-1 px-2 font-bold text-[#04218a]">${r.movil}</td>
      <td class="py-1 px-2 text-slate-700 truncate max-w-[160px]">${r.descripcion}</td>
      <td class="py-1 px-2 text-slate-600">${r.mes}</td>
      <td class="py-1 px-2 text-right font-mono">${formatearNumComb(r.litros, 1)} L</td>
      <td class="py-1 px-2 text-right font-mono">${formatearEnteroComb(r.distancia_km)} km</td>
    </tr>
  `).join("");

  panel.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2">
      <span class="font-bold text-[#04218a]">Vista previa: ${nuevosRegistros.length} registros (${aniosArr.join(", ") || "2026"})</span>
      <span class="text-slate-600 font-mono">${formatearNumComb(totalLitros, 1)} L - ${formatearEnteroComb(totalKm)} km</span>
    </div>
    ${sinCatalogo.length > 0 ? `
      <div class="p-2 rounded bg-amber-100/80 border border-amber-300 text-amber-900 text-[11px]">
        <b>Móviles no registrados en catálogo:</b> ${sinCatalogo.join(", ")} (se importarán igual con su ID).
      </div>
    ` : ""}
    <div class="max-h-36 overflow-auto rounded border border-blue-200 bg-white">
      <table class="w-full text-left text-[11px]">
        <thead class="bg-slate-100 text-slate-600">
          <tr>
            <th class="py-1 px-2">Móvil</th>
            <th class="py-1 px-2">Descripción</th>
            <th class="py-1 px-2">Período</th>
            <th class="py-1 px-2 text-right">Litros</th>
            <th class="py-1 px-2 text-right">Km</th>
          </tr>
        </thead>
        <tbody>${muestra}</tbody>
      </table>
    </div>
    <div class="flex justify-end gap-2 pt-1">
      <button type="button" onclick="cancelarVistaPreviaImport()" class="px-3 py-1 rounded bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold text-xs">
        Cancelar
      </button>
      <button type="button" onclick="confirmarGuardadoImportComb()" class="px-3 py-1 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs">
        Confirmar e Importar (${nuevosRegistros.length})
      </button>
    </div>
  `;
  panel.classList.remove("hidden");
}

window.cancelarVistaPreviaImport = () => {
  registrosPendientesImport = null;
  const panel = document.getElementById("combVistaPreviaBox");
  if (panel) {
    panel.classList.add("hidden");
    panel.innerHTML = "";
  }
  setEstadoBotonImportar(false);
};

window.confirmarGuardadoImportComb = async () => {
  if (!registrosPendientesImport) return;
  const { nuevosRegistros, aniosArr, modo } = registrosPendientesImport;
  const anioPorDefecto = aniosArr[aniosArr.length - 1] || String(new Date().getFullYear());

  try {
    setEstadoBotonImportar(true, "Guardando...");
    if (modo === "reemplazar") {
      const { error: delErr } = await supabaseClient.from("combustible").delete().neq("id", 0);
      if (delErr) throw new Error("Error limpiando historial anterior: " + delErr.message);
    }

    const { error } = await supabaseClient.from("combustible").insert(nuevosRegistros);
    if (error) throw new Error("Error importando combustible: " + error.message);

    await cargarDatosDesdeSupabase();

    ["filtroAnioComb", "filtroKpiCombAnio"].forEach(id => {
      const sel = document.getElementById(id);
      if (sel) {
        if (!Array.from(sel.options).some(o => o.value === anioPorDefecto)) {
          const opt = document.createElement("option");
          opt.value = anioPorDefecto;
          opt.textContent = anioPorDefecto;
          sel.appendChild(opt);
        }
        sel.value = anioPorDefecto;
      }
    });

    if (typeof window.renderCombustible === "function") {
      window.renderCombustible();
    }

    cancelarVistaPreviaImport();
    cerrarModalCombustible();
    alert(`¡Listo! Se detectó automáticamente el año ${aniosArr.join(", ")} y se cargaron ${nuevosRegistros.length} registros.`);
  } catch (err) {
    alert(err.message || "Ocurrió un error al guardar en Supabase.");
  } finally {
    setEstadoBotonImportar(false);
  }
};

window.abrirModalCombustible = () => {
  cancelarVistaPreviaImport();
  document.getElementById("modalImportarComb").classList.replace("hidden", "flex");
};

window.cerrarModalCombustible = () => {
  cancelarVistaPreviaImport();
  document.getElementById("modalImportarComb").classList.replace("flex", "hidden");
};

window.procesarArchivoCombustible = async () => {
  const fileDist = document.getElementById("inputArchivoCombDist")?.files?.[0] || null;
  const fileRef = document.getElementById("inputArchivoComb")?.files?.[0] || null;

  if (!fileDist && !fileRef) {
    return alert("Selecciona al menos un archivo: Distancias (1.xls) y/o Recargas (2.xls).");
  }

  const modo = document.querySelector('input[name="modoComb"]:checked')?.value || "agregar";
  if (modo === "reemplazar" && typeof esAdmin === "function" && !esAdmin()) {
    return alert("Solo el Administrador (Guillermo) puede reemplazar todo el historial.");
  }

  const norm = (txt) => String(txt || "")
    .replace(/\r?\n/g, " ")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  const leerMatrizExcel = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const wb = XLSX.read(new Uint8Array(e.target.result), { type: "array" });
        const sheetName = wb.SheetNames.find(n =>
          /rptfleetdistances|rptfleetrefueling|control|detalle|consumo|combustible/i.test(n)
        ) || wb.SheetNames[0];
        const rows = XLSX.utils.sheet_to_json(wb.Sheets[sheetName], { header: 1, defval: "" });
        resolve({ rows, fileName: file.name, sheetName });
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(new Error(`No se pudo leer el archivo ${file.name}`));
    reader.readAsArrayBuffer(file);
  });

  const detectarPeriodoMatriz = (rows, fileName) => {
    for (let r = 0; r < Math.min(8, rows.length); r++) {
      const linea = rows[r].join(" ");
      const mLat = linea.match(/(\d{1,2})[/-](\d{1,2})[/-](20\d{2})/);
      if (mLat) {
        const idx = Number(mLat[2]) - 1;
        if (idx >= 0 && idx < 12) return { mes: MESES_ORDEN[idx], anio: mLat[3] };
      }
      const mIso = linea.match(/(20\d{2})[/-](\d{1,2})[/-](\d{1,2})/);
      if (mIso) {
        const idx = Number(mIso[2]) - 1;
        if (idx >= 0 && idx < 12) return { mes: MESES_ORDEN[idx], anio: mIso[1] };
      }
    }
    return {
      anio: detectarAnioDesdeTexto(fileName) || String(new Date().getFullYear()),
      mes: detectarMesDesdeTexto(fileName) || MESES_ORDEN[new Date().getMonth()]
    };
  };

  setEstadoBotonImportar(true, "Cruzando archivos...");

  try {
    const leidos = await Promise.all([
      fileDist ? leerMatrizExcel(fileDist) : Promise.resolve(null),
      fileRef ? leerMatrizExcel(fileRef) : Promise.resolve(null)
    ]);

    const mapaDistancias = new Map();
    const mapaRecargas = new Map();
    const aniosDetectados = new Set();
    let periodoDefecto = {
      anio: String(new Date().getFullYear()),
      mes: MESES_ORDEN[new Date().getMonth()]
    };

    for (const item of leidos) {
      if (!item || !item.rows || item.rows.length === 0) continue;
      const { rows, fileName, sheetName } = item;
      const periodo = detectarPeriodoMatriz(rows, fileName);
      periodoDefecto = periodo;

      const esReporteDistancias = /rptfleetdistances/i.test(sheetName) ||
        rows.some(r => r.some(c => norm(c).includes("dist. en km") || norm(c).includes("distancias recorridas")));

      const esReporteRecargas = /rptfleetrefueling/i.test(sheetName) ||
        rows.some(r => r.some(c => norm(c).includes("recargas de combustible") || norm(c).includes("lts/100km")));

      if (esReporteDistancias) {
        let headerIdx = rows.findIndex(r =>
          r.some(c => norm(c) === "id") &&
          r.some(c => norm(c).includes("dist"))
        );
        if (headerIdx === -1) headerIdx = 3;

        const headers = rows[headerIdx].map(norm);
        const idxId = headers.findIndex(h => h === "id");
        const idxMov = headers.findIndex(h => h.includes("movil"));
        const idxDesc = headers.findIndex(h => h.includes("descrip") || h.includes("chapa") || h.includes("vehiculo"));
        const idxKm = headers.findIndex(h => h.includes("dist"));

        for (let r = headerIdx + 1; r < rows.length; r++) {
          const row = rows[r];
          const idVal = String(row[idxId >= 0 ? idxId : 0] || "").trim();
          if (!idVal || idVal.startsWith("*") || /^total/i.test(idVal)) continue;

          const movRaw = String(row[idxMov >= 0 ? idxMov : 1] || "").trim();
          const { movNum, descExtraida } = parsearCeldaMovil(movRaw);
          const movil = movNum || movRaw;
          if (!movil) continue;

          const descExcel = idxDesc >= 0 ? String(row[idxDesc] || "").trim() : "";
          const km = parsearNumeroFlexible(row[idxKm >= 0 ? idxKm : 8]);

          mapaDistancias.set(idVal, {
            id: idVal,
            movil,
            descripcion: descExcel || descExtraida || "",
            km,
            mes: periodo.mes,
            anio: periodo.anio
          });
        }
      } else if (esReporteRecargas) {
        let headerIdx = rows.findIndex(r =>
          r.some(c => norm(c) === "id") &&
          r.some(c => norm(c).includes("litros"))
        );
        if (headerIdx === -1) headerIdx = 4;

        const headers = rows[headerIdx].map(norm);
        const idxId = headers.findIndex(h => h === "id");
        const idxFecha = headers.findIndex(h => h === "fecha" || h.includes("fecha"));
        const idxLitros = headers.findIndex(h => h.includes("litros"));
        const idxImporte = headers.findIndex(h => h.includes("importe"));

        let bloqueActual = null;

        const cerrarBloqueRef = () => {
          if (!bloqueActual || !bloqueActual.id) return;
          const datos = bloqueActual.filaSubtotal || {
            litros: bloqueActual.sumaLitros,
            importe: bloqueActual.sumaImporte
          };
          if (datos.litros === 0 && datos.importe === 0) return;

          mapaRecargas.set(bloqueActual.id, {
            id: bloqueActual.id,
            movil: bloqueActual.movil || bloqueActual.id,
            descripcion: bloqueActual.descripcion || "",
            litros: datos.litros,
            importe: datos.importe,
            mes: bloqueActual.mes || periodo.mes,
            anio: bloqueActual.anio || periodo.anio
          });
        };

        for (let r = headerIdx + 1; r < rows.length; r++) {
          const row = rows[r];
          const col0 = String(row[idxId >= 0 ? idxId : 0] || "").trim();
          const fechaVal = idxFecha >= 0 ? row[idxFecha] : "";
          const litros = idxLitros >= 0 ? parsearNumeroFlexible(row[idxLitros]) : 0;
          const importe = idxImporte >= 0 ? parsearNumeroFlexible(row[idxImporte]) : 0;

          if (col0) {
            if (col0.startsWith("*")) {
              cerrarBloqueRef();
              bloqueActual = null;
              continue;
            }
            cerrarBloqueRef();
            const partes = col0.split(/\s+/);
            const idUnidad = partes[0];
            const { movNum, descExtraida } = parsearCeldaMovil(col0);
            const descLimpia = descExtraida ? descExtraida.split(" - ")[0].trim() : "";

            bloqueActual = {
              id: idUnidad,
              movil: movNum || idUnidad,
              descripcion: descLimpia,
              mes: null,
              anio: null,
              sumaLitros: 0,
              sumaImporte: 0,
              filaSubtotal: null
            };
            continue;
          }

          if (!bloqueActual) continue;

          if (fechaVal !== "" && fechaVal !== null && fechaVal !== undefined) {
            const { mes, anio } = extraerMesAnioDeFecha(fechaVal, periodo.mes, periodo.anio);
            if (!bloqueActual.mes) bloqueActual.mes = mes;
            if (!bloqueActual.anio) bloqueActual.anio = anio;
            bloqueActual.sumaLitros += litros;
            bloqueActual.sumaImporte += importe;
          } else if (litros > 0 || importe > 0) {
            bloqueActual.filaSubtotal = { litros, importe };
          }
        }
        cerrarBloqueRef();
      } else {
        let headerIdx = rows.findIndex(r => r.some(c => {
          const h = norm(c);
          return h === "id" || h.includes("movil");
        }));
        if (headerIdx === -1) headerIdx = 0;

        const headers = rows[headerIdx].map(norm);
        const col = {
          id: headers.findIndex(h => h === "id"),
          movil: headers.findIndex(h => h.includes("movil") || h === "id"),
          fecha: headers.findIndex(h => h === "fecha"),
          desc: headers.findIndex(h => h.includes("vehiculo") || h.includes("descripcion") || h.includes("chapa")),
          anio: headers.findIndex(h => h === "anio" || h === "ano"),
          mes: headers.findIndex(h => h === "mes" || h.startsWith("mes ")),
          km: headers.findIndex(h => h.includes("distancia") || h.includes("recorrida") || h.includes("(km)")),
          litros: headers.findIndex(h => h.includes("combustible cargado") || h.includes("litros") || h.includes("(l)")),
          perm: headers.findIndex(h => h.includes("permitido")),
          importe: headers.findIndex(h => h.includes("importe total") || h.includes("importe") || h.includes("gasto"))
        };

        if (col.movil === -1 && col.id !== -1) col.movil = col.id;
        if (col.movil === -1 || col.litros === -1) {
          throw new Error("El archivo Excel debe incluir las columnas 'ID' / 'Móvil' y 'Litros'.");
        }

        for (let i = headerIdx + 1; i < rows.length; i++) {
          const r = rows[i];
          const movRaw = String(r[col.movil] || "").trim();
          if (!movRaw || movRaw.startsWith("*") || /total/i.test(movRaw)) continue;

          const { movNum, descExtraida } = parsearCeldaMovil(movRaw);
          if (!movNum) continue;

          const anioFila = (col.anio >= 0 && String(r[col.anio] || "").trim())
            ? (detectarAnioDesdeTexto(r[col.anio]) || String(r[col.anio]).trim())
            : ((col.mes >= 0 && detectarAnioDesdeTexto(r[col.mes])) || periodo.anio);

          let mesSolo = periodo.mes;
          if (col.mes >= 0 && String(r[col.mes] || "").trim()) {
            mesSolo = detectarMesDesdeTexto(r[col.mes]) || separarMesYAnio(r[col.mes]).mes;
          }

          const km = col.km >= 0 ? parsearNumeroFlexible(r[col.km]) : 0;
          const litros = parsearNumeroFlexible(r[col.litros]);
          const permExcel = col.perm >= 0 ? parsearNumeroFlexible(r[col.perm]) : 0;
          const importe = col.importe >= 0 ? parsearNumeroFlexible(r[col.importe]) : 0;
          const descExcel = col.desc >= 0 ? String(r[col.desc] || "").trim() : "";

          if (km === 0 && litros === 0 && importe === 0) continue;

          const clave = `${movNum}_${mesSolo}_${anioFila}`;
          mapaDistancias.set(clave, {
            id: clave,
            movil: movNum,
            descripcion: descExcel || descExtraida || "",
            km,
            mes: mesSolo,
            anio: anioFila
          });
          mapaRecargas.set(clave, {
            id: clave,
            movil: movNum,
            descripcion: descExcel || descExtraida || "",
            litros,
            importe,
            permitido: permExcel,
            mes: mesSolo,
            anio: anioFila
          });
        }
      }
    }

    const todosIds = Array.from(new Set([...mapaDistancias.keys(), ...mapaRecargas.keys()]));
    const nuevosRegistros = [];

    for (const id of todosIds) {
      const d = mapaDistancias.get(id);
      const rf = mapaRecargas.get(id);

      const movil = (d?.movil || rf?.movil || id).trim();
      const infoCat = obtenerInfoMovil(movil);

      const descCandidata = (d?.descripcion || rf?.descripcion || "").trim();
      const descripcion = (descCandidata && !/^sin descripci/i.test(descCandidata))
        ? descCandidata
        : infoCat.descripcion;

      const mesFinal = rf?.mes || d?.mes || periodoDefecto.mes;
      const anioFinal = rf?.anio || d?.anio || periodoDefecto.anio;
      const km = d ? d.km : 0;
      const litros = rf ? rf.litros : 0;
      const importe = rf ? rf.importe : 0;
      const permitido = (rf?.permitido && rf.permitido > 0) ? rf.permitido : infoCat.permitido;

      if (km === 0 && litros === 0 && importe === 0) continue;

      aniosDetectados.add(anioFinal);
      nuevosRegistros.push({
        movil,
        descripcion,
        mes: `${mesFinal} ${anioFinal}`,
        distancia_km: km,
        litros,
        permitido,
        importe_gs: importe,
        cargado_por: typeof usuarioActual !== "undefined" ? usuarioActual : "Sistema"
      });
    }

    nuevosRegistros.sort((a, b) =>
      String(a.movil).localeCompare(String(b.movil), undefined, { numeric: true })
    );

    if (nuevosRegistros.length === 0) {
      return alert("No se encontraron filas válidas de vehículos al procesar los archivos.");
    }

    const aniosArr = Array.from(aniosDetectados).sort();
    mostrarVistaPreviaImportacion(nuevosRegistros, aniosArr.length ? aniosArr : [periodoDefecto.anio], modo);
  } catch (err) {
    console.error(err);
    alert(err.message || "Ocurrió un error al procesar los archivos de combustible.");
  } finally {
    setEstadoBotonImportar(false);
  }
};

window.exportarCombustibleExcel = () => {
  const baseAnio = obtenerRegistrosPorAnio();
  const anioSel = document.getElementById("filtroAnioComb")?.value || "TODOS";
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
    "Estado de Rendimiento": m.estado === "OK" ? "En Rango" : (m.estado === "EXCEDIDO" ? "Excedido" : m.estado),
    "Precio Promedio (Gs./L)": m.precioLitro > 0 ? Math.round(m.precioLitro) : "",
    "Importe Total (Gs.)": Math.round(m.importe),
    "Impacto Desvío (Gs.)": (m.estado === "EXCEDIDO" || m.estado === "OK") ? Math.round(m.impactoGs) : ""
  })));
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Control de Combustible");
  XLSX.writeFile(wb, `Control_Combustible_${anioSel}_MV_${new Date().toISOString().slice(0, 10)}.xlsx`);
};
