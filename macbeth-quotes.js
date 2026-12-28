(() => {
  const list = document.querySelector('#quote-list');
  if (!list || typeof quotes === 'undefined') return;
  const characterNames = new Map(characters.map(c => [c.id,c.title]));
  const themeNames = new Map(themes.map(t => [t.id,t.title]));
  const quoteById = new Map(quotes.map(q => [q.id,q]));
  const relevant = {
    brave:['macbeth'], trust:['macbeth'], unsex:['lady'], flower:['macbeth'],
    man:['macbeth'], feel:['malcolm'], vault:['duncan'], darkness:['witches','macbeth'],
    fair:['macbeth'], water:['macbeth'], neptune:['lady'], sleep:['lady'],
    fears:['banquo'], scorpions:['lady','banquo'], 'blood-blood':['banquo'],
    'apparition-line':['macbeth','witches'], wren:['macduff','son'], bleed:['malcolm'],
    spot:['doctor','gentlewoman'], shadow:['lady'], butcher:['macbeth','lady']
  };
  const characterIds = q => [...new Set([q.speaker,...(relevant[q.id]||[]),...characters.filter(c=>c.evidence?.includes(q.id)).map(c=>c.id)])];
  const speaker = q => characterNames.get(q.speaker) || q.speaker;
  const tags = q => q.tags.map(t => themeNames.get(t)||t);
  const normalize = text => String(text).toLowerCase().normalize('NFKC').replace(/[’‘']/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const aliases = {gender:'gender masculinity manhood femininity',prophecy:'witches supernatural prophecy fate free will',control:'control power',ambition:'power ambition',fear:'fear insecurity anxiety',blood:'blood symbols imagery',deception:'deception appearance reality evil',violence:'violence disorder horror',kingship:'kingship power tyranny king',loyalty:'loyalty betrayal treachery',sympathy:'pity sympathy',death:'death loss grief'};
  const search = document.querySelector('#quote-search');
  const character = document.querySelector('#quote-character');
  const theme = document.querySelector('#quote-theme');
  const count = document.querySelector('#quote-result-count');
  const review = document.querySelector('#active-recall');
  const dialog = document.querySelector('#quote-dialog');
  const detail = document.querySelector('#quote-dialog-content');
  const storeKey = 'target-tuition-macbeth-saved-quotes-v1';
  let saved = new Set();
  try { const value = JSON.parse(localStorage.getItem(storeKey)||'[]'); if(Array.isArray(value)) saved = new Set(value.filter(id=>quoteById.has(id))); } catch {}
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
  function updateSavedUI() {
    review.textContent = saved.size ? 'Review saved ('+saved.size+')' : 'Review saved';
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
  function dialogIntro(kind,title,meta){
    detail.replaceChildren();
    detail.append(create('p','quote-dialog-kind',kind),create('h2','',title),create('p','quote-dialog-meta',meta));
  }
  function openDialog(){
    if(!dialog.open)dialog.showModal();
  }
  function openAnalysis(q) {
    dialogIntro('Quote analysis','“'+q.title+'”',speaker(q)+' · '+tags(q).join(' · '));
    analysisPoints(q,detail);
    const actions=create('div','quote-dialog-actions');
    const saveButton=button(saved.has(q.id)?'Remove from saved':'Save for active recall','quote-secondary',()=>{
      toggleSave(q);saveButton.textContent=saved.has(q.id)?'Remove from saved':'Save for active recall';
    });
    actions.append(saveButton);
    detail.append(actions);
    openDialog();
  }
  function openParagraph(q){
    if(!q.paragraph)return;
    dialogIntro('Model paragraph','“'+q.title+'”',speaker(q)+' · '+tags(q).join(' · '));
    detail.append(create('p','recall-prompt',q.paragraph));
    openDialog();
  }
  function render(){
    const tokens=normalize(search.value).split(' ').filter(Boolean);
    const rows=ordered.filter(q=>{
      if(character.value&&!characterIds(q).includes(character.value))return false;
      if(theme.value&&!q.tags.includes(theme.value))return false;
      const haystack=normalize([q.title,speaker(q),...characterIds(q).map(id=>characterNames.get(id)),...tags(q),...q.tags.map(id=>aliases[id]||'')].join(' '));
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
      const paragraph=button('Model paragraph','',()=>openParagraph(q));
      paragraph.disabled=!q.paragraph; if(!q.paragraph)paragraph.title='Model paragraph in development';actions.append(paragraph);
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
      dialogIntro('Active recall · '+(index+1)+' of '+deck.length,'Recall the quotation',speaker(q)+' · '+tags(q).join(' · '));
      const words=q.title.trim().split(/\s+/);
      const hint=words.slice(0,words.length>5?2:1).join(' ');
      detail.append(create('p','recall-prompt','“'+hint+' …”'));
      const answer=create('div','');answer.hidden=true;
      answer.append(create('h2','','“'+q.title+'”'));analysisPoints(q,answer);detail.append(answer);
      const controls=create('div','quote-dialog-actions');
      const reveal=button('Reveal quotation & analysis','primary-button',()=>{
        answer.hidden=false;reveal.hidden=true;next.hidden=false;
      });
      const next=button(index===deck.length-1?'Finish':'Next quotation','primary-button',()=>{
        index++;if(index>=deck.length){dialog.close();return;}show();
      }); next.hidden=true;
      controls.append(reveal,next);detail.append(controls);
    }
    show();openDialog();
  }
  search.addEventListener('input',render);
  character.addEventListener('change',render);
  theme.addEventListener('change',render);
  review.addEventListener('click',reviewSaved);
  document.querySelector('#quote-dialog-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  addEventListener("pageshow",()=>requestAnimationFrame(()=>{render();updateSavedUI();}));
  render();updateSavedUI();
})();
