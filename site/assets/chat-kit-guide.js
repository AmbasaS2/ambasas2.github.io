/** Isolated, fictional web practice. No SillyTavern connection or API traffic. */
function mountGuide(parent,korean=false,kind="menu",withPhrase=false){
  const t=(en,ko)=>korean?ko:en;
  const make=(tag,cls='',text='')=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=='')e.textContent=text;return e;};
  const button=(text,fn,cls='')=>{const e=make('button','ck-guide-button '+cls,text);e.type='button';e.addEventListener('click',fn);return e;};
  const note=txt=>make('p','ck-guide-note',txt);
  const row=(cls='ck-guide-actions')=>make('div',cls);
  const title=txt=>{const e=make('div','ck-guide-title',txt);e.setAttribute('role','heading');e.setAttribute('aria-level','4');return e;};
  const label=(txt,input)=>{const l=make('label','ck-guide-label',txt);l.append(input);return l;};
  const field=(value='',type='text')=>{const e=make('input','ck-guide-input');e.type=type;e.value=value;return e;};
  const area=(value='',n=3)=>{const e=make('textarea','ck-guide-input');e.rows=n;e.value=value;return e;};
  const check=(txt,checked,fn)=>{const l=make('label','ck-guide-check'),e=make('input');e.type='checkbox';e.checked=checked;if(fn)e.addEventListener('change',()=>fn(e.checked));l.append(e,make('span','',txt));return {label:l,input:e};};
  const sampleCount=4;
  const makeSnippet=()=>({source:'He paused. He smiled quietly.',translated:withPhrase?'그는 잠시 멈췄다. 그는 조용히 미소 지었다.':'',swipes:3,pairs:withPhrase?[{source:'He paused.',translation:'그는 잠시 멈췄다.'},{source:'He smiled quietly.',translation:'그는 조용히 미소 지었다.'}]:[]});
  const infoLabels={profile:t('Connection profile','연결 프로필'),model:t('Model','모델'),preset:t('Preset','프리셋'),historyTokens:'Chat History'};
  const itemLabels={undo:t('Undo edit','문장 수정 되돌리기'),copy:t('Copy original','원문 복사'),copyTranslation:t('Copy translation','번역문 복사'),swipes:t('Clean swipes','스와이프 청소'),jump:t('Jump to chat position','채팅 바로가기'),alias:t('Capture alias','이름 가리기'),connection:t('Connection settings','연결 설정'),reload:t('Refresh ST','ST 새로고침'),hide:t('Hide / unhide this message','이 메시지만 숨기기 / 해제'),rangeHide:t('Hide / unhide range','범위 숨기기 / 해제'),remove:t('Delete this message','이 메시지만 삭제'),truncate:t('Delete through latest','최신까지 삭제')};
  const defaults=()=>({contextMenu:true,mobileDoubleTap:true,selectionEdit:true,info:{profile:false,model:true,preset:true,historyTokens:true,labels:true},menu:Object.fromEntries(Object.keys(itemLabels).map(k=>[k,true]))});
  let editorSelection=null,selectionTimer=null;
  const tab=kind==='edit'?'edit':kind==='settings'?'settings':'menu', initialPage=['alias','connection'].includes(kind)?kind:'main';
  let settings=defaults(),selected=sampleCount-1,page=initialPage,hidden=Array(sampleCount).fill(false),snippet=makeSnippet(),aliasOn=false,aliasSource='',aliasReplacement='user',info={profile:'Story profile',model:'Example model',preset:'Story',historyTokens:'16,566t'},sampling={temperature:'0.8',top_p:'0.9',max_tokens:'1024'},samplePresets=[],statusText='',draft=null,confirmation=null;
  const root=make('section','ck-guide'),body=make('div','ck-guide-body'),status=make('p','ck-guide-status');
  status.setAttribute('role','status');status.setAttribute('aria-live','polite');
  parent.append(root);root.append(body,status);
  function statusSet(text){statusText=text;status.textContent=text;}
  const aliasNames=value=>[...new Set(String(value??'').split(/[,，]/u).map(s=>s.trim()).filter(Boolean))];
  function reset(){window.getSelection()?.removeAllRanges();settings=defaults();selected=sampleCount-1;page=initialPage;hidden=Array(sampleCount).fill(false);snippet=makeSnippet();aliasOn=false;aliasSource='';aliasReplacement='user';info={profile:'Story profile',model:'Example model',preset:'Story',historyTokens:'16,566t'};sampling={temperature:'0.8',top_p:'0.9',max_tokens:'1024'};samplePresets=[];draft=null;confirmation=null;statusSet('');draw();}
  function menuItem(txt,glyph,fn,{sub=false,tail='',disabled=false,danger=false}={}){
    const b=make('button','ck-guide-menu-item'+(danger?' danger':''));b.type='button';b.disabled=disabled;
    b.append(make('span','ck-guide-glyph',glyph),make('span','',txt));if(sub||tail)b.append(make('span','ck-guide-tail',sub?'›':tail));
    b.addEventListener('click',fn);return b;
  }
  function headBack(box,txt,view){const line=row('ck-guide-top');if(view!==initialPage)line.append(button('‹ '+t('Back','뒤로'),()=>{page=['model','preset','profile','sampling'].includes(view)?'connection':initialPage;draw();}));line.append(title(txt));box.append(line);}
  function divider(box){if(box.childElementCount&&!box.lastElementChild.classList.contains('ck-guide-line'))box.append(make('div','ck-guide-line'));}
  function submenu(id){confirmation=null;page=id;statusSet('');draw();}
  function closeDetail(){confirmation=null;page=initialPage;draw();}
  function confirmDialog(key,txt,fn,action){confirmation={key,txt,fn,action};page='confirm';statusSet('');draw();}
  function immediate(text){statusSet(text);if(page!==initialPage)closeDetail();}
  function copy(){immediate(t('Copies to the clipboard.','클립보드에 복사됩니다.'));}
  function hideRange(a,b,unhide){let count=0;for(let i=a;i<=b;i++)if(hidden[i]===unhide){hidden[i]=!unhide;count++;}statusSet(unhide?t(count+' message(s) will be unhidden.','메시지 '+count+'개의 숨김이 해제됩니다.'):t(count+' message(s) will be hidden.','메시지 '+count+'개가 숨겨집니다.'));page='main';draw();}
  function removeRange(a,b){const count=b-a+1;statusSet(t(count+' message(s) will be deleted.','메시지 '+count+'개가 삭제됩니다.'));}
  function jump(i){if(!Number.isInteger(i)||i<0||i>=sampleCount)return;selected=i;page='main';statusSet(t('Moves to message #'+i,'메시지 #'+i+'로 이동합니다.'));draw();}
  function mainMenu(box,preview=false){
    const keys=Object.keys(infoLabels).filter(k=>settings.info[k]);if(keys.length){
      const infoBox=make('div','ck-guide-menu-head');
      for(const k of keys){const line=make('div','ck-guide-info-row');if(settings.info.labels)line.append(make('span','',infoLabels[k]));line.append(make('span','',info[k]));infoBox.append(line);}box.append(infoBox);
    }
    const add=(k,glyph,fn,opts={})=>{if(!settings.menu[k])return;const el=menuItem(itemLabels[k],glyph,fn,opts);const destination=k==='rangeHide'?'visibility':k;const expanded=page===destination||(k==='connection'&&['model','preset','profile','sampling'].includes(page))||(page==='confirm'&&confirmation?.key===k);if(!preview&&(opts.sub||['swipes','reload','remove','truncate'].includes(k))){el.setAttribute('aria-expanded',String(expanded));if(expanded)el.classList.add('ck-guide-selected');}box.append(el);};
    add('undo','↶',()=>immediate(t('Restores the text before editing.','문장 수정 이전 상태로 되돌립니다.')));
    add('copy','⧉',copy);
    if(withPhrase)add('copyTranslation','⧉',copy);
    add('swipes','⌫',()=>confirmDialog('swipes',t('Keep the current swipe only?','현재 스와이프만 남기시겠습니까?'),()=>statusSet(t('Only the current swipe remains.','현재 스와이프만 남습니다.')),itemLabels.swipes));
    add('jump','↕',()=>submenu('jump'),{sub:true});add('alias','◉',()=>submenu('alias'),{sub:true});add('connection','⚙',()=>submenu('connection'),{sub:true});add('reload','↻',()=>confirmDialog('reload',t('Refresh SillyTavern?','ST를 새로고침하시겠습니까?'),()=>{aliasOn=false;statusSet(t('Refreshes SillyTavern.','ST가 새로고침됩니다.'));},itemLabels.reload));
    if(settings.menu.hide||settings.menu.rangeHide)divider(box);
    if(settings.menu.hide)box.append(menuItem(hidden[selected]?t('Unhide this message','이 메시지만 숨김 해제'):t('Hide this message','이 메시지만 숨기기'),'◉',()=>hideRange(selected,selected,hidden[selected])));
    add('rangeHide','◉',()=>submenu('visibility'),{sub:true});
    if(settings.menu.remove||settings.menu.truncate)divider(box);
    add('remove','×',()=>confirmDialog('remove',t('Delete 1 message?','메시지 1개를 삭제하시겠습니까?'),()=>removeRange(selected,selected),t('Delete','삭제')),{danger:true});
    add('truncate','✂',()=>confirmDialog('truncate',t('Delete '+(sampleCount-selected)+' message(s)?','메시지 '+(sampleCount-selected)+'개를 삭제하시겠습니까?'),()=>removeRange(selected,sampleCount-1),t('Delete','삭제')),{danger:true});
    if(box.lastElementChild?.classList.contains('ck-guide-line'))box.lastElementChild.remove();
    if(!box.childElementCount)box.append(note(t('All menu items are hidden.','표시할 메뉴 항목이 없습니다.')));
  }
  function popup(box,view=page){
    if(view==='main'){mainMenu(box);return;}
    if(view==='confirm'&&confirmation){const {txt,fn,action}=confirmation;box.append(title(txt));const actions=row();actions.append(button(t('Cancel','취소'),closeDetail),button(action,()=>{fn();closeDetail();},'danger'));box.append(actions);return;}
    if(view==='jump'){
      headBack(box,itemLabels.jump,view);[[t('First','처음'),0],[t('Middle','중간'),Math.floor((sampleCount-1)/2)],[t('Latest','최신'),sampleCount-1]].forEach(([txt,i])=>box.append(menuItem(txt,'↕',()=>jump(i))));
      const number=field(String(selected),'number');number.min='0';number.max=String(sampleCount-1);box.append(label(t('Message number','메시지 번호'),number),button(t('Go','이동'),()=>jump(Number(number.value))));return;
    }
    if(view==='alias'){
      headBack(box,itemLabels.alias,view);const from=field(aliasSource),to=field(aliasReplacement);from.placeholder=t('Name, full name','이름, 전체 이름');
      box.append(label(t('Names to hide (comma-separated)','대상 이름'),from),label(t('Display as','표시할 이름'),to));
      const actions=row();if(aliasOn)actions.append(button(t('Unmask','해제'),()=>{aliasOn=false;statusSet(t('Name masking is removed.','이름 가리기가 해제됩니다.'));draw();}));
      actions.append(button(t('Apply','적용'),()=>{const names=aliasNames(from.value);if(!names.length||!to.value.trim()){statusSet(t('Enter both the target and display names.','대상 이름과 표시할 이름을 입력하세요.'));return;}aliasSource=names.join(', ');aliasReplacement=to.value.trim();aliasOn=true;statusSet(aliasSource+' → '+aliasReplacement);draw();},'primary'));box.append(actions);return;
    }
    if(view==='visibility'){
      headBack(box,itemLabels.rangeHide,view);
      const ranges=[[0,selected,t('First through here','처음부터 여기까지')],[selected,sampleCount-1,t('Here through latest','여기부터 최신까지')]];
      for(const [a,b,txt] of ranges){for(const unhide of [false,true]){const count=hidden.slice(a,b+1).filter(v=>v===unhide).length;box.append(menuItem(txt+(unhide?t(' unhide',' 숨김 해제'):t(' hide',' 숨기기')),'◉',()=>hideRange(a,b,unhide),{tail:String(count),disabled:count===0}));}divider(box);}
      if(box.lastElementChild?.classList.contains('ck-guide-line'))box.lastElementChild.remove();return;
    }
    if(view==='connection'){
      headBack(box,itemLabels.connection,view);for(const k of ['model','preset','profile'])box.append(menuItem(infoLabels[k],'⚙',()=>submenu(k),{sub:true,tail:info[k]}),note(info[k]));
      box.append(menuItem(t('Sampling settings','샘플링 설정'),'≡',()=>submenu('sampling'),{sub:true}));return;
    }
    if(['model','preset','profile'].includes(view)){
      const k=view;headBack(box,infoLabels[k],view);
      const values=k==='model'?['Example model','Example small model']:k==='preset'?['Story','Concise']:['Story profile','Default profile'];
      for(const v of values)box.append(menuItem(v,v===info[k]?'✓':'○',()=>{info[k]=v;page='connection';statusSet(t('Example setting applied.','예시 설정을 적용했습니다.'));draw();}));
      return;
    }
    if(view==='sampling'){
      headBack(box,t('Sampling settings','샘플링 설정'),view);const inputs={};for(const [k,txt] of [['temperature','Temperature'],['top_p','Top P'],['max_tokens','Max tokens']]){const i=field(sampling[k],'number');i.step=k==='max_tokens'?'1':'0.1';inputs[k]=i;box.append(label(txt,i));}
      const values=()=>Object.fromEntries(Object.entries(inputs).map(([k,i])=>[k,i.value]));
      const n=field('');n.placeholder=t('Preset name','프리셋 이름');box.append(label(t('Save preset','프리셋 저장'),n));
      const action=row();action.append(button(t('Save','저장'),()=>{if(n.value.trim()){samplePresets.push({name:n.value.trim(),values:values()});draw();}}),button(t('Apply','적용'),()=>{sampling=values();page='connection';statusSet(t('Example sampling applied.','예시 샘플링을 적용했습니다.'));draw();},'primary'));box.append(action);
      for(const p of samplePresets)box.append(button(p.name,()=>{sampling={...p.values};draw();}));return;
    }
  }
  function menuDemo(){
    const layout=make('div','ck-guide-menu-layout');
    const base=make('div','ck-guide-popup ck-guide-menu-only ck-guide-menu-main'+(initialPage!=='main'?' ck-guide-menu-wide':''));
    popup(base,initialPage);layout.append(base);
    if(page!==initialPage){
      const detail=make('div','ck-guide-popup ck-guide-menu-only ck-guide-menu-wide ck-guide-menu-detail');
      popup(detail,page);layout.append(detail);
    }
    const actions=row('ck-guide-demo-reset');actions.append(button(t('Reset example','초기화'),reset));
    body.append(layout,actions);
  }
  function settingsDemo(){
    const split=make('div','ck-guide-split'),form=make('div','ck-guide-settings'),preview=make('div','ck-guide-popup');
    form.append(make('div','ck-guide-settings-title','Chat Kit'));
    const group=name=>{const g=make('section','ck-guide-settings-group');g.append(make('b','',name));form.append(g);return g;};
    const open=group(t('Open menu','메뉴 열기'));
    for(const [k,name] of [['contextMenu',t('Right-click menu','우클릭 메뉴')],['mobileDoubleTap',t('Mobile double tap','모바일 더블탭')]])open.append(check(name,settings[k],v=>{settings[k]=v;refreshPreview();}).label);
    const infoGroup=group(t('Chat information','채팅 정보 표시'));
    const infoGrid=make('div','ck-guide-setting-grid');for(const [k,name] of Object.entries(infoLabels))infoGrid.append(check(name,settings.info[k],v=>{settings.info[k]=v;refreshPreview();}).label);
    infoGroup.append(infoGrid,check(t('Show information labels','정보 제목 함께 표시'),settings.info.labels,v=>{settings.info.labels=v;refreshPreview();}).label);
    const menuGroup=group(t('Menu items','메뉴 항목 표시'));
    const menuGrid=make('div','ck-guide-setting-grid');for(const [k,name] of Object.entries(itemLabels)){if(k==='copyTranslation'&&!withPhrase)continue;menuGrid.append(check(name,settings.menu[k],v=>{settings.menu[k]=v;refreshPreview();}).label);}
    menuGroup.append(menuGrid);
    const editGroup=group(t('Passage editing','문장 편집'));
    editGroup.append(check(t('Selection edit button','드래그 수정 버튼'),settings.selectionEdit,v=>{settings.selectionEdit=v;refreshPreview();}).label);
    function refreshPreview(){preview.replaceChildren();const temp=make('div','ck-guide-meta',t('Live menu preview','메뉴 미리보기'));preview.append(temp);mainMenu(preview,true);for(const el of [...preview.querySelectorAll('button')]){const display=make('div',el.className);display.append(...el.childNodes);el.replaceWith(display);}const state=make('div','ck-guide-line');preview.append(state,note(settings.selectionEdit?t('Selection pencil: enabled','드래그 수정 버튼: 사용 중'):t('Selection pencil: disabled','드래그 수정 버튼: 사용 안 함')));}
    refreshPreview();split.append(form,preview);body.append(split,button(t('Reset example','초기화'),reset));
  }
  function editorDemo(){
    const msg=snippet,stage=make('div','ck-guide-stage ck-guide-snippet');
    const content=make('p','ck-guide-text',msg.source),translated=make('p','ck-guide-translation',msg.translated),buttons=row('ck-guide-select-actions'),editor=make('div','ck-guide-editor');
    editor.hidden=true;stage.append(content);if(withPhrase&&msg.translated)stage.append(translated);stage.append(buttons);
    const controls=row('ck-guide-demo-reset');controls.append(button(t('Reset example','초기화'),reset));
    body.append(stage,editor,controls);
    function uniqueOffset(text,part){
      if(!part)return -1;const i=text.indexOf(part);return i>=0&&i===text.lastIndexOf(part)?i:-1;
    }
    function getDraft(){
      const sel=window.getSelection();if(!sel||sel.isCollapsed||!sel.rangeCount)return null;const range=sel.getRangeAt(0);
      const isTranslation=withPhrase&&msg.translated&&range.startContainer===translated.firstChild&&range.endContainer===translated.firstChild;
      const isSource=range.startContainer===content.firstChild&&range.endContainer===content.firstChild;
      if(!isTranslation&&!isSource)return null;
      const text=isTranslation?msg.translated:msg.source;
      const raw=text.slice(range.startOffset,range.endOffset),selectedText=raw.trim();if(!selectedText)return null;
      const start=range.startOffset+raw.indexOf(selectedText),end=start+selectedText.length;
      // Only the two known example units (or their paired edits) can be mapped exactly.
      const pair=msg.pairs.find(p=>uniqueOffset(msg.source,p.source)>=0&&uniqueOffset(msg.translated,p.translation)>=0&&
        (isTranslation?p.translation===selectedText&&uniqueOffset(text,p.translation)===start:p.source===selectedText&&uniqueOffset(text,p.source)===start));
      if(pair){const sourceStart=uniqueOffset(msg.source,pair.source);return {start:sourceStart,end:sourceStart+pair.source.length,source:pair.source,paired:true,translation:pair.translation,pair};}
      if(isTranslation)return {manualTranslation:true,source:msg.source,translation:selectedText,translationStart:start,translationEnd:end,paired:false};
      return {start,end,source:selectedText,paired:false,translation:msg.translated};
    }
    function showButtons(d){
      buttons.replaceChildren();if(withPhrase){const aa=button('Aa',()=>{
        const options=row('ck-guide-actions ck-guide-aa-menu');
        if(buttons.querySelector('.ck-guide-aa-menu')){buttons.querySelector('.ck-guide-aa-menu').remove();return;}
        options.append(button(t('Save expression','표현 저장'),()=>{statusSet(t('Example expression saved.','예시 표현을 저장했습니다.'));closeEditor();}),button(t('Learn about expression','표현 알아보기'),()=>{statusSet(t('Example only; no model request was made.','체험 화면에서는 모델을 호출하지 않습니다.'));closeEditor();}));buttons.append(options);
      });aa.title='Phrase Desk';buttons.append(aa);}
      if(settings.selectionEdit)buttons.append(button('✎ '+t('Edit','문장 수정'),()=>openEditor(d)));
    }
    function onSelection(){draft=getDraft();buttons.replaceChildren();if(draft)showButtons(draft);}
    editorSelection=onSelection;buttons.addEventListener('pointerdown',e=>{if(e.target.closest('button'))e.preventDefault();});
    content.addEventListener('mouseup',()=>{clearTimeout(selectionTimer);onSelection();});content.addEventListener('touchend',()=>{clearTimeout(selectionTimer);selectionTimer=setTimeout(onSelection,100);});content.addEventListener('keyup',onSelection);if(withPhrase){translated.addEventListener('mouseup',onSelection);translated.addEventListener('touchend',()=>{clearTimeout(selectionTimer);selectionTimer=setTimeout(onSelection,60);});}
    function closeEditor(){clearTimeout(selectionTimer);editor.hidden=true;draft=null;buttons.replaceChildren();window.getSelection()?.removeAllRanges();}
    function renderText(){content.textContent=msg.source;translated.textContent=msg.translated;translated.hidden=!msg.translated;}
    function rememberEdit(){msg.undo={source:msg.source,translated:msg.translated,swipes:msg.swipes,pairs:msg.pairs.map(p=>({...p}))};}
    function openEditor(d){
      clearTimeout(selectionTimer);editor.hidden=false;editor.replaceChildren(title(t('Edit selected text','문장 수정')));window.getSelection()?.removeAllRanges();buttons.replaceChildren();
      const manual=!!d.manualTranslation,orig=area(d.source,manual?4:3),trans=area(d.translation,3);trans.readOnly=!d.paired&&!manual;
      editor.append(label(manual?t('Full original (no verified match)','원문 전체 (자동 대응 없음)'):t('Original','원문'),orig));
      if(d.translation)editor.append(label(trans.readOnly?t('Translation (reference)','번역문 (참고용)'):t('Translation','번역문'),trans));
      const fork=check(t('Save edited text as a new swipe','수정문을 새 스와이프로 저장'),false),sync=check(t('Retranslate after saving (optional API request)','저장 후 재번역 (선택 시 API 호출)'),false);
      editor.append(fork.label);if(msg.translated)editor.append(sync.label);
      let direction='forward';
      const changes=()=>({source:orig.value!==d.source,translation:!trans.readOnly&&trans.value!==d.translation});
      const update=()=>{
        const changed=changes(),next=changed.translation&&!changed.source?'reverse':'forward';
        if(next!==direction){direction=next;sync.input.checked=false;}
        sync.label.querySelector('span').textContent=direction==='reverse'?t('Apply to original after saving (optional API request)','저장 후 원문에 반영 (선택 시 API 호출)'):t('Retranslate after saving (optional API request)','저장 후 재번역 (선택 시 API 호출)');
        sync.input.disabled=changed.translation?(changed.source||!d.paired):!changed.source;
        if(sync.input.disabled)sync.input.checked=false;
        fork.input.disabled=changed.translation&&!changed.source&&!(direction==='reverse'&&sync.input.checked);
        if(fork.input.disabled)fork.input.checked=false;
      };
      orig.addEventListener('input',update);trans.addEventListener('input',update);sync.input.addEventListener('change',update);
      const actions=row();let instruction=null;
      const ai=button(t('AI edit','AI 수정'),()=>{
        if(!instruction){instruction=area('',2);instruction.placeholder=t('Make the wording gentler.','더 자연스럽게 수정해 주세요.');editor.insertBefore(label(t('Edit instruction','수정 지시'),instruction),fork.label);ai.textContent=t('Rewrite','재작성');return;}
        if(!instruction.value.trim())return;orig.value='He offered a quiet smile.';update();if(!fork.input.disabled)fork.input.checked=true;statusSet(t('Example AI result; no API call was made.','예시 AI 수정 결과입니다. 실제 API는 호출하지 않았습니다.'));
      });ai.disabled=manual;
      actions.append(button(t('Cancel','취소'),closeEditor),ai,button(t('Save','저장'),()=>{
        const changed=changes(),reverse=direction==='reverse'&&sync.input.checked,forward=direction==='forward'&&sync.input.checked;
        let replacement=orig.value,targetText=trans.value;
        // Only these explicit fictional example pairs are simulated. Arbitrary
        // input is saved as written, not falsely presented as translated.
        const examples=[['He paused.','그는 잠시 멈췄다.'],['He stopped briefly.','그는 잠깐 멈췄다.'],['He smiled quietly.','그는 조용히 미소 지었다.'],['He laughed softly.','그는 나직하게 웃었다.']];
        let simulated=false;
        if(reverse){const match=examples.find(pair=>pair[1]===targetText);if(match){replacement=match[0];simulated=true;}}
        if(forward&&d.paired){const match=examples.find(pair=>pair[0]===replacement);if(match){targetText=match[1];simulated=true;}}
        const next=manual?replacement:msg.source.slice(0,d.start)+replacement+msg.source.slice(d.end);
        if(!next.trim()){statusSet(t('Use the message menu to delete the entire message.','메시지 전체 삭제는 메시지 메뉴를 사용하세요.'));return;}
        if(changed.translation&&!targetText.trim())return;
        if(fork.input.checked&&next===msg.source){statusSet(t('Change the original before creating a new swipe.','수정문을 새 스와이프로 저장하려면 원문을 수정하세요.'));return;}
        if(next===msg.source&&!changed.translation){closeEditor();return;}
        rememberEdit();msg.source=next;
        if(fork.input.checked){msg.swipes++;if(!changed.translation&&!simulated){msg.translated='';msg.pairs=[];}}
        if(d.paired&&msg.translated){
          msg.translated=msg.translated.replace(d.translation,targetText);
          d.pair.source=replacement;d.pair.translation=targetText;
          if(!replacement.trim()||!targetText.trim())msg.pairs=msg.pairs.filter(p=>p!==d.pair);
        }else if(manual&&msg.translated){
          if(changed.translation){msg.translated=msg.translated.slice(0,d.translationStart)+targetText+msg.translated.slice(d.translationEnd);}
          msg.pairs=[];
        }
        renderText();closeEditor();statusSet(simulated?t('Saved. Sample API action simulated.','저장했습니다. 예시 문장의 API 연동을 체험했습니다.'):reverse||forward?t('Saved. Automatic synchronization uses an API in the extension.','저장했습니다. 자동 연동은 실제 확장의 API 기능입니다.'):t('Saved.','저장했습니다.'));
      },'primary'));editor.append(actions);
      if(!manual)editor.append(note(t('Empty the original field to delete only the selected passage. A real AI edit requires an active Chat Completion connection.','원문을 비우고 저장하면 선택한 부분만 삭제됩니다. AI 수정에는 Chat Completion 연결이 필요합니다.')));
      update();
    }
  }
  const onDocumentSelection=()=>{if(!root.isConnected||!editorSelection)return;clearTimeout(selectionTimer);selectionTimer=setTimeout(()=>editorSelection?.(),60);};
  if(tab==='edit')document.addEventListener('selectionchange',onDocumentSelection);
  function draw(){clearTimeout(selectionTimer);editorSelection=null;body.replaceChildren();status.textContent=statusText;if(tab==='menu')menuDemo();else if(tab==='settings')settingsDemo();else editorDemo();}
  draw();
  return ()=>{clearTimeout(selectionTimer);if(tab==='edit')document.removeEventListener('selectionchange',onDocumentSelection);root.remove();};
}

function mountChatKitGuide(scope,korean=false,initial=false){
  const mode=scope.querySelector('[data-ck-mode]');if(!mode)return {enabled:()=>false,dispose:()=>{}};
  const targets=[...scope.querySelectorAll('[data-ck-preview]')];
  let disposers=[];
  const render=()=>{
    const enabled=mode.checked;
    for(const el of scope.querySelectorAll('[data-ck-phrase]'))el.hidden=!enabled;
    for(const el of scope.querySelectorAll('[data-ck-alone]'))el.hidden=enabled;
    for(const fn of disposers)fn();
    disposers=targets.map(target=>mountGuide(target,korean,target.dataset.ckPreview,enabled));
  };
  mode.checked=Boolean(initial);mode.addEventListener('change',render);render();
  return {enabled:()=>mode.checked,dispose:()=>{mode.removeEventListener('change',render);for(const fn of disposers)fn();disposers=[];}};
}
if(document.querySelector('[data-ck-mode]'))mountChatKitGuide(document,document.documentElement.lang==='ko');
