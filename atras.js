// Idioma de estas páginas: el de ?l=, el elegido en el juego o el del dispositivo (catalán, gallego y euskera → español; si no lo tenemos → inglés).
// Se quita de la página el que no toca, antes de que borrar.js busque su formulario.
const NOM={es:'Español',en:'English',de:'Deutsch',fr:'Français',pt:'Português'},INI={es:'Inicio',en:'Home',de:'Startseite',fr:'Accueil',pt:'Início'},ADM=["en", "de", "fr", "pt"]; // ADM: como en el juego, los que de momento solo ve la cuenta admin
const HAY=(d=>Object.keys(NOM).filter(k=>d||!ADM.includes(k)))((()=>{try{return localStorage.getItem('rebufo.dev')==='1'}catch(e){}})());
const LG=(()=>{const si=k=>HAY.includes(k);if(!si('en'))return'es';let l=(/[?&]l=(\w\w)/.exec(location.search)||[])[1];if(si(l))return l;try{l=localStorage.getItem('rebufo.idioma')}catch(e){}
 if(si(l))return l;for(const x of navigator.languages||[navigator.language]){const k=String(x).slice(0,2).toLowerCase();if(si(k))return k;if(/ca|gl|eu/.test(k))return'es'}return'en'})();
{const m=document.querySelector('main[lang='+LG+']');document.querySelectorAll('main').forEach(x=>{if(x!==m)x.remove()});m.hidden=false;
 document.documentElement.lang=LG;if(m.dataset.t)document.title=m.dataset.t;
 const a=document.querySelector('.top a');if(LG!=='es')a.textContent={en:'Go to the game',de:'Zum Spiel',fr:'Aller au jeu',pt:'Ir para o jogo'}[LG];
 if(HAY.length>1){const o=document.createElement('select');o.setAttribute('aria-label','Idioma / Language');for(const k of HAY){const p=document.createElement('option');p.value=p.lang=k;p.textContent=NOM[k];p.selected=k===LG;o.append(p)}
  o.style.cssText='font:inherit;font-size:15px;color:inherit;background:#22252d;border:1px solid #3a3e48;border-radius:8px;padding:6px 8px';a.style.margin='0 14px 0 auto';o.onchange=()=>{location.search='?l='+o.value};a.after(o)}
 if(/[?&]l=/.test(location.search))document.querySelectorAll('main a[href$=".html"]').forEach(x=>x.href+='?l='+LG)}
// En la app de Android el botón «atrás» lo lleva la página: desde aquí vuelve al juego.
window.__atras=()=>location.replace('./');
// En el navegador no se juega: el enlace de arriba lleva a la portada.
try{if(!/RebufoApp\//.test(navigator.userAgent)&&!localStorage.getItem('rebufo.pase')){const a=document.querySelector('.top a');if(a)a.textContent=INI[LG]}}catch(e){}
