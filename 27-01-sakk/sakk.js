import { Chess } from './vendor/chess.js';

const $ = s => document.querySelector(s);
const game = new Chess(), board = $('#board'), cells = new Map();
const names = {p:'gyalog',r:'bástya',b:'futó',n:'huszár',q:'vezér',k:'király'};
// Mindkét oldal ugyanazt a hat SVG-sablont használja. A színeket a CSS adja.
const shapes = {
  p: '<path d="M19 21a7 7 0 1 1 10 0q5 3 5 6h-4q0 6 6 10H12q6-4 6-10h-4q0-3 5-6Z"/><path class="detail" d="M17 27h14"/>',
  r: '<path d="M10 8h6v6h5V8h6v6h5V8h6v12l-5 4v8l4 5H11l4-5v-8l-5-4Z"/><path class="detail" d="M12 20h24M16 24h16M16 32h16"/>',
  n: '<path d="M12 37q1-7 9-12l-3-1-6 4-6-4 3-6 8-7 1-7 6 5C35 9 40 22 37 37Z"/><path class="detail" d="M24 13q10 5 8 19M21 25l4-5M10 23l1-1"/><circle class="eye" cx="18" cy="16" r="1.6"/>',
  b: '<circle cx="24" cy="7" r="3"/><path d="M24 10C18 15 9 22 19 29q0 5-8 8h26q-8-3-8-8c10-7 1-14-5-19Z"/><path class="detail" d="M29 15l-6 8M18 29h12M19 32h10"/>',
  q: '<path d="M13 29 6 13l11 9-2-13 5 7 4-10 4 10 5-7-2 13 11-9-7 16-2 3 4 5H11l4-5Z"/><circle cx="6" cy="13" r="2.4"/><circle cx="15" cy="9" r="2.4"/><circle cx="24" cy="6" r="2.4"/><circle cx="33" cy="9" r="2.4"/><circle cx="42" cy="13" r="2.4"/><path class="detail" d="M14 28q10-3 20 0M16 32q8-2 16 0"/>',
  k: '<path d="M22 4h4v4h5v4h-5v6h-4v-6h-5V8h5Z"/><path d="M14 30C-1 16 16 10 24 21c8-11 25-5 10 9l-1 3 4 4H11l4-4Z"/><path class="detail" d="M24 21v6M14 30q10-4 20 0M15 33q9-3 18 0"/>'
};
const icons = {};
for (const [type, shape] of Object.entries(shapes)) {
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 48 48');
  svg.setAttribute('aria-hidden','true');
  svg.setAttribute('class','chess-piece');
  svg.dataset.type=type;
  svg.innerHTML=shape+'<path d="M12 37h24q4 0 4 6H8q0-6 4-6Z"/><path class="detail" d="M13 37h22"/>';
  icons[type]=svg;
}
for (const button of document.querySelectorAll('dialog button')) {
  button.prepend(icons[button.value].cloneNode(true));
}
let engine, ready=false, selected='', hover='', drag, legal=[], ranked=[], lines=[];
let player=$('#side').value;
const humanTurn = () => game.turn()===player;
const own = sq => sq && game.get(sq)?.color === player;
const square = el => el?.closest('[data-square]')?.dataset.square || '';
const coord = m => m.from+m.to+(m.promotion || '');
const pretty = m => m ? m.slice(0,2)+' → '+m.slice(2,4)+(m[4]?' · '+names[m[4]]:'') : '—';

function orientBoard(){
  $('#players').textContent=player==='w'?'VILÁGOS · TE  /  SÖTÉT · GÉP':'SÖTÉT · TE  /  VILÁGOS · GÉP';
  cells.clear();
  board.replaceChildren();
  for (let i=0;i<64;i++) {
    const index=player==='w'?i:63-i;
    const sq = 'abcdefgh'[index%8]+(8-Math.floor(index/8));
    const cell = document.createElement('button');
    cell.dataset.square = sq;
    cell.classList.toggle('dark', (i%8+Math.floor(i/8))%2===1);
    if (i%8===0) cell.innerHTML='<b>'+sq[1]+'</b>';
    if (i>=56) cell.innerHTML+='<b class="file">'+sq[0]+'</b>';
    cell.append(document.createElement('span'));
    board.append(cell);
    cells.set(sq,cell);
  }
}

