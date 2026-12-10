// Content and native video controls remain available if enhancements cannot run.
(() => {
  const video = document.querySelector('#dialogueFilm');
  const cover = document.querySelector('.cinemaCover');
  const start = cover.querySelector('.startFilm');
  cover.hidden = false;
  video.controls = false;
  video.tabIndex = -1;
  // Keep the cover duration synchronized with the actual media, including mobile.
  const durationLabel=start.querySelector('.startLabel small');
  const updateDuration=()=>{
    if(!Number.isFinite(video.duration)||!durationLabel)return;
    const seconds=Math.round(video.duration);
    durationLabel.textContent=String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');
  };
  video.addEventListener('loadedmetadata',updateDuration);
  video.addEventListener('durationchange',updateDuration);
  updateDuration();

  function resetCover() {
    const returnFocus = document.activeElement === video;
    video.tabIndex = -1;
    video.controls = false;
    cover.hidden = false;
    cover.classList.remove('leaving');
    start.disabled = false;
    if (returnFocus) start.focus({preventScroll:true});
  }

  start.addEventListener('click', async () => {
    start.disabled = true;
    try {
      video.controls = true;
      video.tabIndex = 0;
      if (video.ended) video.currentTime = 0;
      await video.play();
      cover.classList.add('leaving');
      video.focus({preventScroll:true});
      setTimeout(() => { if (cover.classList.contains('leaving')) cover.hidden = true; }, 340);
    } catch {
      // Retain browser playback controls if the custom play attempt was rejected.
      cover.hidden = true;
      video.controls = true;
      start.disabled = false;
    }
  });
  video.addEventListener('ended', resetCover);

  if (!('IntersectionObserver' in window)) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const observers = [];
  function observe(elements, enter, margin = '0px 0px -3% 0px') {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        enter(entry.target);
      }
    }, {rootMargin: margin, threshold:0.03});
    observers.push(observer);
    elements.forEach(element => observer.observe(element));
  }

  if (reduced.matches) return;
  const fragments = document.querySelectorAll([
    '#overview .sectionMark','#overview h2','.criteriaLead','.criteriaBand>div','.objectiveKey',
    '.method .sectionMark','.method h2','.methodLead','.method .intro','.steps article','.original',
    '.algorithmPlate','.methodPair>div',
    '#results>.sectionMark','#results>h2','#results>.standfirst','.plotHead','.chartKey','.figureTail',
    '.explore','.resultsGrid>div','.transferFinding .sectionMark','.transferFinding h3',
    '.transferFinding article>p','.transferFinding .dataArt',
    '.findingSpread>.sectionMark','.findingLayout>div','.paperFindingPlate',
    '.answerSpread>.sectionMark','.answerSpread>h2','.answerSpread>p','.casePair>div',
    '.maps .sectionMark','.maps h2','.maps .intro','.mapGrid>*',
    'footer .sectionMark','footer h2','footer pre'
  ].join(','));
  fragments.forEach(element => {
    element.style.setProperty('--lag', (element.matches('.steps article,.mapGrid>*,.criteriaBand>div,.methodPair>div,.casePair>div') ? [...element.parentElement.children].indexOf(element) * 85 : 25) + 'ms');
    element.classList.add('revealWait');
  });
  observe(fragments, el => el.classList.add('entered'));
  const switches=document.querySelector('#results .switchSet');
  const plotHead=document.querySelector('#results .plotHead');
  if(switches&&plotHead){
    switches.classList.add('switchWait');
    observe([plotHead],()=>switches.classList.add('switchReady'));
  }

  const bars = document.querySelectorAll('.ratePlot,.dataArt');
  bars.forEach(el => el.classList.add('barWait'));
  observe(bars,el=>el.classList.add('barEntered'),'0px 0px -6% 0px');
  function finishAnchor() {
    const section = document.getElementById(location.hash.slice(1));
    if (section) section.querySelectorAll('.revealWait').forEach(el => el.classList.add('entered'));
  }
  window.addEventListener('hashchange', finishAnchor);
  finishAnchor();

  const ranking = document.querySelector('#ranks');
  ranking.classList.add('chartStart');
  [...ranking.children].forEach((row,index) => row.style.setProperty('--lag',(index * 50)+'ms'));
  observe([ranking], list => list.classList.add('chartIn'));
  observe(document.querySelectorAll('.track'), track => {
    if (reduced.matches || !track.animate) return;
    const base = track.querySelector('i').style.left;
    const endpoint = track.querySelector('b');
    const segment = track.querySelector('em');
    const ease = {duration:960,easing:'cubic-bezier(.2,.75,.2,1)'};
    endpoint.animate([{left:base},{left:endpoint.style.left}],ease);
    segment.style.transformOrigin = parseFloat(base)>parseFloat(endpoint.style.left) ? 'right center':'left center';
    segment.animate([{transform:'translateY(-50%) scaleX(0)'},{transform:'translateY(-50%) scaleX(1)'}],ease);
  });
  reduced.addEventListener('change', () => {
    if (!reduced.matches) return;
    observers.forEach(observer => observer.disconnect());
    fragments.forEach(element => element.classList.add('entered'));
    ranking.classList.add('chartIn');
    bars.forEach(el=>el.classList.add('barEntered'));
    if(switches)switches.classList.add('switchReady');
    document.querySelectorAll('.track *, .rank').forEach(el => el.getAnimations().forEach(animation => animation.cancel()));
  });
})();
