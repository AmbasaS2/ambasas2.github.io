const assert=require('node:assert/strict');
const ids=['quick','presets','settings','reasoning','display','message','commands','blur','footnotes','composer','correction','prompts','selection','quickmenu','notebook','learning-settings','enrich','recurring','quiz','practice','history','calendar','backup','debug'];
async function assertContainedMenu(panel,selector){
 const menu=panel.locator(selector);await menu.waitFor();
 assert.ok(await menu.evaluate(m=>{
  const host=m.closest('[data-phrase-preview]'),outer=host.closest('.pg-example'),r=m.getBoundingClientRect(),h=host.getBoundingClientRect(),o=outer.getBoundingClientRect();
  const quick=m.classList.contains('pg-quick-menu'),a=quick?host.querySelector('[data-pg="composer-aa"]').getBoundingClientRect():null;
  const positioned=quick?getComputedStyle(m).position==='absolute'&&Math.abs(a.top-r.bottom-6)<2:getComputedStyle(m).position==='static';
  return positioned&&r.width>0&&r.height>0&&r.top>=h.top-1&&r.bottom<=h.bottom+1&&r.left>=h.left-1&&r.right<=h.right+1&&r.bottom<=o.bottom+1&&[...m.querySelectorAll('button')].every(b=>{const q=b.getBoundingClientRect();return q.top>=r.top-1&&q.bottom<=r.bottom+1&&q.left>=r.left-1&&q.right<=r.right+1});
 }),selector+' escaped its own documentation panel');
}
async function checkPhrase(page,base,out){
 for(const lang of ['ko','en']){
  await page.goto(base+lang+'/phrase-desk.html');
  await page.locator('[data-phrase-preview="quick"] .pg-workspace').waitFor();
  assert.equal(await page.locator('[data-phrase-preview]').count(),ids.length);
  for(const id of ids)assert.ok((await page.locator('[data-phrase-preview="'+id+'"]').innerText()).trim().length>8,lang+'/'+id);
  assert.equal(await page.locator('article.doc img').count(),0);
  assert.equal(await page.locator('article.doc [data-complete]').count(),0);
  const q=page.locator('[data-phrase-preview="quickmenu"]');
  await assertContainedMenu(q,'.pg-quick-menu');
  assert.deepEqual(await q.locator('.pg-quick-menu button').evaluateAll(bs=>bs.map(b=>b.dataset.pg)),['translate-all','retranslate-all','translate-last','save-selection','open-recurring']);
  assert.ok(await q.locator('.pg-quick-menu [data-pg="save-selection"]').isDisabled());
  assert.deepEqual(await q.locator('.pg-quick-menu button').allTextContents(),lang==='ko'?['전체 번역','전체 재번역','마지막 메시지 번역','표현 저장','반복 표현 찾기 (최근 10개)']:['Translate all','Retranslate all','Translate last message','Save expression','Find repeated expressions (last 10)']);
  assert.equal(await page.locator('.pg-note-steps li').count(),5);
  for(const id of ['learning-settings','enrich','recurring','quiz','practice','history','calendar','backup','debug']){
   const preview=page.locator('[data-phrase-preview="'+id+'"]');
   assert.equal(await preview.locator('.pd-notebook').count(),0,lang+'/'+id+' unexpected notebook');
   assert.equal(await preview.locator('.pd-modal').count(),1,lang+'/'+id+' missing feature');
  }
 }
 await page.goto(base+'ko/phrase-desk.html');
 const p=id=>page.locator('[data-phrase-preview="'+id+'"]');
 const click=(id,action)=>p(id).locator('[data-pg="'+action+'"]').first().click();
 const field=(id,n)=>p(id).locator('[data-pgf="'+n+'"]').first();
 await p('quick').locator('.pg-workspace').waitFor();
 await field('settings','engine').selectOption('google');assert.ok(await field('settings','profile').isDisabled());
 await click('settings','advanced');assert.ok(await field('settings','reasoning').isVisible());
 await click('presets','preset:voice');assert.equal(await field('presets','mode').inputValue(),'dialogue');
 await field('display','mode').selectOption('full');await field('display','group').selectOption('side_sentence');await field('display','bracket').selectOption('curly');assert.match(await p('display').locator('.pg-meaning').first().innerText(),/^\{.*\}$/s);await field('display','bracket').selectOption('round');assert.match(await p('display').locator('.pg-meaning').first().innerText(),/^\(.*\)$/s);await field('display','group').selectOption('separate');assert.ok(await p('display').locator('.pg-separate').isVisible());
 await click('message','globe:0');assert.ok(await p('message').locator('.pg-meaning').count()>0);
 await click('message','swipe-next');assert.equal(await p('message').locator('.pg-meaning').count(),0);
 await click('message','swipe-prev');assert.ok(await p('message').locator('.pg-meaning').count()>0);
 await p('message').locator('[data-pg="globe:0"]').click({button:'right'});await p('message').getByText('원문부터 다시 번역했습니다.').waitFor();
 await field('reasoning','reasoning').check();await click('reasoning','reason-open');await click('reasoning','globe:0');assert.match(await p('reasoning').locator('.pg-reason').innerText(),/친구가/);
 const blur=p('blur').locator('.pg-blurred').first();const count=await p('blur').locator('.pg-blurred').count();await blur.click();assert.equal(await p('blur').locator('.pg-blurred').count(),count-1);
 await click('footnotes','foot:r00');assert.ok(await p('footnotes').locator('.pg-foot-popup').isVisible());await click('footnotes','foot-list');
 await click('composer','input-globe');assert.equal(await field('composer','input').inputValue(),'Take it easy today.');await click('composer','input-globe');assert.equal(await field('composer','input').inputValue(),'오늘은 좀 쉬어.');
 await click('correction','send');assert.ok(await p('correction').locator('.pd-correction-box.ok').isVisible());await click('correction','send-fixed');assert.match(await p('correction').locator('.pg-user-message').innerText(),/I agree with you/);
 await click('prompts','prompt-new:input');await field('prompts','promptName').fill('RP custom');await click('prompts','confirm-prompt-name');await field('prompts','prompt-draft:input').fill('Keep Remus’s voice.');await click('prompts','prompt-save:input');assert.equal(await field('prompts','prompt-select:output').inputValue(),'default');
 await click('selection','selection-aa');await assertContainedMenu(p('selection'),'.pg-selection .pd-menu');await click('selection','explain-selection');await field('selection','form-text').fill('Take it easy');await click('selection','save-note');assert.ok(await p('selection').locator('.pd-note').filter({hasText:'Take it easy'}).count()>0);
 const qm=p('quickmenu'),openQuick=async()=>{await qm.locator('[data-pg="composer-aa"]').click({button:'right'});await assertContainedMenu(qm,'.pg-quick-menu')};
 await click('quickmenu','translate-last');assert.equal(await qm.locator('.pg-quick-menu').count(),0);assert.ok(await qm.locator('.pg-message').last().locator('.pg-meaning').count()>0);
 await openQuick();await click('quickmenu','translate-last');await qm.getByText('원문부터 다시 번역했습니다.').waitFor();
 await click('quickmenu','composer-aa');assert.equal(await qm.locator('.pg-meaning').count(),0);
 await openQuick();await click('quickmenu','translate-all');assert.ok(await qm.locator('.pg-message').first().locator('.pg-meaning').count()>0);assert.ok(await qm.locator('.pg-message').last().locator('.pg-meaning').count()>0);
 await openQuick();await click('quickmenu','retranslate-all');await qm.getByText('원문부터 다시 번역했습니다.').waitFor();
 await openQuick();await click('quickmenu','open-recurring');assert.ok(await qm.locator('.pd-modal').isVisible());assert.equal(await qm.locator('.pd-notebook').count(),0);
 await click('notebook','menu');await assertContainedMenu(p('notebook'),'.pg-notebook-menu');await click('notebook','menu');
 await field('notebook','search').fill('I owe you one');assert.equal(await p('notebook').locator('.pd-note').count(),1);
 await click('notebook','fav:2');await field('notebook','status:2').selectOption('known');await field('notebook','search').fill('');
 if(await field('notebook','filter-mobile').isVisible())await field('notebook','filter-mobile').selectOption('known');else await click('notebook','filter:known');
 assert.equal(await p('notebook').locator('.pd-note').count(),2);
 await field('learning-settings','font').selectOption('17');assert.match(await p('learning-settings').locator('.pg-workspace').getAttribute('style'),/17px/);
 await click('enrich','enrich-fill');assert.match(await p('enrich').locator('.pd-modal').innerText(),/안심시키거나/);
 await click('recurring','find-recurring');await field('recurring','pick:0').check();await click('recurring','save-recurring');assert.ok(await p('recurring').locator('.pd-note').filter({hasText:'You have a point'}).count()>0);
 await field('quiz','count').selectOption('5');await field('quiz','quizLevel').selectOption('very_easy');await click('quiz','start-quiz');
 for(let i=0;i<5;i++){await click('quiz','answer:'+i%2);await click('quiz','next-question')}
 assert.match(await p('quiz').locator('.pg-score').innerText(),/5 \/ 5/);
 await field('practice','answer').fill('Take it easy today. You need a break.');await click('practice','practice-submit');assert.match(await p('practice').locator('.pd-feedback').innerText(),/목표 표현을 사용했어요/);
 await click('history','retry-wrongs');assert.ok(await p('history').locator('.pd-choice').count()>0);
 const old=await p('calendar').locator('.pd-cal-head b').innerText();await click('calendar','month-prev');assert.notEqual(await p('calendar').locator('.pd-cal-head b').innerText(),old);
 await click('backup','reset-learning');await click('backup','confirm-delete');assert.equal(await p('backup').locator('.pd-note').count(),0);assert.ok(await p('backup').locator('.pg-meaning').count()>0);
 await click('debug','clear-debug');assert.equal(await p('debug').locator('.pg-debug').innerText(),'');
 await p('notebook').screenshot({path:out+'/phrase-notebook.png'});
 await p('prompts').screenshot({path:out+'/phrase-prompts.png'});
 await p('correction').screenshot({path:out+'/phrase-composer.png'});
 console.log('PHRASE PASS: 24 contextual panels in both languages; translation, swipe, reasoning, blur, prompts, notebook, quiz, practice, backup and debug');
}
async function checkPhraseMobile(page,base,out){
 await page.goto(base+'ko/phrase-desk.html');
 const p=page.locator('[data-phrase-preview="notebook"]');
 await p.locator('.pg-workspace').waitFor();
 const quick=page.locator('[data-phrase-preview="quickmenu"]');await assertContainedMenu(quick,'.pg-quick-menu');
 await p.locator('[data-pg="menu"]').click();await assertContainedMenu(p,'.pg-notebook-menu');await p.locator('[data-pg="menu"]').click();
 for(const id of ['calendar','practice','history','quiz'])assert.equal(await page.locator('[data-phrase-preview="'+id+'"] .pd-notebook').count(),0);
 assert.ok(await p.locator('[data-pgf="filter-mobile"]').isVisible());
 await p.locator('[data-pgf="filter-mobile"]').selectOption('learning');assert.equal(await p.locator('.pd-note').count(),1);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth<=2),'mobile Phrase Desk overflow');
 await p.screenshot({path:out+'/mobile-phrase-notebook.png'});
}
module.exports={checkPhrase,checkPhraseMobile};
