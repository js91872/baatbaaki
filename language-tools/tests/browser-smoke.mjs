import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import fs from 'node:fs/promises';
import {tools} from '../src/tools.mjs';
const origin='http://127.0.0.1:8080';
const server=spawn('python3',['-m','http.server','8080','--bind','127.0.0.1','--directory','out'],{stdio:'ignore'});
let browser;
try{
 for(let i=0;i<50;i++){try{if((await fetch(origin)).ok)break}catch{}await new Promise(r=>setTimeout(r,200));}
 browser=await chromium.launch({headless:true});
 await fs.mkdir('screenshots',{recursive:true});
 for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
  const context=await browser.newContext({viewport,acceptDownloads:true});
  const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(origin);await page.screenshot({path:'screenshots/home-'+viewport.width+'.png',fullPage:true});
  for(const t of tools){
   const response=await page.goto(origin+'/tools/'+t.slug+'/');assert.equal(response.status(),200);
   await page.locator('#sample').click();assert.equal(await page.locator('#output').inputValue(),t.expected,t.slug+' status: '+await page.locator('#status').textContent()+' errors: '+errors.join('; '));
   assert.equal(await page.locator('#download').isEnabled(),true);
   const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#download').click()]);assert.equal(download.suggestedFilename(),t.slug+'.txt');const stream=await download.createReadStream();const chunks=[];for await(const chunk of stream)chunks.push(chunk);assert.equal(Buffer.concat(chunks).toString('utf8'),t.expected);
   await page.screenshot({path:'screenshots/'+t.slug+'-'+viewport.width+'.png',fullPage:true});
   await page.locator('#input').fill(t.sample+' ');assert.equal(await page.locator('#output').inputValue(),'');assert.equal(await page.locator('#copy').isDisabled(),true);
   await page.locator('#instant').check();await page.waitForFunction(()=>document.querySelector('#output').value.length>0);
   await page.locator('#clear').click();assert.equal(await page.locator('#input').inputValue(),'');assert.equal(await page.locator('#output').inputValue(),'');
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),t.slug+' horizontal overflow');
  }
  assert.deepEqual(errors,[]);await context.close();
 }
 console.log('Five converters passed Chromium smoke tests at desktop and mobile viewport sizes.');
}finally{await browser?.close();server.kill();}
