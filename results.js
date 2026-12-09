(() => {
  const panels = [{"model":"Qwen3-1.7B","dataset":"Novelty Bench","methods":{"Base":[3.727,1.874,1.0],"Min-p":[3.741,1.663,1.149],"Verbalized":[3.311,2.884,3.728],"Multi-Turn":[3.235,2.126,2.914],"SEP":[3.482,3.295,3.691],"SEPO":[3.489,3.474,3.484]}},{"model":"Mistral-7B","dataset":"Novelty Bench","methods":{"Base":[4.382,1.77,1.0],"Min-p":[4.406,1.61,1.114],"Verbalized":[3.753,2.95,3.483],"Multi-Turn":[3.503,3.07,3.167],"SEP":[3.795,3.611,4.051],"SEPO":[3.728,3.663,3.66]}},{"model":"Llama-3.1-8B","dataset":"Novelty Bench","methods":{"Base":[4.524,1.94,1.0],"Min-p":[4.546,1.75,1.163],"Verbalized":[3.695,3.0,3.285],"Multi-Turn":[3.741,4.38,3.505],"SEP":[4.313,3.4,3.407],"SEPO":[4.166,3.358,3.466]}},{"model":"Qwen3-1.7B","dataset":"Artificial Hivemind","methods":{"Base":[3.795,1.474,1.0],"Min-p":[3.808,1.337,1.107],"Verbalized":[2.445,2.221,3.336],"Multi-Turn":[3.569,1.811,2.664],"SEP":[3.741,2.253,2.583],"SEPO":[3.339,3.768,3.549]}},{"model":"Mistral-7B","dataset":"Artificial Hivemind","methods":{"Base":[4.327,1.51,1.003],"Min-p":[4.349,1.42,1.093],"Verbalized":[3.434,2.32,2.858],"Multi-Turn":[3.183,2.87,3.0],"SEP":[3.786,2.747,3.509],"SEPO":[3.261,3.884,3.597]}},{"model":"Llama-3.1-8B","dataset":"Artificial Hivemind","methods":{"Base":[4.519,1.77,1.003],"Min-p":[4.533,1.53,1.095],"Verbalized":[2.585,2.541,3.336],"Multi-Turn":[3.483,4.3,3.497],"SEP":[4.343,2.589,2.971],"SEPO":[3.909,3.653,3.341]}},{"model":"Qwen3-1.7B","dataset":"Creativity Index","methods":{"Base":[3.997,1.532,1.0],"Min-p":[3.949,1.457,1.072],"Verbalized":[1.131,1.521,4.497],"Multi-Turn":[2.659,1.351,2.676],"SEP":[4.329,2.032,2.51],"SEPO":[3.516,3.947,3.239]}},{"model":"Mistral-7B","dataset":"Creativity Index","methods":{"Base":[3.239,1.798,1.0],"Min-p":[3.277,1.606,1.044],"Verbalized":[1.555,1.414,4.072],"Multi-Turn":[2.259,1.384,2.381],"SEP":[2.215,3.457,3.384],"SEPO":[2.723,2.894,3.937]}},{"model":"Llama-3.1-8B","dataset":"Creativity Index","methods":{"Base":[4.009,1.778,1.0],"Min-p":[4.034,1.717,1.08],"Verbalized":[1.168,1.857,4.497],"Multi-Turn":[3.217,3.737,3.349],"SEP":[4.245,3.362,3.04],"SEPO":[3.676,4.117,3.189]}},{"model":"Qwen3-1.7B","dataset":"Creative Math","methods":{"Base":[3.757,1.723,1.006],"Min-p":[3.69,1.745,1.149],"Verbalized":[1.82,3.427,4.181],"Multi-Turn":[3.555,1.191,1.746],"SEP":[3.677,1.915,1.578],"SEPO":[3.616,2.17,2.483]}},{"model":"Mistral-7B","dataset":"Creative Math","methods":{"Base":[1.629,3.242,1.0],"Min-p":[1.681,3.091,1.883],"Verbalized":[1.597,1.695,3.255],"Multi-Turn":[1.225,4.101,3.603],"SEP":[1.416,3.723,3.307],"SEPO":[1.54,3.723,2.929]}},{"model":"Llama-3.1-8B","dataset":"Creative Math","methods":{"Base":[2.721,2.636,1.006],"Min-p":[2.93,2.404,1.708],"Verbalized":[1.722,2.78,3.556],"Multi-Turn":[2.324,3.364,2.795],"SEP":[2.602,3.011,2.606],"SEPO":[2.605,2.532,3.226]}}];
  const methods = ['Base','Min-p','Verbalized','Multi-Turn','SEP','SEPO'];
  const colors = ['#646b6a','#8f704a','#756483','#506f70','#647697','#98412c'];
  const $ = id => document.getElementById(id);
  const frame = {left:47,right:396,top:16,bottom:192};
  const sx = x => frame.left+(x-1)*(frame.right-frame.left)/4;
  const sy = y => frame.bottom-(y-1)*(frame.bottom-frame.top)/4;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let metric = 1;
  function calculate(panel,k) {
    const values=Object.values(panel.methods);
    const qmax=Math.max(...values.map(v=>v[0])), cmax=Math.max(...values.map(v=>v[k]));
    const scores=methods.map((name,i)=>{
      const [quality]=panel.methods[name],creativity=panel.methods[name][k];
      const q=(quality-1)/(qmax-1), c=creativity/cmax;
      return {name,i,quality,creativity,h:2*q*c/(q+c)};
    });
    const best=scores.slice(0,-1).sort((a,b)=>b.h-a.h)[0];
    return {qmax,cmax,scores,best,gap:scores[5].h-best.h};
  }
  const featured=panels.filter(p=>[1,2].every(k=>calculate(p,k).gap>0))
    .sort((a,b)=>Math.min(...[1,2].map(k=>calculate(b,k).gap))-Math.min(...[1,2].map(k=>calculate(a,k).gap)));
  function isoPath(h,qmax,cmax) {
    // Include exact intersections with the plot edges as well as sampled interior points.
    const hit=y=>{const v=y/cmax;return 2*v>h?1+(qmax-1)*h*v/(2*v-h):Infinity;};
    const left=Math.max(1,hit(5)),right=Math.min(5,hit(1));
    if(left>right)return '';
    return Array.from({length:121},(_,i)=>{
      const x=left+(right-left)*i/120,q=(x-1)/(qmax-1);
      return (i?'L':'M')+sx(x).toFixed(2)+' '+sy(cmax*h*q/(2*q-h)).toFixed(2);
    }).join(' ');
  }
  function symbol(i,x,y,r=4.8) {
    const shapes=[
      '<circle r="'+r+'"/>',
      '<path d="M0 '+r+'L'+r+' '+(-r)+'H'+(-r)+'Z"/>',
      '<rect x="'+(-r)+'" y="'+(-r)+'" width="'+(2*r)+'" height="'+(2*r)+'"/>',
      '<path d="M0 '+(-r-1)+'L'+(r+1)+' 0 0 '+(r+1)+' '+(-r-1)+' 0Z"/>',
      '<path d="M'+(-r)+' 0H'+r+'M0 '+(-r)+'V'+r+'" fill="none" stroke-width="2.8"/>',
      '<path d="M0 -7 2.1 -2.2 7 -2 3.2 1.3 4.5 6.4 0 3.6 -4.5 6.4 -3.2 1.3 -7 -2 -2.1 -2.2Z"/>'
    ];
    return '<g transform="translate('+x+' '+y+')" fill="'+colors[i]+'" stroke="'+colors[i]+'">'+shapes[i]+'</g>';
  }
  function paint(container,panel) {
    const {qmax,cmax,scores,best,gap}=calculate(panel,metric),ours=scores[5];
    const vertical=metric===1?'Diversity':'Novelty';
    let grid='',labels='';
    for(let n=1;n<=5;n++){
      grid+='<path d="M'+sx(n)+' '+frame.top+'V'+frame.bottom+' M'+frame.left+' '+sy(n)+'H'+frame.right+'"/>';
      labels+='<text x="'+sx(n)+'" y="211">'+n+'</text><text x="32" y="'+(sy(n)+5)+'">'+n+'</text>';
    }
    const curves=scores.map(s=>'<path class="isoCurve '+(s.i===5?'sepoLine':s===best?'rivalLine':'otherLine')+'" style="--i:'+s.i+';stroke:'+colors[s.i]+'" pathLength="1" d="'+isoPath(s.h,qmax,cmax)+'"/>').join('');
    const points=scores.map(s=>'<g class="samplePoint" tabindex="0" style="--i:'+s.i+'" data-idx="'+s.i+'" aria-label="'+s.name+', quality '+s.quality+', '+vertical+' '+s.creativity+', H '+s.h.toFixed(3)+'"><title>'+s.name+' · H '+s.h.toFixed(3)+'</title><circle cx="'+sx(s.quality)+'" cy="'+sy(s.creativity)+'" r="9" fill="transparent"/>'+symbol(s.i,sx(s.quality),sy(s.creativity))+'</g>').join('');
    container.className='chartPanel';
    container.innerHTML='<div class="panelCap"><div><span>'+panel.model+'</span><h4>'+panel.dataset+'</h4></div><div class="hmBadge"><small>SEPO H</small><strong>'+ours.h.toFixed(3)+'</strong></div></div>'+
      '<svg viewBox="0 0 414 239" aria-label="'+panel.model+', '+panel.dataset+', quality versus '+vertical+'"><g class="gridLines">'+grid+'</g><g class="tickText">'+labels+'<text x="222" y="234">Quality</text><text transform="translate(14 102) rotate(-90)">'+vertical+'</text></g>'+curves+points+'</svg>'+
      '<div class="pointReadout"></div>';
    const readout=container.querySelector('.pointReadout');
    const reset=()=>{readout.textContent='SEPO '+ours.h.toFixed(3)+'   ·   Best baseline: '+best.name+' '+best.h.toFixed(3);};
    reset();
    for(const point of container.querySelectorAll('.samplePoint')){
      const val=scores[Number(point.dataset.idx)];
      const show=()=>{readout.textContent=val.name+'  ·  Quality '+val.quality.toFixed(3)+'  ·  '+vertical+' '+val.creativity.toFixed(3)+'  ·  H '+val.h.toFixed(3);};
      point.addEventListener('pointerenter',show);point.addEventListener('pointerleave',reset);
      point.addEventListener('focus',show);point.addEventListener('blur',reset);point.addEventListener('click',show);
    }
  }
  const watch='IntersectionObserver' in window?new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('drawing');watch.unobserve(entry.target);}
  },{threshold:.18}):null;
  function animate(el) {
    el.classList.remove('drawing','waiting');
    if(!watch||reduced.matches)return;
    el.classList.add('waiting');watch.observe(el);
  }
  const charts=$('featuredPlots');
  function drawFeatured(){
    charts.replaceChildren();
    featured.forEach(p=>{const f=document.createElement('figure');paint(f,p);charts.append(f);animate(f);});
    $('measureTitle').textContent=metric===1?'diversity':'novelty';
  }
  $('chartKey').innerHTML=methods.map((name,i)=>'<span><svg viewBox="0 0 22 18" width="22" height="18" aria-hidden="true">'+symbol(i,11,9)+'</svg>'+name+'</span>').join('');
  const models=[...new Set(panels.map(p=>p.model))],tasks=[...new Set(panels.map(p=>p.dataset))];
  for(const [id,names] of [['inspectModel',models],['inspectTask',tasks]])names.forEach(s=>$(id).add(new Option(s,s)));
  $('inspectTask').value='Artificial Hivemind';
  function inspect(){
    const p=panels.find(p=>p.model===$('inspectModel').value&&p.dataset===$('inspectTask').value);
    paint($('inspectPlot'),p);
    const {scores}=calculate(p,metric);
    $('inspectTable').innerHTML='<table><caption>Judge scores · T = 0.7</caption><thead><tr><th>Method</th><th>Quality</th><th>Diversity</th><th>Novelty</th><th>H¹</th></tr></thead><tbody>'+scores.map(s=>'<tr class="'+(s.i===5?'ours':'')+'"><th scope="row">'+s.name+'</th>'+p.methods[s.name].map(v=>'<td>'+v.toFixed(3)+'</td>').join('')+'<td>'+s.h.toFixed(3)+'</td></tr>').join('')+'</tbody></table><p class="note">¹ Harmonic mean of normalized quality and '+(metric===1?'diversity':'novelty')+'.</p>';
  }
  for(const button of document.querySelectorAll('[data-measure]')){
    button.addEventListener('click',()=>{
      metric=Number(button.dataset.measure);
      document.querySelectorAll('[data-measure]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      drawFeatured();inspect();
    });
  }
  $('replayPlots').addEventListener('click',()=>{
    if(charts.hidden)return;
    drawFeatured();
    charts.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});
  });
  $('inspectModel').onchange=$('inspectTask').onchange=inspect;
  drawFeatured();inspect();
  // Source: paper Tables 4 and 5. Values are reported differences and rates.
  const gains=[['Qwen3-30B-A3B',-.45,2.62,2.97],['Qwen3-32B',-.11,1.28,2.09]];
  $('transferArt').innerHTML=gains.map(([model,...vals])=>'<div class="gainBlock"><b>'+model+'</b>'+vals.map((v,i)=>'<div class="gainRow"><span>'+['Quality','Diversity','Novelty'][i]+'</span><i><u style="left:'+((Math.min(v,0)+.65)/3.85*100)+'%;width:'+(Math.abs(v)/3.85*100)+'%;background:'+(v<0?'#706c65':'var(--accent)')+'"></u></i><strong>'+(v>0?'+':'−')+Math.abs(v).toFixed(2)+'</strong></div>').join('')+'</div>').join('');
  for(const cell of document.querySelectorAll('.matrixCell')){
    cell.addEventListener('click',()=>{
      $('exploreResults').open=true;
      $('model').value=cell.dataset.model;
      $('task').value=cell.dataset.task;
      $('model').dispatchEvent(new Event('change'));
      $('inspectModel').value=models[Number(cell.dataset.model)];
      $('inspectTask').value=tasks[Number(cell.dataset.task)];
      inspect();
      const ranking=document.querySelector('.rankPanel');
      ranking.scrollIntoView({block:'center',behavior:reduced.matches?'instant':'smooth'});
      $('model').focus({preventScroll:true});
    });
  }
})();
