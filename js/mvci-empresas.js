(()=>{'use strict';
const $=id=>document.getElementById(id),app=$('appContainer'),home=$('mvHome'),nav=$('barraModulosPrincipales'),homeButton=$('mvHomeButton'),select=$('mv18CompanySelect'),headerLogo=$('mv18CompanyLogo'),restrictedLabel=$('mv18RestrictedCompany');
const companies={
  inventario:{name:'Metalúrgica Vera',logo:'assets/grupo-mv.png'},
  galvamax:{name:'Galvamax',logo:'assets/grupo-galvamax.png'},
  rackpar:{name:'Rackpar',logo:'assets/grupo-rackpar.png'}
};
const mv=['inventario','combustible','descuentos','remisiones','gerencia','alertas','bitacora'];
const ids=[...mv,'galvamax','rackpar'];
let company=null,active=null;
const go=window.cambiarModulo,oldHome=window.mvHome,group=$('mvGroupFuture');
app.classList.remove('mv-sidebar-collapsed');
const picker=document.createElement('section');
picker.id='mv16-picker';
picker.innerHTML='<div class="mv16-intro"><h1>Seleccioná una empresa</h1><p>Elegí el espacio de trabajo que querés gestionar.</p></div><div class="mv16-grid"></div>';
const landing=document.createElement('section');
landing.id='mv18Landing';landing.hidden=true;
landing.innerHTML='<div class="mv22-hero"><div><p class="mv22-company-name"></p><h1 class="mv22-greeting">Bienvenido</h1><p class="mv24-home-desc">Gestión y control interno</p><button type="button" class="mv24-open-inventory" hidden>Abrir inventarios</button></div><div class="mv24-company-logo-frame"><img class="mv22-company-logo" alt=""></div></div><div class="mv22-summary" hidden><section class="mv22-panel"><div class="mv22-panel-head"><h2>Combustible</h2><span class="mv22-period">Sin registros</span></div><div class="mv22-metrics"><div><small>Distancia vial</small><strong class="mv22-km">—</strong></div><div><small>Litros registrados</small><strong class="mv22-litros">—</strong></div></div><button type="button" class="mv22-open-fuel">Ver cierre mensual</button></section><section class="mv22-panel"><div class="mv22-panel-head"><h2>Pendientes de combustible</h2></div><strong class="mv22-pending">—</strong><p class="mv22-pending-note">Con kilómetros recorridos y sin recargas registradas.</p><button type="button" class="mv22-open-pending">Consultar registros</button></section></div>';
let homePeriod=null;
function refreshHome(){
 const summary=landing.querySelector('.mv22-summary');
 const visible=company==='inventario'&&tieneAccesoTotal()&&esAdmin();
 summary.hidden=!visible;
 if(!visible)return;
 const rows=typeof registrosCombustible!=='undefined'&&Array.isArray(registrosCombustible)?registrosCombustible:[];
 const valid=rows.filter(r=>!r.ci_v20_excluido);
 const periods=[...new Set(valid.map(mv20Period))].filter(p=>MV20_MONTHS.includes(normalizarNombreMes(p))&&/ 20\d{2}$/.test(p)).sort((a,b)=>mv20Key({mes:b}).localeCompare(mv20Key({mes:a})));
 homePeriod=periods[0]||null;
 const s=homePeriod?resumirMetricasConjunto(valid.filter(r=>mv20Period(r)===homePeriod).map(calcularMetricasCombustible)):null;
 landing.querySelector('.mv22-period').textContent=homePeriod||'Sin registros';
 landing.querySelector('.mv22-km').textContent=s?mvN(s.km)+' km':'—';
 landing.querySelector('.mv22-litros').textContent=s?mvN(s.litrosVial)+' L':'—';
 const pending=landing.querySelector('.mv22-pending');
 pending.textContent=s?s.sinRecargas+' móviles':'—';pending.dataset.warning=String(!!s&&s.sinRecargas>0);
 landing.querySelector('.mv22-open-fuel').disabled=!homePeriod;
 landing.querySelector('.mv22-open-pending').disabled=!homePeriod;
}
window.mv22RefreshHome=refreshHome;
function openFuel(pending){
 if(!esAdmin()||company!=='inventario'||!homePeriod)return;
 mvCombPeriodo=homePeriod;mvCombTab=pending?'Registros':'General';mvCombEstado=pending?'Sin recargas viales':'Todos';mvCombFiltro='';
 window.cambiarModulo('combustible');
}
landing.querySelector('.mv22-open-fuel').onclick=()=>openFuel(false);
landing.querySelector('.mv22-open-pending').onclick=()=>openFuel(true);
landing.querySelector('.mv24-open-inventory').onclick=()=>{
  if(tieneAccesoTotal()&&(company==='galvamax'||company==='rackpar'))window.cambiarModulo(company);
};
home.append(picker,landing);
home.querySelector('.mv-home-cover').hidden=true;
for(const [id,{name,logo}] of Object.entries(companies)){
  const b=document.createElement('button');b.type='button';b.className='mv16-company';b.dataset.company=id;b.setAttribute('aria-label','Ingresar a '+name);
  b.innerHTML=`<div class="mv16-logo"><img src="${logo}" alt=""></div><div class="mv16-card-label"><div><strong>${name}</strong><small>${id==='inventario'?'Control interno y gestión operativa':'Gestión de inventarios'}</small></div><span class="mv24-company-enter" aria-hidden="true">Ingresar</span></div>`;
  b.onclick=()=>choose(id);picker.querySelector('.mv16-grid').append(b);
}
function paint(){
  const full=tieneAccesoTotal(),selected=full?company:'inventario';
  app.dataset.mv16Company=full?(company||'selector'):'restricted';
  const allowed=company==='inventario'?mv:company?[company]:[];
  for(const id of ids){
    const b=$('mod-'+id);if(!b)continue;
    b.classList.toggle('mv16-off',!full||!allowed.includes(id)||(id==='bitacora'&&!esAdmin()));
    if(id==='galvamax'||id==='rackpar'){
      b.querySelector('span').textContent='Inventarios';b.title='Inventarios';b.setAttribute('aria-label','Inventarios');
    }
    const isActive=full&&active===id&&allowed.includes(id);
    b.classList.toggle('bg-[#16a34a]',isActive);
    if(isActive)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
  }
  group.classList.toggle('mv16-off',!full||!company||company==='inventario');
  nav.querySelectorAll('.mv-group').forEach(n=>n.classList.add('mv16-off'));
  $('mv6Bell').classList.toggle('mv16-off',full&&company!=='inventario');
  $('btnRespaldoTotal').classList.toggle('mv16-off',full&&company!=='inventario');
  homeButton.querySelector('span').textContent='Inicio';homeButton.title='Inicio';
  if(full&&company&&!active)homeButton.setAttribute('aria-current','page');else homeButton.removeAttribute('aria-current');
  select.hidden=!full;select.value=company||'';
  restrictedLabel.hidden=full;
  headerLogo.hidden=!selected;
  if(selected){headerLogo.src=companies[selected].logo;headerLogo.alt=companies[selected].name;}
  else{headerLogo.removeAttribute('src');headerLogo.alt='';}
  picker.hidden=!!company||!full;landing.hidden=!company||!full;
  const inventoryShortcut=landing.querySelector('.mv24-open-inventory');
  inventoryShortcut.hidden=!full||!['galvamax','rackpar'].includes(company);
  if(company){
    landing.querySelector('.mv24-home-desc').textContent=company==='inventario'?'Gestión y control de operaciones':'Conteos, relevamientos e informes de inventario';
    const logo=landing.querySelector('.mv22-company-logo');
    logo.src=companies[company].logo;logo.alt=companies[company].name;
    landing.querySelector('.mv22-company-name').textContent=companies[company].name;
    const nombre=String(usuarioActual||'').split('@')[0].split(/[._-]/)[0].trim();
    landing.querySelector('.mv22-greeting').textContent=nombre?'Bienvenido, '+nombre.charAt(0).toUpperCase()+nombre.slice(1)+'.':'Bienvenido';
  }
  refreshHome();
}
function showHome(){
  // Existing wrapper stops the collaborative inventory subscription and hides other modules.
  active=null;oldHome();paint();
}
function choose(id){
  if(!tieneAccesoTotal()||id&&!companies[id])return;
  company=id||null;showHome();
}
select.addEventListener('change',()=>choose(select.value));
window.mvHome=()=>{if(tieneAccesoTotal())showHome();};
window.cambiarModulo=id=>{
  if(!tieneAccesoTotal())return go(id);
  if(id==='mvreport')id='inventario';
  if(!company){showHome();return;}
  if(!(company==='inventario'?mv.includes(id):id===company)||id==='bitacora'&&!esAdmin())return;
  go(id);active=id;paint();
};
let visible=!app.classList.contains('hidden');
new MutationObserver(()=>{
  const next=!app.classList.contains('hidden');
  if(next&&!visible){
    if(tieneAccesoTotal()){company=null;showHome();}else{company=null;active=null;paint();}
  }
  if(!next&&visible){company=null;active=null;oldHome();paint();}
  visible=next;
}).observe(app,{attributes:true,attributeFilter:['class']});
paint();if(visible&&tieneAccesoTotal())showHome();
})();
