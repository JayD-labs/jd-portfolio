import { spawn } from 'node:child_process';
import { mkdir, readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const origin = 'http://127.0.0.1:4322';
const server = spawn(process.execPath,['node_modules/astro/bin/astro.mjs','preview','--host','127.0.0.1','--port','4322'],{stdio:'inherit'});
const wait = ms => new Promise(resolve => setTimeout(resolve,ms));
const output = 'lighthouse-reports';
try {
  let ready = false;
  for (let attempt=0; attempt<60; attempt++) {
    try { if ((await fetch(origin)).ok) { ready=true; break; } } catch { /* wait for preview */ }
    if (server.exitCode !== null) break;
    await wait(1000);
  }
  if (!ready) throw new Error('Preview did not start');
  await mkdir(output,{recursive:true});
  for (const [name,route] of [['home','/'],['projects','/projects/'],['certificates','/certificates/']]) {
    const path = output + '/' + name + '.json';
    const result = await new Promise((resolve,reject) => {
      const child = spawn(process.execPath,['node_modules/lighthouse/cli/index.js',origin+route,'--quiet','--output=json','--output-path='+path,'--chrome-flags=--headless --no-sandbox --disable-dev-shm-usage','--only-categories=performance,accessibility,best-practices,seo'],{stdio:'inherit',env:{...process.env,CHROME_PATH:chromium.executablePath()}});
      child.on('error',reject); child.on('exit',resolve);
    });
    if (result !== 0) throw new Error('Lighthouse failed for ' + route);
    const report = JSON.parse(await readFile(path,'utf8'));
    for (const key of ['performance','accessibility','best-practices','seo']) {
      const score = report.categories?.[key]?.score;
      console.log(name, key, score);
      if (typeof score !== 'number' || score < 0.9) process.exitCode = 1;
    }
  }
} finally { server.kill('SIGTERM'); }
