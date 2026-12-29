// Idioma de estas páginas: el de ?l=, el elegido en el juego o el del dispositivo (español, catalán, gallego y euskera → español; el resto → inglés).
// Se quita de la página el que no toca, antes de que borrar.js busque su formulario.
const PRE=false,ADM=(()=>{try{return localStorage.getItem('rebufo.dev')==='1'}catch(e){}})(); // PRE: como en el juego, otro idioma solo para la cuenta admin
const LG=PRE&&!ADM?'es':(()=>{let l=(/[?&]l=(\w\w)/.exec(location.search)||[])[1];try{l=l||localStorage.getItem('rebufo.idioma')}catch(e){}
 if(l==='es'||l==='en')return l;for(const x of navigator.languages||[navigator.language]){if(/^en/i.test(x))return'en';if(/^(es|ca|gl|eu)/i.test(x))return'es'}return'en'})();
{const m=document.querySelector('main[lang='+LG+']');document.querySelectorAll('main').forEach(x=>{if(x!==m)x.remove()});m.hidden=false;
 document.documentElement.lang=LG;if(m.dataset.t)document.title=m.dataset.t;
 const a=document.querySelector('.top a'),o=document.createElement('a');if(LG==='en')a.textContent='Go to the game';
 o.href='?l='+(LG==='en'?'es':'en');o.textContent=LG==='en'?'Español':'English';a.style.margin='0 18px 0 auto';if(!PRE||ADM)a.after(o);else a.style.margin='';
 if(/[?&]l=/.test(location.search))document.querySelectorAll('main a[href$=".html"]').forEach(x=>x.href+='?l='+LG)}
// En la app de Android el botón «atrás» lo lleva la página: desde aquí vuelve al juego.
window.__atras=()=>location.replace('./');
// En el navegador no se juega: el enlace de arriba lleva a la portada.
try{if(!/RebufoApp\//.test(navigator.userAgent)&&!localStorage.getItem('rebufo.pase')){const a=document.querySelector('.top a');if(a)a.textContent=LG==='en'?'Home':'Inicio'}}catch(e){}
