let ordenarPorUbicacion = false;
const fmtNum = (n) => Number(n || 0).toLocaleString("es-PY", { minimumFractionDigits: 2, maximumFractionDigits: 3 });

function mapearFilaDesdeDB(row) {
  return {
    codigo: row.codigo,
    descripcion: row.descripcion,
    um: row.um,
    unidades: row.unidades,
    stockF9: row.stock_f9,
    cantidadFisica: row.cantidad_fisica === null ? "" : row.cantidad_fisica,
    ubicacion: row.ubicacion || ""
  };
}

function actualizarTodo() {
  document.getElementById("kpiItems").textContent = inventario.length;
  document.getElementById("kpiDiferencias").textContent = inventario.filter(i => {
    if (i.cantidadFisica === "" || i.cantidadFisica === null || i.cantidadFisica === undefined) return false;
    return Number(i.cantidadFisica) !== Number(i.stockF9 || 0);
  }).length;
  renderTabla();
  renderAuditoria();
  if (typeof renderResumenGerencial === "function") renderResumenGerencial();
}

window.guardarCampoDirecto = async (codigo, campo, valor) => {
  if (!tieneAccesoTotal()) return;
  const item = inventario.find(i => String(i.codigo) === String(codigo));
  if (!item) return;

  const updateObj = { actualizado_por: usuarioActual, updated_at: new Date().toISOString() };

  if (campo === "cantidadFisica") {
    const numVal = valor === "" ? null : Number(valor);
    item.cantidadFisica = valor === "" ? "" : numVal;
    updateObj.cantidad_fisica = numVal;
  } else if (campo === "ubicacion") {
    const strVal = String(valor).trim();
    item.ubicacion = strVal;
    updateObj.ubicacion = strVal;
  }

  actualizarTodo();
  const { error } = await supabaseClient.from("inventario").update(updateObj).eq("codigo", String(codigo));
  if (error) alert("Error al guardar cambio: " + error.message);
};

window.renderTabla = () => {
  const q = document.getElementById("buscador").value.toLowerCase();
  const est = document.getElementById("filtroEstado").value;
  const tbody = document.getElementById("tablaInventario");

  let filtrados = inventario.filter(i => {
    const matchTexto = [i.codigo, i.descripcion, i.um, i.ubicacion].some(v => String(v || "").toLowerCase().includes(q));
    const tieneFisico = i.cantidadFisica !== "" && i.cantidadFisica !== null && i.cantidadFisica !== undefined;
    const conDiff = tieneFisico && Number(i.cantidadFisica) !== Number(i.stockF9 || 0);

    if (est === "PENDIENTE" && tieneFisico) return false;
    if (est === "CONTADO" && !tieneFisico) return false;
    if (est === "DIFERENCIA" && !conDiff) return false;
    return matchTexto;
  });

  const mv4Contados = filtrados.filter(i => i.cantidadFisica !== "" && i.cantidadFisica !== null && i.cantidadFisica !== undefined);
  const mv4Diff = mv4Contados.filter(i => Number(i.cantidadFisica) !== Number(i.stockF9 || 0)).length;
  mv4SetInv([filtrados.length, mv4Contados.length, mv4Contados.length-mv4Diff, mv4Diff, filtrados.length-mv4Contados.length, mv4Contados.length ? ((mv4Contados.length-mv4Diff)/mv4Contados.length*100).toLocaleString("es-PY", {maximumFractionDigits:2})+"%" : "—"]);
  if (ordenarPorUbicacion) {
    filtrados = [...filtrados].sort((a, b) => String(a.ubicacion || "ZZZ").localeCompare(String(b.ubicacion || "ZZZ")));
  }

  tbody.innerHTML = filtrados.map(i => {
    const tieneFisico = i.cantidadFisica !== "" && i.cantidadFisica !== null && i.cantidadFisica !== undefined;
    const valFisica = tieneFisico ? i.cantidadFisica : "";
    const diff = tieneFisico ? (Number(i.cantidadFisica) - Number(i.stockF9 || 0)) : null;

    let diffHtml = `<span class="text-slate-400">-</span>`;
    let diffClass = "";
    if (diff !== null) {
      if (diff !== 0) {
        diffClass = "bg-[#fef08a] text-slate-900 font-bold";
        diffHtml = diff > 0 ? `+${fmtNum(diff)}` : fmtNum(diff);
      } else {
        diffClass = "bg-emerald-50 text-emerald-700 font-semibold";
        diffHtml = "0,00";
      }
    }

    return `
      <tr class="hover:bg-blue-50/50">
        <td class="py-2 px-3 font-mono font-semibold text-xs border-r border-slate-200">${i.codigo}</td>
        <td class="py-2 px-3 font-medium text-slate-900 border-r border-slate-200">${i.descripcion}</td>
        <td class="py-2 px-3 text-slate-700 border-r border-slate-200">${i.um || "Unid"}</td>
        <td class="py-2 px-3 text-right border-r border-slate-200">${fmtNum(i.unidades)}</td>
        <td class="py-2 px-3 text-right font-semibold border-r border-slate-200">${fmtNum(i.stockF9)}</td>
        <td class="py-2 px-3 text-right border-r border-slate-200 ${diffClass}">${diffHtml}</td>
        <td class="py-1.5 px-3 text-center border-r border-slate-200">
          <input type="number" step="any" value="${valFisica}" placeholder="0.00"
            onchange="guardarCampoDirecto('${i.codigo}', 'cantidadFisica', this.value)"
            class="cream-input w-28 px-2 py-1 text-right rounded text-sm">
        </td>
        <td class="py-1.5 px-3 border-r border-slate-200">
          <input type="text" value="${i.ubicacion || ""}"
            onchange="guardarCampoDirecto('${i.codigo}', 'ubicacion', this.value)"
            class="cream-input w-36 px-2 py-1 rounded text-sm">
        </td>
        <td class="no-print py-2 px-3 text-center">
          <button type="button" onclick="abrirModalMov('${i.codigo}')" class="bg-[#0275d8] hover:bg-[#025aa5] text-white font-semibold text-xs px-2.5 py-1 rounded shadow-sm">
            Mover
          </button>
        </td>
      </tr>`;
  }).join("");
};

