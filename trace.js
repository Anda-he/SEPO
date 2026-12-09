const traceSelect = document.getElementById('traceSet');
traceSelect.addEventListener('change', () => {
  const choice = traceSelect.selectedOptions[0];
  const url = 'study-assets/search_trace_' + choice.value + '.webp';
  const figureNumber = 8 + traceSelect.selectedIndex;
  const image = document.getElementById('traceImg');
  image.src = url;
  image.alt = 'Ten search rounds on ' + choice.text;
  document.getElementById('traceOpen').href = url;
  const source = document.getElementById('traceSource');
  source.href = 'https://arxiv.org/html/2611.34760v2#A4.F' + figureNumber;
  source.textContent = 'Figure ' + figureNumber;
});
