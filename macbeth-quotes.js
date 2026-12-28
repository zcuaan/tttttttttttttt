(() => {
  const list = document.querySelector('#quote-list');
  if (!list || typeof quotes === 'undefined') return;
  const characterNames = new Map(characters.map(c => [c.id,c.title]));
  const themeNames = new Map(themes.map(t => [t.id,t.title]));
  const quoteById = new Map(quotes.map(q => [q.id,q]));
  const models = typeof macbethModelParagraphs === 'undefined' ? {} : macbethModelParagraphs;
  const relevant = {
    brave:['macbeth'], trust:['macbeth'], unsex:['lady'], flower:['macbeth'],
    man:['macbeth'], feel:['malcolm'], vault:['duncan'], darkness:['witches','macbeth'],
    fair:['macbeth'], water:['macbeth'], neptune:['lady'], sleep:['lady'],
    fears:['banquo'], scorpions:['lady','banquo'], 'blood-blood':['banquo'],
    'apparition-line':['macbeth','witches'], wren:['macduff','son'], bleed:['malcolm'],
    spot:['doctor','gentlewoman'], shadow:['lady'], butcher:['macbeth','lady'],
    cannons:['macbeth','banquo','duncan'], 'milk-kindness':['macbeth'],
    'boneless-gums':['macbeth'], 'dagger-vision':['duncan'], 'amen-throat':['lady','duncan'],
    'mousing-owl':['ross','duncan'], 'rugged-looks':['macbeth'], 'cabined-cribbed':['fleance','banquo'],
    'fled-worm':['banquo','fleance'], 'banquet-look':['lady','banquo'], 'fatal-end':['witches','macbeth'],
    'untie-winds':['witches'], 'double-sure':['macduff','apparition','witches'],
    'family-slaughtered':['macduff','lady-macduff','son','macbeth'], 'grief-anger':['macduff'],
    'mind-heart':['witches','malcolm'], 'poor-player':['lady'], 'voice-sword':['macbeth']
  };
  const characterIds = q => [...new Set([q.speaker,...(relevant[q.id]||[]),...characters.filter(c=>c.evidence?.includes(q.id)).map(c=>c.id)])];
  const speaker = q => q.speakerName || characterNames.get(q.speaker) || q.speaker;
  const tags = q => q.tags.map(t => themeNames.get(t)||t);
  const sceneLabel = q => {
    if (q.id === 'butcher') return 'Act 5, final scene';
    const [act, scene] = q.scene.split('.');
    return 'Act ' + act + ', scene ' + scene;
  };
  const quoteMeta = q => [speaker(q), sceneLabel(q), ...tags(q)].join(' · ');
  const normalize = text => String(text).toLowerCase().normalize('NFKC').replace(/[’‘']/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const aliases = {gender:'gender masculinity manhood femininity',prophecy:'witches supernatural prophecy fate free will',control:'control power',ambition:'power ambition',fear:'fear insecurity anxiety',blood:'blood symbols imagery',deception:'deception appearance reality evil',violence:'violence disorder horror',kingship:'kingship power tyranny king',loyalty:'loyalty betrayal treachery',sympathy:'pity sympathy',death:'death loss grief'};
  const search = document.querySelector('#quote-search');
  const character = document.querySelector('#quote-character');
  const theme = document.querySelector('#quote-theme');
  const count = document.querySelector('#quote-result-count');
  const review = document.querySelector('#active-recall');
  const bankTab = document.querySelector('#quote-bank-tab');
  const revisionTab = document.querySelector('#quote-revision-tab');
  const viewTabs = [bankTab, revisionTab];
  const savedCount = document.querySelector('#quote-saved-count');
  const shortlist = document.querySelector('#quote-shortlist');
  const shortlistList = document.querySelector('#quote-shortlist-list');
  const shortlistCount = document.querySelector('#quote-shortlist-count');
  const revisionEmpty = document.querySelector('#quote-revision-empty');
  const dialog = document.querySelector('#quote-dialog');
  const detail = document.querySelector('#quote-dialog-content');
  const storeKey = 'target-tuition-macbeth-saved-quotes-v1';
  let revisionAnalysisOrigin;
  function readSaved(fallback = new Set()) {
    try {
      const value = JSON.parse(localStorage.getItem(storeKey) || '[]');
      return new Set(Array.isArray(value) ? value.filter(id => quoteById.has(id)) : []);
    } catch {
      return fallback;
    }
  }
  let saved = readSaved();
  const create = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className=className;
    if (text !== undefined) node.textContent=text;
    return node;
  };
  const button = (text, className, onClick) => {
    const b=create('button',className,text); b.type='button';
    if(onClick)b.addEventListener('click',onClick);
    return b;
  };
  const addOptions = (select, items) => items.forEach(([id,title])=>{
    const option=create('option','',title);option.value=id;select.append(option);
  });
  const usedChars = new Set(quotes.flatMap(characterIds));
  const usedThemes = new Set(quotes.flatMap(q=>q.tags));
  addOptions(character,[...characterNames].filter(([id])=>usedChars.has(id)).sort((a,b)=>a[1].localeCompare(b[1])));
  addOptions(theme,[...themeNames].filter(([id])=>usedThemes.has(id)).sort((a,b)=>a[1].localeCompare(b[1])));
  const ordered = [...quotes].sort((a,b)=> {
    const [aa,as]=a.scene.split('.').map(Number),[ba,bs]=b.scene.split('.').map(Number);
    return aa-ba||as-bs;
  });
  const revisionTarget = 4;
  const revisionCharacters = ['macbeth', 'lady', 'banquo', 'witches', 'macduff', 'duncan', 'malcolm'];
  const revisionTopics = [
    ...addRevisionTopics('#quote-revision-characters', revisionCharacters, characterNames, character,
      (quote, id) => characterIds(quote).includes(id)),
    ...addRevisionTopics('#quote-revision-themes', [...usedThemes].sort((a, b) => themeNames.get(a).localeCompare(themeNames.get(b))), themeNames, theme,
      (quote, id) => quote.tags.includes(id)),
  ];

  function selectQuoteView(selected, { focus = false, updateHash = false } = {}) {
    for (const tab of viewTabs) {
      const active = tab === selected;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
    }
    if (updateHash) {
      const hash = selected === revisionTab ? '#revision-quotes' : '#quote-analysis';
      if (location.hash !== hash) history.replaceState(null, '', hash);
    }
    if (focus) selected.focus();
  }

  function selectQuoteViewFromHash() {
    const hash = location.hash;
    if (hash === '#revision-quotes' || hash === '#active-recall') selectQuoteView(revisionTab);
    if (hash === '#quotes' || hash === '#quote-analysis') selectQuoteView(bankTab);
  }

  function findTopicQuotes(filter, id) {
    search.value = '';
    character.value = '';
    theme.value = '';
    filter.value = id;
    selectQuoteView(bankTab, { updateHash: true });
    render();
    filter.focus();
  }

  function addRevisionTopics(selector, ids, names, filter, matches) {
    const group = document.querySelector(selector);
    return ids.map(id => {
      const candidates = ordered.filter(quote => matches(quote, id));
      const target = Math.min(revisionTarget, candidates.length);
      const row = create('details', 'quote-revision-details');
      const summary = create('summary');
      const progress = create('span', 'quote-revision-count');
      const evidence = create('ul', 'quote-revision-evidence');
      const guidance = create('p', 'quote-revision-guidance');
      const find = button('Find quotes', 'quote-revision-action', () => findTopicQuotes(filter, id));
      find.setAttribute('aria-label', 'Find quotes for ' + names.get(id));
      const actions = create('div', 'quote-revision-topic-actions');
      summary.append(create('span', '', names.get(id)), progress);
      actions.append(guidance, find);
      row.append(summary, evidence, actions);
      group.append(row);
      return { candidates, target, progress, evidence, guidance, find };
    });
  }

  function renderEvidence(list, entries) {
    const items = entries.map(quote => {
      const item = create('li', 'quote-revision-quote');
      const copy = create('div');
      copy.append(
        create('p', 'quote-revision-text', '“' + quote.title + '”'),
        create('p', 'quote-revision-meta', speaker(quote) + ' · ' + sceneLabel(quote)),
        create('p', 'quote-revision-tags', tags(quote).join(' · ')),
      );
      const analysis = button('Analysis', 'quote-revision-action', () => {
        revisionAnalysisOrigin = { trigger: analysis, section: list.closest('details') };
        openAnalysis(quote);
      });
      analysis.dataset.analysisQuote = quote.id;
      analysis.setAttribute('aria-label', 'Analysis of ' + quote.title);
      item.append(copy, analysis);
      return item;
    });
    list.replaceChildren(...items);
    list.hidden = !items.length;
  }

  function updateRevision() {
    const deck = ordered.filter(quote => saved.has(quote.id));
    savedCount.textContent = deck.length ? ' (' + deck.length + ')' : '';
    shortlistCount.textContent = String(deck.length);
    shortlist.hidden = !deck.length;
    review.disabled = !deck.length;
    revisionEmpty.hidden = Boolean(deck.length);
    renderEvidence(shortlistList, deck);

    for (const topic of revisionTopics) {
      const chosen = topic.candidates.filter(quote => saved.has(quote.id));
      const scenes = new Set(chosen.map(quote => quote.scene));
      const meetsTarget = chosen.length >= topic.target;
      const hasOtherScene = topic.candidates.some(quote => !scenes.has(quote.scene));
      topic.progress.textContent = chosen.length > topic.target
        ? chosen.length + ' saved'
        : chosen.length + '/' + topic.target + ' saved';
      topic.progress.classList.toggle('met-target', meetsTarget);
      topic.find.hidden = chosen.length === topic.candidates.length;
      if (!chosen.length) {
        topic.guidance.textContent = 'Start by saving evidence for this topic.';
      } else {
        const sceneCount = 'Evidence from ' + scenes.size + (scenes.size === 1 ? ' scene.' : ' scenes.');
        const nextStep = scenes.size < 3 && hasOtherScene ? ' Try a quote from another scene.' : '';
        topic.guidance.textContent = sceneCount + nextStep;
      }
      renderEvidence(topic.evidence, chosen);
    }
  }

  function updateSavedUI() {
    list.querySelectorAll('.quote-bookmark').forEach(b=>{
      const selected=saved.has(b.dataset.quote);
      b.setAttribute('aria-pressed',String(selected));
      b.setAttribute('aria-label', (selected?'Remove saved quotation: ':'Save quotation: ')+quoteById.get(b.dataset.quote).title);
      b.title=selected?'Remove from saved quotations':'Save for active recall';
    });
  }
  function toggleSave(q) {
    if (saved.has(q.id)) saved.delete(q.id); else saved.add(q.id);
    try{localStorage.setItem(storeKey,JSON.stringify([...saved]));}catch{}
    updateSavedUI();
    updateRevision();
  }
  function analysisPoints(q,parent) {
    for(const [heading,notes] of q.analysisPoints||[]){
      const section=create('section','analysis-point');
      section.append(create('h3','',heading));
      const ul=create('ul');
      notes.forEach(note=>ul.append(create('li','',note)));
      section.append(ul); parent.append(section);
    }
  }
  const flowerReadings = {
    5: {
      top: [
        ['look', 'Lady Macbeth gives an order', ['“Look like” → Macbeth must act friendly when Duncan arrives.']],
        ['flower', 'A harmless appearance', ['“Innocent flower” → Macbeth should look harmless so Duncan trusts him.']],
      ],
      bottom: [
        ['serpent', 'The danger underneath', ['“Serpent” → Macbeth welcomes Duncan while planning to kill him.']],
      ],
    },
    7: {
      top: [
        ['look', 'Paired imperatives', ['“Look” → how Macbeth must appear.', '“Be” → what Macbeth must become.', 'Lady Macbeth gives both orders. She takes charge.']],
        ['flower', 'Simile', ['“Innocent” → Macbeth looks like he has nothing to hide.', 'That makes his welcome easier for Duncan to trust.']],
      ],
      bottom: [
        ['but', 'Contrast', ['“But” turns from a harmless flower to a dangerous serpent.', 'It puts the friendly welcome and the threat side by side.']],
        ['under', 'Concealment', ['“Under’t” means “under it”.', 'The flower hides the serpent. Macbeth’s welcome hides the plot.']],
      ],
    },
    9: {
      top: [
        ['look', 'Paired imperatives', ['“Look like” → put on a performance of innocence.', '“Be” → become the threat behind that performance.']],
        ['like', 'Soft l sounds', ['The /l/ in “Look like” and “flower” can make the welcome sound inviting.', 'That false welcome helps lure Duncan in.']],
        ['flower', 'Simile and dramatic irony', ['“Innocent flower” → simile makes Macbeth seem harmless.', 'Later, Duncan arrives at Macbeth’s castle and calls its setting a “pleasant seat”.', 'Duncan feels safe. The audience knows about the murder plot → dramatic irony.']],
      ],
      bottom: [
        ['but', 'Plosive b sounds', ['The sharp /b/ in “But be” cuts through the softer /l/.', 'The sound shifts from an inviting welcome to a threat.']],
        ['serpent', 'Biblical imagery', ['The serpent may recall the snake that tempts Eve to eat the forbidden fruit in Genesis.', 'Lady Macbeth urges Macbeth to play the serpent while tempting him to kill Duncan.']],
        ['under', 'Hospitality as cover', ['“Under’t” → flower hides serpent. Welcome hides the murder plot.', 'Later, Macbeth weighs up killing Duncan. He knows that “as his host”, he should protect him.', 'Macbeth uses the trust Duncan puts in a host to hide the danger.']],
      ],
    },
  };
  const flowerTones = { look: 'command', like: 'soft', flower: 'flower', but: 'turn', serpent: 'serpent', under: 'hidden' };
  const svgNamespace = 'http://www.w3.org/2000/svg';
  let flashcardResize;
  const flashcardGrades = [5, 7, 9];
  const flashcardTones = ['command', 'flower', 'serpent'];

  function gradePicker(selectedGrade, selectGrade) {
    const picker = create('fieldset', 'quote-grade-picker');
    const choices = create('div', 'quote-grade-options');
    for (const grade of flashcardGrades) {
      const option = create('label', 'quote-grade-option');
      const radio = create('input');
      radio.type = 'radio';
      radio.name = 'macbeth-quote-grade';
      radio.value = grade;
      radio.checked = grade === selectedGrade;
      option.append(radio, create('span', '', 'Grade '+grade));
      choices.append(option);
    }
    picker.append(create('legend', '', 'Choose your level'), choices);
    picker.addEventListener('change', event => selectGrade(Number(event.target.value)));
    return picker;
  }

  function annotateQuote(reading, title, anchors) {
    const fragments = anchors.map(([words, ...notes], index) => ({
      words, notes, position: title.indexOf(words), key: 'part-'+index,
      tone: flashcardTones[index % flashcardTones.length],
    })).sort((a, b) => a.position-b.position);
    const tones = Object.fromEntries(fragments.map(fragment => [fragment.key, fragment.tone]));
    const readings = Object.fromEntries(flashcardGrades.map((grade, index) => {
      const entries = fragments.map(fragment => {
        const [heading, ...cues] = fragment.notes[index];
        return [fragment.key, heading, cues];
      });
      const split = Math.ceil(entries.length / 2);
      return [grade, { top: entries.slice(0, split), bottom: entries.slice(split) }];
    }));

    let line = create('div');
    reading.append(line);
    line.append('“');
    function appendText(value) {
      const parts = value.split(' / ');
      line.append(parts[0]);
      for (const next of parts.slice(1)) {
        line = create('div', '', next);
        reading.append(line);
      }
    }
    let offset = 0;
    for (const fragment of fragments) {
      appendText(title.slice(offset, fragment.position));
      const mark = create('mark', 'quote-tone-'+fragment.tone, fragment.words);
      mark.dataset.phrase = fragment.key;
      line.append(mark);
      offset = fragment.position+fragment.words.length;
    }
    appendText(title.slice(offset));
    line.append('”');
    return { readings, tones };
  }

  function printFlashcard(card) {
    const sheet = create('article', 'quote-print-sheet');
    const copy = card.cloneNode(true);
    copy.querySelector('.quote-flashcard-leaders').remove();
    for (const node of copy.querySelectorAll('[id], [aria-describedby]')) {
      node.removeAttribute('id');
      node.removeAttribute('aria-describedby');
    }
    sheet.append(create('h1', '', 'Quote analysis · Grade '+card.dataset.grade), copy);
    document.querySelector('.quote-print-sheet')?.remove();
    document.body.append(sheet);
    window.addEventListener('afterprint', () => sheet.remove(), { once: true });
    window.print();
  }

  function gradedAnalysis(q, meta, flashcardData) {
    const card = create('figure', 'quote-flashcard');
    const diagram = create('div', 'quote-flashcard-diagram');
    const reading = create('blockquote', 'quote-flashcard-reading');
    let readings = flowerReadings;
    let tones = flowerTones;
    if (flashcardData) {
      ({ readings, tones } = annotateQuote(reading, q.title, flashcardData.anchors));
      reading.classList.toggle('is-long', q.title.length > 54);
    } else {
      reading.innerHTML =
        '<div>“<mark class="quote-tone-command" data-phrase="look"><span class="quote-sound quote-tone-soft">l</span>ook <span class="quote-sound quote-tone-soft" data-phrase="like">l</span>ike</mark> th’ <mark class="quote-tone-flower" data-phrase="flower">innocent f<span class="quote-sound quote-tone-soft">l</span>ower</mark>,</div>' +
        '<div><mark class="quote-tone-turn" data-phrase="but"><span class="quote-sound quote-tone-turn">B</span>ut <span class="quote-sound quote-tone-turn">b</span>e</mark> the <mark class="quote-tone-serpent" data-phrase="serpent">serpent</mark> <mark class="quote-tone-hidden" data-phrase="under">under’t</mark>”</div>';
    }
    const leaders = document.createElementNS(svgNamespace, 'svg');
    leaders.setAttribute('class', 'quote-flashcard-leaders');
    leaders.setAttribute('aria-hidden', 'true');
    const top = create('div', 'quote-flashcard-notes quote-flashcard-top');
    const bottom = create('div', 'quote-flashcard-notes quote-flashcard-bottom');
    diagram.append(leaders, reading, top, bottom);
    const context = create('p', 'quote-flashcard-context', flashcardData?.context ??
      'Before King Duncan arrives, Lady Macbeth tells Macbeth to welcome him while hiding her plan to have him killed.');
    card.append(context, diagram, create('figcaption', 'quote-flashcard-source', meta));

    let connections = [];
    function alignLeaders() {
      const bounds = diagram.getBoundingClientRect();
      if (!bounds.width) return;
      const quote = reading.getBoundingClientRect();
      for (const { phrase, note, path, side } of connections) {
        const word = phrase.getBoundingClientRect();
        const callout = note.getBoundingClientRect();
        const above = side === 'top';
        const wordX = word.left + word.width / 2 - bounds.left;
        const noteX = callout.left + callout.width / 2 - bounds.left;
        const wordY = (above ? quote.top - 5 : quote.bottom + 5) - bounds.top;
        const noteY = (above ? callout.bottom + 6 : callout.top - 6) - bounds.top;
        const bendY = (wordY + noteY) / 2;
        path.setAttribute('d', 'M '+wordX+' '+wordY+' V '+bendY+' H '+noteX+' V '+noteY);
      }
    }

    function selectGrade(grade) {
      card.dataset.grade = grade;
      connections = [];
      leaders.replaceChildren();
      for (const phrase of reading.querySelectorAll('[data-phrase]')) {
        phrase.classList.remove('is-highlighted');
        phrase.removeAttribute('aria-describedby');
      }
      for (const [side, entries] of Object.entries(readings[grade])) {
        const row = side === 'top' ? top : bottom;
        row.replaceChildren();
        row.style.setProperty('--notes-per-row', entries.length);
        for (const [word, title, cues] of entries) {
          const phrase = reading.querySelector('[data-phrase="'+word+'"]');
          const tone = 'quote-tone-'+tones[word];
          const note = create('div', 'quote-flashcard-note '+tone);
          note.id = 'flower-analysis-'+word;
          const bullets = create('ul');
          for (const cue of cues) bullets.append(create('li', '', cue));
          note.append(create('h3', '', title), bullets);
          row.append(note);
          phrase.setAttribute('aria-describedby', note.id);
          if (phrase.matches('mark')) phrase.classList.add('is-highlighted');

          const path = document.createElementNS(svgNamespace, 'path');
          path.setAttribute('class', tone);
          leaders.append(path);
          connections.push({ phrase, note, path, side });
        }
      }
      alignLeaders();
    }

    const toolbar = create('div', 'quote-grade-toolbar');
    const picker = gradePicker(5, selectGrade);
    toolbar.append(picker, button('Print', 'quote-secondary', () => printFlashcard(card)));
    selectGrade(5);
    flashcardResize?.disconnect();
    flashcardResize = new ResizeObserver(alignLeaders);
    flashcardResize.observe(diagram);
    detail.append(toolbar, card);
    return card;
  }

  function dialogIntro(kind,title,meta){
    dialog.classList.remove('quote-dialog-graded', 'quote-dialog-model');
    detail.replaceChildren();
    detail.append(create('p','quote-dialog-kind',kind),create('h2','',title),create('p','quote-dialog-meta',meta));
  }
  function openDialog(){
    if(!dialog.open)dialog.showModal();
  }
  function openAnalysis(q) {
    const meta = quoteMeta(q);
    const flashcardData = typeof macbethFlashcards === 'undefined' ? undefined : macbethFlashcards[q.id];
    let card;
    if (q.id === 'flower' || flashcardData) {
      dialog.classList.remove('quote-dialog-model');
      dialog.classList.add('quote-dialog-graded');
      detail.replaceChildren(create('p', 'quote-dialog-kind', 'Quote analysis'));
      card = gradedAnalysis(q, meta, flashcardData);
    } else {
      dialogIntro('Quote analysis','“'+q.title+'”',meta);
      analysisPoints(q,detail);
    }
    const actions=create('div','quote-dialog-actions');
    const saveButton=button(saved.has(q.id)?'Remove from saved':'Save for active recall','quote-secondary',()=>{
      toggleSave(q);saveButton.textContent=saved.has(q.id)?'Remove from saved':'Save for active recall';
    });
    actions.append(saveButton);
    if (models[q.id] || q.paragraph) {
      actions.append(button('See model paragraph', 'quote-secondary quote-model-button', () =>
        openParagraph(q, Number(card?.dataset.grade ?? 5))));
    }
    detail.append(actions);
    openDialog();
    dialog.scrollTop = 0;
  }
  function openParagraph(q, initialGrade = 5) {
    const model = models[q.id];
    if (!model && !q.paragraph) return;
    const wasOpen = dialog.open;
    flashcardResize?.disconnect();
    dialogIntro('Model paragraph','“'+q.title.replaceAll(' / ', '\n')+'”',quoteMeta(q));
    dialog.classList.add('quote-dialog-model');
    let gradeControl;
    if (model) {
      const question = create('div', 'quote-model-question');
      question.append(create('h3', '', 'Practice question'), create('p', '', model.question));
      const answer = create('div', 'quote-model-answer');
      answer.setAttribute('role', 'region');
      const paragraph = create('p');
      answer.append(paragraph);
      function selectGrade(grade) {
        answer.setAttribute('aria-label', 'Grade '+grade+' model paragraph');
        paragraph.textContent = model.paragraphs[grade];
      }
      const picker = gradePicker(initialGrade, selectGrade);
      gradeControl = picker.querySelector('input:checked');
      selectGrade(initialGrade);
      detail.append(question, picker, answer);
    } else {
      detail.append(create('p','recall-prompt',q.paragraph));
    }
    openDialog();
    dialog.scrollTop = 0;
    if (wasOpen) (gradeControl ?? dialog.querySelector('#quote-dialog-close')).focus();
  }
  function render(){
    const tokens=normalize(search.value).split(' ').filter(Boolean);
    const rows=ordered.filter(q=>{
      if(character.value&&!characterIds(q).includes(character.value))return false;
      if(theme.value&&!q.tags.includes(theme.value))return false;
      const haystack=normalize([q.title,q.searchText,speaker(q),...characterIds(q).map(id=>characterNames.get(id)),...tags(q),...q.tags.map(id=>aliases[id]||'')].join(' '));
      return tokens.every(token=>haystack.includes(token));
    });
    count.textContent=rows.length+' of '+quotes.length+' quotations';
    list.replaceChildren();
    if(!rows.length){list.append(create('p','quote-empty','No quotations match. Try another search or clear a filter.'));return;}
    for(const q of rows){
      const article=create('article','quote-row'),heading=create('div','quote-row-head');
      heading.append(create('h3','','“'+q.title+'”'),create('p','quote-speaker',speaker(q)),create('p','quote-themes',tags(q).join(' · ')));
      const save=button('','quote-bookmark',()=>toggleSave(q));save.dataset.quote=q.id;
      const shape=create('span','bookmark-shape');shape.setAttribute('aria-hidden','true');save.append(shape);
      const actions=create('div','quote-actions');
      if(q.videoUrl){
        const video=create('a','','Video');video.href=q.videoUrl;actions.append(video);
      }else{const video=button('Video','');video.disabled=true;video.title='Video in development';actions.append(video);}
      actions.append(button('Analysis','analysis-button',()=>openAnalysis(q)));
      const paragraph=button('Model paragraph','quote-model-button',()=>openParagraph(q));
      paragraph.disabled = !models[q.id] && !q.paragraph;
      if (paragraph.disabled) paragraph.title = 'Model paragraph in development';
      actions.append(paragraph);
      article.append(heading,save,actions);list.append(article);
    }
    updateSavedUI();
  }
  function reviewSaved(){
    const deck=ordered.filter(q=>saved.has(q.id));
    if(!deck.length){
      dialogIntro('Active recall','No saved quotations yet','Save quotations using the bookmark beside each row.');
      openDialog(); return;
    }
    let index=0;
    function show(){
      const q=deck[index];
      dialogIntro('Active recall · '+(index+1)+' of '+deck.length,'Recall the quotation',quoteMeta(q));
      const prompt = create('p', 'recall-prompt', q.recallPrompt);
      prompt.id = 'quote-recall-prompt';
      detail.append(prompt);

      const answer = create('div', '');
      answer.hidden = true;
      const heading = create('h2', 'quote-recall-answer', '“' + q.title.replaceAll(' / ', '\n') + '”');
      heading.tabIndex = -1;
      answer.append(heading);
      analysisPoints(q, answer);
      detail.append(answer);

      const controls = create('div', 'quote-dialog-actions');
      const reveal = button('Reveal quotation & analysis', 'primary-button', () => {
        answer.hidden = false;
        reveal.hidden = true;
        next.hidden = false;
        heading.focus();
      });
      reveal.setAttribute('aria-describedby', prompt.id);
      const next = button(index === deck.length - 1 ? 'Finish' : 'Next quotation', 'primary-button', () => {
        index++;
        if (index === deck.length) {
          dialog.close();
          return;
        }
        show().focus();
      });
      next.hidden = true;
      controls.append(reveal, next);
      detail.append(controls);
      return reveal;
    }

    const reveal = show();
    openDialog();
    reveal.focus();
  }
  search.addEventListener('input',render);
  character.addEventListener('change',render);
  theme.addEventListener('change',render);
  for (const tab of viewTabs) {
    tab.addEventListener('click', () => selectQuoteView(tab, { updateHash: true }));
    tab.addEventListener('keydown', event => {
      const destinations = {
        ArrowLeft: tab === bankTab ? revisionTab : bankTab,
        ArrowRight: tab === bankTab ? revisionTab : bankTab,
        Home: bankTab,
        End: revisionTab,
      };
      const next = destinations[event.key];
      if (!next) return;
      event.preventDefault();
      selectQuoteView(next, { focus: true, updateHash: true });
    });
  }
  review.addEventListener('click',reviewSaved);
  document.querySelector('#quote-dialog-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    flashcardResize?.disconnect();
    const origin = revisionAnalysisOrigin;
    revisionAnalysisOrigin = undefined;
    if (!origin || origin.trigger.isConnected) return;
    const { trigger, section } = origin;
    const replacement = section.querySelector('[data-analysis-quote="' + trigger.dataset.analysisQuote + '"]');
    const fallback = section.hidden ? revisionTab : section.querySelector('summary');
    (replacement ?? fallback)?.focus({ preventScroll: true });
  });
  function refreshSaved() {
    saved = readSaved(saved);
    updateSavedUI();
    updateRevision();
  }
  addEventListener('storage', event => {
    if (event.key === storeKey || event.key === null) refreshSaved();
  });
  addEventListener('pageshow', event => {
    if (event.persisted) refreshSaved();
  });
  addEventListener('hashchange', selectQuoteViewFromHash);
  selectQuoteViewFromHash();
  render();
  updateRevision();
})();
