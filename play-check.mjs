import { chromium } from 'playwright-chromium';
import { spawn } from 'child_process';

const server = spawn('npm', ['run','preview','--','--host','127.0.0.1','--port','4173','--strictPort'], {stdio:['ignore','pipe','pipe']});
server.stdout.on('data',(d)=>process.stdout.write('server: '+d));
server.stderr.on('data',(d)=>process.stdout.write('server err: '+d));
function waitReady(){return new Promise((resolve,reject)=>{
  let done=false;
  const t=setTimeout(()=>{if(!done) reject(new Error('timeout'));},15000);
  server.stdout.on('data',(d)=>{const s=d.toString().toLowerCase(); if(s.includes('http')){done=true;clearTimeout(t);resolve();}});
});}

(async()=>{
  try{
    await waitReady();
    const browser = await chromium.launch({headless:true});
    const page = await browser.newPage();
    page.on('console', msg=>console.log('console', msg.type(), msg.text()));
    page.on('pageerror', err=>console.log('pageerror', err.message));
    const urls=[
      'http://127.0.0.1:4173/n8n-vs-zapier-vs-make-bangladesh',
      'http://127.0.0.1:4173/n8n-ecommerce-daraz-shopify',
      'http://127.0.0.1:4173/n8n-security-checklist',
      'http://127.0.0.1:4173/n8n-backup-restore-guide',
      'http://127.0.0.1:4173/n8n-automation-services-bangladesh'
    ];
    for(const url of urls){
      console.log('\nVisiting', url);
      const resp = await page.goto(url);
      console.log('status', resp.status());
      await page.waitForTimeout(1000);
      const snippet = await page.locator('body').textContent();
      console.log('snippet', snippet.trim().slice(0,120));
    }
    await browser.close();
  } catch(err){
    console.error(err);
  } finally {
    server.kill('SIGTERM');
  }
})();
