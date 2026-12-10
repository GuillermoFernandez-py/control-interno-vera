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

function clasificarTipoUnidad(descripcion, estado) {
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
    tipoUnidad: clasificarTipoUnidad(descripcion, estado),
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
  renderCombustible();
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
  const todos = registrosCombustible.map(calcularMetricasCombustible);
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
  const todos = registrosCombustible.map(calcularMetricasCombustible);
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

function actualizarSeccionCombustibleEnGerencia() {
  const todos = registrosCombustible.map(calcularMetricasCombustible);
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
}
let filtroBusquedaComb = "";
let filtroBusquedaParam = "";
let registrosPendientesImport = null;

function setEstadoBotonImportar(procesando, texto = "Calcular e Importar") {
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

    const filtroAnio = document.getElementById("filtroAnioComb");
    if (filtroAnio) {
      filtroAnio.value = anioPorDefecto;
      sincronizarFiltroAnioComb("tabla");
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

window.renderCombustible = () => {
  const columnasFiltradas = Object.keys(filtrosExcelComb);
  const baseAnio = obtenerRegistrosPorAnio();

  const filtrados = baseAnio.filter(m => {
    if (filtroBusquedaComb) {
      const txt = `${m.movil || ""} ${m.descripcion || ""}`.toLowerCase();
      if (!txt.includes(filtroBusquedaComb)) return false;
    }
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
  document.getElementById("kpiCombReg").textContent = filtrados.length;

  renderKpisCombustible();
  actualizarSeccionCombustibleEnGerencia();

  const tbody = document.getElementById("tablaCombustibleDetalle");
  if (filtrados.length === 0) {
    tbody.innerHTML = `<tr><td colspan="15" class="py-6 text-center text-xs text-slate-500">No hay registros de combustible para el año/filtros seleccionados.</td></tr>`;
  } else {
    tbody.innerHTML = filtrados.map(m => {
      let badgeEstado = `<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-600">Sin datos</span>`;
      if (m.estado === "EXCEDIDO") badgeEstado = `<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-red-100 text-red-800 border border-red-300">Excedido</span>`;
      else if (m.estado === "OK") badgeEstado = `<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">En Rango</span>`;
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
  if (!tbody) return;
  const ordenados = [...flotaCatalogo]
    .filter(item => {
      if (!filtroBusquedaParam) return true;
      const txt = `${item.movil || ""} ${item.descripcion || ""}`.toLowerCase();
      return txt.includes(filtroBusquedaParam);
    })
    .sort((a, b) => String(a.movil).localeCompare(String(b.movil), undefined, { numeric: true }));

  if (ordenados.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="py-6 text-center text-xs text-slate-500">No hay móviles cargados en el catálogo.</td></tr>`;
    return;
  }

  tbody.innerHTML = ordenados.map(item => `
    <tr class="hover:bg-blue-50/50">
      <td class="py-2 px-3 text-center font-bold text-[#04218a] border-r border-slate-200">${item.movil}</td>
      <td class="py-1.5 px-3 font-medium text-slate-800 border-r border-slate-200">
        <input type="text" value="${String(item.descripcion || "").replace(/"/g, "&quot;")}"
          onchange="actualizarDescripcionCatalogo('${item.movil}', this.value)"
          class="w-full bg-transparent hover:bg-white focus:bg-white px-2 py-1 rounded border border-transparent focus:border-slate-300 text-xs font-medium text-slate-800">
      </td>
      <td class="py-2 px-3 text-center border-r border-slate-200">
        ${item.permitido > 0
          ? `<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-100 text-blue-800">Control por Km (L/100)</span>`
          : `<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-800">Grúa / Horómetro</span>`}
      </td>
      <td class="py-1.5 px-3 text-center border-r border-slate-200">
        <input type="number" step="any" min="0" value="${item.permitido}"
          onchange="actualizarParametroCatalogo('${item.movil}', this.value)"
          class="cream-input w-20 px-2 py-1 text-center font-bold rounded text-xs">
      </td>
      <td class="no-print py-1.5 px-2 text-center">
        <button type="button" onclick="eliminarParametroFlota('${item.movil}')"
          title="Eliminar móvil ${item.movil} del catálogo"
          class="text-red-600 hover:text-white hover:bg-red-600 font-bold text-xs px-2.5 py-1 rounded transition">
          ✕
        </button>
      </td>
    </tr>
  `).join("");
};

window.actualizarDescripcionCatalogo = (movil, nuevaDesc) => {
  const item = flotaCatalogo.find(f => String(f.movil) === String(movil));
  if (item && nuevaDesc.trim()) {
    item.descripcion = nuevaDesc.trim().toUpperCase();
    guardarCatalogoLocal();
  }
};

window.eliminarParametroFlota = (movil) => {
  const item = flotaCatalogo.find(f => String(f.movil) === String(movil));
  const nombre = item ? `${item.movil} (${item.descripcion})` : movil;
  if (!confirm(`¿Seguro que deseas eliminar el Móvil ${nombre} de Parámetros de Flota?`)) return;

  flotaCatalogo = flotaCatalogo.filter(f => String(f.movil) !== String(movil));
  guardarCatalogoLocal();
  renderParametrosFlota();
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

window.procesarArchivoCombustible = () => {
  const file = document.getElementById("inputArchivoComb")?.files?.[0];
  if (!file) return alert("Selecciona un archivo Excel de combustible.");

  const modo = document.querySelector('input[name="modoComb"]:checked')?.value || "agregar";
  if (modo === "reemplazar" && !esAdmin()) {
    return alert("Solo el Administrador (Guillermo) puede reemplazar todo el historial.");
  }

  const anioPorDefecto = detectarAnioDesdeTexto(file.name) || String(new Date().getFullYear());
  const mesPorDefecto = detectarMesDesdeTexto(file.name) || MESES_ORDEN[new Date().getMonth()];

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
      movil:   headers.findIndex(h => h.includes("movil") || h === "id"),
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
    const aniosDetectados = new Set();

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
        const mesFinal = bloqueActual.mes || mesPorDefecto;
        const anioFinal = bloqueActual.anio || anioPorDefecto;
        aniosDetectados.add(anioFinal);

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
          const { mes, anio } = extraerMesAnioDeFecha(fechaVal, mesPorDefecto, anioPorDefecto);
          if (!bloqueActual.mes) bloqueActual.mes = mes;
          if (!bloqueActual.anio) bloqueActual.anio = anio;
          bloqueActual.sumaKm += km;
          bloqueActual.sumaLitros += litros;
          bloqueActual.sumaImporte += importe;
        } else if (litros > 0 || km > 0 || importe > 0) {
          bloqueActual.filaSubtotal = { km, litros, importe };
        }
      }
      cerrarBloque();
    } else {
      if (col.movil === -1 && col.id !== -1) col.movil = col.id;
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
          ? (detectarAnioDesdeTexto(r[col.anio]) || String(r[col.anio]).trim())
          : ((col.mes >= 0 && detectarAnioDesdeTexto(r[col.mes])) || anioPorDefecto);

        let mesSolo = mesPorDefecto;
        if (col.mes >= 0 && String(r[col.mes] || "").trim()) {
          mesSolo = detectarMesDesdeTexto(r[col.mes]) || separarMesYAnio(r[col.mes]).mes;
        }

        const km = col.km >= 0 ? parsearNumeroFlexible(r[col.km]) : 0;
        const litros = parsearNumeroFlexible(r[col.litros]);
        const permExcel = col.perm >= 0 ? parsearNumeroFlexible(r[col.perm]) : 0;
        const permitido = permExcel > 0 ? permExcel : infoCat.permitido;
        const importe = col.importe >= 0 ? parsearNumeroFlexible(r[col.importe]) : 0;

        if (km === 0 && litros === 0 && importe === 0) continue;

        aniosDetectados.add(anioFila);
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

    const aniosArr = Array.from(aniosDetectados).sort();
    const anioPrincipal = aniosArr[aniosArr.length - 1] || anioPorDefecto;

    await cargarDatosDesdeSupabase();

    const filtroAnio = document.getElementById("filtroAnioComb");
    if (filtroAnio) {
      filtroAnio.value = anioPrincipal;
      sincronizarFiltroAnioComb("tabla");
    }

    cerrarModalCombustible();
    alert(`¡Listo! Se detectó automáticamente el año ${aniosArr.join(", ")} y se cargaron ${nuevosRegistros.length} registros.`);
  };

  reader.readAsBinaryString(file);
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
