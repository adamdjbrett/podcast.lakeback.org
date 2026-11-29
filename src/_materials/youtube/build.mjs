// Rebuilds the YouTube description add-ons and 1280x720 thumbnails for the 11 episodes into this folder.
// Usage: node src/_materials/youtube/build.mjs  (needs Google Chrome for the headless screenshots)
import {readFileSync, writeFileSync, readdirSync, unlinkSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const repo = fileURLToPath(new URL('../../..', import.meta.url)).replace(/\/$/, '');
const out = process.argv[2] || fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '');
const matter = (await import(repo + '/node_modules/gray-matter/index.js')).default;
const chapters = JSON.parse(readFileSync(repo + '/src/_data/chapters.json', 'utf8'));
const yt = {1:'pC_8MjOT868',2:'7-RylSZnF_c',3:'Iwh4txbHIPI',4:'JmCMmEb_DDk',5:'h7cJspp5eFI',6:'NjqzE5bl8ac',7:'KWZGVaxnz3Q',8:'5q1q3V0NgaQ',9:'0idIVDTt2Z4',10:'EN7xe1JEfew',11:'VVb8uc9ptKQ'};
// thumbnail text: [headline, subline]
const thumb = {
  1:['The Eagles Return','Onondaga Lake · Part 1'], 2:['The Eagles Return','Onondaga Lake · Part 2'],
  3:['Jake Edwards','Onondaga Lake and the Ganohé:nio'], 4:['Rex Lyons','Lacrosse and the Haudenosaunee Nationals · Part 1'],
  5:['Rex Lyons','Lacrosse and the Haudenosaunee Nationals · Part 2'], 6:['Tadodaho Sidney Hill','The Peacemaker and Onondaga Lake'],
  7:['Joseph J. Heath','Onondaga Land Rights · Part 1'], 8:['Joseph J. Heath','Onondaga Land Rights · Part 2'],
  9:['Richard W. Hill, Sr.','The Great Law, Wampum, and the Two Row'], 10:['Matilda Joslyn Gage','and the Haudenosaunee · Part 1'],
  11:['Matilda Joslyn Gage','and the Haudenosaunee · Part 2']};
const site = 'https://podcast.lakeback.org';
const ts = t => t.replace(/^0(\d:)/, '$1'); // 01:08 -> 1:08, 00:00 -> 0:00
const font = f => 'data:font/woff2;base64,' + readFileSync(repo + '/src/assets/fonts/' + f).toString('base64');
const img = f => 'data:image/jpeg;base64,' + readFileSync(f).toString('base64');
const cover = img(repo + '/src/assets/images/template/cover-3000.jpg');
const files = readdirSync(repo + '/src/episodes').filter(f => /^\d{3}-/.test(f)).sort();
let all = '';
for (const f of files) {
  const n = Number(f.slice(0, 3)), slug = f.replace(/\.md$/, ''), id = String(n).padStart(2, '0');
  const {data} = matter(readFileSync(`${repo}/src/episodes/${f}`, 'utf8'));
  const ch = chapters.find(c => c.episode === n).chapters;
  const prev = yt[n - 1], next = yt[n + 1];
  const block = [
    'Chapters', ...ch.map(c => `${ts(c.start_time)} ${c.title}`), '',
    `Episode page and show notes: ${site}/episodes/${slug}/`,
    `Full transcript: ${site}/transcripts/episode-${id}/`,
    `Discussion questions (curriculum guide): ${site}/course/episode-${id}/`,
    ...(prev ? [`Previous episode: https://youtu.be/${prev}`] : []),
    ...(next ? [`Next episode: https://youtu.be/${next}`] : []),
    `All episodes: https://www.youtube.com/playlist?list=PLE98CAQgldhg`,
    `Listen in your podcast app: ${site}/subscribe/`,
    `Sister show, Mapping the Doctrine of Discovery: https://podcast.doctrineofdiscovery.org/`
  ].join('\n');
  writeFileSync(`${out}/ep${id}-description-addon.txt`, block + '\n');
  all += `===== Episode ${n}: ${data.title} (https://studio.youtube.com/video/${yt[n]}/edit)\n${block}\n\n`;
  const [h, s] = thumb[n];
  const html = `<!doctype html><meta charset=utf-8><style>
@font-face{font-family:RH;src:url(${font('redhat/red-hat-display-v7-latin-900.woff2')})}
@font-face{font-family:AH;src:url(${font('atkinson/atkinson-hyperlegible-bold.woff2')})}
*{margin:0}body{width:1280px;height:720px;overflow:hidden;background:#0f2a30;display:flex}
.art{width:720px;height:720px;background:url(${cover}) center/cover}
.t{flex:1;padding:56px 48px;display:flex;flex-direction:column;justify-content:center;gap:22px;
 background:linear-gradient(160deg,#14404a,#0f2a30 70%);box-shadow:inset 12px 0 24px -12px #000}
.ep{font:700 34px AH;color:#52c2c3;letter-spacing:.06em;text-transform:uppercase}
h1{font:900 ${h.length > 16 ? 66 : 78}px/1.02 RH;color:#f3ed24}
p{font:700 34px/1.25 AH;color:#f8f8f8}
.show{font:700 26px AH;color:#d49838;margin-top:18px}</style>
<div class=art></div><div class=t><div class=ep>Episode ${n}</div><h1>${h}</h1><p>${s}</p></div>`;
  writeFileSync(`${out}/t.html`, html);
  execFileSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless', '--disable-gpu', '--hide-scrollbars',
    '--window-size=1280,720', '--force-device-scale-factor=1', `--screenshot=${out}/ep${id}-thumbnail.png`, `file://${out}/t.html`], {stdio: 'ignore'});
}
writeFileSync(`${out}/all-descriptions.txt`, all);
unlinkSync(`${out}/t.html`);
