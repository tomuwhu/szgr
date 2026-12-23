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
const sources = new Map();
function read(path) {
  if (!sources.has(path)) sources.set(path,fetchMarkdown(path).catch(error=>{
    sources.delete(path);
    throw error;
  }));
  return sources.get(path);
}
async function fetchMarkdown(path) {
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
  if (search.value.trim()) {
    selectResult();
    return;
  }
  $('#results').hidden = true;
  nav.hidden = false;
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
      const a = link(box,item.num+'. '+item.title,route(item.path));
      if (item === current || item === current?.parent) {
        box.open = true;
        a.setAttribute('aria-current','page');
      }
    }
    if (!box.querySelector('a')) box.remove();
    if (!current && g === groups[0]) box.open = true;
  }
  for (const section of $('#supplements').content.querySelectorAll('section')) {
    const title = section.querySelector('h2').textContent;
    const jump = link(nav,title,'#/#'+section.id);
    jump.className = 'supplement-link';
    if (location.hash === jump.hash) jump.setAttribute('aria-current','location');
  }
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
      const hit=highlightHit(anchor);
      if (hit) await Promise.allSettled([...main.querySelectorAll('img')].map(img=>img.decode()));
      await document.fonts.ready;
      if (id !== revision) return;
      if (hit) hit.scrollIntoView({block:'center',inline:'nearest'});
      else document.getElementById(anchor)?.scrollIntoView();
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
  search.oninput = searchInput;
  search.onkeydown = e=>{
    if (e.key==='Enter') $('#matches a')?.click();
  };
  $('#tananyag').onclick = event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    search.value = '';
    searchInput();
    if (location.hash === '#/') show();
    else location.hash = '#/';
  };
  $('#menu').onclick = () => menu(!$('#side').classList.contains('open'));
  document.addEventListener('keydown',e=>{if(e.key==='Escape') menu(false)});
  document.addEventListener('click',e=>{
    const clicked=e.target.closest('a');
    if (clicked?.href===location.href) {
      menu(false);
      if (clicked.closest('#matches') && $('#located-hit')) {
        e.preventDefault();
        $('#located-hit').scrollIntoView({block:'center',inline:'nearest'});
      }
      if (location.hash.startsWith('#/#')) document.getElementById(location.hash.slice(3))?.scrollIntoView();
    }
  });
  window.addEventListener('hashchange',show);
  await show();
}
// Az index és a megnyitott cikk ugyanazokat a szövegegységeket használja.
// A DOM-csomópontokat csak a kiemelés idejére tartjuk meg.
function textBlocks(root) {
  const blocks = [];
  const walker = document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  let block;
  for (let node=walker.nextNode();node;node=walker.nextNode()) {
    const parent = node.parentElement;
    if (!parent || parent.closest('script,style,.katex-html')) continue;
    const formula = parent.closest('.katex');
    if (formula && parent.tagName.toLowerCase()!=='annotation') continue;
    const host = parent.closest('h1,h2,h3,h4,h5,h6,p,li,td,th,pre,blockquote,.katex-display') || parent;
    if (block?.host!==host) {
      if (!node.data.trim()) continue;
      block={host,raw:'',parts:[]};
      blocks.push(block);
    }
    block.parts.push({node,offset:block.raw.length,formula});
    block.raw+=node.data;
  }
  return blocks;
}