window.renderAuditoria = () => {
  const tbody = document.getElementById("tablaAuditoria");
  const contados = inventario.filter(i => i.cantidadFisica !== "" && i.cantidadFisica !== null && i.cantidadFisica !== undefined);

  tbody.innerHTML = contados.map(i => {
    const diff = Number(i.cantidadFisica) - Number(i.stockF9 || 0);
    const diffBg = diff !== 0 ? "bg-[#fef08a] text-slate-900" : "bg-emerald-50 text-emerald-700";
    return `
      <tr class="hover:bg-blue-50/50">
        <td class="py-2 px-3 font-mono text-xs border-r border-slate-200">${i.codigo}</td>
        <td class="py-2 px-3 border-r border-slate-200">${i.descripcion}</td>
        <td class="py-2 px-3 border-r border-slate-200">${i.um || "Unid"}</td>
        <td class="py-2 px-3 text-right font-semibold border-r border-slate-200">${fmtNum(i.stockF9)}</td>
        <td class="py-2 px-3 text-right font-semibold border-r border-slate-200">${fmtNum(i.cantidadFisica)}</td>
        <td class="py-2 px-3 text-right font-bold border-r border-slate-200 ${diffBg}">
          ${diff > 0 ? '+' + fmtNum(diff) : fmtNum(diff)}
        </td>
        <td class="py-2 px-3 text-slate-600">${i.ubicacion || "-"}</td>
      </tr>`;
  }).join("");
};

window.aplicarAjustesAuditoria = async () => {
  if (!esAdmin()) return alert("Acceso restringido: Solo el Administrador (Guillermo) puede aplicar ajustes masivos sobre el Stock F9.");

  const actualizaciones = [];
  const nuevosMovs = [];

  for (const item of inventario) {
    const tieneFisico = item.cantidadFisica !== "" && item.cantidadFisica !== null && item.cantidadFisica !== undefined;
    if (tieneFisico && Number(item.cantidadFisica) !== Number(item.stockF9 || 0)) {
      const nuevoStock = Number(item.cantidadFisica);
      const diff = nuevoStock - Number(item.stockF9 || 0);
      actualizaciones.push({
        codigo: String(item.codigo),
        descripcion: item.descripcion,
        um: item.um,
        unidades: nuevoStock,
        stock_f9: nuevoStock,
        cantidad_fisica: nuevoStock,
        ubicacion: item.ubicacion || "",
        actualizado_por: usuarioActual,
        updated_at: new Date().toISOString()
      });
      nuevosMovs.push({
        timestamp: Date.now(),
        fecha: new Date().toLocaleString("es-PY"),
        tipo: "AUDITORIA",
        codigo: String(item.codigo),
        descripcion: item.descripcion,
        cantidad: diff,
        saldo: nuevoStock,
        motivo: "Ajuste masivo por Cantidad Física",
        responsable: usuarioActual
      });
    }
  }

  if (actualizaciones.length === 0) return alert("No hay diferencias entre Cantidad Fisica y Stock F9 para ajustar.");

  const { error } = await supabaseClient.from("inventario").upsert(actualizaciones, { onConflict: "codigo" });
  if (error) return alert("Error aplicando ajustes: " + error.message);

  await supabaseClient.from("movimientos").insert(nuevosMovs);
  await cargarDatosDesdeSupabase();
  alert(`Se actualizaron ${actualizaciones.length} ítems registrados a nombre de ${usuarioActual}.`);
};

