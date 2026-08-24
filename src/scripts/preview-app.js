/* preview-app.js — entry point for the single-file offline build.
   Same components as the Astro site, but hash-routed: #/en/sorting/bubble */

import { SORTS, SEARCHES, META } from './meta.js';
import { mount } from './ui.js';
import { petSVG } from './pet.js';
import { getTheme, toggleTheme } from './theme.js';
import * as sound from './sound.js';
import { en } from '../i18n/en';
import { hi } from '../i18n/hi';

const DICTS = { en, hi };
const LANGS = ['en', 'hi'];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ── routing ── */
function parseHash() {
  const parts = (location.hash.slice(2) || '').split('/').filter(Boolean);
  const lang = LANGS.includes(parts[0]) ? parts.shift() : 'en';
  return { lang, parts };
}
const link = (lang, path = '') => `#/${lang}${path ? '/' + path : '/'}`;

/* ── chrome ── */
function topbar(lang, parts) {
  const d = DICTS[lang];
  const labels = {
    themeToLight: d.ui.themeToLight, themeToDark: d.ui.themeToDark,
    sfxOn: d.ui.sfxOn, sfxOff: d.ui.sfxOff, musicOn: d.ui.musicOn, musicOff: d.ui.musicOff
  };
  const rest = parts.join('/');
  return `<div class="chrome" data-chrome data-labels='${esc(JSON.stringify(labels))}'>
    <a class="brand" href="${link(lang)}"><span class="brand-dot">🦉</span>${esc(d.site.brand)}</a>
    <div class="chrome-tools">
      <nav class="langsw">${LANGS.map(l =>
        `<a class="langopt${l === lang ? ' on' : ''}" href="${link(l, rest)}">${DICTS[l].short}</a>`).join('')}</nav>
      <button class="iconbtn" data-sfx-toggle type="button">🔇</button>
      <button class="iconbtn" data-music-toggle type="button">🎬</button>
      <button class="iconbtn" data-theme-toggle type="button">☀️</button>
    </div>
  </div>`;
}

function wireChrome() {
  const bar = document.querySelector('[data-chrome]');
  if (!bar) return;
  const labels = JSON.parse(bar.dataset.labels || '{}');
  const themeBtn = bar.querySelector('[data-theme-toggle]');
  const sfxBtn = bar.querySelector('[data-sfx-toggle]');
  const musicBtn = bar.querySelector('[data-music-toggle]');

  const paint = () => {
    const dark = getTheme() === 'dark';
    themeBtn.textContent = dark ? '☀️' : '🌙';
    themeBtn.title = dark ? labels.themeToLight : labels.themeToDark;
    sfxBtn.textContent = sound.state.sfx ? '🔊' : '🔇';
    sfxBtn.title = sound.state.sfx ? labels.sfxOn : labels.sfxOff;
    musicBtn.textContent = sound.state.music ? '🎵' : '🎬';
    musicBtn.title = sound.state.music ? labels.musicOn : labels.musicOff;
  };
  themeBtn.onclick = () => { toggleTheme(); paint(); sound.play('click'); };
  sfxBtn.onclick = () => { sound.toggleSfx(); paint(); };
  musicBtn.onclick = () => { sound.toggleMusic(); paint(); };
  paint();
}

/* ── views ── */
const home = (lang) => {
  const d = DICTS[lang];
  return `<div class="wrap">
  <header class="hero">
    <p class="kicker">${esc(d.site.kicker)}</p>
    <h1>${esc(d.site.heroA)} <em>${esc(d.site.heroEm)}</em></h1>
    <p>${esc(d.site.heroSub)}</p>
    <div class="herowl">${petSVG('happy', 120)}</div>
  </header>
  <div class="menu">
    <a class="gate" href="${link(lang, 'sorting')}"><span class="big">🗂️</span><h2>${esc(d.site.sorting)}</h2>
      <p>${esc(d.site.sortingBlurb)}</p><span class="n">${esc(d.site.nAlgos(SORTS.length))}</span></a>
    <a class="gate" href="${link(lang, 'searching')}"><span class="big">🔍</span><h2>${esc(d.site.searching)}</h2>
      <p>${esc(d.site.searchingBlurb)}</p><span class="n">${esc(d.site.nAlgos(SEARCHES.length))}</span></a>
  </div>
  <p class="foot">${esc(d.site.foot)}</p></div>`;
};

const menu = (lang, kind) => {
  const d = DICTS[lang];
  const list = kind === 'searching' ? SEARCHES : SORTS;
  return `<div class="wrap">
  <header class="hero"><a class="back" href="${link(lang)}">${esc(d.site.home)}</a>
    <h1>${esc(kind === 'searching' ? d.site.searching : d.site.sorting)}</h1>
    <p>${esc(kind === 'searching' ? d.site.searchingPick : d.site.sortingPick)}</p></header>
  <div class="cardgrid">${list.map(a => `
    <a class="acard" href="${link(lang, `${a.kind}/${a.slug}`)}">
      <span style="font-size:30px">${a.emoji}</span>
      <h3>${esc(d.algo[a.slug].name)}</h3><p>${esc(d.algo[a.slug].tagline)}</p>
      <span class="cx"><span><b>${a.avg}</b> ${esc(d.site.average)}</span><span><b>${a.space}</b> ${esc(d.site.space)}</span>${kind === 'searching' ? '' : `<span><b>${a.stable}</b></span>`}</span>
    </a>`).join('')}</div></div>`;
};

function route() {
  const root = document.getElementById('root');
  const { lang, parts } = parseHash();
  const d = DICTS[lang];
  document.documentElement.lang = d.htmlLang;
  document.title = d.site.title;
  window.scrollTo(0, 0);

  let body;
  if (!parts.length) body = home(lang);
  else if (parts.length === 1) body = menu(lang, parts[0] === 'searching' ? 'searching' : 'sorting');
  else {
    const a = META[parts[1]];
    if (!a) { location.hash = link(lang); return; }
    body = `<div id="app" data-algo="${a.slug}" data-lang="${lang}" data-home="${link(lang, a.kind)}"></div>`;
  }

  root.innerHTML = topbar(lang, parts) + body;
  wireChrome();
  const app = document.getElementById('app');
  if (app) mount(app, d);
}

addEventListener('hashchange', route);
route();
