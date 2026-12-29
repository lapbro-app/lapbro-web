// Página para borrar la cuenta sin abrir el juego (la pide Google Play). Se entra con Google o con el correo y la contraseña y se
// llama a delete_my_account, igual que Ajustes > «Borrar mi cuenta». La sesión no se guarda en el dispositivo.
// Con Google: se va a su página y se vuelve aquí con un justificante; entonces solo faltan la casilla y el botón.
(()=>{
const TT={"en": {"No se ha podido entrar con Google. Prueba otra vez.": "Couldn't sign in with Google. Try again.", "Un momento…": "One moment…", "Esa cuenta de Google no tiene piloto en LapBro. No queda nada guardado.": "That Google account has no driver in LapBro. Nothing has been kept.", "Vas a borrar la cuenta de {0}.": "You're about to delete the account of {0}.", "El correo o la contraseña no son correctos.": "The email or password is incorrect.", "Demasiados intentos seguidos. Espera un minuto.": "Too many attempts in a row. Wait a minute.", "No hay conexión con el servidor. Inténtalo otra vez.": "Can't reach the server. Try again.", "Escribe tu correo y tu contraseña.": "Enter your email and password.", "Marca la casilla para confirmar que quieres borrarla.": "Tick the box to confirm you want to delete it.", "Tu cuenta de LapBro se ha borrado.": "Your LapBro account has been deleted.", "No se ha podido borrar. Inténtalo otra vez o escríbenos.": "Couldn't delete it. Try again or write to us."}, "de": {"No se ha podido entrar con Google. Prueba otra vez.": "Anmeldung mit Google fehlgeschlagen. Versuch es noch mal.", "Un momento…": "Einen Moment…", "Esa cuenta de Google no tiene piloto en LapBro. No queda nada guardado.": "Dieses Google-Konto hat keinen Fahrer in LapBro. Es ist nichts gespeichert geblieben.", "Vas a borrar la cuenta de {0}.": "Du löschst gleich das Konto von {0}.", "El correo o la contraseña no son correctos.": "E-Mail oder Passwort ist falsch.", "Demasiados intentos seguidos. Espera un minuto.": "Zu viele Versuche hintereinander. Warte eine Minute.", "No hay conexión con el servidor. Inténtalo otra vez.": "Keine Verbindung zum Server. Versuch es noch mal.", "Escribe tu correo y tu contraseña.": "Gib deine E-Mail und dein Passwort ein.", "Marca la casilla para confirmar que quieres borrarla.": "Setze den Haken, um zu bestätigen, dass du es löschen möchtest.", "Tu cuenta de LapBro se ha borrado.": "Dein LapBro-Konto wurde gelöscht.", "No se ha podido borrar. Inténtalo otra vez o escríbenos.": "Löschen fehlgeschlagen. Versuch es noch mal oder schreib uns."}, "fr": {"No se ha podido entrar con Google. Prueba otra vez.": "Connexion avec Google impossible. Réessaie.", "Un momento…": "Un instant…", "Esa cuenta de Google no tiene piloto en LapBro. No queda nada guardado.": "Ce compte Google n'a pas de pilote dans LapBro. Rien n'a été conservé.", "Vas a borrar la cuenta de {0}.": "Tu vas supprimer le compte de {0}.", "El correo o la contraseña no son correctos.": "L'e-mail ou le mot de passe est incorrect.", "Demasiados intentos seguidos. Espera un minuto.": "Trop de tentatives à la suite. Attends une minute.", "No hay conexión con el servidor. Inténtalo otra vez.": "Pas de connexion avec le serveur. Réessaie.", "Escribe tu correo y tu contraseña.": "Saisis ton e-mail et ton mot de passe.", "Marca la casilla para confirmar que quieres borrarla.": "Coche la case pour confirmer que tu veux le supprimer.", "Tu cuenta de LapBro se ha borrado.": "Ton compte LapBro a été supprimé.", "No se ha podido borrar. Inténtalo otra vez o escríbenos.": "Suppression impossible. Réessaie ou écris-nous."}, "pt": {"No se ha podido entrar con Google. Prueba otra vez.": "Não foi possível entrar com o Google. Tente de novo.", "Un momento…": "Um momento…", "Esa cuenta de Google no tiene piloto en LapBro. No queda nada guardado.": "Essa conta do Google não tem piloto no LapBro. Nada ficou guardado.", "Vas a borrar la cuenta de {0}.": "Você vai excluir a conta de {0}.", "El correo o la contraseña no son correctos.": "O e-mail ou a senha estão incorretos.", "Demasiados intentos seguidos. Espera un minuto.": "Muitas tentativas seguidas. Espere um minuto.", "No hay conexión con el servidor. Inténtalo otra vez.": "Sem conexão com o servidor. Tente de novo.", "Escribe tu correo y tu contraseña.": "Digite seu e-mail e sua senha.", "Marca la casilla para confirmar que quieres borrarla.": "Marque a caixa para confirmar que quer excluí-la.", "Tu cuenta de LapBro se ha borrado.": "Sua conta do LapBro foi excluída.", "No se ha podido borrar. Inténtalo otra vez o escríbenos.": "Não foi possível excluir. Tente de novo ou escreva para nós."}},TX=t=>(TT[document.documentElement.lang]||{})[t]||t;
const SB_URL='https://bmrsgxhxmoeraohhozvl.supabase.co',SB_PUENTE='https://api.lapbro.app',SB_KEY='sb_publishable_DClLifSolX7seDMUckH_DA_sC0vxHAo',GOO_ID='1085307736497-466b4fgpsg5hiom8jmsp50bhilln864o.apps.googleusercontent.com',GOOK='rebufo.google',$=id=>document.getElementById(id);
// por nuestro puente; si no contesta en 3 s, directo a Supabase
const camino=()=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),3000);return fetch(SB_PUENTE+'/auth/v1/health',{headers:{apikey:SB_KEY},cache:'no-store',signal:c.signal}).then(r=>r.status<500?SB_PUENTE:SB_URL,()=>SB_URL).finally(()=>clearTimeout(t))};
const cliente=async()=>window.supabase.createClient(await camino(),SB_KEY,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});
const say=(t,mal)=>{$('msg').textContent=TX(t);$('msg').className=mal?'mal':''};
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join(''),azar=()=>hex(crypto.getRandomValues(new Uint8Array(24)));
let sb=null,uid=null; // sesión abierta con Google
// lo que trae la vuelta de Google (se quita de la dirección al momento)
const vuelta=(()=>{try{const h=new URLSearchParams(location.hash.slice(1)),s=h.get('state');if(!s||!(h.has('id_token')||h.has('error')))return null;
 const o=JSON.parse(sessionStorage.getItem(GOOK)||'null');sessionStorage.removeItem(GOOK);history.replaceState(null,'',location.pathname);
 if(!o||o.s!==s||Date.now()-o.t>6e5||h.get('error')&&h.get('error')!=='access_denied')return{e:1};return h.get('id_token')?{t:h.get('id_token'),n:o.n}:null}catch(e){return{e:1}}})();
