// Estado del Autofiltro estilo Excel para Remisiones
let filtrosExcelRem = {}; // { columna: Set([...valoresPermitidos]) }
let ordenExcelRem = { col: "item", dir: "DESC" }; // Orden por defecto: más recientes arriba
let colExcelActiva = null;

window.cambiarSectorRem = (sector) => {
  if (!tieneAccesoTotal() && sectorAsignado && sector !== sectorAsignado) return;

  sectorRemActual = sector;
  document.getElementById("tituloSectorRem").textContent = NOMBRES_SECTOR[sector];
  document.getElementById("lblSectorForm").textContent = NOMBRES_SECTOR[sector];
  document.getElementById("modalRemSectorNombre").textContent = NOMBRES_SECTOR[sector];

  ["LOGISTICA", "MANTENIMIENTO", "DEPOSITO"].forEach(s => {
    document.getElementById("sec-" + s).className = s === sector
      ? "px-4 py-2 rounded-md text-xs font-bold bg-[#04218a] text-white shadow"
      : "px-4 py-2 rounded-md text-xs font-bold text-slate-700 hover:bg-slate-100";
  });

  filtrosExcelRem = {};
  cerrarFiltroExcelRem();
  actualizarSiguienteItemRem();
  renderTablaRemisiones();
};

function actualizarSiguienteItemRem() {
  const delSector = remisiones.filter(r => r.sector === sectorRemActual);
  document.getElementById("remItem").value = delSector.length + 1;
}

// Ordena cronológicamente por FECHA y Nº REMISIÓN en Supabase y renumera 1, 2, 3...
async function reordenarItemsSector(sector) {
  const { data, error } = await supabaseClient
    .from("remisiones")
    .select("id, item, fecha, nro_remision")
    .eq("sector", sector);

  if (error || !data) return;

  data.sort((a, b) => {
    const fA = String(a.fecha || "");
    const fB = String(b.fecha || "");
    if (fA !== fB) return fA.localeCompare(fB);
    const nA = Number(String(a.nro_remision || "").replace(/\D/g, "")) || 0;
    const nB = Number(String(b.nro_remision || "").replace(/\D/g, "")) || 0;
    return nA - nB;
  });

  for (let i = 0; i < data.length; i++) {
    const nuevoItem = i + 1;
    if (Number(data[i].item) !== nuevoItem) {
      await supabaseClient
        .from("remisiones")
        .update({ item: nuevoItem })
        .eq("id", data[i].id);
    }
  }
}

window.verTodosLosMesesRem = () => {
  document.getElementById("filtroMesRem").value = "";
  renderTablaRemisiones();
};

window.limpiarFiltrosRem = () => {
  filtrosExcelRem = {};
  ordenExcelRem = { col: "item", dir: "DESC" };
  cerrarFiltroExcelRem();
  renderTablaRemisiones();
};

function formatearFechaPY(fechaISO) {
  if (!fechaISO) return "";
  const partes = fechaISO.split("-");
  if (partes.length !== 3) return fechaISO;
  return `${Number(partes[2])}/${Number(partes[1])}/${partes[0]}`;
}

function calcularDiasTranscurridos(fechaISO) {
  if (!fechaISO) return 0;
  const fEmision = new Date(fechaISO + "T00:00:00");
  const fHoy = new Date(new Date().toISOString().slice(0, 10) + "T00:00:00");
  return Math.max(0, Math.floor((fHoy - fEmision) / (1000 * 60 * 60 * 24)));
}

// Obtiene el texto visible de cada columna para los checkboxes estilo Excel
function obtenerValorVisibleColRem(r, col) {
  if (col === "item") return String(r.item ?? "-");
  if (col === "nro_remision") return String(r.nro_remision ?? "");
  if (col === "nro_reg") return String(r.nro_reg || "(Vacío)");
  if (col === "fecha") return formatearFechaPY(r.fecha) || "(Sin fecha)";
  if (col === "cant_arch") return String(r.cant_arch ?? 0);
  if (col === "observacion") return String(r.observacion || "(Vacío)");
  if (col === "antiguedad") {
    if (r.devuelta_firmada) return "Archivada";
    const dias = calcularDiasTranscurridos(r.fecha);
    if (dias > 5) return `🔴 Atrasada (+5 días)`;
    if (dias >= 3) return `🟡 En seguimiento (3-5 días)`;
    return `🟢 Reciente (0-2 días)`;
  }
  if (col === "devuelta_firmada") return r.devuelta_firmada ? "✅ Devuelta firmada" : "⏳ Pendiente firma";
  if (col === "cargado_por") return String(r.cargado_por || "-");
  return "";
}

