document.querySelectorAll('[data-year]').forEach((node) => {
  node.textContent = new Date().getFullYear();
});

const lifecyclePersonas = {
  '40s': {
    persona: 'Juggling work and family',
    about: 'You keep everyone’s health on track between work, children and an aging parent, with little time to spare.',
    color: '#06b6d4',
    light: '#ecfeff',
    miss: [
      'Portals split labs and messages by provider, missing the daily family health context',
      'Bluetooth devices report raw readings without explaining combined risk shifts',
      'Medication apps typically remind the individual but don’t coordinate support with a spouse or parent'
    ],
    adds: [
      'Combines personal profile and trends from vitals and labs to analyze risk for the whole house',
      'Uses camera vitals, Bluetooth cuffs, oximeters, and scales to capture a complete healthy baseline',
      'Communicates risk shifts and next steps to the Star and care circle without noisy surveillance'
    ],
    photo: 'assets/home/ages/star-40s.webp',
    photoAlt: 'A man in his mid forties looks at his phone at the family kitchen table in the evening.',
    adoption: ['Quick to set up', 'Your family can follow along', 'Alerts only when something matters']
  },
  '50s': {
    persona: 'At the peak of your career',
    about: 'You are busy at the top of your working life, when early changes in blood pressure, sugar or heart rate are easy to put off.',
    color: '#2f80ed',
    light: '#eff6ff',
    miss: [
      'Vitals apps ignore lab results, medication history, and baseline family context',
      'Bluetooth monitors collect data but fail to explain why a specific risk is changing',
      'Patient portals lack the ability to connect daily routines to clinical trend shifts'
    ],
    adds: [
      'Combines personal profiles with vitals and lab trends to detect cardiometabolic drift early',
      'Syncs wearables, Bluetooth cuffs, oximeters, scales, and camera vitals into one clinical story',
      'Differentiates healthy baseline from risk shifts to communicate next steps to the Star and care circle'
    ],
    photo: 'assets/home/ages/star-50s.webp',
    photoAlt: 'A woman in her mid fifties reads her phone on the living-room sofa.',
    adoption: ['Full detail on your own readings', 'Step-by-step setup, if you want it', 'A report ready to share with your doctor']
  },
  '60s': {
    persona: 'Newly retired',
    about: 'You are leaving work behind, with more appointments, medicines and lab results to keep track of.',
    color: '#6366f1',
    light: '#eef2ff',
    miss: [
      'Task apps manage reminders but ignore vitals, labs, and family visibility',
      'Portals create fragmented data silos instead of one calm operating picture',
      'Safety apps focus on emergency response rather than gradual recovery or decline'
    ],
    adds: [
      'Unified organization for appointments, medications, labs, and baseline drift',
      'Consent-safe visibility for family before a crisis occurs while Star stays in control',
      'Guided UX that reduces technical burden while preserving user independence'
    ],
    photo: 'assets/home/ages/star-60s.webp',
    photoAlt: 'A man in his mid sixties checks his phone on his back porch, a cup of tea beside him.',
    adoption: ['Step-by-step setup', 'Screens that are easy to read', 'Fewer choices; invite family when you are ready']
  },
  '70s': {
    persona: 'Living independently',
    about: 'You live at home on your own terms; your family wants peace of mind without hovering.',
    color: '#f59e0b',
    light: '#fffbeb',
    miss: [
      'Emergency apps typically respond only after an emergency happens',
      'Location apps lack health and routine context',
      'Medication apps typically don’t show family what changed'
    ],
    adds: [
      'Medication confidence, recovery support and safety confidence',
      'Trusted alerts with health context',
      'Peace of mind for families, independence for Stars'
    ],
    photo: 'assets/home/ages/star-70s.webp',
    photoAlt: 'A man in his mid seventies, in reading glasses, looks at his phone in his armchair.',
    adoption: ['Simple screens', 'Large buttons and text', 'Your family can help you set it up']
  },
  '80s': {
    persona: 'Supported by family',
    about: 'Your family sets things up and keeps watch, so you have as little to do as possible.',
    color: '#ef4444',
    light: '#fef2f2',
    miss: [
      'Single-purpose apps solve narrow moments',
      'Emergency tools lack broader care context',
      'Family often still has to piece together what happened'
    ],
    adds: [
      'Cognitive backup, location confidence and coordinated care',
      'Fall or help response with broader signal context',
      'Angel view with minimal Star burden'
    ],
    photo: 'assets/home/ages/star-80s.webp',
    photoAlt: 'A woman in her mid eighties smiles at her phone in her armchair, a blanket over her knees.',
    adoption: ['Your family sets it up for you', 'Fall and safe-area alerts work without you doing anything', 'The largest, clearest text']
  }
};