function draw() {
  const moves = game.history({verbose:true}), last=moves.at(-1);
  for (const [sq,cell] of cells) {
    const piece=game.get(sq), icon=cell.querySelector('span');
    icon.className='glyph'+(piece?.color==='w'?' white':'');
    if (piece) icon.replaceChildren(icons[piece.type].cloneNode(true));
    else icon.replaceChildren();
    cell.classList.toggle('last',sq===last?.from || sq===last?.to);
    cell.classList.toggle('check',piece?.type==='k' && piece.color===game.turn() && game.isCheck());
    cell.setAttribute('aria-label',sq+(piece?(piece.color==='w'?' világos ':' sötét ')+names[piece.type]:''));
  }
  const list=$('ol');
  list.replaceChildren();
  for(let i=0;i<moves.length;i+=2){
    const row=document.createElement('li');
    row.textContent=moves[i].san.padEnd(10)+(moves[i+1]?.san || '');
    list.append(row);
  }
  list.scrollTop=list.scrollHeight;
  $('#back').disabled=!moves.some(move=>move.color===player);
  highlight();
}
function highlight(){
  const from=ready && (drag?.ghost ? selected : hover || selected);
  const choices=from?legal.filter(m=>m.startsWith(from)):[];
  const best=choices.length?ranked.find(m=>m.startsWith(from)):null;
  for(const [sq,cell] of cells){
    const target=choices.some(m=>m.slice(2,4)===sq);
    cell.classList.toggle('selected',sq===from);
    cell.classList.toggle('target',target);
    cell.classList.toggle('gold',target && best?.slice(2,4)===sq);
    cell.classList.toggle('capture',target && !!game.get(sq));
  }
  $('#piece').textContent=from?(choices.length?pretty(best):'Nincs lépés'):'—';
  $('#best').textContent=ready?pretty(ranked[0]):'—';
}
function finish(){
  if(game.isCheckmate()) return humanTurn()?'Matt · a gép nyert':'Matt · nyertél!';
  if(game.isStalemate()) return 'Patt · döntetlen';
  if(game.isThreefoldRepetition()) return 'Háromszori ismétlés · döntetlen';
  if(game.isInsufficientMaterial()) return 'Elégtelen anyag · döntetlen';
  if(game.isDraw()) return 'Ötvenlépéses szabály · döntetlen';
}
function trace(line){
  lines.push(line);
  $('pre').textContent='FEN  '+game.fen()+'\n\n'+lines.slice(-90).join('\n');
}
function fail(){
  ready=false;
  engine?.terminate();
  $('h2').textContent='Motorhiba · indíts új partit';
}
function start(){
  engine?.terminate();
  clearDrag();
  engine=new Worker('./vendor/stockfish-19-lite-single.js');
  const worker=engine;
  worker.onerror=()=>{if(worker===engine) fail()};
  worker.onmessage=e=>{
    if(worker!==engine) return;
    for(const line of e.data.split('\n')) if(line) receive(line);
  };
  lines=[];
  position();
}
function send(cmd){trace('> '+cmd);engine.postMessage(cmd)}
function position(){
  ready=false;
  selected=hover='';
  legal=[]; ranked=[];
  draw();
  const end=finish();
  $('h2').textContent=end || (humanTurn()?'Lépések elemzése…':'A gép gondolkodik…');
  if(end){trace(end);return}
  const history=game.history({verbose:true}).map(coord);
  send('position startpos'+(history.length?' moves '+history.join(' '):''));
  // A könnyített játék csak a gép saját lépését érinti.
  send('setoption name Skill Level value '+(humanTurn()?20:$('#skill').value));
  if(humanTurn()) send('go perft 1');
  else {
    send('setoption name MultiPV value 1');
    send('go depth 11');
  }
}
function receive(line){
  const m=line.match(/^([a-h][1-8][a-h][1-8][qrbn]?): 1$/);
  if(m){legal.push(m[1]);trace(line);return}
  if(line.startsWith('Nodes searched:')){
    trace(line);
    if(!legal.length || legal.length!==game.moves().length) return fail();
    send('setoption name MultiPV value '+legal.length);
    send('go depth 6');
    return;
  }
  const pv=line.match(/ multipv (\d+) .*? pv (\S+)/);
  if(pv && humanTurn()){
    ranked[Number(pv[1])-1]=pv[2];
    if(line.startsWith('info depth 6 ')) trace(line);
  }
  if(!line.startsWith('bestmove ')) return;
  trace(line);
  const move=line.split(' ')[1];
  if(!humanTurn()){
    game.move(move);
    position();
  } else {
    if(!legal.every(m=>ranked.includes(m))) return fail();
    ready=true;
    $('h2').textContent=game.isCheck()?'Sakk! Te lépsz':'Te lépsz';
    const under=square(board.querySelector('button:hover'));
    hover=own(under)?under:'';
    highlight();
  }
}
function activate(sq){
  if(!ready) return;
  if(own(sq)){selected=selected===sq?'':sq;highlight();return}
  const options=legal.filter(m=>m.startsWith(selected+sq) && selected && sq);
  if(!options.length){selected='';highlight();return}
  const from=selected;
  if(options.length>1){
    const dialog=$('dialog');
    dialog.returnValue='';
    dialog.onclose=()=>{
      if(dialog.returnValue){game.move({from,to:sq,promotion:dialog.returnValue});position()}
    };
    dialog.showModal();
  }else{game.move(options[0]);position()}
}
function clearDrag(){
  drag?.ghost?.remove();
  drag=null;
}
board.onpointerover=e=>{
  if(drag || !ready) return;
  const sq=square(e.target);
  hover=own(sq)?sq:'';
  highlight();
};
board.onpointerleave=()=>{hover='';highlight()};
board.onpointerdown=e=>{
  if(!ready || !e.isPrimary || e.button!==0) return;
  const sq=square(e.target);
  if(!sq) return;
  board.setPointerCapture(e.pointerId);
  drag={sq,x:e.clientX,y:e.clientY,id:e.pointerId};
};
board.onpointermove=e=>{
  if(drag?.id!==e.pointerId || !own(drag.sq)) return;
  if(!drag.ghost){
    if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5) return;
    selected=drag.sq;
    highlight();
    const cell=cells.get(selected);
    drag.ghost=cell.querySelector('span').cloneNode(true);
    drag.ghost.classList.add('ghost');
    drag.ghost.style.width=cell.offsetWidth+'px';
    document.body.append(drag.ghost);
  }
  drag.ghost.style.left=e.clientX+'px';
  drag.ghost.style.top=e.clientY+'px';
};
board.onpointerup=e=>{
  if(drag?.id!==e.pointerId) return;
  const to=square(document.elementFromPoint(e.clientX,e.clientY));
  const valid=drag.ghost || to===drag.sq;
  clearDrag();
  hover=own(to)?to:'';
  if(valid) activate(to);
};
board.onpointercancel=clearDrag;
board.onclick=e=>{if(e.detail===0)activate(square(e.target))};
function newGame(){
  game.reset();
  orientBoard();
  start();
}
$('#side').onchange=()=>{
  if(!$('#back').disabled && !game.isGameOver() && !confirm('A színváltás új partit indít. Folytatod?')){
    $('#side').value=player;
    return;
  }
  player=$('#side').value;
  newGame();
};
function updateSkill(){
  $('#level').value=$('#skill').value+' / 20';
}
$('#skill').oninput=updateSkill;
$('#reset').onclick=newGame;
$('#back').onclick=()=>{
  game.undo();
  if(!humanTurn())game.undo();
  start();
};
updateSkill();
newGame();

