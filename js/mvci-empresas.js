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
picker.innerHTML='<div class="mv16-intro"><h1>Seleccioná una empresa</h1></div><div class="mv16-grid"></div>';
const landing=document.createElement('section');
landing.id='mv18Landing';landing.hidden=true;
landing.innerHTML='<div class="mv18-landing-brand"><img alt=""><h1></h1><p>Control Interno</p><div class="mv18-landing-line"></div></div><div class="mv20-home-hero" aria-hidden="true"><h1>Bienvenido</h1><p>Metalúrgica Vera · Control Interno</p></div>';
home.append(picker,landing);
home.querySelector('.mv-home-cover').hidden=true;
for(const [id,{name,logo}] of Object.entries(companies)){
  const b=document.createElement('button');b.type='button';b.className='mv16-company';
  b.innerHTML=`<div class="mv16-logo"><img src="${logo}" alt=""></div><div class="mv16-card-label"><strong>${name}</strong></div>`;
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
  if(company){
    landing.querySelector('img').src=companies[company].logo;
    landing.querySelector('.mv18-landing-brand h1').textContent=companies[company].name;
    const nombre=String(usuarioActual||'').split('@')[0].split(/[._-]/)[0].trim();
    landing.querySelector('.mv20-home-hero h1').textContent=nombre?'Bienvenido, '+nombre.charAt(0).toUpperCase()+nombre.slice(1):'Bienvenido';
    landing.querySelector('.mv20-home-hero').setAttribute('aria-hidden',String(company!=='inventario'));
  }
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
