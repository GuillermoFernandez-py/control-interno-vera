let descuentos = [];
let filtrosExcelDesc = {}; // { columna: Set([...valoresPermitidos]) }
let ordenExcelDesc = { col: "fecha", dir: "DESC" };
let colExcelDescActiva = null;

window.cambiarTabDescuentos = (tab) => {
  ["detalle", "resumen"].forEach(t => {
    document.getElementById("view-desc-" + t).classList.toggle("hidden", t !== tab);
    document.getElementById("tab-desc-" + t).className = t === tab
      ? "px-3.5 py-1.5 rounded-md text-xs font-bold bg-[#0275d8] text-white shadow-sm"
      : "px-3.5 py-1.5 rounded-md text-xs font-bold text-slate-700 hover:bg-slate-100";
  });
};

window.autocompletarArticuloDescuento = () => {
  const codInput = document.getElementById("descCodigo").value.trim();
  const artInput = document.getElementById("descArticulo");
  if (!codInput || !Array.isArray(inventario)) return;

  const prod = inventario.find(p => String(p.codigo).trim() === codInput);
  if (prod && !artInput.value.trim()) {
    artInput.value = prod.descripcion || "";
  }
};

window.limpiarFiltrosDescuentos = () => {
  document.getElementById("fDescNombre").value = "";
  document.getElementById("fDescArticulo").value = "";
  document.getElementById("fDescMes").value = "";
  filtrosExcelDesc = {};
  ordenExcelDesc = { col: "fecha", dir: "DESC" };
  cerrarFiltroExcelDesc();
  renderDescuentos();
};

function formatearGs(num) {
  return Math.round(Number(num || 0)).toLocaleString("es-PY");
}

function formatearFechaDesc(fechaISO) {
  if (!fechaISO) return "";
  const p = String(fechaISO).split("-");
  if (p.length !== 3) return fechaISO;
  return `${Number(p[2])}/${Number(p[1])}/${p[0]}`;
}

function obtenerValorVisibleColDesc(d, col) {
  if (col === "fecha") return formatearFechaDesc(d.fecha) || "(Sin fecha)";
  if (col === "nombre") return String(d.nombre || "(Sin nombre)");
  if (col === "sector") return String(d.sector || "(Vacío)");
  if (col === "codigo") return String(d.codigo || "(Sin código)");
  if (col === "articulo") return String(d.articulo || "");
  if (col === "motivo") return String(d.motivo || "(Vacío)");
  if (col === "cantidad") return String(d.cantidad ?? 0);
  if (col === "precio_un") return formatearGs(d.precio_un);
  if (col === "total") return formatearGs((Number(d.cantidad) || 0) * (Number(d.precio_un) || 0));
  if (col === "cuotas") return String(d.cuotas || "1/1");
  if (col === "estado") {
    if (d.estado === "DESCONTADO") return "✅ DESCONTADO";
    if (d.estado === "EN CUOTAS") return "🔄 EN CUOTAS";
    if (d.estado === "ANULADO") return "❌ ANULADO";
    return "⏳ PENDIENTE";
  }
  if (col === "observacion") return String(d.observacion || "(Vacío)");
  return "";
}

function actualizarIconosFiltroExcelDesc() {
  const cols = ["fecha", "nombre", "sector", "codigo", "articulo", "motivo", "cantidad", "precio_un", "total", "cuotas", "estado", "observacion"];
  cols.forEach(c => {
    const btn = document.getElementById("btnDescFilter-" + c);
    if (!btn) return;
    const tieneFiltro = Boolean(filtrosExcelDesc[c]);
    const tieneOrden = ordenExcelDesc.col === c;

    if (tieneFiltro) {
      btn.textContent = "🔽";
      btn.className = "no-print px-1 py-0.5 rounded bg-amber-400 text-slate-900 text-[10px] leading-none font-bold shadow-sm";
    } else if (tieneOrden) {
      btn.textContent = ordenExcelDesc.dir === "ASC" ? "▲" : "▼";
      btn.className = "no-print px-1 py-0.5 rounded bg-emerald-400 text-slate-900 text-[10px] leading-none font-bold";
    } else {
      btn.textContent = "▼";
      btn.className = "no-print px-1 py-0.5 rounded bg-white/20 hover:bg-white/35 text-[10px] leading-none text-white";
    }
  });
}

