'use strict';
const roster=[
 ['Leo Bassi','Associate','Playable','The corner grocer still calls him Red. Leo grew up carrying produce crates and playing stickball on the same two blocks.','Starts with you. Secure a neighboring shop or fight at close range. The knuckles mark close combat. Leo carries a bat.'],
 ['Vince Marzano','Pistol Man','Playable','Vince used to press suits above a tailor’s shop. He still checks his cuffs before he steps into the street.','Starts with you. In the Mac preview he can reach an opponent two blocks away along a clear, straight street.'],
 ['Benny Porter','Thompson Man','Concept','A former stagehand, Benny knows how to move a whole company through a narrow backstage door. He takes his cues from the driver.','Proposed specialty · Cover the crew from the sedan. A passenger attack spends one of the car’s two actions.'],
 ['Gus Ferraro','Shotgun Man','Concept','Gus worked the door at a basement dance hall. He has never raised his voice, even on a Saturday night.','Proposed specialty · Hold a crowded corner. A short, wide attack could also hurt friendly crew.'],
 ['Lucia Serra','Sniper','Concept','Lucia paints lettering on water towers. She knows which rooftops offer a clear view and which ones shake when the train passes.','Proposed specialty · Cover a long, clear street. She needs time to settle into position after moving.'],
 ['Arthur Vale','Hit Man','Concept','Arthur always arrives early, checks his watch and leaves before dessert. Even his friends disagree about what he does for a living.','Proposed specialty · Pass unnoticed until his first attack. His cover is gone once he acts.'],
 ['Rose Bell','Thief','Concept','Rose worked the coat check at the Rialto. She remembers every face, every pocket and who went home with the wrong hat.','Proposed choice · Take cash from a rival shop or steal a ledger at an unguarded Social Club to reveal a collector route.'],
 ['Nico Vitale','Demolition','Concept','The youngest of three bridge workers, Nico fixes clocks in his spare time. His goggles have survived two winters on the elevated line.','Proposed specialty · Close a rival business for a round. The disruption buys time without changing who owns the block.'],
 ['Lou DeMarco','Collector','Automatic','Lou knows every shopkeeper by name. The leather satchel stays with him from the first morning pickup to the last trip home.','Works on his own. Cash stays in transit until it reaches your Club. Look for the gold bag in the marker study.'],
 ['Don Carlo Riva','The Boss','Concept','Carlo holds court at the back table of the Social Club. He pours the coffee himself when a decision matters.','Proposed role · Lead the family and approve promotions. You run the family today, but the Boss has no separate street orders.'],
 ['Eddie “Wheels” Costa','Driver','Concept','Eddie learned the neighborhood on a bakery route. He can spot a blocked street by the way the delivery boys turn their heads.','Proposed role · Bring the sedan, carry two passengers and move farther than the crew can walk. Look for the teal cap with a gold band.']
];
const marks=[
 '<g transform="rotate(-12 16 16)"><path fill-rule="evenodd" d="M6 14Q16 10 26 14L24 18Q21 19 21 23Q16 25 11 23Q11 19 8 18ZM10 17Q13 18 13 21Q16 22 19 21Q19 18 22 17Z"/>'+[8.2,13.4,18.6,23.8].map((x,j)=>'<g transform="translate('+x+' '+(j===0||j===3?13:12)+')"><circle r="3.35"/><circle r="1.85" fill="#082729"/></g>').join('')+'</g>',
 '<path fill-rule="evenodd" d="M6 10H24V8H26V15H19L17 19H13L11 24H6L9 15H6ZM14 15L13 17H16L17 15Z"/>',
 '<path d="M5 10H18V12H27V15H16L13 18L11 16L9 22H5L8 15H5Z"/><circle cx="19" cy="19" r="4"/>',
 '<path d="M4 19L12 14L26 8L27 11L15 17L11 18L6 24Z"/><path d="M16 18L26 13L27 15L18 20Z"/>',
 '<g fill="none" stroke="currentColor" stroke-width="2"><circle cx="16" cy="16" r="8"/><path d="M16 5V13M16 19V27M5 16H13M19 16H27"/></g>',
 '<path d="M6 14L11 9H21L26 14ZM9 16H23L21 22H11Z"/><path fill="#082729" d="M10 17L15 18L13 20ZM22 17L17 18L19 20Z"/>',
 '<path d="M5 14L9 12L16 14L23 12L27 14L24 20L20 21L16 18L12 21L8 20Z"/><path fill="#082729" d="M9 15L14 16L12 18ZM23 15L18 16L20 18Z"/>',
 '<rect x="6" y="13" width="20" height="11" rx="2"/><path d="M11 8H21V10H17V14H15V10H11Z"/><path fill="#082729" d="M16 13L12 19H16L15 23L20 17H16L18 13Z"/>',
 '<path d="M11 6H21L19 10H13ZM12 11H20Q30 24 20 25H12Q2 24 12 11Z"/><text x="16" y="22" text-anchor="middle" fill="#43200f" font-family="serif" font-size="13" font-weight="bold">$</text>',
 '<path d="M6 10L12 15L16 7L20 15L26 10L23 21H9ZM9 22H23V24H9Z"/>',
 '<g fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="16" cy="16" r="9"/><path d="M7 14L16 17L25 14M16 17V25"/></g><circle cx="16" cy="16" r="3"/>'
];
function badge(i){return '<svg aria-hidden="true" viewBox="0 0 32 32" color="#ffda84" fill="currentColor"><circle cx="16" cy="16" r="14.6" fill="'+(i===8?'#733810':'#082729')+'" stroke="#efbd6b" stroke-width="2"/>'+marks[i]+'</svg>'}
const sheet=new Image(),sedan=new Image(),driver=new Image();
sheet.src='passengers.png';sedan.src='sedan.png';driver.src='driver.png';
const $=s=>document.querySelector(s);
const cells=[[10,17,386,348],[416,15,364,350],[791,15,381,350],[1181,15,391,350],[1596,15,376,350],[7,400,383,351],[411,400,367,351],[789,400,390,351],[1186,400,387,351],[1580,400,399,351]];
function bust(ctx,i,x,y,height){
 const [sx,sy,sw,sh]=cells[i],w=sw*height/sh;
 ctx.drawImage(sheet,sx,sy,sw,sh,x-w/2,y,w,height)
}
function portrait(canvas,i,mini=false){
 const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
 ctx.clearRect(0,0,w,h);ctx.imageSmoothingQuality='high';
 if(i===10){
 if(mini)ctx.drawImage(driver,236,0,560,560,0,0,w,h);
 else{const width=h*.79;ctx.drawImage(driver,(w-width)/2,10,width,width*1374/1145)}
 }else bust(ctx,i,w/2,mini?0:68,mini?h*1.26:h-67);
}
const pairs=[[0,1],[2,3],[4,7],[5,6],[8,9]];
let pair=0,aboard=[0,1];
function paintCar(canvas,passengers){
 const c=canvas.getContext('2d');c.clearRect(0,0,1536,1024);c.drawImage(sedan,0,0);
 for(let n=0;n<2;n++){
 c.save();c.translate(254*n,51*n);
 const windowPath=new Path2D("M157 185Q157 156 180 162L340 193Q365 198 365 219L365 370Q365 390 348 384L174 348Q157 345 157 326Z");
 c.clip(windowPath);
 const i=passengers[n],sizes=[215,198,201,211,206,220,211,210,205,206];
 c.shadowBlur=10;c.shadowColor='#110b09';c.shadowOffsetX=-6;
 bust(c,i,245,181+(214-sizes[i])*.35,sizes[i]);c.shadowBlur=0;c.shadowOffsetX=0;
 let shade=c.createLinearGradient(247,172,208,361);
 shade.addColorStop(0,'#1a0a00a6');shade.addColorStop(.22,'#200e050b');shade.addColorStop(.64,'#25100b05');shade.addColorStop(1,'#170b0a6b');
 c.fillStyle=shade;c.fillRect(140,150,250,250);c.restore()
 }
}
function refresh(){
 paintCar($('#car'),aboard);
 $('#car').setAttribute('aria-label','Eddie driving with '+aboard.map(i=>roster[i][0]).join(' and '));
 $('#announce').textContent=$('#car').getAttribute('aria-label');
 document.querySelectorAll('select').forEach((s,n)=>{s.value=aboard[n];portrait(s.closest('.seat').querySelector('canvas'),aboard[n],true)})
}
function init(){
 for(const i of [10,0,1,2,3,4,5,6,7,8,9]){
 const [name,role,status,bio,skill]=roster[i];
 const article=document.createElement('article');article.className='person';
 article.id=role.toLowerCase().replaceAll(' ','-');
 article.innerHTML='<canvas role="img" aria-label="Illustrated portrait of '+name+'" width="500" height="424"></canvas><span class="state '+status.toLowerCase()+'">'+status+'</span><section><h3>'+name+'</h3><div class="role">'+badge(i)+role+'</div><p>'+bio+'</p><p>'+skill+'</p></section>';
 $('#profiles').append(article);portrait(article.querySelector('canvas'),i)
 }
 for(const [n,label] of ['Rear window','Middle window','Driver'].entries()){
 const row=document.createElement(n===2?'div':'label');row.className='seat';
 row.innerHTML='<canvas aria-hidden="true" width="150" height="150"></canvas><span><small>'+label+'</small>'+(n===2?'<b>Eddie “Wheels” Costa</b>':'<select aria-label="'+label+' passenger">'+roster.slice(0,10).map(([name,role],i)=>'<option value="'+i+'">'+role+' · '+name.replace(/^Don /,'').split(' ')[0]+'</option>').join('')+'</select>')+'</span>';
 $('#seats').append(row);
 if(n===2)portrait(row.querySelector('canvas'),10,true);
 else row.querySelector('select').onchange=e=>{const i=Number(e.target.value);if(i===aboard[1-n])aboard.reverse();else aboard[n]=i;refresh()}
 }
 $('#next').onclick=()=>{pair=(pair+1)%pairs.length;aboard=pairs[pair].slice();refresh()};
 $('#swap').onclick=()=>{aboard.reverse();refresh()};
 const notes={detail:'Inspection view · See the faces through the open windows.',street:'Street · About 94 pixels wide. Check the hats, then use the portraits to confirm.',zoom:'Max zoom · About 198 pixels wide. Look for hat bands and coat colors.'};
 document.querySelectorAll('button[data-size]').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('button[data-size]').forEach(a=>a.setAttribute('aria-pressed',a===b));
 $('.scene').dataset.size=b.dataset.size;$('#note').textContent=notes[b.dataset.size]});
 for(const [i,label] of [[0,'Brass knuckles · Close combat'],[1,'Pistol · Ranged attack'],[8,'Money bag · Automatic collection']]){
 $('#key').insertAdjacentHTML('beforeend','<div class="role">'+badge(i)+label+'</div>')
 }
 refresh();document.body.dataset.ready="yes"
}
Promise.all([sheet.decode(),sedan.decode(),driver.decode()]).then(init).catch(()=>$('#note').textContent='The artwork could not load. Please refresh this page.');