const documents = new Map();
let indexing, timer, requestNumber=0;
function searchFiles() {
  const files = pages.map(p=>({file:p.file,title:p.num?p.num+'. '+p.title:p.title,legacy:p.legacy}));
  files.push({file:'jegyzet.md',title:'Tartalomjegyzék'},
    {file:'01-kiegészítő-anyagok/README.md',title:'I.1. Kiegészítő anyagok'},
    {file:'02-kiegészítő-anyagok/README.md',title:'I.2. Kiegészítő anyagok'});
  for (const [dir,names] of Object.entries(folders)) {
    for (const name of names) if (name.endsWith('.md')) files.push({file:dir+name});
  }
  return files;
}
function indexDocument(doc,md) {
  const template=document.createElement('template');
  template.innerHTML=marked.parse(md);
  const title=doc.title || template.content.querySelector('h1')?.textContent || doc.file;
  let section='';
  const blocks=textBlocks(template.content).map(({host,raw},index)=>{
    const text=raw.replace(/\s+/gu,' ').trim();
    const heading=/^H[1-6]$/.test(host.tagName);
    if (heading) section=host.tagName==='H1'?'':text;
    return {index,text,key:fold(text),heading,section:heading?'':section};
  });
  documents.set(doc.file,{...doc,title,blocks});
}
async function buildIndex() {
  const files=searchFiles();
  const pending=files.filter(doc=>!documents.has(doc.file));
  let done=files.length-pending.length;
  async function loadNext() {
    while (pending.length) {
      const doc=pending.shift();
      try { indexDocument(doc,await read(doc.file)); }
      catch (error) { console.warn(doc.file,error); }
      $('#status').textContent='Keresőindex készül… '+(++done)+' / '+files.length;
      await new Promise(resolve=>setTimeout(resolve,0));
    }
  }
  await Promise.all(Array.from({length:6},loadNext));
  return files;
}

// Korlátozott Damerau–Levenshtein-távolság (OSA). Szomszédos betűk
// felcserélése egy lépés. Csak a megengedett sávban számolunk.
function distance(a,b,limit) {
  if (a===b) return 0;
  if (Math.abs(a.length-b.length)>limit) return limit+1;
  let previous=Array.from({length:b.length+1},(_,i)=>i), older;
  for (let i=1;i<=a.length;i++) {
    const row=[i];
    let best=i;
    for (let j=Math.max(1,i-limit);j<=Math.min(b.length,i+limit);j++) {
      let cost=Math.min((previous[j]??Infinity)+1,(row[j-1]??Infinity)+1,
        previous[j-1]+Number(a[i-1]!==b[j-1]));
      if (i>1 && j>1 && a[i-1]===b[j-2] && a[i-2]===b[j-1])
        cost=Math.min(cost,older[j-2]+1);
      row[j]=cost;
      best=Math.min(best,cost);
    }
    if (best>limit) return limit+1;
    older=previous;
    previous=row;
  }
  return previous[b.length];
}
function findMatches(q,files) {
  const exact=[],near=[];
  const words=q.split(' ');
  const fuzzy=q.length<=100 && /^[\p{L}\d]+(?: [\p{L}\d]+)*$/u.test(q) && /\p{L}/u.test(q);
  const costs=words.map(word=>{
    const limit=word.length<3?0:word.length<6?1:word.length<10?2:3;
    const memo=new Map();
    return candidate=>{
      if (word===candidate) return 0;
      if (!limit || Math.abs(candidate.length-word.length)>limit) return Infinity;
      if (!memo.has(candidate)) {
        const d=distance(word,candidate,limit);
        memo.set(candidate,d<=limit?d:Infinity);
      }
      return memo.get(candidate);
    };
  });
  for (const {file} of files) {
    const doc=documents.get(file);
    if (!doc) continue;
    for (const block of doc.blocks) {
      const {key,heading,index}=block;
      let start=key.indexOf(q),length=q.length;
      if (start<0 && !index && doc.legacy===q) {
        start=0;
        length=doc.title.split('. ')[0].length;
      }
      if (start>=0) {
        const whole=!/[\p{L}\d]/u.test((key[start-1]||'')+(key[start+length]||''));
        exact.push({doc,block,start,length,score:(whole?0:2)+(heading?0:3)+(index?1:0)});
        continue;
      }
      if (!fuzzy) continue;
      const tokens=[...key.matchAll(/[\p{L}\d]+/gu)];
      let score=Infinity;
      for(let i=0;i+words.length<=tokens.length;i++) {
        let d=0;
        for(let j=0;j<words.length && d<score;j++) d+=costs[j](tokens[i+j][0]);
        if (d>=score || d>3) continue;
        const end=tokens[i+words.length-1];
        start=tokens[i].index;
        length=end.index+end[0].length-start;
        score=d;
      }
      if (score<Infinity) near.push({doc,block,start,length,score:score*4+(heading?0:1)});
    }
  }
  const rank=(a,b)=>a.score-b.score;
  return [exact.sort(rank),near.sort(rank)];
}