function renderKardex() {
  const tbody = document.getElementById("tablaKardex");
  tbody.innerHTML = movimientos.map(m => `
    <tr class="hover:bg-slate-50 text-xs">
      <td class="py-2 px-3 text-slate-500 border-r border-slate-200">${m.fecha}</td>
      <td class="py-2 px-3 font-semibold border-r border-slate-200">${m.tipo}</td>
      <td class="py-2 px-3 font-mono border-r border-slate-200">${m.codigo}</td>
      <td class="py-2 px-3 border-r border-slate-200">${m.descripcion}</td>
      <td class="py-2 px-3 text-right font-bold border-r border-slate-200">${m.cantidad > 0 ? '+' + fmtNum(m.cantidad) : fmtNum(m.cantidad)}</td>
      <td class="py-2 px-3 text-right font-semibold border-r border-slate-200">${fmtNum(m.saldo)}</td>
      <td class="py-2 px-3 border-r border-slate-200">${m.motivo || "-"}</td>
      <td class="py-2 px-3 font-medium text-[#04218a]">${m.responsable || "-"}</td>
    </tr>
  `).join("");
}

window.cambiarTab = (tab) => {
  ["inventario", "auditoria", "kardex"].forEach(t => {
    document.getElementById("view-" + t).classList.toggle("hidden", t !== tab);
    document.getElementById("tab-" + t).className = t === tab
      ? "px-3.5 py-1.5 rounded-md text-xs font-semibold bg-[#0275d8] text-white shadow-sm"
      : "px-3.5 py-1.5 rounded-md text-xs font-semibold text-slate-700 hover:bg-slate-100";
  });
};

window.imprimirReporte = (ordenado) => {
  ordenarPorUbicacion = ordenado;
  renderTabla();
  setTimeout(() => {
    window.print();
    ordenarPorUbicacion = false;
    renderTabla();
  }, 150);
};

window.abrirModalCarga = () => document.getElementById("modalCarga").classList.replace("hidden", "flex");
window.cerrarModalCarga = () => document.getElementById("modalCarga").classList.replace("flex", "hidden");

window.procesarArchivo = () => {
  if (!tieneAccesoTotal()) return;
  const file = document.getElementById("inputArchivo").files[0];
  if (!file) return alert("Selecciona un archivo Excel o CSV.");
  const modo = document.querySelector('input[name="modoCarga"]:checked').value;

  if (modo === "reemplazar" && !esAdmin()) return alert("Solo el Administrador (Guillermo) puede reemplazar todo el inventario.");

  const reader = new FileReader();
  reader.onload = async (e) => {
    const wb = XLSX.read(e.target.result, { type: "binary" });
    const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: "" });

    if (modo === "reemplazar") await supabaseClient.from("inventario").delete().neq("id", 0);

    const mapaUnico = new Map();
    rows.forEach(r => {
      const codRaw = obtenerCol(r, ["codigo", "cod"]);
      const codigo = String(codRaw ?? "").trim();
      if (!codigo) return;

      const descRaw = obtenerCol(r, ["descripcion de producto", "descripcion", "producto"]);
      const umRaw = obtenerCol(r, ["um", "unidad", "medida"]);
      const unidRaw = obtenerCol(r, ["unidades", "unidad_cant"]);
      const stockF9Raw = obtenerCol(r, ["stock f9", "stockf9", "stock"]);
      const fisicaRaw = obtenerCol(r, ["cantidad fisica", "cantidadfisica", "fisico"]);
      const ubicRaw = obtenerCol(r, ["ubicacion", "sector"]);

      const stockF9Num = Number(stockF9Raw !== "" && stockF9Raw !== undefined ? stockF9Raw : (unidRaw || 0));
      const unidNum = Number(unidRaw !== "" && unidRaw !== undefined ? unidRaw : stockF9Num);
      const fisicaVal = (fisicaRaw === "" || fisicaRaw === undefined || fisicaRaw === null) ? null : Number(fisicaRaw);

      mapaUnico.set(codigo, {
        codigo,
        descripcion: String(descRaw || "Sin descripción").trim(),
        um: String(umRaw || "Unid").trim(),
        unidades: unidNum,
        stock_f9: stockF9Num,
        cantidad_fisica: fisicaVal,
        ubicacion: String(ubicRaw || "").trim(),
        actualizado_por: usuarioActual,
        updated_at: new Date().toISOString()
      });
    });

    const listaFinal = Array.from(mapaUnico.values());
    if (listaFinal.length === 0) return alert("No se encontraron filas con columna 'Codigo'.");

    const { error } = await supabaseClient.from("inventario").upsert(listaFinal, { onConflict: "codigo" });
    if (error) return alert("Error importando archivo: " + error.message);

    await cargarDatosDesdeSupabase();
    cerrarModalCarga();
    alert(`Importación completada (${listaFinal.length} productos cargados en Supabase).`);
  };
  reader.readAsBinaryString(file);
};

