import { Chess } from './vendor/chess.js';

const $ = s => document.querySelector(s);
const game = new Chess(), board = $('#board'), cells = new Map();
const names = {p:'gyalog',r:'bástya',b:'futó',n:'huszár',q:'vezér',k:'király'};
// Az iOS a fekete gyalog karakterét a CSS-színt felülíró emojiként is kirajzolhatja.
const pawn = document.createElementNS('http://www.w3.org/2000/svg','svg');
pawn.setAttribute('viewBox','0 0 48 48');
pawn.setAttribute('aria-hidden','true');
pawn.innerHTML = '<path fill="currentColor" stroke="#172c30" stroke-width="1.7" stroke-linejoin="round" d="M19 18a8 8 0 1 1 10 0q6 2 6 8H13q0-6 6-8ZM17 26h14q0 7 8 11v5H9v-5q8-4 8-11ZM9 37h30"/>';
const icons = {r:'♜',b:'♝',n:'♞',q:'♛',k:'♚'};
let engine, ready=false, selected='', hover='', drag, legal=[], ranked=[], lines=[];
const own = sq => sq && game.get(sq)?.color === 'w';
const square = el => el?.closest('[data-square]')?.dataset.square || '';
const coord = m => m.from+m.to+(m.promotion || '');
const pretty = m => m ? m.slice(0,2)+' → '+m.slice(2,4)+(m[4]?' · '+names[m[4]]:'') : '—';

for (let i=0;i<64;i++) {
  const sq = 'abcdefgh'[i%8]+(8-Math.floor(i/8));
  const cell = document.createElement('button');
  cell.dataset.square = sq;
  cell.classList.toggle('dark', (i%8+Math.floor(i/8))%2===1);
  if (i%8===0) cell.innerHTML='<b>'+sq[1]+'</b>';
  if (i>=56) cell.innerHTML+='<b class="file">'+sq[0]+'</b>';
  cell.append(document.createElement('span'));
  board.append(cell);
  cells.set(sq,cell);
}

function draw() {
  const moves = game.history({verbose:true}), last=moves.at(-1);
  for (const [sq,cell] of cells) {
    const piece=game.get(sq), icon=cell.querySelector('span');
    icon.className='glyph'+(piece?.color==='w'?' white':'');
    if (piece?.type==='p') icon.replaceChildren(pawn.cloneNode(true));
    else icon.textContent=piece?icons[piece.type]:'';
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
  $('#back').disabled=!moves.length;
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
  if(game.isCheckmate()) return game.turn()==='w'?'Matt · a gép nyert':'Matt · nyertél!';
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
  $('h2').textContent=end || (game.turn()==='w'?'Lépések elemzése…':'A gép gondolkodik…');
  if(end){trace(end);return}
  const history=game.history({verbose:true}).map(coord);
  send('position startpos'+(history.length?' moves '+history.join(' '):''));
  if(game.turn()==='w') send('go perft 1');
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
  if(pv && game.turn()==='w'){
    ranked[Number(pv[1])-1]=pv[2];
    if(line.startsWith('info depth 6 ')) trace(line);
  }
  if(!line.startsWith('bestmove ')) return;
  trace(line);
  const move=line.split(' ')[1];
  if(game.turn()==='b'){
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
    drag.ghost.style.fontSize=cell.offsetWidth*.85+'px';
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
$('#reset').onclick=()=>{game.reset();start()};
$('#back').onclick=()=>{
  game.undo();
  if(game.turn()==='b')game.undo();
  start();
};
start();

