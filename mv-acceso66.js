(()=>{'use strict';const b=document.getElementById('btnLogin'),p=document.getElementById('loginPass'),u=document.getElementById('loginUser'),e=document.getElementById('loginError'),c=document.getElementById('mvCaps66');if(!b||!p||!u||!e||!c||typeof ejecutarLogin!=='function')return;
let busy=false;const original=b.innerHTML;
async function login(){if(busy)return;busy=true;b.setAttribute('aria-busy','true');b.textContent='Ingresando…';try{await ejecutarLogin();}catch(err){e.textContent='No se pudo completar el acceso. Verificá tu conexión e intentá nuevamente.';e.classList.remove('hidden');}finally{busy=false;b.disabled=false;b.removeAttribute('aria-busy');b.innerHTML=original;}}
b.addEventListener('click',ev=>{ev.preventDefault();ev.stopImmediatePropagation();login();},true);
for(const input of [u,p])input.addEventListener('keydown',ev=>{if(ev.key==='Enter'&&!ev.isComposing){ev.preventDefault();ev.stopImmediatePropagation();login();}},true);
for(const event of ['keydown','keyup'])p.addEventListener(event,ev=>{c.hidden=!ev.getModifierState('CapsLock');});p.addEventListener('blur',()=>{c.hidden=true;});})();
