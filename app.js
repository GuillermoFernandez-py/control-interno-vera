if (window.pdfjsLib) {
  pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
}

const SUPABASE_URL = "https://oryzlwnwgmeupqwnfwjo.supabase.co";
const SUPABASE_KEY = "sb_publishable_GWJFYyLYMlMElI6zcjLT_g_RiCJ69Ap";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

let inventario = [];
let movimientos = [];
let remisiones = [];
let registrosCombustible = [];
let descuentos = [];
let sectorRemActual = "LOGISTICA";
let usuarioActual = "";
let rolActual = "SECTOR";
let sectorAsignado = null;
let canalRealtime = null;

const NOMBRES_SECTOR = {
  "LOGISTICA": "Logística",
  "MANTENIMIENTO": "Mantenimiento",
  "DEPOSITO": "Depósito"
};

const syncEl = document.getElementById("syncStatus");
const btnLogin = document.getElementById("btnLogin");
const inputUser = document.getElementById("loginUser");
const inputPass = document.getElementById("loginPass");

const hoyISO = new Date().toISOString().slice(0, 10);
const elRemFecha = document.getElementById("remFecha");
if (elRemFecha) elRemFecha.value = hoyISO;
const elDescFecha = document.getElementById("descFecha");
if (elDescFecha) elDescFecha.value = hoyISO;
const elFiltroMesRem = document.getElementById("filtroMesRem");
if (elFiltroMesRem) elFiltroMesRem.value = hoyISO.slice(0, 7);
const elFiltroMesGer = document.getElementById("filtroMesGerencia");
if (elFiltroMesGer) elFiltroMesGer.value = hoyISO.slice(0, 7);

function esAdmin() { return rolActual === "ADMIN"; }
function tieneAccesoTotal() { return rolActual === "ADMIN" || rolActual === "CONTROL_TOTAL"; }

