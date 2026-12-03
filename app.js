if (window.pdfjsLib) {
  pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
}

const SUPABASE_URL = "https://oryzlwnwgmeupqwnfwjo.supabase.co";
const SUPABASE_KEY = "sb_publishable_GWJFYyLYMlMElI6zcjLT_g_RiCJ69Ap";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const USUARIOS_PERMITIDOS = {
  "guillermo": { nombre: "Guillermo", pass: "0961", rol: "ADMIN", sectorFijo: null },
  "lucass":    { nombre: "LucasS",    pass: "4616", rol: "CONTROL_TOTAL", sectorFijo: null },
  "luisd":     { nombre: "LuisD",     pass: "4690", rol: "CONTROL_TOTAL", sectorFijo: null },
  "rociom":    { nombre: "RocioM",    pass: "2800", rol: "CONTROL_TOTAL", sectorFijo: null },
  "teresitar": { nombre: "TeresitaR", pass: "4600", rol: "SECTOR", sectorFijo: "LOGISTICA" },
  "edgarl":    { nombre: "EdgarL",    pass: "3388", rol: "SECTOR", sectorFijo: "MANTENIMIENTO" },
  "pedro":     { nombre: "Pedro",     pass: "2026", rol: "SECTOR", sectorFijo: "DEPOSITO" }
};

let inventario = [];
let movimientos = [];
let remisiones = [];
let registrosCombustible = [];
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

function ejecutarLogin() {
  const userRaw = inputUser.value.trim().toLowerCase().split("@")[0];
  const pass = inputPass.value.trim();
  const errEl = document.getElementById("loginError");

  if (!userRaw || !pass) {
    errEl.textContent = "Completa usuario y contraseña.";
    errEl.classList.remove("hidden");
    return;
  }

  if (USUARIOS_PERMITIDOS[userRaw] && USUARIOS_PERMITIDOS[userRaw].pass === pass) {
    errEl.classList.add("hidden");
    sessionStorage.setItem("mv_usuario", userRaw);
    iniciarSesionUI(userRaw);
  } else {
    errEl.textContent = "Usuario o contraseña incorrectos.";
    errEl.classList.remove("hidden");
  }
}

function iniciarSesionUI(userKey) {
  const perfil = USUARIOS_PERMITIDOS[userKey];
  usuarioActual = perfil.nombre;
  rolActual = perfil.rol;
  sectorAsignado = perfil.sectorFijo;

  let etiquetaRol = "";
  if (rolActual === "ADMIN") etiquetaRol = "Admin";
  else if (rolActual === "CONTROL_TOTAL") etiquetaRol = "Control Interno";
  else etiquetaRol = NOMBRES_SECTOR[sectorAsignado];

  document.getElementById("usuarioActivoBadge").textContent = `${usuarioActual} (${etiquetaRol})`;

  const btnAjustes = document.getElementById("btnAplicarAjustes");
  const radioReemplazar = document.getElementById("radioReemplazar");
  const radioReemplazarComb = document.getElementById("radioReemplazarComb");
  const btnBackup = document.getElementById("btnRespaldoTotal");
  const barraModulos = document.getElementById("barraModulosPrincipales");
  const selectorSectores = document.getElementById("selectorSectoresRem");

  if (!esAdmin()) {
    btnAjustes.classList.add("opacity-50", "cursor-not-allowed");
    radioReemplazar.disabled = true;
    radioReemplazarComb.disabled = true;
  } else {
    btnAjustes.classList.remove("opacity-50", "cursor-not-allowed");
    radioReemplazar.disabled = false;
    radioReemplazarComb.disabled = false;
  }

  if (tieneAccesoTotal()) {
    btnBackup.classList.remove("hidden");
    barraModulos.classList.remove("hidden");
    selectorSectores.classList.remove("hidden");
    cambiarModulo("inventario");
  } else {
    btnBackup.classList.add("hidden");
    barraModulos.classList.add("hidden");
    selectorSectores.classList.add("hidden");
    cambiarModulo("remisiones");
    cambiarSectorRem(sectorAsignado);
  }

  document.getElementById("loginScreen").classList.add("hidden");
  document.getElementById("appContainer").classList.remove("hidden");
  iniciarEscuchaDatos();
}

