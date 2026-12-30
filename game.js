const goods=['민트 체크 침대','창가 책상','몬스테라','원목 스툴','작은 책장','민트 냉장고','살구 소파','버섯 조명','발바닥 러그','레트로 TV','유리 어항','캣타워']
const cost=[12000,6800,1300,1100,4800,8000,7800,3200,2500,5900,7500,6500]
const sizes=[[2,3],[1,2],[1,1],[1,1],[2,1],[1,1],[2,1],[1,1],[2,2],[1,1],[1,1],[1,1]]
const names=['금붕어','고등어','보라송어','배스','황금잉어','낡은 신발','빈 깡통','미지의 물건'],pay=[450,650,1000,800,3500,50,80,2000]
let state=JSON.parse(localStorage.mokaRoom||'null')||{cash:50000,items:[[0,5,0],[1,0,3],[2,0,1],[3,1,4]],counts:Array(8).fill(0)}
goods.push('구름 체크 더블침대','햇살 작업대','사진 협탁','고양이 스파','도자기 세면대','수건장','입욕제 선반','읽다 둔 책','라탄 방석')
cost.push(15000,9500,4200,18000,5800,3900,2400,600,1500)
sizes.push([3,4],[1,4],[2,1],[3,5],[1,2],[1,1],[2,1],[1,1],[1,1])
if(!state.emptyStart){
 const old=state.rooms||[localStorage.mokaRoom?state.items:[],[]]
 const store=list=>list.map(([k])=>[k,null,null])
 state.rooms=[store([...old[0],...(old[2]||[])]),store(old[1])]
 state.stock??=Array(8).fill(0)
 state.room=0;state.emptyStart=true
}
state.items=state.rooms[state.room]
const tabs=document.createElement('section')
scene.before(tabs)
let biteAt=0,castAt=0,hookAt=0
let pond=false,phase='idle',catchId=0,mode='',choice=null,hover=null,timeout,msgTime,catPos=[2,5],target=null,flip=false,last=0,next=0
const fmt=v=>v.toLocaleString('ko-KR')
function daily(){let date=new Date().toLocaleDateString('sv-SE');if(state.date!==date){state.date=date;state.daily=[0,0,0];state.claim=[false,false,false]}}
function save(){daily();localStorage.mokaRoom=JSON.stringify(state);cash.textContent=fmt(state.cash)}
function msg(s){clearTimeout(msgTime);tip.textContent=s;tip.className='visible';msgTime=setTimeout(()=>tip.className='',2400)}
const goals=[['모카 쓰다듬기',1,500],['가구 배치하기',1,1200],['물고기 잡기',3,2000]]
function done(i){daily();state.daily[i]++;save()}
function button(label,fn,ic='',cl=''){let b=document.createElement('button');if(ic)b.append(sprite(ic));b.append(label);b.className=cl;b.onclick=fn;return b}
function art(c,fn){let prev=g;g=c.getContext('2d');fn();g=prev}
function sprite(k){
 let c=document.createElement('canvas'),item=typeof k==='number';c.width=item?184:32;c.height=item?130:26
 art(c,()=>{if(item){const [w,d]=sizes[k];g.translate(92-10*(w-d)-180,123-10*(w+d)-112);furniture(k,0,0)}else if(k[0]==='@')fish(16,13,+k.slice(1));else icon(k)})
 return c
}
function popup(s){heading.textContent=s;body.replaceChildren();modal.showModal()}
function tasks(){daily();popup('오늘의 퀘스트')
 goals.forEach(([label,goal,prize],i)=>{
 let row=document.createElement('div');row.className='row'
 row.innerHTML='<div>'+label+'　'+Math.min(state.daily[i],goal)+' / '+goal+'<small>+'+fmt(prize)+' 코인</small></div>'
 let b=button(state.claim[i]?'받음':state.daily[i]>=goal?'보상 받기':'진행 중',()=>{daily();if(state.claim[i]||state.daily[i]<goal)return tasks();state.claim[i]=true;state.cash+=prize;save();tasks();toolbar()},'','green')
 b.disabled=state.claim[i]||state.daily[i]<goal;row.append(b);body.append(row)})
 body.insertAdjacentHTML('beforeend','<p>매일 자정에 새로운 보상을 받을 수 있어요.</p>')
}
function shop(){
 popup('가구점 · '+fmt(state.cash)+' 코인')
 const grid=document.createElement('div');grid.className='grid';body.append(grid)
 goods.forEach((label,k)=>{
 let b=button(label,()=>{modal.close();choice={k,buy:true};mode='place';toolbar()},k)
 let small=document.createElement('small');small.textContent=fmt(cost[k])+' C';b.append(small);b.disabled=cost[k]>state.cash;grid.append(b)})
 body.insertAdjacentHTML('beforeend','<p>바닥에 놓을 자리를 고른 다음 결제해요.</p>')
}
function bag(){
 popup('가구 보관함');if(!state.items.length)body.textContent='가구점에서 첫 가구를 골라 보세요.'
 const grid=document.createElement('div');grid.className='grid';body.append(grid)
 state.items.forEach(([k,x,y],i)=>{let b=button(goods[k],()=>{modal.close();mode='place';choice={k,i};toolbar()},k);let small=document.createElement('small');small.textContent=x===null?'보관 중':'이동 / 보관';b.append(small);grid.append(b)})
}
function book(){
 popup('낚시 도감 · '+state.counts.filter(Boolean).length+' / 8')
 names.forEach((name,i)=>{let r=document.createElement('div');r.className='row';let c=sprite('@'+i);c.style.width='42px'
 if(!state.counts[i])c.style.filter='brightness(0) opacity(.28)'
 let price=document.createElement('small');price.textContent=state.counts[i]?fmt(pay[i])+' C':'미발견';r.append(c,state.counts[i]?name+' × '+state.counts[i]:'???',price);body.append(r)})
}
function basket(){
 popup('물고기 보관함')
 let total=0
 state.stock.forEach((n,i)=>{
 if(!n)return
 total+=n*pay[i]
 let row=document.createElement('div');row.className='row'
 row.append(sprite('@'+i),names[i]+' × '+n,button(fmt(pay[i])+' C 팔기',()=>{if(!state.stock[i])return;state.stock[i]--;state.cash+=pay[i];save();basket();toolbar()}))
 body.append(row)})
 if(total)body.append(button('모두 팔기 · '+fmt(total)+' C',()=>{state.stock.fill(0);state.cash+=total;save();basket();toolbar()},'','wide green'))
 else body.textContent='보관함이 비었어요. 낚은 물고기는 여기에 모여요.'
}
function travel(){clearTimeout(timeout);pond=!pond;phase='idle';document.body.classList.toggle('pond',pond);tip.className='';view.ariaLabel=pond?'낚시터':'모카의 방';toolbar()}
function toolbar(){
 daily();dock.replaceChildren()
 tabs.replaceChildren();tabs.hidden=pond||!!mode
 state.rooms.forEach((items,i)=>tabs.append(button(['침실','욕실'][i],()=>{
 state.room=i;state.items=items;target=null;heart=0
 for(let j of [42,...Array.from({length:64},(_,a)=>a)])if(!occupied(j%8,j>>3)){catPos=[j%8,j>>3];break}
 save();toolbar()},'',state.room===i?'green':'')))
 const quest=button('퀘스트',tasks,'task',goals.some((v,i)=>state.daily[i]>=v[1]&&!state.claim[i])?'dot':'')
 if(mode){
 guide.textContent=goods[choice.k]+' · 바닥을 눌러 위치를 고르세요'
 dock.append(button('취소',cancel))
 if(!choice.buy&&state.items[choice.i][1]!==null)dock.append(button('보관하기',()=>{state.items[choice.i]=[choice.k,null,null];save();cancel()}))
 const b=button(choice.buy?fmt(cost[choice.k])+' C 구매':'배치하기',place,'','green');b.disabled=!hover||!fits(...hover);dock.append(b);return}
 if(pond){
 guide.textContent={idle:'찌가 잠기면 바로 낚아채세요!',cast:'물고기가 다가오는 중…',bite:'지금! 낚아채세요!',caught:names[catchId]+' · 보관함에 담았어요!'}[phase]
 dock.append(button('내 방',travel,'home'),button({idle:'낚시 시작',cast:'줄 감기',bite:'낚아채기!',caught:'다시 낚시'}[phase],fishing,'fish',phase==='bite'?'green':''),button('보관함',basket,'cooler'),button('도감',book,'book'),quest)
 }else{
 guide.textContent='모카를 눌러 쓰다듬거나 보관함에서 가구를 옮겨요.'
 dock.append(button('가구점',shop,'shop'),button('보관함',bag,'bag'),quest,button('낚시터',travel,'fish','green'))
 }}
