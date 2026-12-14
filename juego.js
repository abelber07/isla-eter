(() => {
  'use strict';
  const M = window.Isla;
  const $ = id => document.getElementById(id);
  const icons = {
    trophy:'M6 4h12v5a6 6 0 0 1-12 0z M6 6H2v2a5 5 0 0 0 5 5m11-7h4v2a5 5 0 0 1-5 5m-5 2v5m-5 1h10',
    stats:'M4 20v-7h3v7zm7 0V4h3v16zm7 0V9h3v11z',
    volume:'M3 9h4l5-5v16l-5-5H3z M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',
    mute:'M3 9h4l5-5v16l-5-5H3z M17 9l5 6m0-6-5 6',
    gear:'M10 2h4l.7 2.4 2 .9 2.3-1.1 2.8 2.9-1.1 2.3.8 1.8 1.5.8v2l-2 .8-1 2 .9 2.2-2.8 2.6-2.2-1.1-1.9.6-.6 1.9H10l-.7-2.3-2-.9L5 21l-2.8-3 1.1-2.2-.8-2L1 13v-3l2.2-.7.8-2L3.2 5l2.7-2.3L8 4l1.6-.5z M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
    pointer:'M8 11V5a1.8 1.8 0 0 1 3.6 0v5.5V9a1.75 1.75 0 0 1 3.5 0v2a1.7 1.7 0 0 1 3.4 0v1a1.7 1.7 0 0 1 3.4 0v2.5c0 3-2.2 6.5-4 7.5h-7.5c-1.4 0-2.2-1-3.1-2L3 15a1.85 1.85 0 0 1 2.6-2.6L8 14.5z',
    bolt:'M13.5 2 4 14h7l-1 8 10-13h-7z',
    next:'M9 5l7 7-7 7',
    bag:'M4 7h16l1 14H3L4 7z M8 10V6a4 4 0 0 1 8 0v4',
    boxes:'M3 14h7v7H3z M14 14h7v7h-7z M8.5 3h7v7h-7z',
    sparkle:'M10 3c1.5 7 2.5 8 9 9.5-6.5 1.5-7.5 2.5-9 9.5-1.5-7-2.5-8-9-9.5C7.5 11 8.5 10 10 3z M19 2v6m-3-3h6m-2 12v4m-2-2h4',
    cloud:'M6 19a5 5 0 0 1-.7-9.9 7 7 0 0 1 13.5 1.5A4.3 4.3 0 0 1 18 19z M9 13l2 2 4-4',
    help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M9 9a3 3 0 1 1 5 2.2c-1.4 1-2 1-2 2.5m0 3h.01',
    close:'M6 6l12 12M6 18 18 6',
    check:'M4 12l5 5L20 6',
    comet:'M4 15l3-1 1-4 2 4 4 1-4 2-1 4-2-4z M6 9l6-6m0 7 8-8m-4 10 5-5m-5 11 6-6',
    clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2',
    sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.5 1.5m11.2 11.2 1.5 1.5M4.9 19.1l1.5-1.5M17.6 6.4l1.5-1.5',
    loop:'M3 11a9 9 0 1 1 2 7M3 5v6h6',
    star:'M12 2l3 6.5 7 1-5 5 1.2 7-6.2-3.4-6.2 3.4L7 14.5l-5-5 7-1z',
    flag:'M5 22V3m0 1c5-5 9 5 16 0v10c-7 5-11-5-16 0',
    wind:'M2 8h10a3 3 0 1 0-3-3M1 12h17a3 3 0 1 0-3-3M4 16h9a3 3 0 1 1-3 3',
    gem:'M12 2l7 6v8l-7 6-7-6V8zM5 8l7 3 7-3m-7 3v11'
  };
  const icon = name => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + icons[name] + '"/></svg>';
  const sprite = i => '<span aria-hidden="true" class="sprite art' + i + '"></span>';
  const gem = '<span class="gem" aria-hidden="true"></span>';
  document.querySelectorAll('i[data-icon]').forEach(i => {i.outerHTML = icon(i.dataset.icon);});
  const set = (id, value) => {
    if ($(id).textContent !== String(value)) $(id).textContent = value;
  };
  const decimal = new Intl.NumberFormat('es-ES',{maximumFractionDigits:2});
  const num = n => decimal.format(n);
  const money = n => {
    if (n < 1000) return num(Math.floor(n));
    if (n >= 1e18) return n.toExponential(2).replace('.',',');
    const k = n<1e6?1:n<1e12?2:4;
    const value = n / 1000 ** k;
    const floor = value < 10 ? 100 : value < 100 ? 10 : 1;
    return num(Math.floor(value*floor)/floor) + (k===1?' mil':k===2?' M':' B');
  };
  const rate = n => n < 1000 ? num(n) : money(n);
  const duration = s => {
    const t = Math.floor(s);
    return [t >= 3600 && Math.floor(t/3600)+' h', t >= 60 && Math.floor(t%3600/60)+' min', t%60+' s'].filter(Boolean).join(' ');
  };
  const slot = 'isla-eter-v1:' + location.pathname.replace(/\/index\.html$/,'/');
  const dialog = $('dialog');
  let s = M.newGame(), canStore = true, readError = false, importState = null;
  let section = '', qty = 1, tab = 'productive', timer, toastTimer, last, audio;
  let lastStage = 0, lastResidents = '', held = false, keyboard = false;
  let pendingWin = false, celebrateUntil = 0, received = 0, away = 0;
  s.motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  try {
    const raw = localStorage.getItem(slot);
    if (raw) {
      try { s = M.restore(JSON.parse(raw)); }
      catch { readError = true; }
    }
  } catch { canStore = false; }

  function notify(message, ms = 2600) {
    if (dialog.open) return;
    clearTimeout(toastTimer);
    $('toast').hidden = false;
    set('toast',message);
    toastTimer = setTimeout(() => { $('toast').hidden = true; }, ms);
  }
  function save() {
    s.savedAt = Date.now();
    try {
      localStorage.setItem(slot, JSON.stringify(s));
      if (!canStore) set('saveLabel','Guardado automático');
      canStore = true;
    } catch {
      canStore = false;
      set('saveLabel','Sin guardado local');
    }
    return canStore;
  }
  function soundUI() {
    $('sound').innerHTML = icon(s.sound ? 'volume' : 'mute');
    $('sound').title = s.sound ? 'Silenciar' : 'Activar sonido';
    $('sound').setAttribute('aria-label',$('sound').title);
    document.body.classList.toggle('still', !s.motion);
  }
  function chime(notes, volume=.045, length=.2) {
    if (!s.sound) return;
    try {
      if (!audio && !navigator.userActivation?.hasBeenActive) return;
      if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === 'suspended') audio.resume().catch(()=>{});
      notes.forEach((f,i)=>{
        const at = audio.currentTime + i*.085;
        const osc = audio.createOscillator(), gain = audio.createGain();
        osc.type = 'sine'; osc.frequency.value = f;
        gain.gain.setValueAtTime(.0001, at);
        gain.gain.exponentialRampToValueAtTime(volume, at+.008);
        gain.gain.exponentialRampToValueAtTime(.0001,at+length);
        osc.connect(gain); gain.connect(audio.destination);
        osc.start(at); osc.stop(at+length+.01);
      });
    } catch { /* El juego también funciona si el navegador bloquea el audio. */ }
  }
  function stars(id, count) {
    const field = $(id);
    for (let i=0;i<count;i++) {
      const el = document.createElement('i'), sky = id === 'sky';
      const size = sky && i % 11 === 10 ? 7 : Math.random()*(sky ? 1.7 : 3)+1;
      Object.assign(el.style,{left:Math.random()*100+'%',top:(sky ? Math.random()*100 : 27+Math.random()*50)+'%',
        width:size+'px',height:size+'px',opacity:.14+Math.random()*.4,
        color:sky ? (i%2?'#b09cf9':'#8baace') : (i%2?'#fdf191':'#affff0'),
        animationDelay:-Math.random()*6+'s',animationDuration:(3+Math.random()*5)+'s'});
      field.append(el);
    }
  }
  stars('sky',140); stars('fireflies',24);

  const objectives = [
    ['Primer destello','Extrae éter por primera vez.',()=>s.clicks>0],
    ['Echa raíces','Compra tu primer productor.',()=>s.counts.some(Boolean)],
    ['Chispa de ingenio','Consigue una mejora.',()=>s.upgrades.some(Boolean)],
    ['Cazacometas','Atrapa un cometa.',()=>s.comets>0],
    ['Dedos de luz','Haz 500 extracciones en una partida.',()=>s.clicks>=500],
    ['Isla industriosa','Consigue 50 productores en una partida.',()=>s.counts.reduce((a,b)=>a+b)>=50],
    ['Un cielo lleno','Consigue los seis tipos de productor.',()=>s.counts.every(Boolean)],
    ['Un millón de luces','Acumula un millón de éter.',()=>s.total>=1e6],
    ['Lluvia de estrellas','Atrapa 10 cometas en una partida.',()=>s.comets>=10],
    ['Maestría','Consigue las doce mejoras.',()=>s.upgrades.every(Boolean)],
    ['Guardián del faro','Enciende el faro.',()=>s.won],
    ['Nuevo amanecer','Renace por primera vez.',()=>s.cycles>0]
  ];
  function stage() {
    const i = M.goals.findIndex(g=>s.total<g[1]);
    return i<0 ? M.goals.length : i;
  }
  function milestones() {
    const level = stage();
    if (level !== lastStage) {
      if (s.won) {
        pendingWin = true;
        stopHold();
        if (!dialog.open && !document.hidden) {
          celebrateUntil = Date.now() + (s.motion ? 1450 : 0);
          chime([392,523,659,784,1047,1318,1568],.05,.48);
          burst(54);
        }
        save();
      } else if (level>lastStage) {
        notify('¡Objetivo cumplido!  ·  ' + M.goals[level-1][0]);
        chime([523,659,784,1047]);
        burst(24);
      }
      lastStage = level;
    }
    objectives.forEach((o,i)=>{
      if (!s.badges.includes(i) && o[2]()) {
        s.badges.push(i);
        $('achievements').querySelector('em').hidden = false;
      }
    });
    if (pendingWin && Date.now()>=celebrateUntil && !dialog.open && !document.hidden) {
      pendingWin = false; victory();
    }
  }
  function benefit([,,type,m]) {
    if (type === 'click') return '×' + num(m) + ' al toque base';
    if (type === 'auto') return '×' + num(m) + ' a los productores';
    if (type === 'all') return '×' + num(m) + ' a todo el éter';
    return 'Suma al toque un 5 % de la producción por segundo';
  }
  const glyphs = ['pointer','gem','wind','sparkle','bolt','sun','loop','star','comet','sun','gem','sparkle'];
  function item(data,i,isUpgrade) {
    const row = document.createElement('button');
    const art = isUpgrade ? '<span class="rune '+ data[2] +'">' + icon(glyphs[i]) + '</span>' : sprite(i+1);
    row.className = 'item';
    row.innerHTML = art+'<span class="info"><span class="name">'+data[0]+
      (isUpgrade?'':'<span class="owned">0</span>') + '</span><span class="yield">'+
      (isUpgrade?benefit(data):'')+'</span></span><span class="cost">'+gem+'<span></span></span>';
    row.addEventListener('click',()=>purchase(i,isUpgrade));
    $(isUpgrade?'enhancements':'productive').append(row);
    return {row,owned:row.querySelector('.owned'),power:row.querySelector('.yield'),
      cost:row.querySelector('.cost'), lastKey:''};
  }
  const producers = M.producers.map((p,i)=>item(p,i,false));
  const upgrades = M.upgrades.map((p,i)=>item(p,i,true));
  function updateShop(rates) {
    let count = 0, ready = false;
    M.upgrades.forEach((data,i) => {
      if (s.upgrades[i]) count++;
      else if (s.balance >= data[1]) ready = true;
    });
    $('upgrades').querySelector('em').hidden = !ready;
    if (tab==='productive') {
      producers.forEach((el,i) => {
        const [name,,speed] = M.producers[i];
        const q = M.quote(s,i,qty), available = s.balance>=q.cost;
        const key = [q.cost,q.amount,available,rates.unit,s.counts[i],qty].join('-');
        if (el.lastKey === key) return;
        el.lastKey = key;
        el.row.classList.toggle('available',available);
        el.row.setAttribute('aria-disabled',String(!available));
        el.owned.textContent = s.counts[i];
        el.owned.classList.toggle('active',s.counts[i]>0);
        const extra = rate(speed*rates.unit*q.amount);
        el.power.innerHTML = '+'+extra+' <small>/s'+(qty==='max'?' · ×'+q.amount:'')+'</small>';
        el.cost.lastElementChild.textContent = money(q.cost);
        const description = 'Comprar '+q.amount+' · '+name+' · '+num(q.cost)+' de éter · +'+extra+' por segundo';
        el.row.title = description+' · Tienes '+s.counts[i];
        el.row.setAttribute('aria-label',el.row.title);
      });
    } else {
      set('upgradeCount',count+' / '+upgrades.length+' activas');
      upgrades.forEach((el,i) => {
        const data = M.upgrades[i], has = s.upgrades[i], ready = s.balance>=data[1]&&!has;
        const key = [ready,has].join('-');
        if (el.lastKey === key) return;
        el.lastKey = key;
        el.row.classList.toggle('available',ready);
        el.row.classList.toggle('bought',has);
        el.row.disabled = has;
        el.row.style.order = has ? 1 : 0;
        el.row.setAttribute('aria-disabled',String(!ready));
        el.cost.innerHTML = has ? icon('check')+'Activa' : gem+money(data[1]);
        el.row.title = data[0]+' · '+benefit(data)+(has?' · Activa':' · '+num(data[1])+' de éter');
      });
    }
  }
  function purchase(i,enhance) {
    sync();
    const q = enhance ? {cost:M.upgrades[i][1],amount:1} : M.quote(s,i,qty);
    if (!(enhance ? M.upgrade(s,i) : M.buy(s,i,qty))) {
      notify('Te faltan '+money(Math.ceil(q.cost-s.balance))+' de éter',1700);
      return;
    }
    if (enhance) {
      notify(M.upgrades[i][0]+' · '+benefit(M.upgrades[i]));
      chime([659,831,988,1318]); burst(13);
    } else {
      const row = producers[i].row;
      if (s.motion) row.animate([{filter:'brightness(1.38)'},{filter:'brightness(1)'}],{duration:280});
      chime([493.88,739.99,987.77],.04);
    }
    render(); save();
  }
  function changeTab(isUpgrade) {
    tab = isUpgrade ? 'enhancements' : 'productive';
    $('productive').hidden = $('quantities').hidden = isUpgrade;
    $('enhancements').hidden = $('upgradeCount').hidden = !isUpgrade;
    $('producers').setAttribute('aria-pressed',String(!isUpgrade));
    $('upgrades').setAttribute('aria-pressed',String(isUpgrade));
    $('enhancements').scrollTop = 0;
    updateShop(M.rates(s));
  }
  $('upgrades').onclick = () => changeTab(true);
  $('producers').onclick = () => changeTab(false);
  function quantity(value) {
    qty = value;
    for (const q of $('quantities').children) q.setAttribute('aria-pressed',String(q.dataset.q===String(qty)));
    updateShop(M.rates(s));
  }
  $('quantities').onclick = e=>{
    if (e.target.dataset.q) quantity(e.target.dataset.q==='max'?'max':Number(e.target.dataset.q));
  };

  function populate() {
    const current = s.counts.map(n=>n>0?1:0).join('');
    if (current === lastResidents) return;
    lastResidents = current;
    // Coordenadas sobre la ilustración base, antes de adaptar el encuadre a móvil.
    const coords = [[27,62],[19,55],[78,64],[68,51],[13,62],[35,50]];
    $('residents').innerHTML = coords.map(([x,y],i) =>
      s.counts[i]?'<span class="sprite art'+(i+1)+'" style="left:'+x+'%;top:'+y+'%"></span>':'').join('');
  }
  function render() {
    milestones();
    const r = M.rates(s);
    set('balance',money(s.balance));
    set('tapValue','+'+rate(r.click));
    set('autoValue',rate(r.auto));
    const i = Math.min(lastStage,M.goals.length-1);
    const [label,target] = M.goals[i];
    set('stage',s.won?'Faro encendido · Renacer disponible':'Objetivo '+(i+1)+' de '+M.goals.length);
    set('goalName',s.won?'¡Isla iluminada!':label);
    set('progress',money(Math.min(s.total,target)));
    set('target',money(target));
    const percent = Math.min(100,s.total/target*100);
    const width = Number((percent===0?0:Math.max(.5,percent)).toFixed(2))+'%';
    if ($('bar').style.width!==width) $('bar').style.width=width;
    document.body.classList.toggle('won',s.won);
    document.body.classList.toggle('boosted',s.boost>0);
    $('comet').hidden = s.cometLife<=0;
    $('boost').hidden = s.boost<=0;
    if (s.boost>0) set('boost','×3 · '+Math.ceil(s.boost)+' s');
    updateShop(r); populate();
    if (section==='stats' && dialog.open) updateStats();
  }
  function sparkle(el,frames,time) {
    $('particles').append(el);
    const anim = el.animate(frames,{duration:time,easing:'ease-out'});
    anim.onfinish = anim.oncancel = () => el.remove();
  }
  function burst(count) {
    if (!s.motion) return;
    for(let i=0;i<count;i++) {
      const star = document.createElement('i');
      const a = Math.random()*Math.PI*2;
      const radius = (count>10 ? 90 : 50)+Math.random()*(count>10?170:55);
      Object.assign(star.style,{left:'50%',top:'43%',background:['#ffe08e','#d1ffff','#82ffdf','#ffffff'][i%4]});
      sparkle(star,[{transform:'translate(-50%,-50%) scale(1.6)'},{opacity:0,
        transform:'translate('+Math.sin(a)*radius+'px,'+Math.cos(a)*radius+'px) rotate(110deg) scale(.3)'}],440+Math.random()*340);
    }
  }
  function feedback(amount) {
    if (s.motion) {
      const jewel = document.querySelector('.jewel');
      jewel.animate([{scale:'1'},{scale:'.89',offset:.27},{scale:'1.045',offset:.72},{scale:'1'}],{duration:185});
      const popup = document.createElement('span');
      popup.textContent = '+'+rate(amount);
      popup.style.left = (50+(s.clicks%2?1:-1)*(10+Math.random()*6))+'%';
      popup.style.top = (41+Math.random()*9)+'%';
      sparkle(popup,[{transform:'translate(-50%,0) scale(.8)'},{transform:'translate(-50%,-22px) scale(1.16)',offset:.28},
        {opacity:0,transform:'translate(-50%,-85px)'}],780);
      burst(5);
    }
    chime([[659.26,783.99,987.77,783.99,880,739.99][s.clicks%6]],.026,.155);
  }
  function extract() {
    if(dialog.open || document.hidden) {stopHold();return;}
    sync();
    feedback(M.tap(s));
    render();
  }
  function stopHold() {
    held = false; keyboard = false;
    clearTimeout(timer);
    $('extract').classList.remove('holding');
  }
  function begin(isKey) {
    if (held || dialog.open) return;
    held = true; keyboard = isKey;
    $('extract').classList.add('holding');
    extract();
    function repeat() {
      if(!held) return;
      extract();
      if(held) timer = setTimeout(repeat,250);
    }
    if(held) timer = setTimeout(repeat,345);
  }
  for(const btn of document.querySelectorAll('.mine')) {
    btn.onpointerdown = e=>{
      if(!e.isPrimary || e.button!==0) return;
      e.preventDefault();
      btn.setPointerCapture(e.pointerId);
      begin(false);
    };
    btn.onpointercancel = btn.onpointerup = btn.onlostpointercapture = e=>{if(e.isPrimary&&!keyboard)stopHold();};
    btn.oncontextmenu = e=>e.preventDefault();
    btn.onclick = e=>{if(e.detail===0 && !keyboard)extract();};
  }
  window.addEventListener('keydown',e=>{
    if(e.code!=='Space' || e.ctrlKey || e.altKey || e.metaKey || dialog.open) return;
    if (e.target.matches('button:focus-visible:not(.mine)')) return;
    e.preventDefault();
    if(!e.repeat) begin(true);
  });
  window.addEventListener('keyup',e=>{if(e.code==='Space' && keyboard){e.preventDefault();stopHold();}});
  window.addEventListener('blur',stopHold);
  $('comet').onclick = ()=>{
    sync();
    if (s.cometLife<=0) return;
    M.comet(s);
    burst(24); chime([880,1175,1397,1760]);
    notify('¡Cometa! Todo el éter ×3 durante 12 s');
    render(); save();
  };
  function action(id,fn) { $(id).onclick=fn; }
  function show(key, symbol, title, body) {
    stopHold();
    $('toast').hidden = true;
    section = key;
    $('modalHeading').innerHTML = icon(symbol) + title;
    $('panel').innerHTML = body;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    $('close').focus({preventScroll:true});
  }
  function close() { dialog.close(); section = ''; }
  action('close',close);
  dialog.addEventListener('click',e=>{
    if (e.target!==dialog) return;
    const rect = dialog.getBoundingClientRect();
    if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom) close();
  });
  const primary = (id,label) => '<button class="primary wide" id="'+id+'">'+label+'</button>';
  const secondary = (id,label) => '<button class="secondary wide" id="'+id+'">'+label+'</button>';
  const strip = (image,body) => '<div class="strip">'+sprite(image)+'<div>'+body+'</div></div>';
  const row = (label,value) => '<div class="stat"><span>'+label+'</span><strong>'+value+'</strong></div>';
  const step = (stamp,title,desc,type) => '<div class="step '+type+'"><span class="seal">'+stamp+'</span><span><b>'+title+'</b><small>'+desc+'</small></span></div>';

  action('mission',()=>{
    if(s.won) { victory(); return; }
    show('journey','flag','El camino al faro',
      strip(7,'Acumula <b>1.000 millones de éter</b> para encender el faro. Todo lo que gastes en la tienda sigue contando.')+
      '<p>Llevas <b>'+num(Math.floor(s.total))+' de éter</b> en esta partida.</p>'+
      M.goals.map(([name,goal],i)=>step(i<lastStage?icon('check'):i+1,name,
        num(goal)+' de éter'+(i===lastStage?' · En curso':''),i<lastStage?'done':i===lastStage?'active':'')).join(''));
  });
  function victory() {
    pendingWin = false;
    show('won','sun','¡El faro está encendido!',
      strip(7,'Tu luz vuelve a guiar a los viajeros entre las islas. <span class="highlight">'+duration(s.winTime)+'</span>')+
      row('Éter acumulado',money(s.total))+row('Mejor tiempo',duration(s.best))+
      '<h3>Un nuevo amanecer</h3><p>Puedes seguir jugando o renacer con un 50 % adicional de producción base permanente. Conservarás los logros y tu récord.</p>'+
      primary('rebirth','Renacer con ×'+num(1+(s.cycles+1)*.5))+secondary('keep','Seguir en esta isla'));
    action('keep',close);
    action('rebirth',()=>{
      show('rebirth','loop','Renacer en la isla',
        '<p>Se reinician el éter, los productores, las mejoras y los objetivos. Tu multiplicador permanente pasará de <strong>×'+
        num(1+s.cycles*.5)+'</strong> a <strong>×'+num(1+(s.cycles+1)*.5)+'</strong>.</p>'+
        primary('confirm','Confirmar renacimiento')+secondary('back','Volver'));
      action('confirm',()=>{ start(M.rebirth(s)); burst(30); chime([523,659,784,1047]); notify('¡Un nuevo amanecer!'); });
      action('back',victory);
    });
  }
  action('achievements',()=>{
    $('achievements').querySelector('em').hidden = true;
    show('achievements','trophy','Logros · '+s.badges.length+' / '+objectives.length,
      strip(8,'Los logros se conservan al renacer. Completa los doce para dominar la isla.')+
      objectives.map(([label,desc],i)=>{
        const done = s.badges.includes(i);
        return step(icon(done?'check':'star'),label,desc,done?'done':'');
      }).join(''));
  });
  function updateStats() {
    const count = s.counts.reduce((a,b)=>a+b,0);
    const r = M.rates(s);
    const data = [['Éter disponible',num(Math.floor(s.balance))],['Éter acumulado',num(Math.floor(s.total))],
      ['Por toque',num(r.click)],['Por segundo',num(r.auto)],['Extracciones',num(s.clicks)],
      ['Productores',num(count)],['Mejoras',s.upgrades.filter(Boolean).length+' / '+upgrades.length],
      ['Cometas atrapados',s.comets],['Tiempo de partida',duration(s.elapsed)],['Veces que has renacido',s.cycles],
      ['Multiplicador permanente','×'+num(1+s.cycles*.5)],['Mejor tiempo',s.best?duration(s.best):'—']];
    const detail = data.map(([a,b])=>row(a,b)).join('');
    if ($('panel').innerHTML!==detail) $('panel').innerHTML=detail;
  }
  action('stats',()=>{show('stats','stats','Estadísticas','');updateStats();});
  action('help',()=>{
    show('help','help','Cómo jugar',
      strip(0,'Tu misión es <b>encender el faro</b>. Toca el objetivo bajo la isla para ver las cinco etapas.')+
      '<p><b>1. Extrae éter.</b> Toca el cristal o el botón turquesa. Mantén pulsado para repetir. Con el teclado también puedes mantener la barra de espacio.</p>'+
      '<p><b>2. Automatiza.</b> Con 10 de éter puedes comprar un brote mágico. Cada productor trabaja sin descanso, incluso hasta 8 horas después de cerrar la partida.</p>'+
      '<p><b>3. Invierte.</b> Alterna entre productores y mejoras. El selector ×1, ×10 o Máx. cambia la cantidad que compras de una vez. Los precios suben con cada unidad.</p>'+
      '<p><b>4. Atrapa cometas.</b> Cuando veas el símbolo dorado ×3 sobre la isla, tócalo para triplicar tus ingresos durante 12 segundos.</p>'+
      '<p><b>5. Renace.</b> Al llegar a 1.000 millones de éter acumulado se enciende el faro. Podrás empezar de nuevo con una bonificación permanente.</p>'+
      '<p>En los contadores, <b>M</b> significa millones y <b>B</b> significa billones. En Estadísticas verás las cifras completas.</p>'+
      primary('okay','¡A jugar!'));
    action('okay',close);
  });
  function toggleSound() {
    s.sound=!s.sound; soundUI(); save();
    if(s.sound) chime([659,880]);
  }
  action('sound',toggleSound);
  function settings() {
    show('settings','gear','Ajustes',
      '<button class="toggle" id="toggleSound" aria-pressed="'+s.sound+'">Sonido<span></span></button>'+
      '<button class="toggle" id="toggleMotion" aria-pressed="'+s.motion+'">Animaciones<span></span></button>'+
      '<h3>Tu partida</h3><p>'+(canStore?'El progreso se guarda en este navegador.':'Este navegador bloquea el guardado automático.')+
      ' Exporta una copia para jugar en otro dispositivo o trasladar la partida a otra web.</p>'+
      '<div class="tools"><button id="backup" class="secondary">Exportar</button><button class="secondary" id="import">Importar</button></div>'+
      secondary('manual','Guardar ahora')+'<p class="status" id="notice" role="status" hidden></p>'+
      '<button id="reset" class="danger wide">Borrar partida</button>');
    action('toggleSound',()=>{toggleSound();$('toggleSound').setAttribute('aria-pressed',String(s.sound));});
    action('toggleMotion',()=>{s.motion=!s.motion;soundUI();save();$('toggleMotion').setAttribute('aria-pressed',String(s.motion));});
    action('backup',()=>{
      save();
      const url = URL.createObjectURL(new Blob([JSON.stringify(s)],{type:'application/json'}));
      const link=document.createElement('a');
      link.download='isla-eter-'+new Date().toISOString().slice(0,10)+'.json';
      link.href=url; document.body.append(link); link.click(); link.remove();
      setTimeout(()=>URL.revokeObjectURL(url),2000);
    });
    action('manual',()=>{ $('notice').hidden=false;set('notice',save()?'Partida guardada.':'Guardado local bloqueado. Exporta una copia.'); });
    action('import',()=>{ $('file').value=''; $('file').click();});
    action('reset',()=>{
      show('reset','loop','¿Borrar la partida?',
        '<p>Perderás el progreso, los logros y los renacimientos guardados en este navegador. Puedes exportar una copia desde Ajustes antes de continuar.</p>'+
        secondary('back','Cancelar')+'<button class="wide danger" id="confirm">Borrar y empezar de cero</button>');
      action('back',settings);
      action('confirm',()=>{
        const fresh=M.newGame(); fresh.sound=s.sound; fresh.motion=s.motion;
        start(fresh); notify('Comienza una nueva partida');
      });
    });
  }
  action('settings',settings);
  $('file').onchange=async e=>{
    const f=e.target.files[0]; if(!f) return;
    try {
      if(f.size>100000) throw Error();
      importState=M.restore(JSON.parse(await f.text()));
      show('import','cloud','¿Cargar esta partida?',
        row('Éter acumulado',money(importState.total))+row('Renacimientos',importState.cycles)+
        '<h3>La partida actual se sustituirá.</h3>'+primary('confirm','Cargar partida')+secondary('back','Cancelar'));
      action('confirm',()=>{start(importState,true);importState=null;notify('Partida importada');});
      action('back',()=>{importState=null;settings();});
    } catch {settings();$('notice').hidden=false;set('notice','Ese archivo no contiene una partida válida de Isla Éter.');}
  };
  action('save',()=>notify(save()?'Partida guardada':'Sin guardado local. Exporta una copia desde Ajustes.',3000));

  // El tiempo de los cometas solo corre en la escena activa.
  function sync() {
    const now=Date.now();
    const dt=Math.max(0,(now-last)/1000);
    last=now;
    M.advance(s,Math.min(dt,M.offlineLimit));
    if (!dialog.open && !document.hidden) {
      s.cometLife=Math.max(0,s.cometLife-dt);
      s.nextComet-=dt;
      if(s.nextComet<=0) {
        s.cometLife=16;
        s.nextComet=60;
        chime([988,1318,1568],.032,.3);
      }
    }
  }
  function resume() {
    last=Date.now();
    away=Math.max(0,Math.min((last-s.savedAt)/1000,M.offlineLimit));
    const won=s.won;
    received=M.advance(s,away);
    if (!won && s.won) pendingWin=true;
    if (away>=60 && received>=1 && !dialog.open && !pendingWin) {
      show('welcome','clock','¡De vuelta a la isla!',
        strip(8,'Tus productores siguieron trabajando durante '+duration(away)+'.<span class="highlight">+'+money(received)+' de éter</span>')+
        '<p>El éter ya está en tu saldo. La isla produce hasta ocho horas en tu ausencia.</p>'+primary('okay','Continuar'));
      action('okay',close);
    }
  }
  function start(next,catchUp=false) {
    if(!next) return;
    close(); stopHold(); s=next;
    pendingWin=false; celebrateUntil=0; lastStage=stage(); last=Date.now();
    $('achievements').querySelector('em').hidden=true;
    if(catchUp) resume();
    soundUI(); quantity(1); changeTab(false); render(); save();
  }
  lastStage=stage(); resume(); soundUI(); render(); save();
  if (readError) notify('No se pudo leer la partida. Puedes importar una copia desde Ajustes.',6000);
  else if (!canStore) notify('El guardado local está bloqueado. Exporta una copia desde Ajustes.',6000);
  let asleep=false;
  function pause() {
    if (asleep) return;
    stopHold(); sync(); save(); asleep=true;
  }
  function wake() {
    if (!asleep || document.hidden) return;
    // Si otra pestaña jugó mientras esta dormía, conserva el progreso más reciente.
    try {
      const recent = M.restore(JSON.parse(localStorage.getItem(slot)));
      if (recent.savedAt > s.savedAt) {
        s = recent; lastStage = stage(); pendingWin = false;
        if (dialog.open) close();
        soundUI();
      }
    } catch { /* La sesión actual se mantiene si no hay guardado disponible. */ }
    asleep=false; resume(); render(); save();
  }
  window.addEventListener('pagehide',pause);
  window.addEventListener('pageshow',wake);
  document.addEventListener('visibilitychange',()=>document.hidden?pause():wake());
  setInterval(()=>{if(!asleep&&!document.hidden) {sync();render();}},100);
  setInterval(()=>{if(!asleep&&!document.hidden) save();},5000);
})();