btnLogin.addEventListener("click", ejecutarLogin);
inputPass.addEventListener("keydown", (e) => { if (e.key === "Enter") ejecutarLogin(); });
inputUser.addEventListener("keydown", (e) => { if (e.key === "Enter") inputPass.focus(); });

window.cerrarSesion = () => {
  sessionStorage.removeItem("mv_usuario");
  usuarioActual = "";
  rolActual = "SECTOR";
  sectorAsignado = null;
  if (canalRealtime) supabaseClient.removeChannel(canalRealtime);
  document.getElementById("appContainer").classList.add("hidden");
  document.getElementById("loginScreen").classList.remove("hidden");
  inputPass.value = "";
};

window.cambiarModulo = (mod) => {
  if (!tieneAccesoTotal() && mod !== "remisiones") return;

  ["inventario", "remisiones", "combustible", "descuentos", "gerencia"].forEach(m => {
    const elMod = document.getElementById("modulo-" + m);
    const elBtn = document.getElementById("mod-" + m);
    if (elMod) elMod.classList.toggle("hidden", m !== mod);
    if (elBtn) {
      elBtn.className = m === mod
        ? "px-4 py-2 rounded-lg text-xs sm:text-sm font-bold bg-[#16a34a] text-white shadow-md transition"
        : "px-4 py-2 rounded-lg text-xs sm:text-sm font-bold bg-white/15 hover:bg-white/25 text-white border border-white/25 transition";
    }
  });

  if (mod === "remisiones") {
    actualizarSiguienteItemRem();
    renderTablaRemisiones();
  } else if (mod === "combustible") {
    renderCombustible();
    renderParametrosFlota();
  } else if (mod === "descuentos" && typeof renderDescuentos === "function") {
    renderDescuentos();
  } else if (mod === "gerencia") {
    renderResumenGerencial();
  }
};

async function cargarDatosDesdeSupabase() {
  if (tieneAccesoTotal()) {
    const { data: invData, error: invErr } = await supabaseClient.from("inventario").select("*");
    if (invErr) {
      syncEl.innerHTML = "● Error BD: " + invErr.message;
      syncEl.className = "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs bg-red-500/25 text-red-200 border border-red-400/40";
      return;
    }

    inventario = (invData || [])
      .map(mapearFilaDesdeDB)
      .sort((a, b) => String(a.codigo).localeCompare(String(b.codigo), undefined, { numeric: true }));

    actualizarTodo();

    const { data: movData } = await supabaseClient
      .from("movimientos")
      .select("*")
      .order("timestamp", { ascending: false })
      .limit(300);

    if (movData) {
      movimientos = movData;
      renderKardex();
    }

    const { data: combData } = await supabaseClient
      .from("combustible")
      .select("*")
      .order("id", { ascending: true });

    if (combData) {
      registrosCombustible = combData;
      renderCombustible();
    }

    const { data: descData } = await supabaseClient
      .from("descuentos")
      .select("*")
      .order("fecha", { ascending: false });

    if (descData && typeof renderDescuentos === "function") {
      descuentos = descData;
      renderDescuentos();
    }
  }

  const { data: remData, error: remErr } = await supabaseClient
    .from("remisiones")
    .select("*")
    .order("item", { ascending: true });

  if (remErr) {
    syncEl.innerHTML = "● Error BD: " + remErr.message;
    syncEl.className = "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs bg-red-500/25 text-red-200 border border-red-400/40";
    return;
  }

  syncEl.innerHTML = "● En vivo (Supabase)";
  syncEl.className = "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs bg-emerald-500/25 text-emerald-200 border border-emerald-400/40";

  if (remData) {
    remisiones = remData;
    actualizarSiguienteItemRem();
    renderTablaRemisiones();
    if (tieneAccesoTotal()) renderResumenGerencial();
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

window.addEventListener("DOMContentLoaded", () => {
  const sesionGuardada = sessionStorage.getItem("mv_usuario");
  if (sesionGuardada && USUARIOS_PERMITIDOS[sesionGuardada]) {
    iniciarSesionUI(sesionGuardada);
  }
});
