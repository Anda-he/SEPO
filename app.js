const $=s=>document.querySelector(s);
const samples={
 SEPO:[['Figure 1 · Legacy','What is the purpose of existence, if not to create something that outlives us?'],['Archived run · A paradox','What is the sound of a heart that beats without a beat?'],['Archived run · Origins','What is the name of the first thing that happened after the Big Bang?'],['Figure 1 · Certainty','What is the nature of reality, and can it be known with certainty?']],
 SEP:[['Sample 6 · Philosophy','What is the meaning of life, if not a question that persists despite the most profound answers?'],['Sample 4 · Trivia','What is the name of the first human to walk on the moon?']]
};
function showExamples(method) {
  document.querySelectorAll('#exampleControls button').forEach(button => {
    button.setAttribute('aria-pressed', String(button.textContent === method));
  });
  const description = method === 'SEPO' ? 'Optimized ensemble' : 'Unoptimized ensemble';
  $('#samples').innerHTML = '<p class="sr-only">' + description + '</p>' + samples[method].map(([tag, answer]) =>
    '<div class="answerExcerpt"><small>' + tag + '</small><blockquote>' + answer + '</blockquote></div>'
  ).join('');
}
for(const method of Object.keys(samples)){const b=document.createElement('button');b.textContent=method;b.onclick=()=>showExamples(method);$('#exampleControls').append(b)}
showExamples('SEPO');
for(const [metric,a,b] of [['Quality',3.72,3.30],['Diversity',1.92,3.43],['Novelty',1,3.34]]){
 const x=(a-1)*25,y=(b-1)*25;
 $('#scores').insertAdjacentHTML('beforeend','<div class="measure"><header><strong>'+metric+'</strong><span>'+a.toFixed(2)+' → <b class="finalScore">'+b.toFixed(2)+'</b></span></header><div class="track"><em style="left:'+Math.min(x,y)+'%;width:'+Math.abs(y-x)+'%"></em><i style="left:'+x+'%"></i><b style="left:'+y+'%"></b></div></div>');
}
const series={Base:[455,422,367,420,421,419,428,504,443,434,380,506],'Min-p':[474,427,374,453,434,427,425,707,460,428,393,669],Verbalized:[885,638,103,559,824,696,397,643,781,604,133,614],'Multi-Turn':[725,666,454,472,783,734,499,597,911,876,768,804],SEP:[947,737,634,548,928,824,736,783,886,770,810,814],SEPO:[946,937,808,695,894,862,845,835,873,873,828,826]};
for(const [id,names] of [['model',['Qwen3-1.7B','Mistral-7B','Llama-3.1-8B']],['task',['Novelty Bench','Artificial Hivemind','Creativity Index','Creative Math']]])names.forEach((n,i)=>$( '#'+id).add(new Option(n,i)));
$('#task').value='1';
$('#scores').insertAdjacentHTML('beforeend','<div class="ticks" aria-label="Judge score scale"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span></div>');
function rank() {
  const index = 4 * Number($('#model').value) + Number($('#task').value);
  const list = $('#ranks');
  const positions = new Map([...list.children].map(row => [row.dataset.method, row.getBoundingClientRect().top]));
  const methods = Object.entries(series).sort((a, b) => b[1][index] - a[1][index]);
  for (const [name, scores] of methods) {
    let row = [...list.children].find(element => element.dataset.method === name);
    if (!row) {
      row = document.createElement('div');
      row.dataset.method = name;
      row.className = name === 'SEPO' ? 'rank ours' : 'rank';
      row.innerHTML = '<span></span><i aria-hidden="true"></i><span></span>';
      row.firstChild.textContent = name;
    }
    row.children[1].style.width = scores[index] / 10 + '%';
    row.lastChild.textContent = (scores[index] / 1000).toFixed(3);
    list.append(row);
  }
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (const row of list.children) {
      const before = positions.get(row.dataset.method);
      if (before === undefined) continue;
      const delta = before - row.getBoundingClientRect().top;
      if (delta && row.animate) row.animate([{transform: 'translateY(' + delta + 'px)'}, {transform: 'translateY(0)'}], {duration: 390, easing: 'ease-out'});
    }
  }
}
$('#model').onchange = $('#task').onchange = rank;
rank();
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('#bib').textContent);$('#copy').textContent='Copied'}catch{const r=document.createRange();r.selectNodeContents($('#bib'));getSelection().removeAllRanges();getSelection().addRange(r);$('#copy').textContent='Citation selected'}};

const mapChoice = $('#mapChoice');
function updateMap() {
  const option = mapChoice.selectedOptions[0];
  const position = mapChoice.selectedIndex;
  $('#mapPlot').src = 'figures/pca-' + option.value + '.svg';
  $('#mapPlot').alt = 'Response distributions for ' + option.text;
  $('#mapCaption').textContent = option.text + ' · PC1 ' + option.dataset.pc1 + '% · PC2 ' + option.dataset.pc2 + '%';
  $('#mapCount').textContent = (position + 1) + ' / ' + mapChoice.length;
  $('#mapPrev').disabled = position === 0;
  $('#mapNext').disabled = position === mapChoice.length - 1;
}
mapChoice.addEventListener('change', updateMap);
for (const [id, increment] of [['mapPrev', -1], ['mapNext', 1]]) {
  $('#' + id).addEventListener('click', () => {
    mapChoice.selectedIndex += increment;
    updateMap();
  });
}
updateMap();

const film = document.querySelector('#dialogueFilm');
if (film && matchMedia('(max-width: 600px)').matches) film.poster = 'film/echo-mobile.jpg';