function cancel(){mode='';choice=hover=null;toolbar()}
function occupied(x,y,skip=-1){return state.items.some(([k,a,b],i)=>a!==null&&k!==8&&i!==skip&&x>=a&&x<a+sizes[k][0]&&y>=b&&y<b+sizes[k][1])}
function fits(x,y){
 let [w,h]=sizes[choice.k];if(x<0||y<0||x+w>8||y+h>8)return false
 for(let i=x;i<x+w;i++)for(let j=y;j<y+h;j++){
 if(choice.k===8){if(state.items.some(([k,a,b],n)=>n!==choice.i&&k===8&&a!==null&&Math.abs(x-a)<2&&Math.abs(y-b)<2))return false}
 else if(occupied(i,j,choice.i)||R(catPos[0])===i&&R(catPos[1])===j)return false}
 return true
}
function place(){
 target=null;catPos=catPos.map(R)
 if(!hover||!fits(...hover))return
 let item=[choice.k,...hover]
 if(choice.buy){state.cash-=cost[choice.k];state.items.push(item)}else state.items[choice.i]=item
 done(1);cancel();msg('가구를 놓았어요!')}
function fishing(){
 clearTimeout(timeout)
 if(phase==='cast'){phase='idle';msg('조금만 더 기다려 보세요.')}
 else if(phase==='bite'){
 let v=Math.random()*100
 catchId=[24,44,57,73,78,86,96,100].findIndex(n=>v<n)
 phase='caught';hookAt=performance.now();state.counts[catchId]++;state.stock[catchId]++
 if(catchId<5)done(2);else save()
 }else{
 if(phase==='caught'&&performance.now()-hookAt<1120)return
 castAt=performance.now();phase='cast';timeout=setTimeout(()=>{phase='bite';biteAt=performance.now();toolbar();timeout=setTimeout(()=>{phase='idle';msg('앗, 놓쳤어요!');toolbar()},2200)},2100+Math.random()*2500)}
 toolbar()
}
let heart=0
view.onclick=e=>{

 const b=view.getBoundingClientRect(),x=(e.clientX-b.left)*360/b.width,y=(e.clientY-b.top)*300/b.height
 if(pond)return x<70&&y>156&&y<220?basket():fishing()
 if(mode){
 let u=(x-180)/40,v=(y-112)/20
 hover=[Math.floor(v+u),Math.floor(v-u)]
 if(!fits(...hover))msg('빈자리를 골라 주세요.')
 toolbar();return}
 const [cx,cy]=iso(catPos[0]+.5,catPos[1]+.5)
 if(Math.abs(x-cx)<20&&Math.abs(y-cy+12)<21){heart=T+1600;done(0);toolbar();msg('모카가 골골송을 불러요 ♡')}
}
function draw(t){
 requestAnimationFrame(draw)
 if(t-last<40)return
 let dt=Math.min(100,t-last);T=last=t
 g.clearRect(0,0,360,300)
 if(pond){lake();return}
 room()
 if(!mode&&T>next){
 if(!target){
 let [x,y]=catPos
 let options=[[x+1,y],[x-1,y],[x,y+1],[x,y-1]].filter(([a,b])=>a>=0&&a<8&&b>=0&&b<8&&!occupied(a,b))
 target=options[Math.floor(Math.random()*options.length)]
 if(target)flip=target[0]-target[1]<x-y
 }else{
 for(let i=0;i<2;i++){let diff=target[i]-catPos[i];catPos[i]+=Math.sign(diff)*Math.min(dt/1250,Math.abs(diff))}
 if(catPos.every((v,i)=>v===target[i])){target=null;next=T+Math.random()*1300}
 }}
 if(mode&&target){catPos=catPos.map(R);target=null}
 if(mode)for(let i=0;i<8;i++)for(let j=0;j<8;j++)box(i,j,1,1,0,0,'#fff4',cream,cream,'#fff9')
 let arr=state.items.filter(([k,x],i)=>x!==null&&i!==choice?.i)
 if(hover){
 let valid=fits(...hover),[x,y]=hover,[w,h]=sizes[choice.k]
 if(x>=0&&y>=0&&x<8&&y<8){box(x,y,w,h,0,0,valid?'#6cdbb2':'#e77164');if(valid)arr.push([choice.k,x,y])}}
 shadows(arr);arr.push([-1,...catPos])
 const depth=([k,x,y])=>k===8?-10:x+y+(k===-1?1:(sizes[k][0]+sizes[k][1])/2)
 for(let [k,x,y] of arr.sort((a,b)=>depth(a)-depth(b))){
 if(k===-1){
 let [a,b]=iso(x+.5,y+.5)
 cat(a,b,!!target,flip)
 if(T<heart)pixel(['0110110','1111111','1111111','0111110','0011100','0001000'],a-3,b-35+(heart-T)/400,{1:'#d75452'})
 }else furniture(k,x,y)}
}
jazz.volume=.27
function audioUI(){music.classList.toggle('on',!jazz.paused);music.title=music.ariaLabel=jazz.paused?'재즈 켜기':'재즈 끄기'}
jazz.onplay=jazz.onpause=audioUI
function play(){jazz.play().catch(()=>msg('재즈를 재생할 수 없어요.'))}
music.onclick=()=>{if(jazz.paused){localStorage.mokaMute='no';play()}else{localStorage.mokaMute='yes';jazz.pause()}}
document.addEventListener('click',e=>{if(e.target!==music&&localStorage.mokaMute!=='yes')play()},{once:true,capture:true})
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&mode)cancel();if(e.code==='Space'&&pond&&!modal.open&&!e.repeat){e.preventDefault();fishing()}})
if(occupied(...catPos)){for(let j=0;j<64;j++)if(!occupied(j%8,j>>3)){catPos=[j%8,j>>3];break}}
art(face,()=>head(12,4));save();toolbar();requestAnimationFrame(draw)
