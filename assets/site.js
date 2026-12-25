/* Portfolio d'Imhotep Kakpo */
(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(id){return document.getElementById(id)}

  /* ---------- Menu sur petit écran ---------- */
  var mb=$('menu-btn'),menu=$('menu');
  function fermer(){mb.setAttribute('aria-expanded','false');menu.classList.remove('ouvert')}
  mb.addEventListener('click',function(){var o=mb.getAttribute('aria-expanded')!=='true';mb.setAttribute('aria-expanded',o);menu.classList.toggle('ouvert',o)});
  menu.addEventListener('click',function(e){if(e.target.closest('a'))fermer()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mb.getAttribute('aria-expanded')==='true'){fermer();mb.focus()}});

  /* ---------- Copier l'adresse ---------- */
  var cp=$('copier');
  if(cp)cp.addEventListener('click',function(){
    var addr='imhotepkakpo6@gmail.com';
    function dire(t){cp.textContent=t;setTimeout(function(){cp.textContent="Copier l'adresse"},2200)}
    try{navigator.clipboard.writeText(addr).then(function(){dire('Adresse copiée')},function(){dire('Copie impossible')})}catch(e){dire('Copie impossible')}
  });

  /* ---------- Simulation : le proxy d'EPICS Viewer ----------
     Chaque écran ouvert affiche la même mesure. Avec le proxy, le laboratoire ne voit qu'une connexion.
     Sans lui, il en verrait une par écran. Les valeurs sont fictives. */
  var plan=$('plan');
  if(plan)(function(){
    var NS='http://www.w3.org/2000/svg',svg=plan.querySelector('svg'),labo=plan.querySelector('.labo-bloc'),proxy=plan.querySelector('.proxy');
    var ecrans=[].slice.call(plan.querySelectorAll('.ecran')),nb=$('nb'),phrase=$('phrase'),bascule=$('bascule'),pause=$('pause');
    var avec=true,marche=!reduce,visible=true,t=0,avant=0,traits=[];
    function ouverts(){return ecrans.filter(function(e){return e.getAttribute('aria-pressed')==='true'})}
    function pos(el){var p=plan.getBoundingClientRect(),r=el.getBoundingClientRect();return{g:r.left-p.left,d:r.right-p.left,y:r.top-p.top+r.height/2}}
    function trait(a,b,cl,dec){
      var m=(a.d+b.g)/2,p=document.createElementNS(NS,'path'),c=document.createElementNS(NS,'circle');
      p.setAttribute('d','M'+a.d+' '+a.y+' C'+m+' '+a.y+' '+m+' '+b.y+' '+b.g+' '+b.y);if(cl)p.setAttribute('class',cl);
      c.setAttribute('r',3.5);svg.appendChild(p);svg.appendChild(c);traits.push({p:p,c:c,l:p.getTotalLength(),dec:dec});
    }
    function dessiner(){
      while(svg.firstChild)svg.removeChild(svg.firstChild);traits=[];
      var o=ouverts(),L=pos(labo),P=pos(proxy);
      if(avec){if(o.length)trait(L,P,'labo',0);o.forEach(function(e){trait(P,pos(e),'',.5)})}
      else o.forEach(function(e,i){trait(L,pos(e),'labo',i/6)});
      image();
    }
    function compter(){
      var n=ouverts().length,c=avec?Math.min(n,1):n;
      nb.textContent=c;
      phrase.textContent=(c>1?'connexions':'connexion')+' vers le laboratoire pour '+n+(n>1?' écrans ouverts':' écran ouvert');
      plan.classList.toggle('sans-proxy',!avec);
      bascule.textContent=avec?'Retirer le proxy':'Remettre le proxy';
      dessiner();
    }
    function mesure(x){return 21+Math.sin(x*1.1)*.9+Math.sin(x*2.7+1)*.45+Math.sin(x*6.1)*.12}
    function image(){
      var pts=[],i;for(i=0;i<=40;i++)pts.push((i*3)+','+(12-(mesure(t-(40-i)*.12)-21)*7).toFixed(2));
      var s=pts.join(' '),v=mesure(t).toFixed(1).replace('.',',');
      ouverts().forEach(function(e){e.querySelector('polyline').setAttribute('points',s);e.querySelector('.val').textContent=v});
      traits.forEach(function(k){var q=k.p.getPointAtLength(((t*.7+k.dec)%1)*k.l);k.c.setAttribute('cx',q.x);k.c.setAttribute('cy',q.y)});
    }
    function boucle(n){
      if(!marche||!visible){avant=0;return}
      if(avant)t+=Math.min(.1,(n-avant)/1000);avant=n;image();requestAnimationFrame(boucle);
    }
    function lancer(){if(marche&&visible&&!avant)requestAnimationFrame(boucle)}
    ecrans.forEach(function(e){e.addEventListener('click',function(){e.setAttribute('aria-pressed',e.getAttribute('aria-pressed')!=='true');compter()})});
    bascule.addEventListener('click',function(){avec=!avec;compter()});
    pause.textContent=marche?'Pause':'Animer';
    pause.addEventListener('click',function(){marche=!marche;pause.textContent=marche?'Pause':'Animer';lancer()});
    if('IntersectionObserver' in window)new IntersectionObserver(function(es){visible=es[es.length-1].isIntersecting;lancer()}).observe(plan);
    if('ResizeObserver' in window)new ResizeObserver(dessiner).observe(plan);else window.addEventListener('resize',dessiner);
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(dessiner);
    compter();lancer();
  })();

  /* ---------- Assistant ---------- */
  if(!$('bot'))return;
  var A=[
    {k:['qui','présente','presente','toi','profil','imhotep'],q:'Qui est Imhotep ?',a:"Imhotep est développeur full stack, en Mastère à l'EFREI Paris. Il a commencé à Cotonou, entre développement web et un an d'audit de sécurité, puis a fait son stage de fin de Bachelor au CEA/IRFU."},
    {k:['stack','techno','langage','compétence','competence','outil','maîtrise','maitrise'],q:'Sa stack ?',a:"React, Node.js/Express, PHP/Laravel, PostgreSQL, MongoDB, SQLite, Redis, Docker, GitLab CI et GitHub Actions. Flutter côté mobile. Sur son projet ParcOps : Angular, TypeScript, Python et Ansible. Il a aussi travaillé avec Java et Spring Boot, C# et ASP.NET Core, et Vue.js."},
    {k:['epics','cea','irfu','ldisc','supervision'],q:'EPICS Viewer ?',a:"Une application de supervision temps réel pour le laboratoire LDISC du CEA/IRFU. Il l'a menée jusqu'à la version 2.0 : 73 tests back-end, droits par rôle appliqués tout de suite, interface utilisable sur mobile."},
    {k:['parcops','serveur','ansible','angular','python','fastapi'],q:'',a:"ParcOps, son outil de gestion de parc : on recense des serveurs, on vérifie en direct que leur port SSH répond, et Ansible lit la liste dans l'API pour déployer. Front Angular, API Python FastAPI, 82 tests automatisés."},
    {k:['cherche','recherche','dispo','disponible','janvier','offre','recrut','stage'],q:'Il cherche quoi ?',a:"Un stage de 6 mois, de janvier à juin 2027, en Île-de-France. Développement full stack ou back-end de préférence."},
    {k:['sécu','secu','pentest','audit','passi','cyber'],q:'Et la sécurité ?',a:"Chez Global IT Service, il a audité trois plateformes web et mobiles (banque, assurance, secteur public) pour des missions PASSI. Depuis, il pense droits d'accès et secrets dès la conception."},
    {k:['contact','mail','joindre','linkedin','écrire','ecrire','github'],q:'Le contacter ?',a:"Par e-mail à imhotepkakpo6@gmail.com, ou sur LinkedIn. Son code est sur GitHub, sous le nom Agbadogbe."},
    {k:['langue','anglais','english','fon'],q:'',a:"Français, fon, et anglais professionnel (niveau B2)."},
    {k:['bonjour','salut','hello','coucou'],q:'',a:"Salut ! Demande-moi ce que fait Imhotep, ses projets ou comment le joindre."}
  ];
  var bt=$('bubble-text'),chips=$('chips'),form=$('ask'),input=$('q');
  function say(text){if(window.__wave)window.__wave();bt.textContent=text}
  A.filter(function(x){return x.q}).forEach(function(x){var b=document.createElement('button');b.type='button';b.textContent=x.q;b.addEventListener('click',function(){say(x.a)});chips.appendChild(b)});
  form.addEventListener('submit',function(e){
    e.preventDefault();var q=input.value.trim();if(!q)return;input.value='';
    var l=q.toLowerCase(),hit=A.find(function(x){return x.k.some(function(k){return l.indexOf(k)>-1})});
    say(hit?hit.a:"Je n'ai pas encore la réponse à ça. Écris directement à Imhotep : imhotepkakpo6@gmail.com.");
  });

  /* Sans three.js ou sans WebGL, la place du robot est rendue au texte */
  function sansRobot(){$('bot').parentNode.classList.add('sans-robot')}

  /* three.js n'est téléchargé que lorsque l'assistant approche de l'écran */
  var botAsked=false;
  function loadBot(){
    if(botAsked)return;botAsked=true;
    var sc=document.createElement('script');sc.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    sc.onerror=sansRobot;
    sc.onload=function(){try{buildBot()}catch(e){sansRobot()}};document.body.appendChild(sc);
  }
  if('IntersectionObserver' in window){
    var ioBot=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){ioBot.disconnect();loadBot()}},{rootMargin:'400px 0px'});
    ioBot.observe($('bot'));
  }else loadBot();
  function buildBot(){
    if(!window.THREE)return;
    var wrap=document.getElementById('bot');
    var renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
    renderer.outputEncoding=THREE.sRGBEncoding;
    wrap.appendChild(renderer.domElement);
    var scene=new THREE.Scene();
    var cam=new THREE.PerspectiveCamera(28,1,.1,100);
    cam.position.set(0,-.6,11);cam.lookAt(0,-.6,0);
    scene.add(new THREE.HemisphereLight(0xffffff,0x8f95a6,1));
    var key=new THREE.DirectionalLight(0xffffff,.9);key.position.set(4,6,7);scene.add(key);
    var rim=new THREE.DirectionalLight(0xbfe6d5,.5);rim.position.set(-5,2,-4);scene.add(rim);
    var white=new THREE.MeshStandardMaterial({color:0xf3f3f6,roughness:.3,metalness:.05});
    var metal=new THREE.MeshStandardMaterial({color:0xa0a6b1,roughness:.32,metalness:.6});
    var dark=new THREE.MeshStandardMaterial({color:0x0e0f13,roughness:.1,metalness:.5,side:THREE.DoubleSide});
    var glow=new THREE.MeshBasicMaterial({color:0x8fd6b4});
    function m(g,mt){return new THREE.Mesh(g,mt)}
    var root=new THREE.Group();scene.add(root);
    var body=m(new THREE.SphereGeometry(1,48,48),white);body.scale.set(1.02,1.18,.84);body.position.y=-1.85;root.add(body);
    var chest=m(new THREE.CircleGeometry(.18,32),glow);chest.position.set(0,-1.55,.83);chest.rotation.x=-.14;root.add(chest);
    var belt=m(new THREE.TorusGeometry(.95,.05,12,64),metal);belt.rotation.x=Math.PI/2;belt.scale.set(1,.88,1);belt.position.y=-2.2;root.add(belt);
    var neck=m(new THREE.CylinderGeometry(.2,.27,.42,24),metal);neck.position.y=-.58;root.add(neck);
    var head=new THREE.Group();head.position.y=.42;root.add(head);
    var skull=m(new THREE.SphereGeometry(1,48,48),white);skull.scale.set(1.1,.97,1);head.add(skull);
    var visor=m(new THREE.SphereGeometry(1.03,48,32,Math.PI/2-1.1,2.2,Math.PI*.35,Math.PI*.31),dark);visor.scale.set(1.1,.97,1);head.add(visor);
    var eyes=[];[-.33,.33].forEach(function(x){var e=m(new THREE.SphereGeometry(.11,24,24),glow);e.scale.set(1,1.35,.45);e.position.set(x,.02,.985);head.add(e);eyes.push(e)});
    [-1,1].forEach(function(s){var ear=m(new THREE.CylinderGeometry(.23,.23,.16,32),metal);ear.rotation.z=Math.PI/2;ear.position.set(s*1.1,0,0);head.add(ear)});
    var ant=m(new THREE.CylinderGeometry(.03,.03,.4,12),metal);ant.position.y=1.13;head.add(ant);
    var bulb=m(new THREE.SphereGeometry(.09,20,20),glow);bulb.position.y=1.36;head.add(bulb);
    var arms=[];[-1,1].forEach(function(s){var sh=new THREE.Group();sh.position.set(s*1.02,-1.2,0);root.add(sh);var up=m(new THREE.SphereGeometry(.26,24,24),white);up.scale.set(1,2.3,1);up.position.y=-.56;sh.add(up);var hand=m(new THREE.SphereGeometry(.2,24,24),metal);hand.position.y=-1.2;sh.add(hand);sh.rotation.z=s*.12;arms.push(sh)});
    function size(){var w=wrap.clientWidth,h=wrap.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
    size();window.addEventListener('resize',size);
    var px=0,py=0;
    window.addEventListener('pointermove',function(e){var r=wrap.getBoundingClientRect();px=Math.max(-1,Math.min(1,(e.clientX-(r.left+r.width/2))/(innerWidth/2)));py=Math.max(-1,Math.min(1,(e.clientY-(r.top+r.height*.3))/(innerHeight/2)))});
    var clock=new THREE.Clock(),waveUntil=reduce?0:2,nextBlink=2.5;
    window.__wave=function(){waveUntil=clock.getElapsedTime()+1.6};
    function render(t){
      root.position.y=reduce?0:Math.sin(t*1.6)*.05;
      head.rotation.y+=(px*.55-head.rotation.y)*.08;head.rotation.x+=(py*.28-head.rotation.x)*.08;
      root.rotation.y+=(px*.15-root.rotation.y)*.05;
      var blink=t>nextBlink&&t<nextBlink+.14;if(t>nextBlink+.14)nextBlink=t+2.5+Math.random()*2.5;
      eyes.forEach(function(e){e.scale.y=blink?.12:1.35});
      var r=arms[1];
      if(t<waveUntil){r.rotation.z=2.5+Math.sin(t*12)*.35}else{r.rotation.z+=((.12+Math.sin(t*1.3)*.04)-r.rotation.z)*.12}
      arms[0].rotation.z=-.12-Math.sin(t*1.3)*.04;
      bulb.material.color.setHSL(.42,.46,.7+Math.sin(t*3)*.08);
      renderer.render(scene,cam);
    }
    if(reduce){render(0);window.addEventListener('pointermove',function(){render(0)})}
    else{
      var vu=true,tourne=false;
      function loop(){if(!vu){tourne=false;return}render(clock.getElapsedTime());requestAnimationFrame(loop)}
      function demarrer(){if(!tourne){tourne=true;loop()}}
      if('IntersectionObserver' in window)new IntersectionObserver(function(es){vu=es[es.length-1].isIntersecting;if(vu)demarrer()}).observe(wrap);
      demarrer();
    }
  }
})();