document.querySelectorAll('[data-lifecycle-map]').forEach((map) => {
  const tabs = Array.from(map.querySelectorAll('[data-lifecycle-tab]'));
  const persona = map.querySelector('[data-lifecycle-persona]');
  const about = map.querySelector('[data-lifecycle-about]');
  const miss = map.querySelector('[data-lifecycle-miss]');
  const adds = map.querySelector('[data-lifecycle-adds]');
  const adoption = map.querySelector('[data-lifecycle-adoption]');
  const photo = map.querySelector('[data-lifecycle-photo]');

  const renderList = (node, items) => {
    if (!node) return;
    node.innerHTML = items.map((item) => `<li>${item}</li>`).join('');
  };

  const selectAge = (age) => {
    const content = lifecyclePersonas[age] || lifecyclePersonas['50s'];
    map.style.setProperty('--lifecycle-color', content.color);
    map.style.setProperty('--lifecycle-light', content.light);
    if (persona) persona.textContent = content.persona;
    if (about) about.textContent = content.about || '';
    renderList(miss, content.miss);
    renderList(adds, content.adds);
    renderList(adoption, content.adoption);
    if (photo && content.photo) {
      photo.src = content.photo;
      photo.alt = content.photoAlt;
    }
    tabs.forEach((tab) => {
      const selected = tab.dataset.lifecycleTab === age;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      tab.tabIndex = selected ? 0 : -1;
      tab.style.setProperty('--lifecycle-color', lifecyclePersonas[tab.dataset.lifecycleTab].color);
    });
  };

  // The section plays through the ages on its own until someone chooses one (2026-11-26).
  const panel = map.querySelector('[role="tabpanel"]');
  const stopAuto = () => {
    if (!map.classList.contains('is-auto')) return;
    map.classList.remove('is-auto');
    if (panel) panel.setAttribute('aria-live', 'polite');
  };
  const restartTimer = (tab) => {
    const timer = tab.querySelector('.ages-timer');
    if (!timer) return;
    const fresh = timer.cloneNode(true);
    timer.replaceWith(fresh);
    fresh.addEventListener('animationend', () => {
      if (!map.classList.contains('is-auto')) return;
      const index = tabs.indexOf(tab);
      const next = tabs[(index + 1) % tabs.length];
      selectAge(next.dataset.lifecycleTab);
      restartTimer(next);
    });
  };

  tabs.forEach((tab, index) => {
    tab.tabIndex = tab.getAttribute('aria-selected') === 'true' ? 0 : -1;
    tab.addEventListener('click', () => {
      stopAuto();
      selectAge(tab.dataset.lifecycleTab);
    });
    tab.addEventListener('keydown', (event) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
      if (!step) return;
      event.preventDefault();
      stopAuto();
      const next = tabs[(index + step + tabs.length) % tabs.length];
      selectAge(next.dataset.lifecycleTab);
      next.focus();
    });
  });

  selectAge(tabs[0].dataset.lifecycleTab);
  restartTimer(tabs[0]);

  // Play only while the section is on screen, starting from the first age when it first comes into view.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      entries.forEach((entry) => map.classList.toggle('is-visible', entry.isIntersecting));
    }, { threshold: 0.35 }).observe(map);
  } else {
    map.classList.add('is-visible');
  }

  // Fetch the other age photos once the page has loaded, so switching tabs never shows an empty frame.
  if (photo) {
    window.addEventListener('load', () => {
      Object.values(lifecyclePersonas).forEach((content) => {
        if (content.photo) new Image().src = content.photo;
      });
    });
  }
});