window.abrirFiltroExcelDesc = (event, col, titulo) => {
  event.stopPropagation();
  const pop = document.getElementById("descExcelFilterPopover");

  if (colExcelDescActiva === col && !pop.classList.contains("hidden")) {
    cerrarFiltroExcelDesc();
    return;
  }

  colExcelDescActiva = col;
  document.getElementById("descExcelFilterTitle").textContent = titulo;
  document.getElementById("descExcelFilterSearch").value = "";

  const fNombre = (document.getElementById("fDescNombre")?.value || "").trim().toLowerCase();
  const fArt = (document.getElementById("fDescArticulo")?.value || "").trim().toLowerCase();
  const fMes = document.getElementById("fDescMes")?.value || "";

  const base = descuentos.filter(d => {
    if (fNombre && !String(d.nombre || "").toLowerCase().includes(fNombre)) return false;
    if (fArt && !String(d.articulo || "").toLowerCase().includes(fArt) && !String(d.codigo || "").toLowerCase().includes(fArt)) return false;
    if (fMes && !String(d.fecha || "").startsWith(fMes)) return false;
    return true;
  });

  const valoresUnicos = Array.from(new Set(base.map(d => obtenerValorVisibleColDesc(d, col)))).sort((a, b) => {
    const nA = Number(a.replace(/\./g, "").replace(/\D/g, ""));
    const nB = Number(b.replace(/\./g, "").replace(/\D/g, ""));
    if (!isNaN(nA) && !isNaN(nB) && /^[\d\.]+$/.test(a) && /^[\d\.]+$/.test(b)) return nA - nB;
    return a.localeCompare(b, "es");
  });

  const seleccionadosActuales = filtrosExcelDesc[col];
  const listEl = document.getElementById("descExcelFilterList");

  listEl.innerHTML = valoresUnicos.map(val => {
    const checked = !seleccionadosActuales || seleccionadosActuales.has(val) ? "checked" : "";
    const esc = val.replace(/"/g, "&quot;");
    return `
      <label class="desc-excel-filter-item flex items-center gap-1.5 py-0.5 px-1 rounded hover:bg-slate-100 cursor-pointer" data-val="${esc.toLowerCase()}">
        <input type="checkbox" class="desc-excel-filter-cb" value="${esc}" ${checked} onchange="actualizarEstadoSelectAllExcelDesc()">
        <span class="truncate">${val}</span>
      </label>`;
  }).join("");

  actualizarEstadoSelectAllExcelDesc();

  const rect = event.currentTarget.getBoundingClientRect();
  pop.classList.remove("hidden");
  const popWidth = 256;
  const leftPos = Math.min(window.innerWidth - popWidth - 12, Math.max(12, rect.left - popWidth + 28));
  pop.style.top = `${rect.bottom + 4}px`;
  pop.style.left = `${leftPos}px`;
};

window.cerrarFiltroExcelDesc = () => {
  const pop = document.getElementById("descExcelFilterPopover");
  if (pop) pop.classList.add("hidden");
  colExcelDescActiva = null;
};

window.filtrarCheckboxesExcelDesc = () => {
  const q = document.getElementById("descExcelFilterSearch").value.trim().toLowerCase();
  document.querySelectorAll(".desc-excel-filter-item").forEach(el => {
    const txt = el.getAttribute("data-val") || "";
    el.style.display = txt.includes(q) ? "flex" : "none";
  });
};

window.toggleSelectAllExcelDesc = (checked) => {
  document.querySelectorAll(".desc-excel-filter-item").forEach(el => {
    if (el.style.display !== "none") {
      const cb = el.querySelector(".desc-excel-filter-cb");
      if (cb) cb.checked = checked;
    }
  });
};

window.actualizarEstadoSelectAllExcelDesc = () => {
  const cbs = Array.from(document.querySelectorAll(".desc-excel-filter-cb"));
  const allChecked = cbs.length > 0 && cbs.every(cb => cb.checked);
  document.getElementById("descExcelFilterSelectAll").checked = allChecked;
};

window.ordenarDesdeExcelDesc = (dir) => {
  if (!colExcelDescActiva) return;
  ordenExcelDesc = { col: colExcelDescActiva, dir };
  cerrarFiltroExcelDesc();
  renderDescuentos();
};

window.aplicarFiltroExcelDesc = () => {
  if (!colExcelDescActiva) return;
  const cbs = Array.from(document.querySelectorAll(".desc-excel-filter-cb"));
  const marcados = cbs.filter(cb => cb.checked).map(cb => cb.value);

  if (marcados.length === cbs.length) {
    delete filtrosExcelDesc[colExcelDescActiva];
  } else {
    filtrosExcelDesc[colExcelDescActiva] = new Set(marcados);
  }

  cerrarFiltroExcelDesc();
  renderDescuentos();
};

window.limpiarColumnaExcelDesc = () => {
  if (!colExcelDescActiva) return;
  delete filtrosExcelDesc[colExcelDescActiva];
  cerrarFiltroExcelDesc();
  renderDescuentos();
};

document.addEventListener("click", (e) => {
  const pop = document.getElementById("descExcelFilterPopover");
  if (!pop || pop.classList.contains("hidden")) return;
  if (!pop.contains(e.target) && !e.target.closest("[id^='btnDescFilter-']")) {
    cerrarFiltroExcelDesc();
  }
});

window.agregarDescuento = async () => {
  const fecha = document.getElementById("descFecha").value || new Date().toISOString().slice(0, 10);
  const nombre = document.getElementById("descNombre").value.trim().toUpperCase();
  const sector = document.getElementById("descSector").value;
  const codigo = document.getElementById("descCodigo").value.trim();
  const articulo = document.getElementById("descArticulo").value.trim();
  const motivo = document.getElementById("descMotivo").value;
  const cantidad = Number(document.getElementById("descCantidad").value) || 0;
  const precio_un = Number(document.getElementById("descPrecioUn").value) || 0;
  const cuotas = document.getElementById("descCuotas").value.trim() || "1/1";
  const estado = document.getElementById("descEstado").value;
  const observacion = document.getElementById("descObservacion").value.trim();

  if (!nombre || !articulo) {
    return alert("Completa al menos el Nombre del Funcionario y el Artículo.");
  }

  const { error } = await supabaseClient.from("descuentos").insert([{
    fecha, nombre, sector, codigo, articulo, motivo,
    cantidad, precio_un, cuotas, estado,
    observacion, cargado_por: usuarioActual
  }]);

  if (error) return alert("Error guardando descuento: " + error.message);

  document.getElementById("descCodigo").value = "";
  document.getElementById("descArticulo").value = "";
  document.getElementById("descCantidad").value = "1";
  document.getElementById("descPrecioUn").value = "";
  document.getElementById("descObservacion").value = "";

  await cargarDatosDesdeSupabase();
};

window.actualizarCampoDescuento = async (id, campo, valor) => {
  const reg = descuentos.find(d => d.id === id);
  if (!reg) return;

  const updateObj = {};
  if (campo === "cantidad" || campo === "precio_un") {
    const num = valor === "" ? 0 : Number(valor);
    reg[campo] = num;
    updateObj[campo] = num;
  } else {
    const str = String(valor || "").trim();
    reg[campo] = str;
    updateObj[campo] = str;
  }

  const { error } = await supabaseClient.from("descuentos").update(updateObj).eq("id", id);
  if (error) return alert("Error actualizando registro: " + error.message);

  renderDescuentos();
};

window.eliminarDescuento = async (id, nombre, articulo) => {
  if (!esAdmin()) return alert("Permiso denegado: Solo el Administrador (Guillermo) puede eliminar descuentos.");
  if (!confirm(`¿Seguro que deseas eliminar el descuento de ${nombre} (${articulo})?`)) return;

  const { error } = await supabaseClient.from("descuentos").delete().eq("id", id);
  if (error) return alert("Error al eliminar: " + error.message);

  await cargarDatosDesdeSupabase();
};

window.renderDescuentos = () => {
  const fNombre = (document.getElementById("fDescNombre")?.value || "").trim().toLowerCase();
  const fArt = (document.getElementById("fDescArticulo")?.value || "").trim().toLowerCase();
  const fMes = document.getElementById("fDescMes")?.value || "";

  let totalPendiente = 0;
  let totalCuotas = 0;
  let totalDescontado = 0;
  const personasPendientes = new Set();

  descuentos.forEach(d => {
    const sub = (Number(d.cantidad) || 0) * (Number(d.precio_un) || 0);
    if (d.estado === "PENDIENTE") {
      totalPendiente += sub;
      if (d.nombre) personasPendientes.add(d.nombre.trim().toUpperCase());
    } else if (d.estado === "EN CUOTAS") {
      totalCuotas += sub;
      if (d.nombre) personasPendientes.add(d.nombre.trim().toUpperCase());
    } else if (d.estado === "DESCONTADO") {
      totalDescontado += sub;
    }
  });

  document.getElementById("kpiDescPendiente").textContent = "Gs. " + formatearGs(totalPendiente);
  document.getElementById("kpiDescCuotas").textContent = "Gs. " + formatearGs(totalCuotas);
  document.getElementById("kpiDescDescontado").textContent = "Gs. " + formatearGs(totalDescontado);
  document.getElementById("kpiDescPersonas").textContent = personasPendientes.size;
  document.getElementById("kpiDescItems").textContent = descuentos.length;

  const columnasFiltradas = Object.keys(filtrosExcelDesc);
  const filtrados = descuentos.filter(d => {
    if (fNombre && !String(d.nombre || "").toLowerCase().includes(fNombre)) return false;
    if (fArt && !String(d.articulo || "").toLowerCase().includes(fArt) && !String(d.codigo || "").toLowerCase().includes(fArt)) return false;
    if (fMes && !String(d.fecha || "").startsWith(fMes)) return false;

    for (const col of columnasFiltradas) {
      const val = obtenerValorVisibleColDesc(d, col);
      if (!filtrosExcelDesc[col].has(val)) return false;
    }
    return true;
  });

  filtrados.sort((a, b) => {
    const factor = ordenExcelDesc.dir === "ASC" ? 1 : -1;
    const col = ordenExcelDesc.col;

    if (col === "fecha") {
      const cmp = String(a.fecha || "").localeCompare(String(b.fecha || ""));
      return cmp !== 0 ? cmp * factor : (b.id - a.id);
    }
    if (col === "codigo") {
      const cA = Number(String(a.codigo || "").replace(/\D/g, "")) || 0;
      const cB = Number(String(b.codigo || "").replace(/\D/g, "")) || 0;
      return (cA - cB) * factor;
    }
    if (col === "cantidad") return ((Number(a.cantidad) || 0) - (Number(b.cantidad) || 0)) * factor;
    if (col === "precio_un") return ((Number(a.precio_un) || 0) - (Number(b.precio_un) || 0)) * factor;
    if (col === "total") {
      const tA = (Number(a.cantidad) || 0) * (Number(a.precio_un) || 0);
      const tB = (Number(b.cantidad) || 0) * (Number(b.precio_un) || 0);
      return (tA - tB) * factor;
    }

    const sA = obtenerValorVisibleColDesc(a, col);
    const sB = obtenerValorVisibleColDesc(b, col);
    return sA.localeCompare(sB, "es") * factor;
  });

  actualizarIconosFiltroExcelDesc();

  const tbody = document.getElementById("tablaDescuentosDetalle");
  if (filtrados.length === 0) {
    tbody.innerHTML = `<tr><td colspan="13" class="py-6 text-center text-xs text-slate-500">No hay registros de descuentos con los filtros actuales.</td></tr>`;
  } else {
    tbody.innerHTML = filtrados.map(d => {
      const totalFila = (Number(d.cantidad) || 0) * (Number(d.precio_un) || 0);
      let badgeClass = "bg-red-100 text-red-800 border-red-300";
      if (d.estado === "DESCONTADO") badgeClass = "bg-emerald-100 text-emerald-800 border-emerald-300";
      else if (d.estado === "EN CUOTAS") badgeClass = "bg-amber-100 text-amber-800 border-amber-300";
      else if (d.estado === "ANULADO") badgeClass = "bg-slate-200 text-slate-600 border-slate-300";

      const btnBorrar = esAdmin()
        ? `<button type="button" onclick="eliminarDescuento(${d.id}, '${String(d.nombre).replace(/'/g, "")}', '${String(d.articulo).replace(/'/g, "")}')" class="text-red-600 hover:text-red-800 font-bold text-xs px-2 py-0.5 rounded hover:bg-red-50">✕</button>`
        : `<span class="text-slate-300 text-xs">🔒</span>`;

      const obsEsc = String(d.observacion || "").replace(/"/g, "&quot;");

      return `
        <tr class="hover:bg-blue-50/50 ${d.estado === 'PENDIENTE' ? 'bg-red-50/20' : ''}">
          <td class="py-1.5 px-2 text-center whitespace-nowrap border-r border-slate-200">${formatearFechaDesc(d.fecha)}</td>
          <td class="py-1.5 px-2.5 font-bold text-slate-900 border-r border-slate-200">${d.nombre}</td>
          <td class="py-1.5 px-2 text-center text-slate-600 border-r border-slate-200">${d.sector || "-"}</td>
          <td class="py-1.5 px-2 text-center font-mono text-slate-700 border-r border-slate-200">${d.codigo || "-"}</td>
          <td class="py-1.5 px-2.5 font-medium text-slate-800 border-r border-slate-200">${d.articulo}</td>
          <td class="py-1.5 px-2 text-slate-600 border-r border-slate-200">${d.motivo || "-"}</td>
          <td class="py-1 px-1.5 text-center border-r border-slate-200">
            <input type="number" min="0" step="any" value="${d.cantidad ?? 0}"
              onchange="actualizarCampoDescuento(${d.id}, 'cantidad', this.value)"
              class="cream-input w-14 px-1 py-0.5 text-center font-bold rounded text-xs">
          </td>
          <td class="py-1 px-1.5 text-right border-r border-slate-200">
            <input type="number" min="0" step="any" value="${d.precio_un ?? 0}"
              onchange="actualizarCampoDescuento(${d.id}, 'precio_un', this.value)"
              class="cream-input w-24 px-1.5 py-0.5 text-right font-mono rounded text-xs">
          </td>
          <td class="py-1.5 px-2.5 text-right font-mono font-bold text-[#04218a] border-r border-slate-200">${formatearGs(totalFila)}</td>
          <td class="py-1 px-1.5 text-center border-r border-slate-200">
            <input type="text" value="${String(d.cuotas || '1/1').replace(/"/g, '&quot;')}"
              onchange="actualizarCampoDescuento(${d.id}, 'cuotas', this.value)"
              class="cream-input w-14 px-1 py-0.5 text-center rounded text-xs">
          </td>
          <td class="py-1 px-2 text-center border-r border-slate-200">
            <select onchange="actualizarCampoDescuento(${d.id}, 'estado', this.value)"
              class="px-2 py-1 rounded-full text-[11px] font-bold border ${badgeClass} cursor-pointer">
              <option value="PENDIENTE" ${d.estado === 'PENDIENTE' ? 'selected' : ''}>⏳ PENDIENTE</option>
              <option value="EN CUOTAS" ${d.estado === 'EN CUOTAS' ? 'selected' : ''}>🔄 EN CUOTAS</option>
              <option value="DESCONTADO" ${d.estado === 'DESCONTADO' ? 'selected' : ''}>✅ DESCONTADO</option>
              <option value="ANULADO" ${d.estado === 'ANULADO' ? 'selected' : ''}>❌ ANULADO</option>
            </select>
          </td>
          <td class="py-1 px-2 border-r border-slate-200">
            <input type="text" value="${obsEsc}" placeholder="Observación..."
              onchange="actualizarCampoDescuento(${d.id}, 'observacion', this.value)"
              class="cream-input w-full min-w-[160px] px-2 py-0.5 rounded text-xs">
          </td>
          <td class="no-print py-1.5 px-1.5 text-center">${btnBorrar}</td>
        </tr>`;
    }).join("");
  }

  renderResumenFuncionariosDescuentos();
};

function renderResumenFuncionariosDescuentos() {
  const mapa = new Map();

  descuentos.forEach(d => {
    const nom = String(d.nombre || "SIN NOMBRE").trim().toUpperCase();
    if (!mapa.has(nom)) {
      mapa.set(nom, { nombre: nom, sector: d.sector || "-", items: 0, pend: 0, cuotas: 0, desc: 0 });
    }
    const obj = mapa.get(nom);
    if (obj.sector === "-" && d.sector) obj.sector = d.sector;
    const sub = (Number(d.cantidad) || 0) * (Number(d.precio_un) || 0);
    obj.items++;
    if (d.estado === "PENDIENTE") obj.pend += sub;
    else if (d.estado === "EN CUOTAS") obj.cuotas += sub;
    else if (d.estado === "DESCONTADO") obj.desc += sub;
  });

  const lista = Array.from(mapa.values()).sort((a, b) => (b.pend + b.cuotas) - (a.pend + a.cuotas));
  const tbody = document.getElementById("tablaDescuentosResumen");

  if (lista.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="py-6 text-center text-xs text-slate-500">Sin datos para consolidar.</td></tr>`;
    return;
  }

  tbody.innerHTML = lista.map(f => {
    const total = f.pend + f.cuotas + f.desc;
    return `
      <tr class="hover:bg-blue-50/50">
        <td class="py-2 px-3 font-bold text-slate-900 border-r border-slate-200">${f.nombre}</td>
        <td class="py-2 px-3 text-center text-slate-600 border-r border-slate-200">${f.sector}</td>
        <td class="py-2 px-3 text-center font-semibold border-r border-slate-200">${f.items}</td>
        <td class="py-2 px-3 text-right font-mono font-bold text-red-700 border-r border-slate-200">Gs. ${formatearGs(f.pend)}</td>
        <td class="py-2 px-3 text-right font-mono font-bold text-amber-700 border-r border-slate-200">Gs. ${formatearGs(f.cuotas)}</td>
        <td class="py-2 px-3 text-right font-mono font-bold text-emerald-700 border-r border-slate-200">Gs. ${formatearGs(f.desc)}</td>
        <td class="py-2 px-3 text-right font-mono font-extrabold text-[#04218a]">Gs. ${formatearGs(total)}</td>
      </tr>`;
  }).join("");
}

window.abrirModalImportarDesc = () => document.getElementById("modalImportarDesc").classList.replace("hidden", "flex");
window.cerrarModalImportarDesc = () => document.getElementById("modalImportarDesc").classList.replace("flex", "hidden");

window.procesarArchivoDescuentos = () => {
  const file = document.getElementById("inputArchivoDesc").files[0];
  if (!file) return alert("Selecciona un archivo Excel.");

  const reader = new FileReader();
  reader.onload = async (e) => {
    const wb = XLSX.read(e.target.result, { type: "binary" });
    const sheetName = wb.SheetNames.find(n => n.toLowerCase().includes("detalle")) || wb.SheetNames[0];
    const ws = wb.Sheets[sheetName];
    const rawRows = XLSX.utils.sheet_to_json(ws, { header: 1, defval: "" });

    let headerIdx = rawRows.findIndex(r => r.some(c => String(c).toUpperCase().includes("ARTICULO")));
    if (headerIdx === -1) headerIdx = 0;

    const headers = rawRows[headerIdx].map(h => String(h).trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""));
    const idxFecha = headers.findIndex(h => h.includes("fecha"));
    const idxNombre = headers.findIndex(h => h.includes("nombre") || h.includes("funcionario"));
    const idxSector = headers.findIndex(h => h.includes("sector") || h.includes("area"));
    const idxCodigo = headers.findIndex(h => h.includes("codigo"));
    const idxArt = headers.findIndex(h => h.includes("articulo"));
    const idxMotivo = headers.findIndex(h => h.includes("motivo") || h.includes("causa"));
    const idxCant = headers.findIndex(h => h.includes("cantidad"));
    const idxPrecio = headers.findIndex(h => h.includes("precio"));
    const idxTotal = headers.findIndex(h => h.includes("total"));
    const idxCuotas = headers.findIndex(h => h.includes("cuota"));
    const idxEstado = headers.findIndex(h => h.includes("estado"));
    const idxObs = headers.findIndex(h => h.includes("observacion"));

    const nuevos = [];
    let ultimoNombre = "";

    for (let i = headerIdx + 1; i < rawRows.length; i++) {
      const r = rawRows[i];
      const nomCelda = idxNombre >= 0 ? String(r[idxNombre] || "").trim().toUpperCase() : "";
      if (nomCelda && !nomCelda.includes("TOTAL GENERAL")) ultimoNombre = nomCelda;

      const artCelda = idxArt >= 0 ? String(r[idxArt] || "").trim() : "";
      if (!artCelda || nomCelda.includes("TOTAL GENERAL")) continue;

      let cant = idxCant >= 0 ? Number(r[idxCant]) || 0 : 0;
      let precio = idxPrecio >= 0 ? Number(r[idxPrecio]) || 0 : 0;
      const tot = idxTotal >= 0 ? Number(r[idxTotal]) || 0 : 0;
      if (precio === 0 && tot > 0 && cant > 0) precio = Math.round(tot / cant);

      const estadoRaw = idxEstado >= 0 ? String(r[idxEstado] || "").trim().toUpperCase() : "PENDIENTE";
      const estadoVal = ["PENDIENTE", "EN CUOTAS", "DESCONTADO", "ANULADO"].includes(estadoRaw) ? estadoRaw : "PENDIENTE";

      nuevos.push({
        fecha: idxFecha >= 0 ? parsearFechaExcel(r[idxFecha]) : new Date().toISOString().slice(0, 10),
        nombre: ultimoNombre || "SIN NOMBRE",
        sector: idxSector >= 0 ? String(r[idxSector] || "").trim() : "",
        codigo: idxCodigo >= 0 ? String(r[idxCodigo] || "").trim() : "",
        articulo: artCelda,
        motivo: idxMotivo >= 0 && r[idxMotivo] ? String(r[idxMotivo]).trim() : "Extravío / No devolución",
        cantidad: cant,
        precio_un: precio,
        cuotas: idxCuotas >= 0 && r[idxCuotas] ? String(r[idxCuotas]).trim() : "1/1",
        estado: estadoVal,
        observacion: idxObs >= 0 ? String(r[idxObs] || "").trim() : "",
        cargado_por: usuarioActual
      });
    }

    if (nuevos.length === 0) return alert("No se encontraron filas válidas en el Excel.");

    const { error } = await supabaseClient.from("descuentos").insert(nuevos);
    if (error) return alert("Error importando descuentos: " + error.message);

    await cargarDatosDesdeSupabase();
    cerrarModalImportarDesc();
    alert(`Se importaron ${nuevos.length} registros de descuentos correctamente.`);
  };
  reader.readAsBinaryString(file);
};

window.exportarDescuentosExcel = () => {
  const ws = XLSX.utils.json_to_sheet(descuentos.map(d => ({
    "FECHA": formatearFechaDesc(d.fecha),
    "NOMBRE": d.nombre,
    "SECTOR": d.sector || "",
    "CODIGO": d.codigo || "",
    "ARTICULOS": d.articulo,
    "MOTIVO": d.motivo || "",
    "CANTIDAD": Number(d.cantidad) || 0,
    "PRECIO UN": Number(d.precio_un) || 0,
    "TOTAL": (Number(d.cantidad) || 0) * (Number(d.precio_un) || 0),
    "CUOTAS": d.cuotas || "1/1",
    "ESTADO": d.estado,
    "OBSERVACION": d.observacion || ""
  })));
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Detalle de Descuentos");
  XLSX.writeFile(wb, `Control_Descuentos_MV_${new Date().toISOString().slice(0, 10)}.xlsx`);
};
