import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
const read=p=>readFile(p,'utf8');
const products=JSON.parse(await read('website/products.json'));
test('all official releases are offered with unique cards and direct Play destinations',async()=>{
 const official=JSON.parse(await read('docs/catalog/watchfaces.json')).apps;
 assert.deepEqual(products.map(p=>p.package).sort(),official.map(p=>p.packageName).sort());
 const bio=await read('docs/links/index.html');
 assert.equal((bio.match(/data-bio-card /g)||[]).length,official.length);
 for(const p of products){assert.ok(bio.includes(`id="${p.slug}"`));assert.ok(bio.includes(`details?id=${p.package}`));}
 assert.ok(bio.indexOf('id="lava-lamp-orange"')<bio.indexOf('id="solar-flare"'));
 assert.ok(bio.indexOf('id="solar-flare"')<bio.indexOf('id="zodiac"'));
 assert.doesNotMatch(bio,/Coming soon|best.?seller|<iframe|autoplay|googletagmanager|facebook\.net/i);
 assert.equal(bio,await read('public/links/index.html'));
 assert.ok((await read('docs/sitemap.xml')).includes('/links/'));
});
test('product media exists and videos have no source until explicit interaction',async()=>{
 const bio=await read('docs/links/index.html');
 const videos=[...bio.matchAll(/<video\b([^>]*)>/g)];assert.equal(videos.length,products.filter(p=>p.video).length);
 for(const [,attrs] of videos){assert.match(attrs,/preload="none"/);assert.match(attrs,/controls/);assert.doesNotMatch(attrs,/(?:^|\s)src=/);}
 for(const p of products){
  for(const root of ['docs','public']){assert.ok((await stat(root+p.image)).size>0);if(p.video)assert.ok((await stat(root+p.video.src)).size>0);}
  if(p.video)assert.ok((await read(`docs/watch-faces/${p.slug}/index.html`)).includes(p.video.src));
 }
 assert.equal(products.find(p=>p.slug==='ukiyo-wave').video,undefined);
 assert.equal(products.find(p=>p.slug==='flat-earth').status,'available');
 assert.ok(products.find(p=>p.slug==='lacuna').video.duration<=12);
});