// One-line headings: on screens 600px and wider, a heading that wraps first loses its max-width,
// then shrinks (never below 62% of its size) until it fits one line. (Nov 2026)
(function () {
  var SEL = 'main h1, main h2, main h3, main h4, main .eyebrow, main .section-title';
  var SKIP = '.h2-hero, .h2-stage, .ph, .cc-stage, .wb-scene, table, .legal-doc, .team-advisors';
  function oneLine(e) {
    var cs = getComputedStyle(e), fs = parseFloat(cs.fontSize);
    var lh = parseFloat(cs.lineHeight); if (!lh) lh = fs * 1.25;
    var h = e.getBoundingClientRect().height - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    return h < lh * 1.5;
  }
  function fit() {
    var wide = window.innerWidth >= 600;
    document.querySelectorAll(SEL).forEach(function (e) {
      if (e.closest(SKIP) || !e.offsetParent) return;
      e.style.fontSize = ''; e.style.maxWidth = '';
      if (!wide || oneLine(e)) return;
      e.style.maxWidth = 'none';
      if (oneLine(e)) return;
      var base = parseFloat(getComputedStyle(e).fontSize), s = base;
      while (!oneLine(e) && s > base * 0.62) { s -= 0.5; e.style.fontSize = s + 'px'; }
      if (!oneLine(e)) e.style.fontSize = '';
    });
  }
  var t; function later() { clearTimeout(t); t = setTimeout(fit, 120); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fit); else fit();
  window.addEventListener('load', fit); window.addEventListener('resize', later);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})();

// Top section: care-circle carousel and age chips (Nov 2026)
(function(){var st=document.querySelector('[data-scenes]');if(st){var sc=st.querySelectorAll('.cc'),ds=st.querySelectorAll('.h2-dots button:not(.h2-pause)'),pb=st.querySelector('.h2-pause'),tb=document.querySelectorAll('.h2-tour-b'),i=0,t=null,hold=false;
function show(n){i=n;sc.forEach(function(s,k){s.classList.toggle('is-on',k===n)});ds.forEach(function(d,k){d.classList.toggle('is-on',k===n);d.setAttribute('aria-current',k===n?'true':'false')});tb.forEach(function(b,k){b.classList.toggle('is-on',k===n);b.setAttribute('aria-pressed',k===n?'true':'false')})}
function play(){if(t)return;t=setInterval(function(){if(!hold)show((i+1)%sc.length)},3000);if(pb){pb.classList.remove('is-paused');pb.setAttribute('aria-label','Pause slideshow')}}
function pause(){clearInterval(t);t=null;if(pb){pb.classList.add('is-paused');pb.setAttribute('aria-label','Play slideshow')}}
ds.forEach(function(d,k){d.addEventListener('click',function(){pause();show(k)})});
tb.forEach(function(b,k){b.addEventListener('click',function(){pause();show(k)})});
if(pb)pb.addEventListener('click',function(){t?pause():play()});
play();}
document.querySelectorAll('[data-goto-age]').forEach(function(a){a.addEventListener('click',function(){var b=document.querySelector('[data-lifecycle-tab="'+a.dataset.gotoAge+'"]');if(b)b.click();})});})();