function selectResult() {
  for (const a of document.querySelectorAll('#matches a')) {
    if (a.href===location.href) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
}
function resultList(title,items) {
  if (!items.length) return;
  const area=element('div',$('#matches'));
  element('h3',area,title+' ('+items.length+')');
  let shown=0;
  function more() {
    const batch=items.slice(shown,shown+10);
    for(const {doc,block,start,length} of batch) {
      const anchor=['hit',block.index,start,length].join('-');
      const a=link(area,'',route(doc.file+'#'+anchor));
      element('b',a,doc.title);
      if (block.section) element('div',a,block.section,'context');
      const snippet=element('span',a), end=start+length;
      const text=block.text;
      snippet.append((start>42?'…':'')+text.slice(Math.max(0,start-42),start));
      element('mark',snippet,text.slice(start,end),'hit');
      snippet.append(text.slice(end,end+60)+(text.length>end+60?'…':''));
    }
    shown+=batch.length;
    if (shown<items.length) {
      const button=element('button',area,'További találatok');
      button.onclick=()=>{button.remove();more()};
    }
    selectResult();
  }
  more();
}
function searchInput() {
  const q=fold(search.value.trim().replace(/\s+/gu,' '));
  const id=++requestNumber;
  clearTimeout(timer);
  if (!q) {sidebar();return}
  nav.hidden=true;
  $('#results').hidden=false;
  $('#matches').replaceChildren();
  $('#status').textContent='Keresés…';
  timer=setTimeout(async()=>{
    indexing ??= buildIndex();
    const files=await indexing;
    if (id!==requestNumber) return;
    const [exact,near]=findMatches(q,files);
    const missing=files.filter(f=>!documents.has(f.file));
    if (missing.length) indexing=undefined;
    const found=new Set([...exact,...near].map(hit=>hit.doc.file));
    const collections=[...$('#supplements').content.querySelectorAll('section')]
      .filter(section=>fold(section.querySelector('h2').textContent).includes(q));
    const status=$('#status');
    status.textContent=found.size?found.size+' dokumentumban van találat.':collections.length?'Gyűjtemények':'Nincs találat.';
    if (missing.length) status.append(' Nem sikerült betölteni: '+missing.map(f=>f.file).join(', '));
    for (const section of collections) {
      const title=section.querySelector('h2').textContent;
      link($('#matches'),title,'#/#'+section.id);
    }
    resultList('Pontos találatok',exact);
    resultList('Hasonló találatok',near);
    $('#results').scrollTop=0;
  },200);
}

// Az összecsukott szóközök és ékezetek után visszakeressük az eredeti
// karakterhatárokat. A kiemelés átívelhet több formázott szövegcsomóponton.
function highlightHit(anchor) {
  const match=/^hit-(\d+)-(\d+)-(\d+)$/.exec(anchor);
  const article=$('article');
  if (!match || !article) return;
  const [,index,start,length]=match.map(Number);
  const block=textBlocks(article)[index];
  if (!block) return;
  const offsets=[];
  for(const token of block.raw.matchAll(/\s+|\P{M}\p{M}*/gu)) {
    const size=token[0].trim()?fold(token[0]).length:Number(offsets.length>0);
    for(let i=0;i<size;i++) offsets.push(token.index);
  }
  const from=offsets[start], to=offsets[start+length]??block.raw.length;
  if (from==null || !length) return;
  let first;
  for (const {node,offset,formula} of block.parts) {
    const left=Math.max(0,from-offset),right=Math.min(node.length,to-offset);
    if (left>=right) continue;
    if (formula) {
      formula.classList.add('math-hit');
      first??=formula;
    } else {
      const range=document.createRange();
      range.setStart(node,left);
      range.setEnd(node,right);
      const mark=document.createElement('mark');
      mark.className='hit';
      range.surroundContents(mark);
      first??=mark;
    }
  }
  if (first) first.id='located-hit';
  return first;
}
init().catch(failure);
