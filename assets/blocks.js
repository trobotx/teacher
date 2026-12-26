'use strict';
const $=id=>document.getElementById(id),ctx=document.querySelector('canvas').getContext('2d');
const W=8,H=14,colors=['','#54d9ef','#ffb65e','#b398ff'];
const shapes=[[[0,0],[1,0]],[[0,0],[1,0],[0,1]],[[0,0],[1,0],[2,0]],[[0,0],[1,0],[2,0],[1,1],[1,2]],[[0,0],[2,0],[0,1],[1,1],[2,1]]];
let grid,piece,x,y,color,score=0,state='ready',timer;
function reset(){grid=Array.from({length:H},()=>Array(W).fill(0));score=0;piece=null;draw()}
function fits(a,b,s=piece){return s.every(([i,j])=>a+i>=0&&a+i<W&&b+j>=0&&b+j<H&&!grid[b+j][a+i])}
function spawn(){
 piece=shapes[Math.floor(Math.random()*shapes.length)];color=1+Math.floor(Math.random()*3);x=3;y=0;
 if(!fits(x,y)){piece=null;overlay('end','게임 종료 · '+score+'점','다시 시작')}
}
function clearMatches(){
 for(;;){
 const cells=new Set();
 grid.forEach((row,j)=>{
 if(row.every(Boolean)){score+=100;row.forEach((v,i)=>cells.add(j*W+i))}
 if(j)row.forEach((v,i)=>{if(v&&v===row[i-1]&&v===grid[j-1][i]&&v===grid[j-1][i-1]){
 score+=60;for(const k of [0,1,W,W+1])cells.add(j*W+i-k)
 }})});
 if(!cells.size)return;
 for(const n of cells)grid[Math.floor(n/W)][n%W]=0;
 for(let i=0;i<W;i++){const col=grid.map(r=>r[i]).filter(Boolean);for(let j=H-1;j>=0;j--)grid[j][i]=col.pop()||0}
 }
}
function step(){
 if(fits(x,y+1))y++;
 else{piece.forEach(([i,j])=>grid[y+j][x+i]=color);clearMatches();spawn()}
 draw()
}
function tile(i,j,c,alpha=1){
 ctx.globalAlpha=alpha;ctx.fillStyle=colors[c]||'#193e6d';ctx.beginPath();ctx.roundRect(i*60+3,j*60+3,54,54,11);ctx.fill();
 if(c){ctx.fillStyle='#ffffff80';ctx.fillRect(i*60+13,j*60+10,34,4)}
 ctx.globalAlpha=1
}
function draw(){
 grid.forEach((r,j)=>r.forEach((c,i)=>tile(i,j,c)));
 if(piece){let t=y;while(fits(x,t+1))t++;piece.forEach(([i,j])=>tile(x+i,t+j,color,.25));piece.forEach(([i,j])=>tile(x+i,y+j,color))}
 $('points').textContent=score;$('level').textContent=1+Math.floor(score/300)
}
function schedule(){clearTimeout(timer);if(state==='play')timer=setTimeout(()=>{step();schedule()},Math.max(170,850-Math.floor(score/300)*65))}
function overlay(mode,title,label){clearTimeout(timer);state=mode;$('message').textContent=title;$('go').textContent=label;$('veil').hidden=false;$('pause').disabled=true;$('go').focus({preventScroll:true})}
function start(){const fresh=state!=='paused';state='play';$('veil').hidden=true;$('pause').disabled=false;if(fresh){reset();spawn()}draw();schedule()}
function action(key){
 if(key==='KeyP'&&state==='paused')return start();
 if(state!=='play')return;
 if(key==='KeyP')return overlay('paused','일시정지','계속하기');
 if(key==='ArrowLeft'&&fits(x-1,y))x--;
 if(key==='ArrowRight'&&fits(x+1,y))x++;
 if(key==='ArrowUp'){
 const max=Math.max(...piece.map(a=>a[1])),rot=piece.map(([i,j])=>[max-j,i]);
 for(const d of [0,-1,1,-2,2])if(fits(x+d,y,rot)){piece=rot;x+=d;break}
 }
 if(key==='Space'){while(fits(x,y+1))y++;step();schedule()}
 if(key==='ArrowDown')step();
 draw()
}
$('go').onclick=start;$('pause').onclick=()=>action('KeyP');
document.querySelectorAll('[data-key]').forEach(b=>b.onclick=()=>action(b.dataset.key));
document.addEventListener('keydown',e=>{
 if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','KeyP'].includes(e.code)||e.altKey||e.ctrlKey||e.metaKey)return;
 if(state!=='play'&&e.code!=='KeyP')return;
 e.preventDefault();if(!e.repeat||['ArrowLeft','ArrowRight','ArrowDown'].includes(e.code))action(e.code)
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='play')action('KeyP')});
reset();
