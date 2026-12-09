(async () => {
  const model = document.getElementById('libModel');
  const task = document.getElementById('libTask');
  const round = document.getElementById('libRound');
  const body = document.getElementById('promptBody');
  const meta = document.getElementById('promptMeta');
  const copy = document.getElementById('copyPrompt');
  const labels = {artificial_hivemind:'Artificial Hivemind',creative_math:'Creative Math',novelty_bench:'Novelty Bench',creativity_index:'Creativity Index'};
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(body.textContent);
      copy.textContent = 'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(body);
      const selected = window.getSelection();
      selected.removeAllRanges();
      selected.addRange(range);
      copy.textContent = 'Text selected';
    }
  });
  try {
    const response = await fetch('study-assets/ensembles.json');
    if (!response.ok) throw Error('Prompt file unavailable');
    const sets = await response.json();
    for (const name of Object.keys(sets)) model.add(new Option(name.split('/')[1],name));
    function display() {
      const p = sets[model.value][task.value][round.selectedIndex];
      body.textContent = p.system_prompt;
      meta.textContent = model.selectedOptions[0].text+' · '+labels[task.value]+' · Round '+p.search_round+' · '+p.instruction_id;
      copy.textContent='Copy prompt';
    }
    function setRounds() {
      round.replaceChildren();
      for (const p of sets[model.value][task.value]) round.add(new Option('Round '+p.search_round));
      display();
    }
    function setTasks() {
      const previous=task.value;
      task.replaceChildren();
      for (const key of Object.keys(sets[model.value])) task.add(new Option(labels[key],key));
      if (previous && sets[model.value][previous]) task.value=previous;
      setRounds();
    }
    model.onchange=setTasks;task.onchange=setRounds;round.onchange=display;
    setTasks();
  } catch {
    document.querySelector('.libraryInputs').hidden=true;
    meta.textContent+=' · Use the JSON download to browse the collection.';
  }
})();