function obtenerCol(fila, posiblesNombres) {
  const keys = Object.keys(fila);
  for (const nombre of posiblesNombres) {
    const found = keys.find(k => k.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") === nombre);
    if (found !== undefined) return fila[found];
  }
  return undefined;
}

async function ejecutarLogin() {
  const userRaw = inputUser.value.trim().toLowerCase().split("@")[0];
  const pass = inputPass.value.trim();
  const errEl = document.getElementById("loginError");

  if (!userRaw || !pass) {
    errEl.textContent = "Completa usuario y contraseña.";
    errEl.classList.remove("hidden");
    return;
  }

  errEl.classList.add("hidden");
  btnLogin.disabled = true;

  const { data: authData, error: authError } = await supabaseClient.auth.signInWithPassword({
    email: `${userRaw}@vera.local`,
    password: pass
  });

  btnLogin.disabled = false;

  if (authError || !authData.user) {
    errEl.textContent = "Usuario o contraseña incorrectos.";
    errEl.classList.remove("hidden");
    return;
  }

  await cargarPerfilYEntrar(authData.user.id);
}

async function cargarPerfilYEntrar(userId) {
  const errEl = document.getElementById("loginError");
  const { data: perfil, error: perfilErr } = await supabaseClient
    .from("perfiles")
    .select("usuario, rol, sector")
    .eq("id", userId)
    .single();

  if (perfilErr || !perfil) {
    if (errEl) {
      errEl.textContent = "Tu usuario no tiene un perfil asignado en la base de datos.";
      errEl.classList.remove("hidden");
    }
    return;
  }

  iniciarSesionUI(perfil);
}

function iniciarSesionUI(perfil) {
  usuarioActual = perfil.usuario;
  rolActual = perfil.rol;
  sectorAsignado = perfil.sector;
  document.getElementById("mod-bitacora").hidden = !esAdmin();
  if (typeof bitacoraReset === "function") bitacoraReset();

  let etiquetaRol = "";
  if (rolActual === "ADMIN") etiquetaRol = "Admin";
  else if (rolActual === "CONTROL_TOTAL") etiquetaRol = "Control Interno";
  else etiquetaRol = NOMBRES_SECTOR[sectorAsignado];

  const badgeEl = document.getElementById("usuarioActivoBadge");
  if (badgeEl) badgeEl.textContent = `${usuarioActual} (${etiquetaRol})`;

  const btnAjustes = document.getElementById("btnAplicarAjustes");
  const radioReemplazar = document.getElementById("radioReemplazar");
  const radioReemplazarComb = document.getElementById("radioReemplazarComb") || document.querySelector('input[name="modoComb"][value="reemplazar"]');
  const btnBackup = document.getElementById("btnRespaldoTotal");
  const barraModulos = document.getElementById("barraModulosPrincipales");
  const selectorSectores = document.getElementById("selectorSectoresRem");

  if (!esAdmin()) {
    if (btnAjustes) btnAjustes.classList.add("opacity-50", "cursor-not-allowed");
    if (radioReemplazar) radioReemplazar.disabled = true;
    if (radioReemplazarComb) radioReemplazarComb.disabled = true;
  } else {
    if (btnAjustes) btnAjustes.classList.remove("opacity-50", "cursor-not-allowed");
    if (radioReemplazar) radioReemplazar.disabled = false;
    if (radioReemplazarComb) radioReemplazarComb.disabled = false;
  }

  document.getElementById("mv6Bell").hidden = !tieneAccesoTotal();
  if (typeof mv6Reset === "function") mv6Reset();
  if (tieneAccesoTotal()) {
    if (btnBackup) btnBackup.classList.remove("hidden");
    if (barraModulos) barraModulos.classList.remove("hidden");
    if (selectorSectores) selectorSectores.classList.remove("hidden");
    cambiarModulo("inventario");
  } else {
    if (btnBackup) btnBackup.classList.add("hidden");
    if (barraModulos) barraModulos.classList.add("hidden");
    if (selectorSectores) selectorSectores.classList.add("hidden");
    cambiarModulo("remisiones");
    if (typeof cambiarSectorRem === "function") cambiarSectorRem(sectorAsignado);
  }

  const loginScreen = document.getElementById("loginScreen");
  const appContainer = document.getElementById("appContainer");
  if (loginScreen) loginScreen.classList.add("hidden");
  if (appContainer) appContainer.classList.remove("hidden");
  iniciarEscuchaDatos();
}

if (btnLogin) btnLogin.addEventListener("click", ejecutarLogin);
if (inputPass) inputPass.addEventListener("keydown", (e) => { if (e.key === "Enter") ejecutarLogin(); });
if (inputUser) inputUser.addEventListener("keydown", (e) => { if (e.key === "Enter" && inputPass) inputPass.focus(); });

window.cerrarSesion = async () => {
  if (typeof bitacoraReset === "function") bitacoraReset();
  document.getElementById("mod-bitacora").hidden = true;
  await supabaseClient.auth.signOut();
  usuarioActual = "";
  document.getElementById("mv6Bell").hidden = true;
  if (typeof mv6Reset === "function") mv6Reset();
  rolActual = "SECTOR";
  sectorAsignado = null;
  if (canalRealtime) supabaseClient.removeChannel(canalRealtime);
  const appContainer = document.getElementById("appContainer");
  const loginScreen = document.getElementById("loginScreen");
  if (appContainer) appContainer.classList.add("hidden");
  if (loginScreen) loginScreen.classList.remove("hidden");
  if (inputPass) inputPass.value = "";
};

window.cambiarModulo = (mod) => {
  if (!tieneAccesoTotal() && mod !== "remisiones") return;
  if (mod === "bitacora" && !esAdmin()) return;
  if (mod !== "bitacora" && typeof bitacoraReset === "function") bitacoraReset();

  if (typeof limpiarTodosLosAutofiltrosGlobales === "function") {
    limpiarTodosLosAutofiltrosGlobales();
  }

  ["inventario", "remisiones", "combustible", "descuentos", "gerencia", "alertas", "bitacora"].forEach(m => {
    const elMod = document.getElementById("modulo-" + m);
    const elBtn = document.getElementById("mod-" + m);
    if (elMod) elMod.classList.toggle("hidden", m !== mod);
    if (elBtn) {
      elBtn.className = m === mod
        ? "px-4 py-2 rounded-lg text-xs sm:text-sm font-bold bg-[#16a34a] text-white shadow-md transition"
        : "px-4 py-2 rounded-lg text-xs sm:text-sm font-bold bg-white/15 hover:bg-white/25 text-white border border-white/25 transition";
    }
  });

  if (mod === "bitacora" && typeof cargarBitacora === "function") cargarBitacora();
  if (mod === "alertas" && typeof renderAlertasAuditoria === "function") renderAlertasAuditoria();
  if (mod === "remisiones") {
    if (typeof actualizarSiguienteItemRem === "function") actualizarSiguienteItemRem();
    if (typeof renderTablaRemisiones === "function") renderTablaRemisiones();
  } else if (mod === "combustible") {
    if (typeof renderCombustible === "function") renderCombustible();
    if (typeof renderParametrosFlota === "function") renderParametrosFlota();
  } else if (mod === "descuentos" && typeof renderDescuentos === "function") {
    renderDescuentos();
  } else if (mod === "gerencia" && typeof renderResumenGerencial === "function") {
    renderResumenGerencial();
  }
};

async function cargarDatosDesdeSupabase() {
  const mv6Token = typeof mv6Start === "function" ? mv6Start() : null;
  if (tieneAccesoTotal()) {
    const { data: invData, error: invErr } = await supabaseClient.from("inventario").select("*");
    if (invErr) {
      if (typeof mv6Finish === "function") mv6Finish(mv6Token);
      if (syncEl) {
        syncEl.innerHTML = "● Error BD: " + invErr.message;
        syncEl.className = "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs bg-red-500/25 text-red-200 border border-red-400/40";
      }
      return;
    }

    if (typeof mv6Mark === "function") mv6Mark(mv6Token,"inventario",Array.isArray(invData));
    inventario = (invData || [])
      .map(mapearFilaDesdeDB)
      .sort((a, b) => String(a.codigo).localeCompare(String(b.codigo), undefined, { numeric: true }));

    if (typeof actualizarTodo === "function") actualizarTodo();

    const { data: movData } = await supabaseClient
      .from("movimientos")
      .select("*")
      .order("timestamp", { ascending: false })
      .limit(300);

    if (movData) {
      movimientos = movData;
      if (typeof renderKardex === "function") renderKardex();
    }

    const { data: combData, error: combErr } = await supabaseClient
      .from("combustible")
      .select("*")
      .order("id", { ascending: true });

    if (typeof mv6Mark === "function") mv6Mark(mv6Token,"combustible",!combErr && Array.isArray(combData));
    if (combData) {
      registrosCombustible = combData;
      if (typeof renderCombustible === "function") renderCombustible();
    }

    const { data: descData, error: descErr } = await supabaseClient
      .from("descuentos")
      .select("*")
      .order("fecha", { ascending: false });

    if (typeof mv6Mark === "function") mv6Mark(mv6Token,"descuentos",!descErr && Array.isArray(descData));
    if (descData) {
      descuentos = descData;
      if (typeof renderDescuentos === "function") renderDescuentos();
    }
  }

  const { data: remData, error: remErr } = await supabaseClient
    .from("remisiones")
    .select("*")
    .order("item", { ascending: true });

  if (typeof mv6Mark === "function") mv6Mark(mv6Token,"remisiones",!remErr && Array.isArray(remData));
  if (remErr) {
      if (typeof mv6Finish === "function") mv6Finish(mv6Token);
    if (syncEl) {
      syncEl.innerHTML = "● Error BD: " + remErr.message;
      syncEl.className = "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs bg-red-500/25 text-red-200 border border-red-400/40";
    }
    return;
  }

  if (syncEl) {
    syncEl.innerHTML = "● En vivo (Supabase)";
    syncEl.className = "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs bg-emerald-500/25 text-emerald-200 border border-emerald-400/40";
  }

  if (remData) {
    remisiones = remData;
    if (typeof actualizarSiguienteItemRem === "function") actualizarSiguienteItemRem();
    if (typeof renderTablaRemisiones === "function") renderTablaRemisiones();
    if (typeof mv6Finish === "function") mv6Finish(mv6Token);
    if (tieneAccesoTotal() && typeof renderResumenGerencial === "function") renderResumenGerencial();
  }
}

function iniciarEscuchaDatos() {
  cargarDatosDesdeSupabase();

  if (canalRealtime) supabaseClient.removeChannel(canalRealtime);
  canalRealtime = supabaseClient
    .channel("cambios-generales-vera")
    .on("postgres_changes", { event: "*", schema: "public", table: "inventario" }, () => cargarDatosDesdeSupabase())
    .on("postgres_changes", { event: "*", schema: "public", table: "movimientos" }, () => cargarDatosDesdeSupabase())
    .on("postgres_changes", { event: "*", schema: "public", table: "remisiones" }, () => cargarDatosDesdeSupabase())
    .on("postgres_changes", { event: "*", schema: "public", table: "combustible" }, () => cargarDatosDesdeSupabase())
    .on("postgres_changes", { event: "*", schema: "public", table: "descuentos" }, () => cargarDatosDesdeSupabase())
    .subscribe();
}

window.addEventListener("DOMContentLoaded", async () => {
  const { data: { session } } = await supabaseClient.auth.getSession();
  if (session && session.user) {
    await cargarPerfilYEntrar(session.user.id);
  }
});

// =========================================================================
// MOTOR UNIVERSAL DE AUTOFILTRO ESTILO EXCEL PARA TODAS LAS TABLAS DEL SISTEMA
// =========================================================================
(function inicializarAutofiltrosUniversales() {
  const TABLAS_UNIVERSALES = [
    "tablaInventario",
    "tablaAuditoria",
    "tablaKardex",
    "tablaCombustibleResumen",
    "tablaParametrosFlota",
    "tablaDescuentosResumen",
    "tablaGerenciaSectores",
    "tablaGerenciaRanking"
  ];

  const estadoFiltros = {};
  let contextoActivo = null;

  function crearPopoverUniversal() {
    if (document.getElementById("universalExcelFilterPopover")) return;
    const div = document.createElement("div");
    div.id = "universalExcelFilterPopover";
    div.className = "hidden fixed z-50 w-64 bg-white rounded-lg shadow-2xl border border-slate-300 p-3 text-xs text-slate-800 space-y-2.5";
    div.innerHTML = `
      <div class="flex items-center justify-between border-b border-slate-200 pb-1.5">
        <span id="univFilterTitle" class="font-bold text-[#04218a] uppercase">Columna</span>
        <button type="button" id="univFilterClose" class="text-slate-400 hover:text-slate-700 font-bold">✕</button>
      </div>
      <div class="space-y-1">
        <button type="button" id="univSortAsc" class="w-full text-left px-2 py-1.5 rounded hover:bg-blue-50 font-semibold text-slate-700 flex items-center gap-2">
          <span>⬆</span> Ordenar de Menor a Mayor
        </button>
        <button type="button" id="univSortDesc" class="w-full text-left px-2 py-1.5 rounded hover:bg-blue-50 font-semibold text-slate-700 flex items-center gap-2">
          <span>⬇</span> Ordenar de Mayor a Menor
        </button>
      </div>
      <div class="border-t border-slate-200 pt-2 space-y-1.5">
        <input type="text" id="univFilterSearch" placeholder="Buscar en esta columna..." class="w-full px-2 py-1.5 text-xs border border-slate-300 rounded bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#0275d8]">
        <div class="max-h-40 overflow-y-auto border border-slate-200 rounded p-1.5 space-y-1 bg-white">
          <label class="flex items-center gap-1.5 font-bold text-[#04218a] border-b border-slate-100 pb-1 cursor-pointer">
            <input type="checkbox" id="univFilterSelectAll" checked>
            <span>(Seleccionar todo)</span>
          </label>
          <div id="univFilterList" class="space-y-1"></div>
        </div>
      </div>
      <div class="flex items-center justify-between pt-1 border-t border-slate-200">
        <button type="button" id="univFilterClear" class="text-[11px] font-semibold text-red-600 hover:underline">Borrar filtro</button>
        <div class="flex gap-1.5">
          <button type="button" id="univFilterCancel" class="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold">Cancelar</button>
          <button type="button" id="univFilterApply" class="px-3 py-1 rounded bg-[#0275d8] hover:bg-[#025aa5] text-white font-bold">Aceptar</button>
        </div>
      </div>
    `;
    document.body.appendChild(div);

    document.getElementById("univFilterClose").onclick = cerrarPopoverUniversal;
    document.getElementById("univFilterCancel").onclick = cerrarPopoverUniversal;

    document.getElementById("univFilterSearch").oninput = () => {
      const q = document.getElementById("univFilterSearch").value.trim().toLowerCase();
      document.querySelectorAll(".univ-filter-item").forEach(el => {
        el.style.display = (el.getAttribute("data-val") || "").includes(q) ? "flex" : "none";
      });
    };

    document.getElementById("univFilterSelectAll").onchange = (e) => {
      document.querySelectorAll(".univ-filter-item").forEach(el => {
        if (el.style.display !== "none") {
          const cb = el.querySelector(".univ-filter-cb");
          if (cb) cb.checked = e.target.checked;
        }
      });
    };

    document.getElementById("univSortAsc").onclick = () => {
      if (!contextoActivo) return;
      ordenarTablaUniversal(contextoActivo.tbodyId, contextoActivo.colIdx, "ASC");
      cerrarPopoverUniversal();
    };

    document.getElementById("univSortDesc").onclick = () => {
      if (!contextoActivo) return;
      ordenarTablaUniversal(contextoActivo.tbodyId, contextoActivo.colIdx, "DESC");
      cerrarPopoverUniversal();
    };

    document.getElementById("univFilterApply").onclick = () => {
      if (!contextoActivo) return;
      const { tbodyId, colIdx } = contextoActivo;
      const cbs = Array.from(document.querySelectorAll(".univ-filter-cb"));
      const marcados = cbs.filter(cb => cb.checked).map(cb => cb.value);

      if (!estadoFiltros[tbodyId]) estadoFiltros[tbodyId] = {};
      if (marcados.length === cbs.length) {
        delete estadoFiltros[tbodyId][colIdx];
      } else {
        estadoFiltros[tbodyId][colIdx] = new Set(marcados);
      }

      aplicarFiltrosTablaUniversal(tbodyId);
      cerrarPopoverUniversal();
    };

    document.getElementById("univFilterClear").onclick = () => {
      if (!contextoActivo) return;
      const { tbodyId, colIdx } = contextoActivo;
      if (estadoFiltros[tbodyId]) delete estadoFiltros[tbodyId][colIdx];
      aplicarFiltrosTablaUniversal(tbodyId);
      cerrarPopoverUniversal();
    };

    document.addEventListener("click", (e) => {
      const pop = document.getElementById("universalExcelFilterPopover");
      if (!pop || pop.classList.contains("hidden")) return;
      if (!pop.contains(e.target) && !e.target.classList.contains("btn-univ-filter")) {
        cerrarPopoverUniversal();
      }
    });
  }

  function cerrarPopoverUniversal() {
    const pop = document.getElementById("universalExcelFilterPopover");
    if (pop) pop.classList.add("hidden");
    contextoActivo = null;
  }

  function leerTextoCelda(td) {
    if (!td) return "(Vacío)";
    const inp = td.querySelector("input");
    if (inp) return String(inp.value || "(Vacío)").trim() || "(Vacío)";
    const sel = td.querySelector("select");
    if (sel) return String(sel.options[sel.selectedIndex]?.text || "(Vacío)").trim();
    return String(td.textContent || "").trim() || "(Vacío)";
  }

  function ordenarTablaUniversal(tbodyId, colIdx, dir) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;
    const rows = Array.from(tbody.querySelectorAll("tr")).filter(tr => tr.children.length > 1);
    const factor = dir === "ASC" ? 1 : -1;

    rows.sort((a, b) => {
      const vA = leerTextoCelda(a.children[colIdx]);
      const vB = leerTextoCelda(b.children[colIdx]);
      const nA = Number(vA.replace(/\./g, "").replace(",", ".").replace(/[^\d.-]/g, ""));
      const nB = Number(vB.replace(/\./g, "").replace(",", ".").replace(/[^\d.-]/g, ""));
      if (!isNaN(nA) && !isNaN(nB) && /^[\+\-\d\.,\sGs%kmL]+$/.test(vA) && /^[\+\-\d\.,\sGs%kmL]+$/.test(vB)) {
        return (nA - nB) * factor;
      }
      return vA.localeCompare(vB, "es", { numeric: true }) * factor;
    });

    rows.forEach(tr => tbody.appendChild(tr));
  }

  function aplicarFiltrosTablaUniversal(tbodyId) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;
    const filtros = estadoFiltros[tbodyId] || {};
    const colsActivas = Object.keys(filtros).map(Number);

    Array.from(tbody.querySelectorAll("tr")).forEach(tr => {
      if (tr.children.length <= 1) return;
      let visible = true;
      for (const colIdx of colsActivas) {
        const val = leerTextoCelda(tr.children[colIdx]);
        if (!filtros[colIdx].has(val)) {
          visible = false;
          break;
        }
      }
      tr.style.display = visible ? "" : "none";
    });

    const table = tbody.closest("table");
    if (table) {
      table.querySelectorAll(".btn-univ-filter").forEach(btn => {
        const idx = Number(btn.getAttribute("data-col"));
        if (filtros[idx]) {
          btn.textContent = "🔽";
          btn.style.backgroundColor = "#fbbf24";
          btn.style.color = "#0f172a";
        } else {
          btn.textContent = "▼";
          btn.style.backgroundColor = "";
          btn.style.color = "";
        }
      });
    }
  }

  function abrirPopoverUniversal(event, tbodyId, colIdx, titulo) {
    event.stopPropagation();
    crearPopoverUniversal();
    const pop = document.getElementById("universalExcelFilterPopover");

    if (contextoActivo && contextoActivo.tbodyId === tbodyId && contextoActivo.colIdx === colIdx && !pop.classList.contains("hidden")) {
      cerrarPopoverUniversal();
      return;
    }

    contextoActivo = { tbodyId, colIdx };
    document.getElementById("univFilterTitle").textContent = titulo;
    document.getElementById("univFilterSearch").value = "";

    const tbody = document.getElementById(tbodyId);
    const rows = Array.from(tbody.querySelectorAll("tr")).filter(tr => tr.children.length > 1);
    const valores = Array.from(new Set(rows.map(tr => leerTextoCelda(tr.children[colIdx])))).sort((a, b) =>
      a.localeCompare(b, "es", { numeric: true })
    );

    const selActual = estadoFiltros[tbodyId]?.[colIdx];
    const listEl = document.getElementById("univFilterList");

    listEl.innerHTML = valores.map(val => {
      const checked = !selActual || selActual.has(val) ? "checked" : "";
      const esc = val.replace(/"/g, "&quot;");
      return `
        <label class="univ-filter-item flex items-center gap-1.5 py-0.5 px-1 rounded hover:bg-slate-100 cursor-pointer" data-val="${esc.toLowerCase()}">
          <input type="checkbox" class="univ-filter-cb" value="${esc}" ${checked}>
          <span class="truncate">${val}</span>
        </label>`;
    }).join("");

    document.getElementById("univFilterSelectAll").checked = !selActual;

    const rect = event.currentTarget.getBoundingClientRect();
    pop.classList.remove("hidden");
    const popWidth = 256;
    const leftPos = Math.min(window.innerWidth - popWidth - 12, Math.max(12, rect.left - popWidth + 28));
    pop.style.top = `${rect.bottom + 4}px`;
    pop.style.left = `${leftPos}px`;
  }

  function inyectarBotonesEnHeaders() {
    TABLAS_UNIVERSALES.forEach(tbodyId => {
      const tbody = document.getElementById(tbodyId);
      if (!tbody) return;
      const table = tbody.closest("table");
      if (!table || table.dataset.univFilterReady === "1") return;

      const ths = Array.from(table.querySelectorAll("thead th"));
      ths.forEach((th, idx) => {
        const titulo = th.textContent.trim();
        if (!titulo || titulo.toLowerCase() === "acción" || titulo.toLowerCase() === "borrar") return;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = "▼";
        btn.setAttribute("data-col", String(idx));
        btn.className = "btn-univ-filter no-print ml-1.5 px-1 py-0.5 rounded bg-black/15 hover:bg-black/30 text-[10px] leading-none font-bold inline-block align-middle";
        btn.onclick = (ev) => abrirPopoverUniversal(ev, tbodyId, idx, titulo);
        th.appendChild(btn);
      });

      table.dataset.univFilterReady = "1";

      const observer = new MutationObserver(() => {
        aplicarFiltrosTablaUniversal(tbodyId);
      });
      observer.observe(tbody, { childList: true });
    });
  }

  window.limpiarTodosLosAutofiltrosGlobales = () => {
    Object.keys(estadoFiltros).forEach(k => delete estadoFiltros[k]);
    TABLAS_UNIVERSALES.forEach(id => aplicarFiltrosTablaUniversal(id));
  };

  window.limpiarFiltrosInventario = () => {
    const buscador = document.getElementById("buscador");
    const filtroEstado = document.getElementById("filtroEstado");
    if (buscador) buscador.value = "";
    if (filtroEstado) filtroEstado.value = "TODOS";
    limpiarTodosLosAutofiltrosGlobales();
    if (typeof renderTabla === "function") renderTabla();
  };

  window.addEventListener("DOMContentLoaded", () => {
    crearPopoverUniversal();
    inyectarBotonesEnHeaders();
  });
})();
