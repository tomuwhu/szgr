const folders = {"17-mintak/":["alias.svg","dallam.flac","dallam.mp3","dallam.wav","kvantalas.svg","negybit.wav"],"19-mintak/":["reszlet.png","torony.bmp","torony.gif","torony.jpg","torony.png","torony.svg","torony.tif","torony.webp"],"18-mintak/":["vonat-10.mp4","vonat-30.mp4","vonat-hevc.mp4","vonat-kicsi.mp4","vonat.avi","vonat.mkv","vonat.png"],"24-abrak/":["csillag.svg","fa.svg","gyuru.svg","halo.svg","hibrid.svg","ido.svg","lan.svg","lanc.svg","sin.svg","sor.svg","szakadas.svg","teljes.svg","terheles.svg"],"16-mintak/":["meres.html","meres.md","meres.xml","meres.xsd"],"15-mintak/":["iso-8859-2.txt","us-ascii.txt","utf-16BE.txt","utf-16le.txt","utf-8.txt"],"26-labor/":["index.html","modell.cjs","nezet.js","stilus.css","szerver.cjs","vezerlo.cjs"]};
const $ = s => document.querySelector(s);
const main = $('main'), nav = $('nav'), search = $('input');
const root = new URL('./', location.href);
const groups = [], chapters = [], pages = [];
let revision = 0;
function element(tag, parent, text, cls) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (cls) node.className = cls;
  parent.append(node);
  return node;
}
function link(parent, text, href) {
  const a = element('a', parent, text);
  a.href = href;
  return a;
}
function route(path) { return '#/' + path; }

