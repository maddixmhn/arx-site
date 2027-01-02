import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {products} from './products.mjs';
import {files,latest} from './public/releases.mjs';
const url='https://github.com/maddixmhn/arx-vpn/releases/download/v1/';
const asset={name:'Mac Intel.dmg',browser_download_url:url+'Mac%20Intel.dmg',state:'uploaded',size:10};
const release={tag_name:'v1',assets:[asset]};
test('only uploaded binaries from this repository and tag',()=>{
  assert.deepEqual(files('arx-vpn',release),[asset]);
  for(const change of [{size:0},{state:'open'},{browser_download_url:url.replace('arx-vpn','other')+'Mac%20Intel.dmg'},{browser_download_url:'javascript:void(0)'},{name:'a.txt',browser_download_url:url+'a.txt'}])
    assert.deepEqual(files('arx-vpn',{...release,assets:[{...asset,...change}]}),[]);
  for(const change of [{draft:true},{prerelease:true},{tag_name:'v2'},{assets:null}]) assert.deepEqual(files('arx-vpn',{...release,...change}),[]);
});
test('release lookup distinguishes no release from outages',async()=>{
  for(const [status,state] of [[404,'empty'],[403,'error'],[200,'ready']]){
    const result=await latest('arx-vpn',async path=>{
      assert.equal(path,'https://api.github.com/repos/maddixmhn/arx-vpn/releases/latest');
      return {status,ok:status===200,json:async()=>release};
    });
    assert.equal(result.state,state);
  }
  assert.equal((await latest('arx-vpn',async()=>{throw Error()})).state,'error');
});
test('family path, release sources and bilingual identity',()=>{
  const html=id=>read('dist/'+id+'/index.html','utf8'), home=html('');
  assert.deepEqual([...home.matchAll(/data-product="([^"]+)"/g)].map(m=>m[1]),['os','man','ai','code','agent','vpn','arena','studio','plugins','bot','panel','model','script']);
  for(const p of products){
    const body=html(p.id);
    assert.ok(body.includes('lang="fa"') && !body.includes('curl -'));
    assert.equal(body.includes('data-repo='),!!p.repo && p.releases !== false);
  }
  assert.match(html('vpn'),/data-repo="arx-vpn"/);
  assert.ok(!html('studio').includes('id="changed"'));
  assert.match(html('about'),/identity\/mark-light.svg/);
  assert.match(html('updates'),/در حال/);
});
test('identity files and every public download source reach the build',()=>{
  const updates=read('dist/updates/index.html','utf8');
  for(const name of ['mark-light.svg','mark-dark.svg','icon.svg','arx.css','about.html','updates.html'])
    assert.deepEqual(read('dist/identity/'+name),read('public/identity/'+name));
  assert.deepEqual([...updates.matchAll(/data-repo="([^"]+)"/g)].map(m=>m[1]),
    ['arx-os','arx-man','arx-ai','arxcode','arx-vpn','arx-plugins']);
  assert.ok(!updates.includes('{{releases}}'));
});
test('all family pages link to the next stop and back in both directions',()=>{
  const ids=['os','man','ai','code','agent','vpn','arena','studio','plugins','bot','panel','model','script'];
  ids.forEach((id,i)=>{
    const html=read('dist/'+id+'/index.html','utf8');
    assert.ok(html.includes('href="/'+ids.at(i-1)+'" rel="prev"'));
    assert.ok(html.includes('href="/'+ids[(i+1)%ids.length]+'" rel="next"'));
    assert.ok(html.includes('data-count="'+ids.length+'"'));
  });
});

test('ARX Studio is a live bilingual starter gallery, not a release channel',()=>{
  const studio = products.find(p => p.id === 'studio');
  assert.ok(studio?.repo === 'arx-studio' && studio.releases === false);
  const page = read('dist/studio/index.html','utf8');
  assert.match(page,/href="https:\/\/arx-studio-maddix\.vercel\.app"/);
  assert.match(page,/href="https:\/\/github\.com\/maddixmhn\/arx-studio"/);
  assert.match(page,/25 distinct website frontends/);
  assert.match(page,/۲۵ فرانت‌اند متفاوت/);
  assert.match(page,/not a production backend/);
  assert.doesNotMatch(page,/data-repo=|id="changed"|Checking GitHub Releases/);
  assert.doesNotMatch(read('dist/updates/index.html','utf8'),/arx-studio|ARX Studio/);
  assert.match(read('dist/sitemap.xml','utf8'),/<loc>https:\/\/arxproman\.com\/studio<\/loc>/);
});

test('two sides and one board: ARX dark, ARXPROMAN white, every product on it',()=>{
  const home=read('dist/index.html','utf8'), board=read('dist/products/index.html','utf8'), white=read('dist/proman/index.html','utf8');
  assert.match(home,/class="dark" href="\/arx"/); assert.match(home,/class="light" href="\/proman"/);
  for(const p of products) for(const page of [home,board]) assert.ok(page.includes(`data-product="${p.id}" href="/${p.id}"`),p.id);
  for(const page of [home,board,white,read('dist/arx/index.html','utf8')]) for(const to of ['/arx','/proman','/products']) assert.ok(page.includes(`href="${to}"`),to);
  assert.doesNotMatch(home+white,/Powered by Maddix|maddixmhn\.vercel\.app/);
});