window.abrirModalMov = (codigo) => {
  if (!tieneAccesoTotal()) return alert("Acceso restringido: no tienes permisos para registrar movimientos de stock.");
  const item = inventario.find(i => String(i.codigo) === String(codigo));
  if (!item) return;
  document.getElementById("movCodigo").value = item.codigo;
  document.getElementById("movItemInfo").textContent = `${item.codigo} - ${item.descripcion} (Stock F9 actual: ${fmtNum(item.stockF9)} ${item.um})`;
  document.getElementById("movCantidad").value = "";
  document.getElementById("movResponsable").value = usuarioActual;
  document.getElementById("modalMovimiento").classList.replace("hidden", "flex");
};
window.cerrarModalMov = () => document.getElementById("modalMovimiento").classList.replace("flex", "hidden");

window.guardarMovimiento = async () => {
  if (!tieneAccesoTotal()) return;
  const codigo = document.getElementById("movCodigo").value;
  const tipo = document.getElementById("movTipo").value;
  const cant = Number(document.getElementById("movCantidad").value);
  const motivo = document.getElementById("movMotivo").value.trim();

  if (!cant || cant < 0) return alert("Ingresa una cantidad válida.");

  const item = inventario.find(i => String(i.codigo) === String(codigo));
  let nuevoStock = Number(item.stockF9 || 0);
  let delta = cant;

  if (tipo === "ENTRADA") nuevoStock += cant;
  else if (tipo === "SALIDA") { nuevoStock -= cant; delta = -cant; }
  else if (tipo === "AJUSTE") { delta = cant - nuevoStock; nuevoStock = cant; }

  const { error: updErr } = await supabaseClient
    .from("inventario")
    .update({ unidades: nuevoStock, stock_f9: nuevoStock, actualizado_por: usuarioActual, updated_at: new Date().toISOString() })
    .eq("codigo", String(codigo));

  if (updErr) return alert("Error actualizando stock: " + updErr.message);

  await supabaseClient.from("movimientos").insert([{
    timestamp: Date.now(),
    fecha: new Date().toLocaleString("es-PY"),
    tipo,
    codigo: String(item.codigo),
    descripcion: item.descripcion,
    cantidad: delta,
    saldo: nuevoStock,
    motivo,
    responsable: usuarioActual
  }]);

  await cargarDatosDesdeSupabase();
  cerrarModalMov();
};

window.descargarPlantilla = () => {
  const ws = XLSX.utils.json_to_sheet([
    { "Codigo": "3661", "Descripción de Producto": "Candado Yale 50mm", "UM": "Unid", "Unidades": 1, "Stock F9": 1, "Cantidad Fisica": "", "Ubicación": "" },
    { "Codigo": "12001", "Descripción de Producto": "Piola de Vida triple Trezando 13 mm x ml", "UM": "ml", "Unidades": 222, "Stock F9": 222, "Cantidad Fisica": "", "Ubicación": "" }
  ]);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Inventario");
  XLSX.writeFile(wb, "Plantilla_Inventario_MetalurgicaVera.xlsx");
};

window.exportarExcel = () => {
  const ws = XLSX.utils.json_to_sheet(inventario.map(i => {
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
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Inventario_Actual");
  XLSX.writeFile(wb, `Inventario_MetalurgicaVera_${new Date().toISOString().slice(0,10)}.xlsx`);
};

function mv4SetInv(values) {
  values.forEach((value, i) => { const el = document.getElementById("mv4-inv-" + i); if (el) el.textContent = value; });
}