// A dokumentumok saját könyvtárához viszonyítunk, a tár neve tetszőleges.
function target(value, file) {
  const url = new URL(value, new URL(file, root));
  if (!url.href.startsWith(root.href)) return url.href;
  const path = decodeURIComponent(url.pathname.slice(root.pathname.length));
  if (path === 'jegyzet.md') return '#/';
  if (path.endsWith('.md') || Object.hasOwn(folders,path)) return route(path + url.hash);
  return url.href;
}
async function read(path) {
  const url = new URL(path, root);
  if (!url.href.startsWith(root.href) || !url.pathname.endsWith('.md')) throw Error('Hibás elérési út.');
  const r = await fetch(url);
  if (!r.ok) throw Error(path+' · HTTP '+r.status);
  return (await r.text()).replace(/^\uFEFF/,'');
}
function catalog(md) {
  let group, parent;
  for (const line of md.split(/\r?\n/)) {
    if (line.startsWith('## ')) {
      group = {name:line.slice(3), id:'temakor-'+(groups.length+1), items:[]};
      groups.push(group);
      continue;
    }
    if (!/^\s*- /.test(line)) continue;
    const refs = [...line.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)];
    if (!refs.length) continue;
    const [,title,path] = refs.shift();
    const item = {title,path,file:path.split('#')[0],refs,children:[],group};
    pages.push(item);
    if (line.startsWith('-')) {
      item.num = title.match(/^([IVX]+\.\d+)\. /)?.[1] || group.name.split('.')[0]+'.'+(group.items.length+1);
      item.title = title.replace(/^(?:[IVX]+\.)?\d+\. /,'');
      parent = item;
      chapters.push(item);
      group.items.push(item);
    } else {
      item.parent = parent;
      const suffix = title.match(/^(?:[IVX]+\.)?\d+(-\d+)\./)?.[1];
      if (suffix) item.legacy = parent.file.slice(0,2)+suffix;
      parent.children.push(item);
    }
  }
}
function resources(parent, item) {
  if (!item?.refs.length) return;
  const bar = element('div',parent,'','links');
  for (const [,text,path] of item.refs) link(bar,text,target(path,'jegyzet.md'));
}
function fold(s) { return s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,''); }
function sidebar() {
  const q = fold(search.value.trim());
  nav.replaceChildren();
  for (const g of groups) {
    const box = element('details',nav);
    const summary = element('summary',box,g.name);
    summary.onclick = event => {
      event.preventDefault();
      const opening = !box.open;
      for (const other of nav.querySelectorAll('details')) other.open = opening && other===box;
      if (!opening) return;
      const section = document.getElementById(g.id);
      if (section) section.scrollIntoView({block:'start'});
    };
    for (const item of g.items) {
      for (const p of q ? [item,...item.children] : [item]) {
        const name = p.num ? p.num+'. '+p.title : p.title;
        if (!fold(name).includes(q) && !p.legacy?.includes(q)) continue;
        const a = link(box,name,route(p.path));
        if (p === current || (!q && p === current?.parent)) {
          box.open = true;
          a.setAttribute('aria-current','page');
        }
      }
    }
    if (!box.querySelector('a')) box.remove();
    if (!q && !current && g === groups[0]) box.open = true;
  }
  if (q && !nav.querySelector('details[open]') && nav.firstElementChild) nav.firstElementChild.open = true;
  for (const section of $('#supplements').content.querySelectorAll('section')) {
    const title = section.querySelector('h2').textContent;
    if (!fold(title).includes(q)) continue;
    const jump = link(nav,title,'#/#'+section.id);
    jump.className = 'supplement-link';
    if (location.hash === jump.hash) jump.setAttribute('aria-current','location');
  }
  if (!nav.children.length) nav.textContent = 'Nincs ilyen cím.';
  const active = nav.querySelector('[aria-current]');
  nav.scrollTop = active ? active.getBoundingClientRect().top-nav.getBoundingClientRect().top+nav.scrollTop-70 : 0;
}
function home() {
  main.append($('#cover').content.cloneNode(true));
  $('#stats').textContent = groups.length+' témakör  ·  '+chapters.length+' fejezet  ·  '+(pages.length-chapters.length)+' kiegészítő anyag';
  for (const group of groups) {
    const section = element('section',main);
    section.id = group.id;
    element('h2',section,group.name);
    for (const item of group.items) {
      const unit = element('div',section,'','unit');
      const row = element('div',unit,'','row');
      element('b',row,item.num);
      link(row,item.title,route(item.path));
      resources(unit,item);
      extras(unit,item);
    }
  }
  main.append($('#supplements').content.cloneNode(true));
  groupedIndex($('#kiegeszitok'), item=>item.children.length, extraRows);
  groupedIndex($('#laborok'), item=>[item,...item.children].some(p=>projects(p).length), projectRows);
  const pdfs = $('#pdfek');
  groupedIndex(pdfs, item=>[item,...item.children].some(p=>pdfRefs(p).length), pdfRows);
  const count = pdfs.querySelectorAll('[download]').length;
  const extra = pdfs.querySelectorAll('.extra [download]').length;
  $('#pdf-summary').textContent = count+' PDF · '+(count-extra)+' alfejezet és '+extra+' kiegészítő anyag';
}
function pdfRefs(page) {
  return page.refs.filter(([, ,path])=>/\.pdf(?:[?#]|$)/i.test(path));
}
function pdfRows(block,item) {
  for (const page of [item,...item.children]) {
    for (const [,label,path] of pdfRefs(page)) {
      const row = page===item ? block.querySelector('h4') : element('div',block,'','extra');
      if (page!==item) link(row,page.title,route(page.path));
      const a = link(row,'↓ '+label,target(path,'jegyzet.md'));
      a.download = '';
      a.setAttribute('aria-label',page.title+' – PDF letöltése');
    }
  }
}
function groupedIndex(index, include, render) {
  for (const group of groups) {
    const parents = group.items.filter(include);
    if (!parents.length) continue;
    element('h3',index,group.name);
    for (const item of parents) {
      const block = element('div',index,'','supplement-group');
      link(element('h4',block),item.num+'. '+item.title,route(item.path));
      render(block,item);
    }
  }
}
function projects(page) {
  return page.refs.filter(([,label,path]) =>
    /\.(html?|zip|cjs|js|c|asm|sh|cmd|ps1)(?:[?#]|$)/i.test(path) ||
    /szimulátor|forráskód/i.test(label)
  ).filter(([,label])=>label!=='Utasításkészlet');
}
function projectRows(block,item) {
  for (const page of [item,...item.children]) {
    const refs = projects(page);
    if (!refs.length) continue;
    const row = element('div',block,'','extra');
    if (page !== item) link(row,page.title,route(page.path));
    const bar = element('div',row,'','links');
    for (const [,label,path] of refs) {
      const source = /\.(cjs|js|c|asm|sh|cmd|ps1)$/i.exec(path);
      const download = source || path.endsWith('.zip');
      const text = source ? label+' (.'+source[1]+')' : label;
      const a = link(bar,(download?'↓ ':'')+text,target(path,'jegyzet.md'));
      if (download) a.download = '';
      if (/\.html?$/i.test(path) || label==='Szimulátor') a.className='launch';
    }
    if (page.file==='26-internetes-rendszerek.md') element('small',row,'Helyi Node.js-szerver szükséges');
  }
}
function extras(node,item) {
  if (!item?.children.length) return;
  const details = element('details',node);
  element('summary',details,'Kiegészítő anyagok ('+item.children.length+')');
  extraRows(details,item);
}
function extraRows(details,item) {
  for (const child of item.children) {
    const div = element('div',details,'','extra');
    link(div,child.title,route(child.path));
    resources(div,child);
  }
}

// A TeX-et még a Markdown kiemelései előtt, a kódblokkokon kívül olvassuk.
function math(display) {
  const pattern = display ? /^\$\$([\s\S]+?)\$\$[ \t]*(?:\n|$)/ : /^\$(?![\s$])((?:\\.|[^$\\\n])+?)\$(?!\d)/;
  return {
    name:display?'formula':'inlineFormula',level:display?'block':'inline',
    start(src) { return src.indexOf(display?'\n$$':'$'); },
    tokenizer(src) {
      const m = pattern.exec(src);
      if (m) return {type:display?'formula':'inlineFormula',raw:m[0],text:m[1]};
    },
    renderer(t) {
      return katex.renderToString(t.text.trim(),{displayMode:display,throwOnError:false,strict:false});
    }
  };
}
function article(md,file) {
  const bar = element('div',main,'','links');
  link(bar,'← Tartalomjegyzék','#/');
  if (current?.parent) {
    link(bar,current.parent.num+'. fejezet',route(current.parent.path));
    link(bar,'Összes kiegészítő anyag','#/#kiegeszitok');
  }
  link(bar,'Markdown',file).download = '';
  resources(main,current);
  const body = element('article',main);
  // Csak a projekt saját Markdown-fájljai kerülnek ide.
  body.innerHTML = marked.parse(md);
  for (const a of body.querySelectorAll('a[href]')) a.href = target(a.getAttribute('href'),file);
  for (const img of body.querySelectorAll('[src]')) img.src = new URL(img.getAttribute('src'),new URL(file,root));
  extras(main,current);
  if (!current) return;
  const list = current.parent?.children || chapters;
  const i = list.indexOf(current);
  const pager = element('div',main,'','pager');
  if (i) link(pager,'← Előző',route(list[i-1].path));
  link(pager,'Tartalomjegyzék','#/');
  if (list[i+1]) link(pager,'Következő →',route(list[i+1].path));
}
function menu(open) {
  $('#side').classList.toggle('open',open);
  $('#menu').setAttribute('aria-expanded',open);
}
let current;
async function show() {
  const id = ++revision;
  menu(false);
  try {
    const [file,anchor] = decodeURIComponent(location.hash.slice(2)).split('#');
    current = pages.find(p=>p.file===file);
    sidebar();
    main.replaceChildren();
    document.title = (current ? current.title+' · ' : '')+'Számítógépes rendszerek';
    if (!file) home();
    else if (Object.hasOwn(folders,file)) {
      link(main,'← Tartalomjegyzék','#/');
      element('h1',main,file.slice(0,-1));
      for (const name of folders[file]) link(element('p',main),name,file+name).download = name;
    } else {
      main.textContent = 'Betöltés…';
      const md = await read(file);
      if (id !== revision) return;
      main.replaceChildren();
      article(md,file);
    }
    main.focus({preventScroll:true});
    window.scrollTo(0,0);
    if (anchor) {
      await document.fonts.ready;
      if (id === revision) document.getElementById(anchor)?.scrollIntoView();
    }
  } catch (e) { if (id === revision) failure(e); }
}
function failure(e) {
  main.textContent = 'Betöltési hiba · '+e.message;
  link(element('p',main),'Vissza a tartalomjegyzékhez','#/');
}
async function init() {
  if (location.protocol==='file:') throw Error('A Markdown betöltéséhez nyisd meg az oldalt GitHub Pages-en vagy helyi webszerveren.');
  if (!window.marked || !window.katex) throw Error('A megjelenítő könyvtárak nem érhetők el. Ellenőrizd az internetkapcsolatot.');
  marked.use({extensions:[math(true),math(false)]});
  catalog(await read('jegyzet.md'));
  search.oninput = sidebar;
  $('#tananyag').onclick = event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    search.value = '';
    if (location.hash === '#/') show();
    else location.hash = '#/';
  };
  $('#menu').onclick = () => menu(!$('#side').classList.contains('open'));
  document.addEventListener('keydown',e=>{if(e.key==='Escape') menu(false)});
  document.addEventListener('click',e=>{
    if (e.target.closest('a')?.href===location.href) {
      menu(false);
      if (location.hash.startsWith('#/#')) document.getElementById(location.hash.slice(3))?.scrollIntoView();
    }
  });
  window.addEventListener('hashchange',show);
  await show();
}
init().catch(failure);
