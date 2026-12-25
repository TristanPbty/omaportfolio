(() => {
  const $ = id => document.getElementById(id);
  const themeSelect = $('theme-select');
  const wallpaperImg = document.querySelector('.wallpaper-img');
  const buttons = Array.from(document.querySelectorAll('.ws[data-page]'));
  const windowEl = $('window');
  const overview = $('overview');
  const titleText = $('window-title-text');
  const meta = $('window-meta');

  const I18N = {
    fr: {
      'theme.label':'thème',
      'hero.kicker':'portfolio / dev',
      'hero.lead':"Étudiant en France, j’aime coder et créer des projets web, Minecraft et Discord. Je touche un peu à tout et j’apprends en construisant.",
      'btn.sites':'Mes sites ↗',
      'about.title':'À propos',
      'about.text':"Je suis TristanPbty, un étudiant basé en France. J’aime développer des petits projets utiles ou fun : des outils web, des trucs autour de Minecraft, et des projets Discord. Mon objectif : apprendre, expérimenter, et publier.",
      'info.title':'Infos','info.role.k':'Rôle','info.role.v':'Étudiant / dev','info.loc.k':'Localisation','info.interests.k':'Intérêts','info.style.k':'Style',
      'skills.title':'Compétences','skills.more':'Un peu de tout',
      'projects.title':'Projets',
      'p.omamc':"Boîte à outils Minecraft (coords, color codes, skins, etc.) en style Omarchy.",
      'p.omaclock':"Horloge / chrono / minuteur dans un style Omarchy.",
      'p.omawatermark':"Ajoute un filigrane texte sur une image, localement dans le navigateur.",
      'p.omacolor':"Convertisseur de couleurs (HEX/RGB/HSL) avec palette.",
      'p.omaqr':"Générateur de QR codes simple et rapide.",
      'p.more.title':'Plus de projets','p.more':"Retrouve tous mes repos et expériences sur GitHub.",
      'contact.title':'Contact','contact.sites':'Sites',
      'disclaimer':'© TristanPbty — fait avec le style Omarchy / Tokyo Night.'
    },
    en: {
      'theme.label':'theme',
      'hero.kicker':'portfolio / dev',
      'hero.lead':"Student in France. I like coding and building web, Minecraft and Discord projects. I enjoy learning by making things.",
      'btn.sites':'My sites ↗',
      'about.title':'About',
      'about.text':"I'm TristanPbty, a student based in France. I like building small useful or fun projects: web tools, Minecraft-related stuff, and Discord projects. My goal: learn, experiment, and ship.",
      'info.title':'Info','info.role.k':'Role','info.role.v':'Student / dev','info.loc.k':'Location','info.interests.k':'Interests','info.style.k':'Style',
      'skills.title':'Skills','skills.more':'A bit of everything',
      'projects.title':'Projects',
      'p.omamc':"Minecraft toolbox (coords, color codes, skins, etc.) in Omarchy style.",
      'p.omaclock':"Clock / stopwatch / timer in Omarchy style.",
      'p.omawatermark':"Add a text watermark to an image, locally in your browser.",
      'p.omacolor':"Color converter (HEX/RGB/HSL) with palette.",
      'p.omaqr':"Simple and fast QR code generator.",
      'p.more.title':'More projects','p.more':"Find all my repos and experiments on GitHub.",
      'contact.title':'Contact','contact.sites':'Sites',
      'disclaimer':'© TristanPbty — built with Omarchy / Tokyo Night style.'
    }
  };
  function detectLang(){ const p=Array.isArray(navigator.languages)&&navigator.languages.length?navigator.languages:[navigator.language||'en']; for(const l of p){ if(String(l).toLowerCase().startsWith('fr')) return 'fr'; } return 'en'; }
  const lang = detectLang();
  const t = k => (I18N[lang]&&I18N[lang][k]) || I18N.en[k] || k;
  function applyI18n(){ document.documentElement.lang=lang; document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n)); document.querySelectorAll('[data-i18n-html]').forEach(el=>el.innerHTML=t(el.dataset.i18nHtml)); }

  function setActive(pageId,opts={}){
    const btn=buttons.find(b=>b.dataset.page===pageId); if(!btn) return; const isDesktop=pageId==='desktop';
    buttons.forEach(b=>{const a=b.dataset.page===pageId; b.classList.toggle('active',a); b.setAttribute('aria-current',a?'page':'false');});
    if(windowEl) windowEl.classList.toggle('hidden-window', isDesktop);
    if(overview) overview.hidden=!isDesktop;
    if(isDesktop){ document.title='Omaportfolio — Sommaire'; if(overview&&!opts.silent){ overview.classList.remove('opening'); void overview.offsetWidth; overview.classList.add('opening'); } }
    else { titleText.textContent='portfolio'; meta.textContent=`${btn.dataset.index} / ${buttons.length}`; document.title='Omaportfolio — TristanPbty'; if(!opts.silent){ windowEl.classList.remove('opening'); void windowEl.offsetWidth; windowEl.classList.add('opening'); } }
    history.replaceState(null,'',`#${pageId}`);
  }
  buttons.forEach(btn=>btn.addEventListener('click',()=>setActive(btn.dataset.page)));
  document.querySelectorAll('[data-goto]').forEach(btn=>btn.addEventListener('click',()=>setActive(btn.dataset.goto)));

  // theme
  const THEME_KEY='omarchy-site-theme';
  function hexToRgb2(hexv){const m=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hexv||''); if(!m) return null; return {r:parseInt(m[1],16),g:parseInt(m[2],16),b:parseInt(m[3],16)};}
  function rgba(hexv,a){const c=hexToRgb2(hexv); if(!c) return `rgba(0,0,0,${a})`; return `rgba(${c.r}, ${c.g}, ${c.b}, ${a})`;}
  function applyTheme(theme){const root=document.documentElement; const isLight=theme.mode==='light'; root.style.setProperty('--bg',theme.bg); root.style.setProperty('--bg-dark',theme.bgDark); root.style.setProperty('--bg-darker',theme.bgDark); root.style.setProperty('--bg-lighter',theme.bgLighter); root.style.setProperty('--bg-selection',theme.selection); root.style.setProperty('--fg',theme.fg); root.style.setProperty('--fg-dark',theme.fgDark); root.style.setProperty('--fg-light',theme.fg); root.style.setProperty('--fg-bright',theme.fgBright); root.style.setProperty('--accent',theme.accent); root.style.setProperty('--accent-soft',rgba(theme.accent,0.14)); root.style.setProperty('--accent-glow',rgba(theme.accent,0.28)); root.style.setProperty('--green',theme.green); root.style.setProperty('--cyan',theme.cyan); root.style.setProperty('--magenta',theme.magenta); root.style.setProperty('--border',theme.border); root.style.setProperty('--border-active',theme.accent); root.style.setProperty('--muted',theme.border); root.style.setProperty('--yellow',theme.yellow||'#e0af68'); root.style.setProperty('--red',theme.red||'#f7768e'); document.body.style.background=theme.bgDark; if(theme.wallpaper&&wallpaperImg){wallpaperImg.src=theme.wallpaper;} const overlay=document.querySelector('.wallpaper-overlay'); if(overlay){overlay.style.background=isLight?`radial-gradient(ellipse 80% 60% at 50% 40%, ${rgba(theme.bg,0.10)}, ${rgba(theme.bgDark,0.35)}), linear-gradient(180deg, ${rgba(theme.bg,0.10)} 0%, ${rgba(theme.bgDark,0.30)} 100%)`:`radial-gradient(ellipse 80% 60% at 50% 40%, ${rgba(theme.bgDark,0.08)}, ${rgba(theme.bgDark,0.35)}), linear-gradient(180deg, ${rgba(theme.bgDark,0.08)} 0%, ${rgba(theme.bgDark,0.28)} 100%)`; if(wallpaperImg) wallpaperImg.style.filter=isLight?'saturate(0.85) brightness(0.95)':'saturate(0.9) brightness(0.88)';} if(themeSelect){themeSelect.style.background=rgba(theme.bgLighter,0.85); themeSelect.style.color=theme.fg; themeSelect.style.borderColor=theme.border;} try{localStorage.setItem(THEME_KEY,theme.id);}catch(_){} }
  async function initThemes(){ if(!themeSelect) return; let themes=Array.isArray(window.OMARCHY_THEMES)?window.OMARCHY_THEMES:[]; if(!themes.length){ try{ const res=await fetch('assets/themes.json'); themes=await res.json(); }catch(e){ return; } } themeSelect.innerHTML=''; themes.forEach(t=>{ const opt=document.createElement('option'); opt.value=t.id; opt.textContent=t.name; themeSelect.appendChild(opt); }); const params=new URLSearchParams(location.search); const paramTheme=params.get('theme'); const saved=(()=>{try{return localStorage.getItem(THEME_KEY);}catch(_){return null;}})(); const defaultId='tokyo-night'; const initialId=(paramTheme&&themes.find(t=>t.id===paramTheme)?paramTheme:null)||(themes.find(t=>t.id===saved)?saved:defaultId); themeSelect.value=initialId; const initialTheme=themes.find(t=>t.id===initialId)||themes[0]; if(initialTheme) applyTheme(initialTheme); themeSelect.addEventListener('change',()=>{ const t=themes.find(x=>x.id===themeSelect.value); if(t) applyTheme(t); }); }

  applyI18n();
  const initial=(location.hash||'#home').replace('#',''); setActive(['home','desktop'].includes(initial)?initial:'home',{silent:true});
  initThemes();
})();
