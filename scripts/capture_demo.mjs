import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const demoEnglish = process.argv.includes('--en');
const out = resolve(root, 'tmp', demoEnglish ? 'demo-en' : 'demo');
mkdirSync(out, { recursive: true });
const chrome = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
  '--remote-debugging-port=9225', `--user-data-dir=${resolve(root, 'tmp', 'demo-cdp-profile')}`,
  '--window-size=1280,720', 'about:blank'
], { stdio: 'ignore', windowsHide: true });

const sleep = ms => new Promise(r => setTimeout(r, ms));
let endpoint;
for (let i = 0; i < 40; i++) {
  try {
    const tabs = await fetch('http://127.0.0.1:9225/json/list').then(r => r.json());
    endpoint = tabs.find(t => t.type === 'page')?.webSocketDebuggerUrl;
    if (endpoint) break;
  } catch {}
  await sleep(250);
}
if (!endpoint) { chrome.kill(); throw new Error('Chrome CDP not available'); }
const ws = new WebSocket(endpoint);
await new Promise((resolveReady, reject) => {
  ws.onopen = resolveReady;
  ws.onerror = reject;
});
let sequence = 0;
const pending = new Map();
ws.onmessage = e => {
  const message = JSON.parse(e.data);
  if (message.id && pending.has(message.id)) {
    const { resolve: ok, reject } = pending.get(message.id);
    pending.delete(message.id);
    message.error ? reject(new Error(message.error.message)) : ok(message.result);
  }
};
function cdp(method, params = {}) {
  const id = ++sequence;
  return new Promise((ok, reject) => {
    pending.set(id, { resolve: ok, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
}
async function js(expression) {
  const result = await cdp('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
  return result.result.value;
}
async function shot(name) {
  await sleep(350);
  const { data } = await cdp('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  writeFileSync(resolve(out, `${name}.png`), Buffer.from(data, 'base64'));
  console.log(name);
}
async function waitForGameReady() {
  for (let attempt = 0; attempt < 40; attempt++) {
    if (await js("document.readyState === 'complete' && !window.__captureOld && typeof startPilotAssessment === 'function' && typeof beginSimulation === 'function'")) return;
    await sleep(100);
  }
  throw new Error('Game scripts did not initialize');
}
try {
  await cdp('Page.enable');
  await cdp('Runtime.enable');
  await js("window.__captureOld = true");
  await cdp('Page.navigate', { url: pathToFileURL(resolve(root, 'index.html')).href });
  await waitForGameReady();
  await js(`changeLanguage('${demoEnglish ? 'en' : 'tr'}')`);
  await shot('01-start');
  await js("document.getElementById('beginGameButton').click()");
  if (!await js("document.getElementById('quizOverlay').classList.contains('hidden') && document.getElementById('startScreen').classList.contains('hidden')")) {
    throw new Error('Start Game did not open the game directly');
  }
  await sleep(1100);
  if (!await js("personState.phase === 'idle' && sprites['Maya:idle'].naturalWidth > 0")) {
    throw new Error('Character animation did not advance and load its sprite');
  }
  await js("window.__captureOld = true");
  await cdp('Page.navigate', { url: pathToFileURL(resolve(root, 'index.html')).href });
  await waitForGameReady();
  await js(`changeLanguage('${demoEnglish ? 'en' : 'tr'}')`);
  await js("document.getElementById('pilotTestButton').click()");
  if (!await js("!document.getElementById('quizOverlay').classList.contains('hidden') && document.querySelectorAll('#quizQuestions fieldset').length === 8")) {
    throw new Error(`Pilot button did not open the eight-question pre-test: ${JSON.stringify(await js("({pilotAssessmentActive, quizMode, overlayClass: document.getElementById('quizOverlay').className, fieldsets: document.querySelectorAll('#quizQuestions fieldset').length})"))}`);
  }
  await shot('02-pretest');
  await js("document.querySelectorAll('#quizQuestions fieldset').forEach((f,i)=>f.querySelectorAll('input')[QUIZ_ITEMS[i].answer].checked=true);document.getElementById('quizForm').requestSubmit()");
  await sleep(700);
  if (!await js("document.getElementById('quizOverlay').classList.contains('hidden') && document.getElementById('startScreen').classList.contains('hidden')")) {
    throw new Error('Pre-test did not start the game');
  }
  await shot('03-booth');
  await js("document.querySelectorAll('#documentList button').forEach(b=>b.click())");
  await shot('04-documents');
  await js("document.getElementById('scanButton').click()");
  await sleep(1500);
  await shot('05-scanner');
  await js("document.getElementById('returnButton').click()");
  await sleep(1600);
  await shot('06-feedback');
  await js("document.getElementById('feedbackOverlay').classList.add('hidden');dayIdx=1;caseIdx=1;remainingTime=100;scanCredits=3;renderCase(true);document.querySelectorAll('#documentList button').forEach(b=>b.click())");
  await shot('07-day2');
  await js("dayIdx=2;caseIdx=1;remainingTime=100;scanCredits=3;renderCase(true);document.querySelectorAll('#documentList button').forEach(b=>b.click())");
  await shot('08-day3');
  await js("showQuiz('post')");
  await shot('09-posttest');
  await js("document.querySelectorAll('#quizQuestions fieldset').forEach((f,i)=>f.querySelectorAll('input')[QUIZ_ITEMS[i].answer].checked=true);document.getElementById('quizForm').requestSubmit()");
  await shot('10-results');
} finally {
  ws.close();
  chrome.kill();
}
