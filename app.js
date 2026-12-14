const $=s=>document.querySelector(s);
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
