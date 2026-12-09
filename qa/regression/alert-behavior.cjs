'use strict';
// 19-1 preparation. Call on a fresh, isolated, fully entered game page.
// Real production UI APIs only. Do not use on a live account.
const assert=require('node:assert/strict');
async function checkAlertBehavior(page){
  const results=[];
  const check=(name,actual,expected)=>{assert.deepEqual(actual,expected,name);results.push(name);};
  const root338='#qa338v',root134='.qa134';
  const open338=()=>page.evaluate(()=>{
    window.__alertQa={confirm:0,cancel:0,backdrop:0};
    QA338.ask('QA 확인 표본','QA 확인',()=>window.__alertQa.confirm++);
  });
  const state=()=>page.evaluate(()=>({...window.__alertQa}));
  const click=async(root,label)=>{
    const locator=page.locator(root).getByRole('button',{name:label,exact:true});
    assert.equal(await locator.count(),1,'unique action '+label);
    await locator.click();
  };
  const gone=async root=>{await page.locator(root).waitFor({state:'detached',timeout:5000});};
  try{
    await page.evaluate(()=>{QA338.close();QA134.closeSheet();});
    await open338();
    await click(root338,'취소');await gone(root338);
    check('QA338 cancel never invokes confirm', (await state()).confirm,0);
    await open338();
    // Keep reference to the actual button; replay the same event after removal
    // to guard against duplicate reward/data mutations.
    await page.evaluate(()=>{
      const root=document.getElementById('qa338v');
      const button=[...root.querySelectorAll('button')].find(b=>b.textContent.trim()==='QA 확인');
      if(!button)throw new Error('missing QA338 action');
      button.click();button.click();
    });
    await gone(root338);check('QA338 confirm callback exactly once',(await state()).confirm,1);
    await page.evaluate(()=>{
      window.__alertQa={confirm:0,cancel:0,backdrop:0};
      QA134.sheet('QA 선택 표본',[{t:'QA 취소',fn:()=>window.__alertQa.cancel++},{t:'QA 진행',pri:true,fn:()=>window.__alertQa.confirm++}],()=>window.__alertQa.backdrop++);
    });
    await click(root134,'QA 취소');await gone(root134);
    check('QA134 explicit cancel distinct from backdrop',await state(),{confirm:0,cancel:1,backdrop:0});
    await page.evaluate(()=>QA134.sheet('QA 선택 표본',[{t:'QA 진행',pri:true,fn:()=>window.__alertQa.confirm++}],()=>window.__alertQa.backdrop++));
    await click(root134,'QA 진행');await gone(root134);
    check('QA134 primary action preserved',await state(),{confirm:1,cancel:1,backdrop:0});
    await page.evaluate(()=>QA134.sheet('QA 선택 표본',[{t:'QA 진행',pri:true,fn:()=>window.__alertQa.confirm++}],()=>window.__alertQa.backdrop++));
    const backdrop=page.locator('.qa134-bg');
    assert.equal(await backdrop.count(),1,'unique QA134 backdrop');
    await backdrop.click({position:{x:4,y:4}});await gone(root134);
    check('QA134 backdrop calls cancellation only',await state(),{confirm:1,cancel:1,backdrop:1});
    check('QA134 backdrop removed',await backdrop.count(),0);
    return results;
  } finally {await page.evaluate(()=>{QA338.close();QA134.closeSheet();delete window.__alertQa;});}
}
module.exports={checkAlertBehavior};
