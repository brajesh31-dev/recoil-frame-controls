import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {ITEMS,TARGET} from '../catalog.js';
const manifest=JSON.parse(await readFile('package.json','utf8'));
assert.equal(TARGET,98);assert.ok(ITEMS.length>0&&ITEMS.length<=TARGET);
assert.deepEqual(ITEMS.map(i=>i.slug).sort(),(await readdir('controls')).filter(f=>f.endsWith('.js')).map(x=>x.replace(/\.js$/,'')).sort());
assert.equal(Object.keys(manifest.exports).length,ITEMS.length);assert.equal(manifest.dependencies,undefined);const hashes=new Set();
for(const item of ITEMS){const f='controls/'+item.slug+'.js',s=await readFile(f,'utf8');assert.equal(manifest.exports['./'+item.slug],'./'+f);assert.ok(s.includes('customElements.define(')&&s.includes('<style>'));assert.ok(!/\bimport\b\s*(?:\(|[\w{*])/.test(s),'runtime import '+f);assert.ok(!/\b(?:https?:\/\/|url\(\s*['"]?\/)/.test(s),'external URL '+f);execFileSync(process.execPath,['--check',f]);const artList=Array.isArray(item.art)?item.art:item.art?[item.art]:[],embedded=[...s.matchAll(/data:image\/webp;base64,([A-Za-z0-9+/=]+)/g)].map(m=>Buffer.from(m[1],'base64'));assert.equal(embedded.length,artList.length);for(const a of artList){const b=await readFile('assets/'+a);assert.equal(b.subarray(0,4).toString(),'RIFF');assert.equal(b.subarray(8,12).toString(),'WEBP');assert.ok(embedded.some(e=>e.equals(b)));const h=createHash('sha256').update(b).digest('hex');assert.ok(!hashes.has(h),'duplicate artwork');hashes.add(h)}}
console.log(ITEMS.length+' stand-alone controls; '+hashes.size+' verified embedded WebPs; zero runtime imports.');