const FALLA='No se ha podido entrar con Google. Prueba otra vez.';
if(/; wv\)|Instagram|FBA[NV]/.test(navigator.userAgent))$('con').hidden=true; // Google no deja entrar desde dentro de otras apps
$('goo').addEventListener('click',async()=>{const n=azar(),s=azar();sessionStorage.setItem(GOOK,JSON.stringify({s,n,t:Date.now()}));
 location.assign('https://accounts.google.com/o/oauth2/v2/auth?'+new URLSearchParams({client_id:GOO_ID,redirect_uri:location.origin+location.pathname,response_type:'id_token',scope:'openid email',
  nonce:hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(n))),state:s,prompt:'select_account'}))});
if(vuelta)(async()=>{if(vuelta.e)return say(FALLA,1);$('go').disabled=$('goo').disabled=true;say('Un momento…');
 try{const c=await cliente(),{data,error}=await c.auth.signInWithIdToken({provider:'google',token:vuelta.t,nonce:vuelta.n});if(error)throw error;
  const g=await c.rpc('google_in');if(g.error)throw g.error;
  const p=await c.from('profiles').select('id').eq('id',data.user.id).maybeSingle();if(p.error)throw p.error;
  if(!p.data){const r=await c.rpc('delete_my_account');if(r.error)throw r.error;say('Esa cuenta de Google no tiene piloto en LapBro. No queda nada guardado.',1);return} // entrar aquí la acaba de crear
  sb=c;uid=data.user.id;$('datos').hidden=$('con').hidden=true;$('quien').hidden=false;$('quien').textContent=TX('Vas a borrar la cuenta de {0}.').replace('{0}',()=>data.user.email);say('')
 }catch(x){say(errores(x)||FALLA,1)}finally{$('go').disabled=$('goo').disabled=false}})();
const errores=x=>{const t=String((x&&x.message)||x);return /invalid login|invalid credentials/i.test(t)?'El correo o la contraseña no son correctos.':/rate limit|too many/i.test(t)?'Demasiados intentos seguidos. Espera un minuto.':
 /fetch|network|load failed/i.test(t)?'No hay conexión con el servidor. Inténtalo otra vez.':''};
$('f').addEventListener('submit',async e=>{e.preventDefault();
 let m=$('mail').value.trim();const pw=$('pass').value;
 if(m&&!m.includes('@'))m=m.toLowerCase()+'@rebufo.test'; // las cuentas de prueba entran sin correo, como en el juego
 if(!sb&&(!m||!pw))return say('Escribe tu correo y tu contraseña.',1);
 if(!$('ok').checked)return say('Marca la casilla para confirmar que quieres borrarla.',1);
 $('go').disabled=true;say('Un momento…');
 try{let c=sb,id=uid;
  if(!c){c=await cliente();const{data,error}=await c.auth.signInWithPassword({email:m,password:pw});if(error)throw error;id=data.user.id}
  const r=await c.rpc('delete_my_account');if(r.error)throw r.error;
  limpia(id);$('con').remove();
  $('f').innerHTML='<p id="msg" role="status"></p>';say('Tu cuenta de LapBro se ha borrado.');$('info').remove();$('intro').remove();scrollTo(0,0);
 }catch(x){$('go').disabled=false;say(errores(x)||'No se ha podido borrar. Inténtalo otra vez o escríbenos.',1)}
});
// si en este navegador se jugaba con esa cuenta, tampoco queda nada suyo (lo mismo que hace el juego)
function limpia(uid){try{if(localStorage.getItem('rebufo.cuentaId')!==uid)return;const id=uid.slice(0,8),del=[];
 for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&(k.startsWith('rebufo.v4.')||k.startsWith('rebufo.srv.')||k.includes(id)||k==='rebufo.sesion'||k==='rebufo.cuentaId'||k==='rebufo.dev'))del.push(k)}
 del.forEach(k=>localStorage.removeItem(k))}catch(e){}}
})();