// Watch their stories: rolling strip, pause, and a video dialog (Nov 2026)
(function(){var s=document.querySelector('.stories');if(!s)return;var d=s.querySelector('.st-modal'),v=d.querySelector('video'),mt=d.querySelector('.st-mt'),p=s.querySelector('.st-pause');
p.addEventListener('click',function(){var on=s.classList.toggle('is-paused');p.querySelector('b').textContent=on?'Play':'Pause';p.setAttribute('aria-label',on?'Play the rolling videos':'Pause the rolling videos');});
var tk=s.querySelector('.st-track'),sp=s.querySelector('.st-strip'),cs=s.querySelectorAll('.st-card'),tw=0;
function skip(dir){if(cs.length<2)return;var step=cs[1].offsetLeft-cs[0].offsetLeft,a=tk.getAnimations?tk.getAnimations()[0]:null;
if(!a||getComputedStyle(tk).animationName==='none'){sp.scrollBy({left:dir*step,behavior:'smooth'});return;}
var dur=a.effect.getComputedTiming().duration,per=dur*step/(tk.scrollWidth/2+10),n=Math.round(dur/per),from=a.currentTime%dur,k=((Math.round(from/per)+dir)%n+n)%n,to=k*per;
if(dir>0&&to<from)to+=dur;if(dir<0&&to>from)to-=dur;cancelAnimationFrame(tw);var t0=performance.now();
(function f(t){var q=Math.min(1,(t-t0)/350),e=1-Math.pow(1-q,3);a.currentTime=(((from+(to-from)*e)%dur)+dur)%dur;if(q<1)tw=requestAnimationFrame(f);})(t0);}
s.querySelector('.st-prev').addEventListener('click',function(){skip(-1);});s.querySelector('.st-next').addEventListener('click',function(){skip(1);});
s.querySelectorAll('.st-card').forEach(function(c){c.addEventListener('click',function(){mt.textContent=c.dataset.title;v.src=c.dataset.video;if(d.showModal)d.showModal();else d.setAttribute('open','');v.play().catch(function(){});});});
function close(){v.pause();v.removeAttribute('src');v.load();if(d.open)d.close();}
d.querySelector('.st-x').addEventListener('click',close);d.addEventListener('click',function(e){if(e.target===d)close();});d.addEventListener('close',function(){v.pause();});})();

// Before / after with Aurora Care: plays Not informed, then With Aurora Care, with pause and tabs (Dec 2026)
(function(){var v=document.querySelector('[data-vs3]');if(!v)return;
var tabs=v.querySelectorAll('.vs3-tab'),sc=v.querySelectorAll('.vs3-scene'),pb=v.querySelector('.vs3-pause'),bar=v.querySelector('.vs3-bar i'),
rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,dur=[4800,6000],i=0,t=null,paused=!!rm,hold=false,seen=false;
function bar0(){bar.style.transition='none';bar.style.width='0';}
function run(){clearTimeout(t);bar0();if(paused||hold||!seen)return;void bar.offsetWidth;bar.style.transition='width '+dur[i]+'ms linear';bar.style.width='100%';t=setTimeout(function(){show((i+1)%sc.length)},dur[i]);}
function show(k,focus){i=k;tabs.forEach(function(b,j){b.setAttribute('aria-selected',j===k?'true':'false');b.tabIndex=j===k?0:-1;});
sc.forEach(function(s,j){s.classList.toggle('is-on',j===k);s.classList.remove('play');});void sc[k].offsetWidth;sc[k].classList.add('play');if(focus)tabs[k].focus();run();}
function setPaused(p){paused=p;v.classList.toggle('is-paused',p);pb.setAttribute('aria-label',p?'Play animation':'Pause animation');run();}
tabs.forEach(function(b,k){b.addEventListener('click',function(){setPaused(true);show(k);});
b.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();setPaused(true);show((k+(e.key==='ArrowRight'?1:sc.length-1))%sc.length,true);}});});
pb.addEventListener('click',function(){setPaused(!paused);});
v.addEventListener('mouseenter',function(){hold=true;run();});v.addEventListener('mouseleave',function(){hold=false;run();});
v.addEventListener('focusin',function(){hold=true;run();});v.addEventListener('focusout',function(e){if(!v.contains(e.relatedTarget)){hold=false;run();}});
if(paused)v.classList.add('is-paused');
function start(){if(seen)return;seen=true;show(0);}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){start();io.disconnect();}});},{threshold:.35});io.observe(v);}else start();
})();