function actualizarIconosFiltroExcelRem() {
  const cols = ["item", "nro_remision", "nro_reg", "fecha", "cant_arch", "observacion", "antiguedad", "devuelta_firmada", "cargado_por"];
  cols.forEach(c => {
    const btn = document.getElementById("btnFilter-" + c);
    if (!btn) return;
    const tieneFiltro = Boolean(filtrosExcelRem[c]);
    const tieneOrden = ordenExcelRem.col === c;

    if (tieneFiltro) {
      btn.textContent = "🔽";
      btn.className = "no-print px-1 py-0.5 rounded bg-[#0275d8] text-white border border-blue-700 text-[10px] leading-none shadow-sm";
    } else if (tieneOrden) {
      btn.textContent = ordenExcelRem.dir === "ASC" ? "▲" : "▼";
      btn.className = "no-print px-1 py-0.5 rounded bg-amber-200 hover:bg-white border border-amber-500 text-[10px] leading-none text-[#04218a] font-bold";
    } else {
      btn.textContent = "▼";
      btn.className = "no-print px-1 py-0.5 rounded bg-white/75 hover:bg-white border border-amber-400/80 text-[10px] leading-none text-slate-700";
    }
  });
}

window.abrirFiltroExcelRem = (event, col, titulo) => {
  event.stopPropagation();
  const pop = document.getElementById("excelFilterPopover");

  if (colExcelActiva === col && !pop.classList.contains("hidden")) {
    cerrarFiltroExcelRem();
    return;
  }

  colExcelActiva = col;
  document.getElementById("excelFilterTitle").textContent = titulo;
  document.getElementById("excelFilterSearch").value = "";

  const mesFiltro = document.getElementById("filtroMesRem").value;
  const delSector = remisiones.filter(r => r.sector === sectorRemActual);
  const delMes = mesFiltro ? delSector.filter(r => String(r.fecha || "").startsWith(mesFiltro)) : delSector;

  const valoresUnicos = Array.from(new Set(delMes.map(r => obtenerValorVisibleColRem(r, col)))).sort((a, b) => {
    const nA = Number(a.replace(/\D/g, ""));
    const nB = Number(b.replace(/\D/g, ""));
    if (!isNaN(nA) && !isNaN(nB) && /^\d+$/.test(a) && /^\d+$/.test(b)) return nA - nB;
    return a.localeCompare(b, "es");
  });

  const seleccionadosActuales = filtrosExcelRem[col];
  const listEl = document.getElementById("excelFilterList");

  listEl.innerHTML = valoresUnicos.map(val => {
    const checked = !seleccionadosActuales || seleccionadosActuales.has(val) ? "checked" : "";
    const esc = val.replace(/"/g, "&quot;");
    return `
      <label class="excel-filter-item flex items-center gap-1.5 py-0.5 px-1 rounded hover:bg-slate-100 cursor-pointer" data-val="${esc.toLowerCase()}">
        <input type="checkbox" class="excel-filter-cb" value="${esc}" ${checked} onchange="actualizarEstadoSelectAllExcelRem()">
        <span class="truncate">${val}</span>
      </label>`;
  }).join("");

  actualizarEstadoSelectAllExcelRem();

  const rect = event.currentTarget.getBoundingClientRect();
  pop.classList.remove("hidden");
  const popWidth = 256;
  const leftPos = Math.min(window.innerWidth - popWidth - 12, Math.max(12, rect.left - popWidth + 28));
  pop.style.top = `${rect.bottom + 4}px`;
  pop.style.left = `${leftPos}px`;
};

window.cerrarFiltroExcelRem = () => {
  document.getElementById("excelFilterPopover").classList.add("hidden");
  colExcelActiva = null;
};

window.filtrarCheckboxesExcelRem = () => {
  const q = document.getElementById("excelFilterSearch").value.trim().toLowerCase();
  document.querySelectorAll(".excel-filter-item").forEach(el => {
    const txt = el.getAttribute("data-val") || "";
    el.style.display = txt.includes(q) ? "flex" : "none";
  });
};

window.toggleSelectAllExcelRem = (checked) => {
  document.querySelectorAll(".excel-filter-item").forEach(el => {
    if (el.style.display !== "none") {
      const cb = el.querySelector(".excel-filter-cb");
      if (cb) cb.checked = checked;
    }
  });
};

window.actualizarEstadoSelectAllExcelRem = () => {
  const cbs = Array.from(document.querySelectorAll(".excel-filter-cb"));
  const allChecked = cbs.length > 0 && cbs.every(cb => cb.checked);
  document.getElementById("excelFilterSelectAll").checked = allChecked;
};

window.ordenarDesdeExcelRem = (dir) => {
  if (!colExcelActiva) return;
  ordenExcelRem = { col: colExcelActiva, dir };
  cerrarFiltroExcelRem();
  renderTablaRemisiones();
};

window.aplicarFiltroExcelRem = () => {
  if (!colExcelActiva) return;
  const cbs = Array.from(document.querySelectorAll(".excel-filter-cb"));
  const marcados = cbs.filter(cb => cb.checked).map(cb => cb.value);

  if (marcados.length === cbs.length) {
    delete filtrosExcelRem[colExcelActiva];
  } else {
    filtrosExcelRem[colExcelActiva] = new Set(marcados);
  }

  cerrarFiltroExcelRem();
  renderTablaRemisiones();
};

window.limpiarColumnaExcelRem = () => {
  if (!colExcelActiva) return;
  delete filtrosExcelRem[colExcelActiva];
  cerrarFiltroExcelRem();
  renderTablaRemisiones();
};

document.addEventListener("click", (e) => {
  const pop = document.getElementById("excelFilterPopover");
  if (!pop || pop.classList.contains("hidden")) return;
  if (!pop.contains(e.target) && !e.target.closest("[id^='btnFilter-']")) {
    cerrarFiltroExcelRem();
  }
});

function verificarSaltosCorrelatividad(listaSector) {
  const alertaBox = document.getElementById("alertaCorrelatividad");
  const textoBox = document.getElementById("textoCorrelatividad");

  const numeros = listaSector
    .map(r => Number(String(r.nro_remision || "").replace(/\D/g, "")))
    .filter(n => !isNaN(n) && n > 0)
    .sort((a, b) => a - b);

  const unicos = [...new Set(numeros)];
  const faltantes = [];

  for (let i = 1; i < unicos.length; i++) {
    const diff = unicos[i] - unicos[i - 1];
    if (diff > 1 && diff <= 50) {
      for (let faltante = unicos[i - 1] + 1; faltante < unicos[i]; faltante++) {
        faltantes.push(faltante);
      }
    }
  }

  if (faltantes.length > 0) {
    const muestra = faltantes.slice(0, 12).join(", ") + (faltantes.length > 12 ? ` ... (+${faltantes.length - 12} más)` : "");
    textoBox.textContent = `En ${NOMBRES_SECTOR[sectorRemActual]} faltan registrar las siguientes remisiones intermedias: Nº ${muestra}. Verifica si fueron anuladas o extraviadas.`;
    alertaBox.classList.remove("hidden");
  } else {
    alertaBox.classList.add("hidden");
  }
}

window.actualizarCampoRemDirecto = async (id, campo, valor) => {
  const rem = remisiones.find(r => r.id === id);
  if (!rem) return;

  const updateObj = {};
  if (campo === "cant_arch") {
    const numVal = valor === "" ? 0 : Number(valor);
    rem.cant_arch = numVal;
    updateObj.cant_arch = numVal;
  } else if (campo === "observacion") {
    const strVal = String(valor || "").trim().toUpperCase();
    rem.observacion = strVal;
    updateObj.observacion = strVal;
  }

  const { error } = await supabaseClient.from("remisiones").update(updateObj).eq("id", id);
  if (error) alert("Error guardando dato de remisión: " + error.message);
};

window.agregarRemision = async () => {
  const sectorDestino = tieneAccesoTotal() ? sectorRemActual : sectorAsignado;
  const delSector = remisiones.filter(r => r.sector === sectorDestino);
  const item = delSector.length + 1;
  const nro_remision = document.getElementById("remNro").value.trim();
  const nro_reg = document.getElementById("remReg").value.trim();
  const fecha = document.getElementById("remFecha").value;
  const cant_arch = Number(document.getElementById("remCantArch").value) || 0;
  const observacion = document.getElementById("remObs").value.trim().toUpperCase();
  const devuelta_firmada = document.getElementById("remFirmadaInit").value === "true";

  if (!nro_remision || !fecha) return alert("Completa al menos el Nº de Remisión y la Fecha.");

  const { error } = await supabaseClient.from("remisiones").insert([{
    sector: sectorDestino,
    item,
    nro_remision,
    nro_reg,
    fecha,
    cant_arch,
    observacion,
    devuelta_firmada,
    confirmado_por: devuelta_firmada ? usuarioActual : null,
    cargado_por: usuarioActual
  }]);

  if (error) return alert("Error al guardar remisión: " + error.message);

  await reordenarItemsSector(sectorDestino);

  document.getElementById("remNro").value = "";
  document.getElementById("remReg").value = "";
  document.getElementById("remObs").value = "";
  await cargarDatosDesdeSupabase();
};

window.alternarFirmaRem = async (id, estadoActual) => {
  const nuevoEstado = !estadoActual;
  const { error } = await supabaseClient
    .from("remisiones")
    .update({ devuelta_firmada: nuevoEstado, confirmado_por: nuevoEstado ? usuarioActual : null })
    .eq("id", id);

  if (error) return alert("Error actualizando firma: " + error.message);
  await cargarDatosDesdeSupabase();
};

window.eliminarRemision = async (id, nro) => {
  if (!esAdmin()) return alert("Permiso denegado: Solo el Administrador (Guillermo) puede eliminar remisiones registradas.");
  if (!confirm(`¿Seguro que deseas eliminar la remisión Nº ${nro}?`)) return;

  const { error } = await supabaseClient.from("remisiones").delete().eq("id", id);
  if (error) return alert("Error al eliminar: " + error.message);

  await reordenarItemsSector(sectorRemActual);

  await supabaseClient.from("movimientos").insert([{
    timestamp: Date.now(),
    fecha: new Date().toLocaleString("es-PY"),
    tipo: "ELIMINACIÓN REM.",
    codigo: "REM-" + nro,
    descripcion: `Remisión Nº ${nro} (${NOMBRES_SECTOR[sectorRemActual]})`,
    cantidad: 0,
    saldo: 0,
    motivo: "Registro eliminado por Administrador",
    responsable: usuarioActual
  }]);

  await cargarDatosDesdeSupabase();
};

window.verPdfRemision = (url) => {
  if (!url) return alert("Esta remisión no tiene un archivo PDF adjunto.");
  window.open(url, "_blank", "noopener,noreferrer");
};

window.renderTablaRemisiones = () => {
  const mesFiltro = document.getElementById("filtroMesRem").value;
  const hoy = new Date().toISOString().slice(0, 10);

  const delSector = remisiones.filter(r => r.sector === sectorRemActual);
  verificarSaltosCorrelatividad(delSector);

  const cantHoy = delSector.filter(r => r.fecha === hoy).length;
  const delMes = mesFiltro ? delSector.filter(r => String(r.fecha || "").startsWith(mesFiltro)) : delSector;
  const pendientes = delMes.filter(r => !r.devuelta_firmada).length;
  const firmadas = delMes.filter(r => r.devuelta_firmada).length;

  document.getElementById("kpiRemHoy").textContent = cantHoy;
  document.getElementById("kpiRemMes").textContent = delMes.length;
  document.getElementById("kpiRemPendientes").textContent = pendientes;
  document.getElementById("kpiRemFirmadas").textContent = firmadas;

  const columnasFiltradas = Object.keys(filtrosExcelRem);
  const filtrados = delMes.filter(r => {
    for (const col of columnasFiltradas) {
      const val = obtenerValorVisibleColRem(r, col);
      if (!filtrosExcelRem[col].has(val)) return false;
    }
    return true;
  });

  // Aplicar ordenamiento desde el encabezado Excel elegido
  filtrados.sort((a, b) => {
    const factor = ordenExcelRem.dir === "ASC" ? 1 : -1;
    const col = ordenExcelRem.col;

    if (col === "item") return (Number(a.item || 0) - Number(b.item || 0)) * factor;
    if (col === "nro_remision") {
      const nA = Number(String(a.nro_remision || "").replace(/\D/g, "")) || 0;
      const nB = Number(String(b.nro_remision || "").replace(/\D/g, "")) || 0;
      return (nA - nB) * factor;
    }
    if (col === "nro_reg") {
      const rA = Number(String(a.nro_reg || "").replace(/\D/g, "")) || 0;
      const rB = Number(String(b.nro_reg || "").replace(/\D/g, "")) || 0;
      return (rA - rB) * factor;
    }
    if (col === "fecha") return String(a.fecha || "").localeCompare(String(b.fecha || "")) * factor;
    if (col === "cant_arch") return (Number(a.cant_arch || 0) - Number(b.cant_arch || 0)) * factor;
    if (col === "antiguedad") {
      const dA = a.devuelta_firmada ? -1 : calcularDiasTranscurridos(a.fecha);
      const dB = b.devuelta_firmada ? -1 : calcularDiasTranscurridos(b.fecha);
      return (dA - dB) * factor;
    }
    if (col === "devuelta_firmada") {
      return ((a.devuelta_firmada ? 1 : 0) - (b.devuelta_firmada ? 1 : 0)) * factor;
    }

    const sA = obtenerValorVisibleColRem(a, col);
    const sB = obtenerValorVisibleColRem(b, col);
    return sA.localeCompare(sB, "es") * factor;
  });

  actualizarIconosFiltroExcelRem();

  const tbody = document.getElementById("tablaRemisiones");
  if (filtrados.length === 0) {
    tbody.innerHTML = `<tr><td colspan="10" class="py-6 text-center text-xs text-slate-500">No hay remisiones registradas para los filtros seleccionados en ${NOMBRES_SECTOR[sectorRemActual]}.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtrados.map(r => {
    const dias = calcularDiasTranscurridos(r.fecha);
    let semaforoHtml = `<span class="text-xs text-slate-400">Archivada</span>`;
    if (!r.devuelta_firmada) {
      if (dias > 5) semaforoHtml = `<span class="inline-block whitespace-nowrap px-2 py-0.5 rounded text-[11px] font-bold bg-red-100 text-red-800 border border-red-300">🔴 ${dias} días</span>`;
      else if (dias >= 3) semaforoHtml = `<span class="inline-block whitespace-nowrap px-2 py-0.5 rounded text-[11px] font-bold bg-amber-100 text-amber-800 border border-amber-300">🟡 ${dias} días</span>`;
      else semaforoHtml = `<span class="inline-block whitespace-nowrap px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">🟢 ${dias} d</span>`;
    }

    const badgeFirma = r.devuelta_firmada
      ? `<button type="button" onclick="alternarFirmaRem(${r.id}, true)" title="Confirmado por ${r.confirmado_por || '-'}" class="inline-flex whitespace-nowrap items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 hover:bg-emerald-200 transition">✅ Devuelta (${r.confirmado_por || 'OK'})</button>`
      : `<button type="button" onclick="alternarFirmaRem(${r.id}, false)" title="Clic para marcar como devuelta firmada" class="inline-flex whitespace-nowrap items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 border border-amber-300 hover:bg-amber-200 transition">⏳ Pendiente firma</button>`;

    const btnPdfHtml = r.pdf_url
      ? `<button type="button" onclick="verPdfRemision('${r.pdf_url}')" title="Abrir PDF completo" class="inline-flex whitespace-nowrap items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold bg-blue-100 text-[#04218a] border border-blue-300 hover:bg-blue-200 transition">📄 PDF</button>`
      : ``;

    const btnBorrarHtml = esAdmin()
      ? `<button type="button" onclick="eliminarRemision(${r.id}, '${r.nro_remision}')" class="text-red-600 hover:text-red-800 font-bold text-xs px-2 py-0.5 rounded hover:bg-red-50">✕</button>`
      : `<span title="Solo Administrador puede eliminar" class="text-slate-300 text-xs">🔒</span>`;

    const obsEscapada = String(r.observacion || "").replace(/"/g, "&quot;");

    return `
      <tr class="hover:bg-blue-50/50 ${!r.devuelta_firmada && dias > 5 ? 'bg-red-50/35' : (!r.devuelta_firmada ? 'bg-amber-50/30' : '')}">
        <td class="py-1.5 px-2 text-center font-mono font-bold text-slate-800 border-r border-slate-200">${r.item || "-"}</td>
        <td class="py-1.5 px-2.5 text-center font-mono font-bold text-[#04218a] border-r border-slate-200">
          <div class="inline-flex items-center justify-center gap-1.5 whitespace-nowrap">
            <span>${r.nro_remision}</span>
            ${btnPdfHtml}
          </div>
        </td>
        <td class="py-1.5 px-2.5 text-center font-mono text-slate-800 border-r border-slate-200">${r.nro_reg || "-"}</td>
        <td class="py-1.5 px-2.5 text-center text-slate-800 border-r border-slate-200">${formatearFechaPY(r.fecha)}</td>
        <td class="py-1 px-1.5 text-center border-r border-slate-200">
          <input type="number" min="0" value="${r.cant_arch ?? 0}"
            onchange="actualizarCampoRemDirecto(${r.id}, 'cant_arch', this.value)"
            class="cream-input w-14 px-1.5 py-0.5 text-center font-semibold rounded text-xs">
        </td>
        <td class="py-1 px-2 border-r border-slate-200">
          <input type="text" value="${obsEscapada}" placeholder="Completar quién retira..."
            onchange="actualizarCampoRemDirecto(${r.id}, 'observacion', this.value)"
            class="cream-input w-full min-w-[180px] px-2 py-0.5 uppercase font-medium text-slate-900 rounded text-xs">
        </td>
        <td class="py-1.5 px-2.5 text-center border-r border-slate-200">${semaforoHtml}</td>
        <td class="py-1.5 px-2.5 text-center border-r border-slate-200">${badgeFirma}</td>
        <td class="py-1.5 px-2 text-center text-xs font-medium text-slate-600 border-r border-slate-200">${r.cargado_por || "-"}</td>
        <td class="no-print py-1.5 px-2 text-center">${btnBorrarHtml}</td>
      </tr>`;
  }).join("");
};

// =========================================================
// LECTOR AUTOMÁTICO DE PDFs + SUBIDA A SUPABASE STORAGE
// =========================================================
window.abrirModalImportarPdfRem = () => {
  document.getElementById("inputArchivosPdfRem").value = "";
  document.getElementById("progresoPdfRem").classList.add("hidden");
  document.getElementById("modalImportarPdfRem").classList.replace("hidden", "flex");
};
window.cerrarModalImportarPdfRem = () => document.getElementById("modalImportarPdfRem").classList.replace("flex", "hidden");

function parsearFechaTextoEspanol(texto) {
  const mesesMap = {
    "enero": "01", "febrero": "02", "marzo": "03", "abril": "04",
    "mayo": "05", "junio": "06", "julio": "07", "agosto": "08",
    "septiembre": "09", "setiembre": "09", "octubre": "10", "noviembre": "11", "diciembre": "12"
  };

  const mTexto = texto.match(/Fecha\s+de\s+Emisi[oó]n\s*:?\s*(\d{1,2})\s+de\s+([a-zA-ZáéíóúÁÉÍÓÚ]+)\s+de\s+(\d{4})/i)
    || texto.match(/(\d{1,2})\s+de\s+(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre)\s+de\s+(\d{4})/i);

  if (mTexto) {
    const dia = String(mTexto[1]).padStart(2, "0");
    const mesNombre = mTexto[2].toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return `${mTexto[3]}-${mesesMap[mesNombre] || "01"}-${dia}`;
  }

  const mSlash = texto.match(/(\d{1,2})[\/\-](\d{1,2})[\/\-](20\d{2})/);
  if (mSlash) {
    return `${mSlash[3]}-${String(mSlash[2]).padStart(2, "0")}-${String(mSlash[1]).padStart(2, "0")}`;
  }

  const mCdc = texto.replace(/\s+/g, "").match(/07800135512\d{13}(20\d{2})(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{9}/);
  if (mCdc) return `${mCdc[1]}-${mCdc[2]}-${mCdc[3]}`;

  return new Date().toISOString().slice(0, 10);
}

function detectarSectorDesdeTextoPdf(texto) {
  const norm = texto.toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const mPartida = norm.match(/PUNTO\s+DE\s+PARTIDA\s*:?\s*([A-Z0-9\s\-\.]{3,40})/);
  const zona = mPartida ? mPartida[1] : norm;

  if (zona.includes("MANTENIMIENTO")) return "MANTENIMIENTO";
  if (zona.includes("DEPOSITO")) return "DEPOSITO";
  if (zona.includes("LOGISTICA") || zona.includes("EXPEDICION") || zona.includes("PLANTA")) return "LOGISTICA";
  return null;
}

function extraerDatosPaginaRemision(textoPagina, nombreArchivo = "") {
  const compacto = textoPagina.replace(/\s+/g, "");
  let nroRem = "";

  const matchRemTexto = textoPagina.match(/\b\d{3}\s*-\s*\d{3}\s*-\s*0*(\d+)\b/);
  if (matchRemTexto) {
    nroRem = matchRemTexto[1];
  } else {
    const matchCdcRem = compacto.match(/07800135512\d{6}0*(\d{1,7})\d{18}/);
    if (matchCdcRem) {
      nroRem = matchCdcRem[1];
    } else if (nombreArchivo) {
      const matchFile = nombreArchivo.match(/\d{3}-\d{3}-0*(\d+)/);
      if (matchFile) nroRem = matchFile[1];
    }
  }

  let nroReg = "";
  const matchReg = textoPagina.match(/Reg\.?\s*Nro\.?\s*:?\s*(\d+)/i) || compacto.match(/Reg\.?Nro\.?:?(\d{5,10})/i);
  if (matchReg) nroReg = matchReg[1];

  const fechaISO = parsearFechaTextoEspanol(textoPagina);
  const sectorDetectado = detectarSectorDesdeTextoPdf(textoPagina);

  return { nroRem, nroReg, fechaISO, sectorDetectado };
}

async function subirPdfASupabaseStorage(file, nroRem, fechaISO) {
  try {
    const nombreSeguro = `${fechaISO}_REM-${nroRem}_${Date.now()}.pdf`;
    const { error } = await supabaseClient.storage
      .from("remisiones-pdf")
      .upload(nombreSeguro, file, { contentType: "application/pdf", upsert: true });

    if (error) {
      console.warn("No se pudo subir PDF al bucket:", error.message);
      return null;
    }

    const { data } = supabaseClient.storage.from("remisiones-pdf").getPublicUrl(nombreSeguro);
    return data?.publicUrl || null;
  } catch (e) {
    console.warn("Error subiendo archivo PDF:", e);
    return null;
  }
}

window.procesarArchivosPdfRemisiones = async () => {
  const inputFiles = document.getElementById("inputArchivosPdfRem").files;
  if (!inputFiles || inputFiles.length === 0) return alert("Selecciona al menos un archivo PDF de remisión.");

  const modoSector = document.getElementById("pdfRemModoSector").value;
  const cantArchDefault = Number(document.getElementById("pdfRemCantArchDefault").value) || 0;
  const firmadaDefault = document.getElementById("pdfRemFirmaDefault").value === "true";

  const progEl = document.getElementById("progresoPdfRem");
  const btnProcesar = document.getElementById("btnProcesarPdfRem");
  progEl.classList.remove("hidden");
  btnProcesar.disabled = true;

  const existentesSet = new Set(remisiones.map(r => String(r.nro_remision || "").trim()));
  const mapaUnicas = new Map();
  let duplicadosOmitidos = 0;

  for (let fIdx = 0; fIdx < inputFiles.length; fIdx++) {
    const file = inputFiles[fIdx];
    progEl.textContent = `Procesando PDF ${fIdx + 1} de ${inputFiles.length}: ${file.name}...`;

    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdfDoc = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

      for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum++) {
        const page = await pdfDoc.getPage(pageNum);
        const textContent = await page.getTextContent();
        const textoPagina = textContent.items.map(it => it.str).join(" ");

        const datos = extraerDatosPaginaRemision(textoPagina, file.name);
        if (datos.nroRem) {
          if (existentesSet.has(datos.nroRem)) {
            duplicadosOmitidos++;
            continue;
          }
          if (!mapaUnicas.has(datos.nroRem)) {
            mapaUnicas.set(datos.nroRem, { ...datos, fileObj: file });
          } else {
            const prev = mapaUnicas.get(datos.nroRem);
            if (!prev.nroReg && datos.nroReg) prev.nroReg = datos.nroReg;
            if (!prev.sectorDetectado && datos.sectorDetectado) prev.sectorDetectado = datos.sectorDetectado;
          }
        }
      }
    } catch (err) {
      console.error("Error leyendo PDF:", file.name, err);
    }
  }

  if (mapaUnicas.size === 0) {
    btnProcesar.disabled = false;
    progEl.textContent = duplicadosOmitidos > 0
      ? "Todas las remisiones seleccionadas ya estaban registradas previamente en el sistema."
      : "No se detectaron números de remisión válidos en los PDFs seleccionados.";
    return;
  }

  const listaOrdenada = Array.from(mapaUnicas.values()).sort((a, b) => {
    if (a.fechaISO !== b.fechaISO) return a.fechaISO.localeCompare(b.fechaISO);
    return Number(a.nroRem) - Number(b.nroRem);
  });

  const contadoresItem = {
    LOGISTICA: remisiones.filter(r => r.sector === "LOGISTICA").length + 1,
    MANTENIMIENTO: remisiones.filter(r => r.sector === "MANTENIMIENTO").length + 1,
    DEPOSITO: remisiones.filter(r => r.sector === "DEPOSITO").length + 1
  };

  const resumenPorSector = { LOGISTICA: 0, MANTENIMIENTO: 0, DEPOSITO: 0 };
  const registrosInsertar = [];

  for (let i = 0; i < listaOrdenada.length; i++) {
    const d = listaOrdenada[i];
    progEl.textContent = `Subiendo PDF ${i + 1} de ${listaOrdenada.length} (Remisión Nº ${d.nroRem})...`;

    const pdfUrl = await subirPdfASupabaseStorage(d.fileObj, d.nroRem, d.fechaISO);

    let secFinal = sectorRemActual;
    if (!tieneAccesoTotal() && sectorAsignado) {
      secFinal = sectorAsignado;
    } else if (modoSector === "AUTO") {
      secFinal = d.sectorDetectado || sectorRemActual;
    }

    resumenPorSector[secFinal]++;

    registrosInsertar.push({
      sector: secFinal,
      item: contadoresItem[secFinal]++,
      nro_remision: d.nroRem,
      nro_reg: d.nroReg,
      fecha: d.fechaISO,
      cant_arch: cantArchDefault,
      observacion: "",
      devuelta_firmada: firmadaDefault,
      confirmado_por: firmadaDefault ? usuarioActual : null,
      cargado_por: usuarioActual,
      pdf_url: pdfUrl
    });
  }

  progEl.textContent = `Guardando ${registrosInsertar.length} remisiones en base de datos...`;

  const { error } = await supabaseClient.from("remisiones").insert(registrosInsertar);
  btnProcesar.disabled = false;

  if (error) {
    progEl.textContent = "Error al guardar en Supabase: " + error.message;
    return;
  }

  for (const [sec, cant] of Object.entries(resumenPorSector)) {
    if (cant > 0) await reordenarItemsSector(sec);
  }

  await cargarDatosDesdeSupabase();
  cerrarModalImportarPdfRem();

  const detalleConteo = Object.entries(resumenPorSector)
    .filter(([, cant]) => cant > 0)
    .map(([sec, cant]) => `• ${NOMBRES_SECTOR[sec]}: ${cant}`)
    .join("\n");

  const avisoDup = duplicadosOmitidos > 0 ? `\n(${duplicadosOmitidos} ya existían y se omitieron para no duplicar).` : "";
  alert(`¡Carga masiva completada! (${registrosInsertar.length} remisiones cargadas)\n\nDistribución por sector:\n${detalleConteo}${avisoDup}`);
};

window.abrirModalImportarRem = () => document.getElementById("modalImportarRem").classList.replace("hidden", "flex");
window.cerrarModalImportarRem = () => document.getElementById("modalImportarRem").classList.replace("flex", "hidden");

function parsearFechaExcel(val) {
  if (!val) return new Date().toISOString().slice(0, 10);
  if (typeof val === "number") {
    const d = XLSX.SSF.parse_date_code(val);
    if (d) return `${d.y}-${String(d.m).padStart(2, "0")}-${String(d.d).padStart(2, "0")}`;
  }
  const str = String(val).trim();
  const partes = str.split(/[\/\-]/);
  if (partes.length === 3) {
    if (partes[0].length === 4) return `${partes[0]}-${partes[1].padStart(2, "0")}-${partes[2].padStart(2, "0")}`;
    return `${partes[2]}-${partes[1].padStart(2, "0")}-${partes[0].padStart(2, "0")}`;
  }
  return new Date().toISOString().slice(0, 10);
}

window.procesarArchivoRemisiones = () => {
  const file = document.getElementById("inputArchivoRem").files[0];
  if (!file) return alert("Selecciona un archivo Excel.");
  const sectorDestino = tieneAccesoTotal() ? sectorRemActual : sectorAsignado;

  const reader = new FileReader();
  reader.onload = async (e) => {
    const wb = XLSX.read(e.target.result, { type: "binary" });
    const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: "" });
    const nuevas = [];

    rows.forEach((r, idx) => {
      const nroRem = obtenerCol(r, ["nº remision", "nro remision", "remision", "n remision"]);
      if (!nroRem && nroRem !== 0) return;

      nuevas.push({
        sector: sectorDestino,
        item: Number(obtenerCol(r, ["item"])) || (idx + 1),
        nro_remision: String(nroRem).trim(),
        nro_reg: String(obtenerCol(r, ["nº reg.", "nº reg", "nro reg", "registro"]) ?? "").trim(),
        fecha: parsearFechaExcel(obtenerCol(r, ["fecha"])),
        cant_arch: Number(obtenerCol(r, ["cant. rem. arch.", "cant. rem. arch", "cant rem arch", "arch"])) || 0,
        observacion: String(obtenerCol(r, ["observacion", "observaciones"]) || "").trim().toUpperCase(),
        devuelta_firmada: false,
        cargado_por: usuarioActual
      });
    });

    if (nuevas.length === 0) return alert("No se encontraron filas válidas con columna 'Nº REMISION'.");

    const { error } = await supabaseClient.from("remisiones").insert(nuevas);
    if (error) return alert("Error importando remisiones: " + error.message);

    await reordenarItemsSector(sectorDestino);
    await cargarDatosDesdeSupabase();
    cerrarModalImportarRem();
    alert(`Se importaron ${nuevas.length} remisiones en ${NOMBRES_SECTOR[sectorDestino]}.`);
  };
  reader.readAsBinaryString(file);
};

window.exportarRemisionesExcel = () => {
  const mesFiltro = document.getElementById("filtroMesRem").value;
  const delSector = remisiones
    .filter(r => r.sector === sectorRemActual)
    .sort((a, b) => Number(a.item || 0) - Number(b.item || 0));
  const lista = mesFiltro ? delSector.filter(r => String(r.fecha || "").startsWith(mesFiltro)) : delSector;

  const ws = XLSX.utils.json_to_sheet(lista.map(r => ({
    "ITEM": r.item,
    "Nº REMISION": r.nro_remision,
    "Nº REG.": r.nro_reg || "",
    "FECHA": formatearFechaPY(r.fecha),
    "CANT. REM. ARCH.": r.cant_arch ?? 0,
    "OBSERVACION": r.observacion || "",
    "ESTADO FIRMA": r.devuelta_firmada ? `DEVUELTA FIRMADA (${r.confirmado_por || 'OK'})` : `PENDIENTE (${calcularDiasTranscurridos(r.fecha)} días)`,
    "CARGADO POR": r.cargado_por || ""
  })));
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, NOMBRES_SECTOR[sectorRemActual]);
  XLSX.writeFile(wb, `Remisiones_${NOMBRES_SECTOR[sectorRemActual]}_${mesFiltro || 'Historial'}.xlsx`);
};
