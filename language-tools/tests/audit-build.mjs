import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {tools} from '../src/tools.mjs';
const root=path.resolve('out'),origin='https://baatbaaki.com';
async function walk(dir){const entries=await fs.readdir(dir,{withFileTypes:true});return (await Promise.all(entries.map(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]))).flat();}
const files=(await walk(root)).filter(f=>f.endsWith('.html'));
const sitemap=await fs.readFile(path.join(root,'sitemap.xml'),'utf8');
const urls=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
assert.equal(new Set(urls).size,urls.length,'Duplicate sitemap URL');
const titles=new Set();
for(const file of files){
 const html=await fs.readFile(file,'utf8');
 const rel=path.relative(root,file).split(path.sep).join('/');
 const route=rel==='index.html'?'/':rel.endsWith('/index.html')?'/'+rel.slice(0,-10):'/'+rel;
 assert.equal((html.match(/<h1[ >]/gi)||[]).length,1,rel+' H1');
 const title=html.match(/<title>(.*?)<\/title>/)?.[1];assert.ok(title&&!titles.has(title),'Missing or duplicate title: '+rel);titles.add(title);
 assert.ok(html.includes('rel="canonical" href="'+origin+route+'"'),rel+' canonical');
 assert.ok(html.match(/name="description" content="[^"]+"/),rel+' description');
 const noindex=html.includes('name="robots" content="noindex,follow"');
 assert.equal(urls.includes(origin+route),!noindex,rel+' sitemap/noindex mismatch');
 for(const m of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)){
  const u=m[1].split(/[?#]/)[0];const local=path.join(root,u.endsWith('/')?u+'index.html':u);
  await fs.access(local);
 }
 for(const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g))JSON.parse(m[1]);
 if(route.startsWith('/tools/')&&route!=='/tools/'){assert.ok(html.includes('data-tool='),rel+' missing converter');for(const id of ['input','output','paste','copy','download','convert','status'])assert.ok(html.includes('id="'+id+'"'),rel+' missing '+id);}
}
for(const u of urls){assert.ok(u.startsWith(origin+'/'));const route=u.slice(origin.length);await fs.access(path.join(root,route.endsWith('/')?route+'index.html':route));}
for(const t of tools)assert.ok(urls.includes(origin+'/tools/'+t.slug+'/'));
assert.equal(tools.length,5);
assert.ok(!urls.some(u=>u.includes('chanakya-to-unicode')));
await assert.rejects(fs.access(path.join(root,'tools/chanakya-to-unicode/index.html')));
const lock=JSON.parse(await fs.readFile('package-lock.json','utf8'));assert.ok(!Object.keys(lock.packages).some(k=>k.includes('npm-hindi-converter')));
assert.ok(!urls.includes(origin+'/404.html'));
const robots=await fs.readFile(path.join(root,'robots.txt'),'utf8');assert.ok(robots.includes('Sitemap: '+origin+'/sitemap.xml'));
console.log('Static SEO and navigation audit passed:',files.length,'HTML pages;',urls.length,'indexable URLs;',tools.length,'converter routes.');
