// Run after the build with an existing Playwright installation.
const {chromium} = require('playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
(async()=>{
  const browser = await chromium.launch({executablePath:process.env.CHROME});
  try {
    for(const width of [1300,390]){
      const page = await browser.newPage({viewport:{width,height:900},locale:'en'});
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      let clicked=false;
      await page.route('**/*',route=>{
        const url=new URL(route.request().url());
        if(url.hostname==='api.github.com'){
          const repo=url.pathname.split('/')[3];
          return route.fulfill({json:{tag_name:'demo',assets:[{state:'uploaded',size:10,name:'demo.dmg',browser_download_url:`https://github.com/maddixmhn/${repo}/releases/download/demo/demo.dmg`}]}});
        }
        if(url.hostname==='github.com'){clicked=true;return route.fulfill({status:204})}
        if(url.hostname!=='test.invalid')return route.abort();
        const path='dist'+url.pathname;
        return route.fulfill({path:fs.statSync(path).isDirectory()?path+'/index.html':path,...(path.endsWith('.mjs')?{contentType:'text/javascript'}:{})});
      });
      for(const folder of fs.readdirSync('dist').filter(x=>fs.existsSync('dist/'+x+'/index.html')).concat('')){
        await page.goto('https://test.invalid/'+folder);
        await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(img=>{img.loading='eager';return img.decode()}))});
        for(const lang of ['en','fa']){
          assert.equal(await page.locator('html').getAttribute('dir'),lang==='fa'?'rtl':'ltr');
          assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),folder);
          if(['','updates','os','ai','agent','man','code','studio'].includes(folder))
            await page.screenshot({path:`dist/check-${folder||'home'}-${width}-${lang}.png`,fullPage:true});
          if(folder==='studio'){
            assert.equal(await page.locator('a[href="https://arx-studio-maddix.vercel.app"]').count(),1);
            assert.equal(await page.locator('a[href="https://github.com/maddixmhn/arx-studio"]').count(),1);
            assert.equal(await page.locator('[data-repo],#changed').count(),0);
          }
          if(folder==='vpn'){
            clicked=false;
            await page.locator('[data-repo] a').click();
            assert.ok(clicked);
          }
          await page.locator('#lang').click();
        }
      }
      await page.locator('[data-product="os"]').click();
      assert.equal(await page.locator('body').getAttribute('data-page'),'os');
      assert.deepEqual(errors,[]);
      console.log(width,'passed');
      await page.close();
    }
  } finally {await browser.close()}
})();
