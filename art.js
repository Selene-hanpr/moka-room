let g=view.getContext('2d'),T=0
const ink='#503636',wood='#af6945',light='#f8c187',dark='#804935',cream='#fff7d5',mint='#77bdaf',teal='#388081',orange='#ec974b',blue='#416172'
const R=Math.round
function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(R(x),R(y),R(w),R(h))}
function line(x,y,X,Y,c,w=1){let n=Math.max(1,Math.ceil(Math.max(Math.abs(X-x),Math.abs(Y-y))));for(let i=0;i<=n;i++)rect(x+(X-x)*i/n,y+(Y-y)*i/n,w,w,c)}
function poly(p,c,b=ink){
 for(let y=Math.floor(Math.min(...p.map(v=>v[1])));y<=Math.max(...p.map(v=>v[1]));y++){
 let a=[];p.forEach(([x1,y1],i)=>{let [x2,y2]=p[(i+1)%p.length];if((y1<=y)!=(y2<=y))a.push(x1+(y-y1)*(x2-x1)/(y2-y1))})
 a.sort((a,b)=>a-b);for(let j=0;j<a.length;j+=2)rect(a[j],y,R(a[j+1])-R(a[j])+1,1,c)}
 if(b)p.forEach((v,i)=>line(...v,...p[(i+1)%p.length],b))
}
function oval(x,y,w,h,c){for(let j=-h;j<=h;j++){let r=R(w*Math.sqrt(1-(j*j)/(h*h)));rect(x-r,y+j,r*2+1,1,c)}}
function frame(x,y,w,h,c,b=ink){rect(x,y,w,h,b);rect(x+1,y+1,w-2,h-2,c)}
function iso(x,y,z=0){return [180+20*(x-y),112+10*(x+y)-z]}
function box(x,y,w,d,z,h,top=light,l=wood,r=dark,b=ink){
 let A=iso(x,y,z+h),B=iso(x+w,y,z+h),C=iso(x+w,y+d,z+h),D=iso(x,y+d,z+h)
 poly([D,C,iso(x+w,y+d,z),iso(x,y+d,z)],l,b)
 poly([B,C,iso(x+w,y+d,z),iso(x+w,y,z)],r,b)
 poly([A,B,C,D],top,b)
}
function wall(s,x,y,w,h,c,b=ink){let a=(u,v)=>[180+s*u,112+u/2-v];poly([a(x,y),a(x+w,y),a(x+w,y+h),a(x,y+h)],c,b)}
function classic(k,x,y){
 const [X,Y]=iso(x+.5,y+.5),B=(a,b,w,d,z,h,...c)=>box(x+a,y+b,w,d,z,h,...c)
 if(k!==8)oval(X,Y+1,14,6,'#66392335')
 switch(k){
 case 5:B(0,0,1,1,0,24,'#cdf6ee',teal,blue);B(.02,.02,.96,.96,12,2,cream);rect(X-12,Y-17,3,5,cream);break
 case 6:B(0,0,2,1,1,11,'#faa07b','#d57557','#bd6451');B(0,0,2,.25,10,14,'#f9bd89','#e58a68');for(let k of [0,1.73])B(k,0,.27,1,9,8,'#ffbb8e','#db7459');break
 case 7:oval(X,Y,10,4,ink);oval(X,Y-1,9,3,light);rect(X-1,Y-36,3,35,dark);oval(X,Y-34,16,16,'#ffd97950');poly([[X-7,Y-43],[X+7,Y-43],[X+13,Y-29],[X-13,Y-29]],'#ffcd65');rect(X-10,Y-31,21,2,cream);break
 case 8:oval(X,Y+10,39,19,'#aa6552');oval(X,Y+10,37,18,'#e68b70');oval(X,Y+10,34,16,cream);oval(X,Y+10,31,14,'#ea9775');oval(X,Y+11,8,4,cream);for(let j=-1;j<=1;j++)oval(X+j*7,Y+4+Math.abs(j)*2,3,2,cream);break
 case 9:B(0,0,1,1,0,14);frame(X-13,Y-35,27,20,wood);frame(X-11,Y-33,20,15,'#b0d3ba');rect(X-8,Y-30,11,2,cream);rect(X+11,Y-30,2,3,cream);line(X,Y-35,X+6,Y-42,ink);break
 case 10:B(0,0,1,1,0,12);frame(X-16,Y-36,33,23,blue);rect(X-14,Y-33,29,17,'#84dbdf');rect(X-14,Y-18,29,3,light);oval(X-3,Y-25,5,3,orange);rect(X+2,Y-27,3,5,orange);rect(X-6,Y-26,1,1,ink);rect(X+9,Y-24,2,6,teal);break
 case 11:B(0,0,1,1,0,30,cream,'#cb8552');B(.2,.25,.55,.55,30,13,light,wood);B(0,0,1,1,42,3,cream);oval(X,Y-15,6,5,ink);break
 }}
const fur=['.#...........#.','.#O#.......#O#.','.#PO#.....#OP#.','.#POO#####OOP#.','.#OOOOWOWOOOO#.','#OOOOWWOWWOOOO#','#OOWWWWWWWWWOO#','#WWWWWWWWWWWWW#','#WW#WWWWWWW#WW#','#WW#WWWpWWW#WW#','#WppWW#W#WWppW#','.#WWWWWWWWWWW#.','..##WWWWWWW##..','....#######....']
function pixel(rows,x,y,p){rows.forEach((s,j)=>[...s].forEach((v,i)=>{if(p[v])rect(x+i,y+j,1,1,p[v])}))}
function head(x,y,blink=false){pixel(fur,x-7,y,{O:orange,W:'#fff8df',P:'#ef9984',p:'#e98a76','#':ink});if(blink){rect(x-4,y+8,1,1,cream);rect(x+4,y+8,1,1,cream)}}
function cat(x,y,moving,flip){
 g.save();g.translate(R(x),R(y));g.scale(flip?-1:1,1)
 let step=moving?R(Math.sin(T/105)):0
 oval(0,0,10,3,'#58373750')
 poly([[-4,-3],[-11,-3],[-14,-7+step],[-14,-12+step],[-11,-12+step],[-10,-7],[-4,-6]],orange)
 frame(-5,-13,11,11,cream);frame(-5,-5+step,5,6,cream);frame(1,-5-step,5,6,cream)
 rect(-4,-7,9,4,cream);rect(-3,-6,3,2,orange);rect(-5,-11,11,3,teal);rect(-1,-9,3,2,'#f5b52e')
 head(0,-24+Math.abs(step),T%4700<170)
 g.restore()
}
function fish(x,y,i){
 if(i<5){
 const [back,body,fin]=[['#ba4234','#ff9741','#eb5c31'],['#305177','#63bec6','#4a819f'],['#68457e','#cf90c5','#86599e'],['#395c44','#91af57','#597638'],['#cc7122','#ffcf48','#f29424']][i]
 const h=[6,4,5,6,5][i],w=[7,10,9,8,10][i]
 const shape=ps=>poly(ps.map(([a,b])=>[x+a,y+b]),fin)
 shape([[-5,-2],[-12,-h],[-11,0],[-13,h],[-5,2]])
 shape([[-6,-2],[-3,-h-2],[i===3?4:1,-h],[5,-2]])
 shape([[-4,2],[-2,h+2],[3,3]])
 oval(x+1,y,w,h,ink);oval(x+1,y,w-1,h-1,back);oval(x+1,y+1,w-1,h-2,body)
 oval(x+2,y+h-2,w-3,1,cream)
 for(let j=0;j<5;j++){let u=x-w+3+j*2;rect(u,y-h+2+j%2,1,i===1?3:1,i===2?milk:back);rect(u,y+1+j%2,1,1,milk)}
 shape([[-4,1],[-5,4],[0,1]])
 rect(x+w-4,y-2,3,3,ink);rect(x+w-4,y-2,1,1,milk)
 if(i===4){line(x+9,y+1,x+13,y+4,oak);rect(x+12,y+4,2,1,orange)}
 if(i===0)rect(x-2,y-4,2,4,milk)
 }else if(i===5){frame(x-7,y-9,10,14,wood);frame(x-7,y,17,7,wood);rect(x-6,y,8,2,wood);rect(x-8,y-10,12,3,ink)}
 else if(i===6){frame(x-5,y-8,11,16,blue);rect(x-4,y-6,9,3,cream);rect(x-4,y+4,9,2,cream)}
 else{frame(x-9,y-7,18,15,'#a675bd');rect(x-1,y-7,3,15,cream);rect(x-9,y-2,18,3,cream);oval(x-3,y-9,3,2,orange);oval(x+3,y-9,3,2,orange)}
}
function icon(k){if(k==='cooler')return chest(16,14)
 if(k==='shop'){frame(6,11,20,13,light);frame(9,14,6,10,wood);frame(17,14,7,7,mint);frame(4,5,24,8,ink);for(let i=0;i<5;i++)rect(5+i*4,6,5,8-i%2,i%2?cream:'#df7455')}
 if(k==='bag'){frame(10,5,12,7,light);frame(5,10,22,14,wood);frame(5,9,22,7,light);frame(14,13,5,6,'#ffc647')}
 if(k==='task'){frame(8,4,17,21,cream);frame(12,2,9,5,wood);for(let i=0;i<3;i++){rect(11,10+i*4,2,2,teal);rect(15,10+i*4,7,1,dark)}}
 if(k==='fish'){fish(16,15,1);line(19,9,26,2,ink);rect(7,22,20,2,teal)}
 if(k==='book'){frame(3,6,26,17,light);frame(5,5,12,16,cream);frame(16,5,12,16,cream);rect(8,9,6,6,teal);rect(19,10,6,1,wood);rect(19,14,6,1,wood)}
 if(k==='home'){frame(7,11,18,13,light);poly([[3,13],[16,3],[29,13]],wood);frame(13,16,6,8,dark)}
}

const milk='#fff9e9',cotton='#e5cdbb',oak='#94634e',walnut='#604343',honey='#e4b589'
function fern(x,y,n=1){
 g.save();g.translate(R(x),R(y))
 let seed=R(x*71+y*31),rnd=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296)
 const q=(a,b,c)=>rect(a*n,b*n,Math.ceil(n),Math.ceil(n),c)
 for(let j=0;j<12;j++){
 let r=7+Math.floor(j/5)
 for(let i=-r;i<=r;i++)q(i,-j-1+2*(i/r)**2,[walnut,'#b68c71','#f0d1ab','#ffebc9','#dfbd9e','#b18b77','#866359',walnut][i===r?7:i===-r?0:i<-5?2:i<-2?3:i<2?4:i<5?5:6])
 }
 oval(0,-12*n,R(10*n),R(4*n),'#795747');oval(0,-13*n,R(10*n),R(4*n),'#ffdfb7');oval(0,-13*n,R(8*n),R(3*n),'#503d37')
 let bush=(R(x)<100||R(x)>275||n<1)
 for(let j=0;j<(bush?28:16);j++){
 let side=j%2?1:-1,a=side*(rnd()*7),b=-44+j*(bush?.96:1.57)+rnd()*3
 let len=side*(6+rnd()*8),rise=rnd()*5+1
 line(0,-13*n,a*n,b*n,'#465039');line(1,-14*n,a*n,b*n,'#717944')
 for(let i=0;i<=16;i++){
 let t=i/16,h=R(Math.sin(Math.PI*t)*(bush?3.7:5.4)),v=b-rise*Math.sin(t*2.6)+t*t*(bush?2:5),u=a+len*t
 for(let m=-h;m<=h;m++){
 if(i%5===0&&m>h-2&&h>2)continue
 let l=m===h?0:m===-h?4:m===0?3:m<0?3:1
 q(u,v+m,['#273f38','#37583e','#537742','#799549','#a7b954','#d7d778'][Math.min(5,l+(rnd()<.36?1:0)+(side<0&&m<0?1:0))])
 }
 }}
 g.restore()
}
function sun(x,y,w,d,z,strength=1){
 g.save();g.globalAlpha=strength
 for(let j=0;j<3;j++)for(let k=0;k<2;k++){
 let a=1.4+j*2.15-z*.043,b=2.03+k*2.49
 let u=Math.max(x,a),v=Math.max(y,b),U=Math.min(x+w,a+1.94),V=Math.min(y+d,b+2.24)
 if(U<=u||V<=v)continue
 let p=[iso(u,v,z),iso(U,v,z),iso(U,V,z),iso(u,V,z)]
 poly(p,'#fff4c5a3',null);line(...p[0],...p[3],'#fffad577')
 }
 g.restore()
}
function shadows(items){
 for(let [k,x,y] of items){
 if(k===8||k<0)continue
 let [w,d]=sizes[k],h=[21,27,46,14,40,39,23,43,0,35,35,40,24,27,24,23,22,40,20,8,5][k]
 for(let j=0;j<2;j++){
 let f=(a,b)=>iso(Math.min(8,x+a),Math.min(8,y+b)),l=j?.18:h*.042
 poly([f(0,0),f(w+l,0),f(w+l,d),f(0,d)],j?'#45283942':'#51334335',null)
 }
 if(k===2)for(let i=0;i<14;i++){let [u,v]=iso(Math.min(7.6,x+1.7+Math.sin(i)*.55),y+.5+Math.cos(i*5)*.45);oval(u,v,5,2,'#45344530')}
 }
}
function flask(x,y,c){
 frame(x-3,y-10,7,11,c);rect(x-1,y-13,3,4,walnut);rect(x-2,y-13,6,1,blue);rect(x-2,y-8,1,6,milk);rect(x-1,y-6,4,3,cream)
}
const back=[]
function room(){
 const spa=state.room===1,i=+spa
 if(back[i])return g.drawImage(back[i],0,0)
 const c=back[i]=document.createElement('canvas');c.width=360;c.height=300
 art(c,()=>{
 oval(180,202,149,61,'#67382a15')
 box(0,0,8,8,-13,13,honey,'#668789','#48656a')
 for(let j=0;j<16;j++)for(let a=0;a<16;a++){
 let f=(a,j)=>iso(a/2,j/2)
 poly([f(a,j),f(a+1,j),f(a+1,j+1),f(a,j+1)],spa?['#edcfab','#f7e1be'][(a+j)%2]:['#cf9f7b','#daa882','#d8a37e','#deb28c'][(j*3+Math.floor((a+j%3)/4))%4],null)
 line(...f(a,j),...f(a+1,j),'#96625066')
 if(spa||(a+j%3)%4===0)line(...f(a,j),...f(a,j+1),'#97695977')
 else rect(...f(a+.4,j+.6),3,1,'#fff3')
 }
 for(let s of [-1,1]){
 wall(s,0,0,160,102,s<0?'#dfbea2':'#f2d5b7')
 if(spa){for(let j=0;j<10;j++)wall(s,j*16,0,1,100,'#bf987977',null)
 for(let j=1;j<7;j++)wall(s,0,j*15,159,1,'#bb947977',null)}
 wall(s,0,0,160,6,oak);wall(s,0,94,160,10,walnut);wall(s,0,101,160,3,oak,null)
 wall(s,156,0,5,103,walnut)
 }
 const W=(...a)=>wall(-1,...a)
 W(28,29,99,55,walnut);W(32,32,91,49,'#fffef1',honey)
 for(let j=0;j<76;j++){let u=34+j*17%86;W(u,33+j*13%((u<51||u>101)?24:8),3,3,['#bbd39d','#f2ebbd','#e0e6bc'][j%3],null)}
 W(76,31,3,51,oak);W(25,27,105,4,honey);W(24,82,107,3,oak)
 for(let u of [29,112])for(let j=0;j<15;j++)W(u+j,34+(j%3),1,48-j%3,[cotton,milk,'#f8e6cf'][j%3],null)
 for(let u of [29,112])for(let j=0;j<4;j++)W(u+3*j+1,36,1,44,'#bb896747',null)
 for(let u of [29,112])W(u,52,15,3,honey)
 poly([iso(0,0),iso(8,0),iso(8,8),iso(0,8)],'#50343e25',null)
 sun(0,0,8,8,0,1)
 for(let j=0;j<3;j++){
 let a=3.65+j*1.12
 poly([iso(a,6.86),iso(a+.97,6.86),iso(a+.97,7.69),iso(a,7.69)],'#fff7d3ca',null)}
 poly([[191,66],[334,161],[334,185],[191,83]],'#fffde4bb',null)
 if(spa){
 wall(1,29,32,68,56,walnut);wall(1,33,35,60,49,'#99c8c2')
 for(let j=0;j<6;j++)wall(1,34,36+j*8,16,6,cream,oak)
 poly([[232,66],[257,99],[268,105],[232,76]],'#fffbe2ad',null)
 wall(1,26,28,74,4,honey)
 oval(37,127,13,21,walnut);oval(37,127,11,19,honey);oval(37,127,10,17,'#92b8b3');line(30,118,43,134,milk,2)
 line(302,82,286,109,ink);line(302,82,316,109,ink);fern(301,126,.8)
 for(let j=0;j<17;j++)rect(313+j%3,108+j,4,4,j%2?teal:'#426953')
 }else{
 oval(102,59,10,10,walnut);oval(102,59,8,8,cream);line(102,59,105,54,ink);line(102,59,98,57,ink)
 for(let [u,v,w,h] of [[15,56,25,31],[54,52,33,27],[102,41,38,43]]){
 let P=(a,b,c,d,e)=>wall(1,u+a,v+b,c,d,e,null)
 wall(1,u,v,w,h,walnut);P(2,2,w-4,h-4,milk);P(4,4,w-8,h-8,w===38?blue:'#88b5bf')
 if(w===38){for(let j=0;j<6;j++)P(7+j%2*14,7+10*Math.floor(j/2),7+j%3,6,[cream,honey,mint][j%3])}
 else{P(7,h-13,5,5,'#ffed9e');for(let j=4;j<w-4;j++)P(j,4,1,6+R(3*Math.sin(j*.4)),j<14?'#69946d':teal)}
 }}
 })
 g.drawImage(c,0,0)
}
function furniture(k,x,y){
 const [X,Y]=iso(x+.5,y+.5),B=(a,b,w,d,z,h,...c)=>box(x+a,y+b,w,d,z,h,...c)
 const [w,d]=sizes[k]
 if(k!==8)B(.05,.07,w,d,0,0,'#522e383d',null,null,null)
 function drawers(a,b,z){
 for(let j=0;j<2;j++){B(a,b,z,1,3+j*10,9,'#af7959','#b78060','#875841',walnut);B(a+z/2-.08,b+1,.16,.07,7+j*10,2,honey)}
 B(a-.05,b-.04,z+.1,1.08,23,3,honey,oak,walnut)}
 if(k===0||k===12){
 B(0,0,w,.23,0,43,honey,oak,walnut)
 B(.2,.24,w-.4,.04,21,16,honey,'#bf8c68',oak)
 for(let a of [0,w-.24]){B(a,0,.24,.26,0,47,honey);B(a,d-.3,.24,.24,0,6)}
 B(0,0,w,d,5,7,honey,oak,walnut)
 B(0,.25,w,d-.25,12,10,milk,cotton,'#c9ac9f')
 for(let a=0;a<(w===3?2:1);a++){
 let r=w===3?1.25:1.5,t=.21+a*1.33
 B(t,.4,r,.82,22,5,milk,'#e3cabb',cotton,'#a5857b');B(t+.1,.47,r-.2,.62,27,1,'#fffef8',milk,milk,null)}
 B(-.04,1.46,w+.08,d-1.4,10,14,'#8bbeba','#639391','#527d81',blue)
 for(let a=0;a<=w;a+=.5){
 B(a,1.5,.1,d-1.45,24,0,'#e3f7e2',null,null,null)
 B(a,d+.06,.1,.01,11,13,mint,'#aaccc1',teal,null)}
 for(let b=1.5;b<d;b+=.5)B(0,b,w+.05,.1,24,0,'#d4f0df',mint,mint,null)
 for(let j of [14,20])B(0,d+.06,w,.01,j,1,milk,'#adcfc4',mint,null)
 for(let b=1.5;b<d;b+=.5)B(w+.05,b,.01,.1,11,13,mint,mint,'#a3c7bd',null)
 for(let j of [14,20])B(w+.05,1.5,.01,d-1.5,j,1,mint,mint,'#a3c7bd',null)
 for(let j=0;j<3;j++)B(.2,.26,w-.4,.02,30+j*3,1,honey,'#aa7259',oak,null)
 for(let i=0;i<Math.floor(w*20);i++){
 let a=i/20,l=Math.sin(i*.66)+Math.cos(i*1.7)
 for(let j=0;j<18;j++){
 let b=1.63+j*(d-1.63)/18
 rect(...iso(x+a,y+b,24),1,1,l+Math.sin(j*.6)>1?'#fffce95c':'#35556523')}
 let [u,v]=iso(x+a,y+d,24)
 rect(u,v,1,13,l>.6?'#e9ffed4f':'#203a4528')
 rect(u,v,1,2,'#fffdea8a')
 }
 for(let j=0;j<16;j++){
 let a=.1+j*w/16
 line(...iso(x+a,y+1.31,26),...iso(x+a+.06,y+1.67,26),j%3?'#d8bab449':'#ffffffba')
 }
 sun(x,y+1.5,w,d-1.5,24,.64)
 B(-.06,1.28,w+.12,.47,20,6,milk,cotton,'#ae968e','#ae968e')
 for(let i=0;i<w*11;i++){
 let a=i/11
 rect(...iso(x+a,y+1.75,28),2,2,i%4?'#fff9ea':'#ebd3be')
 rect(...iso(x+a,y+1.75,21),2,2,'#40576544')}
 for(let j=0;j<(w===3?2:1);j++){
 let a=x+.3+j*1.33
 for(let i=0;i<8;i++)rect(...iso(a+i*.13,y+.98,28),2,2,'#ebd2c065')
 line(...iso(a,y+.54,28),...iso(a+.23,y+.64,28),cotton)
 }
 return
 }
 if(k===1||k===13){
 for(let j of [0,d-.8]){B(0,j,1,.8,0,24,honey,oak,walnut);for(let l=0;l<3;l++){B(.99,j+.05,.03,.7,3+7*l,6,honey,oak,'#a77558');B(1.03,j+.3,.05,.2,6+7*l,1,cream)}}
 B(0,0,1.25,d,24,3,'#f3c994',oak,walnut)
 sun(x,y,1.25,d,27,.8);let [u,v]=iso(x+.42,y+d/2,28)
 wall(-1,180-u-10,112+(180-u-10)/2-v,21,15,blue)
 line(u-7,v+1,u+8,v-7,'#a0d1d8',3);line(u-7,v-3,u+8,v-11,'#bbe2db',3)
 B(.46,d/2-.52,.61,1.04,27,1,milk,blue,blue)
 for(let j=0;j<3;j++)B(.55+j*.12,d/2-.4,.06,.8,28,0,blue,blue,blue,null)
 if(d>2){
 let [m,n]=iso(x+.63,y+1,28)
 oval(m,n,5,2,oak);frame(m-3,n-7,7,7,milk);rect(m+3,n-6,2,4,cream);oval(m,n-6,2,1,walnut)
 B(.1,1.2,.4,.57,27,3,mint,cream,blue)
 for(let j=0;j<3;j++)B(.47+j*.14,d-1.17,.06,.5,29,0,'#ad9982',null,null,null)}
 fern(...iso(x+.45,y+.38,27),.45)
 if(d>2){B(.32,d-1.25,.7,.85,27,1,milk);for(let j=0;j<3;j++)B(.47+j*.14,d-1.17,.06,.5,29,0,'#ad9982',null,null,null);for(let j=0;j<4;j++)B(.2,d-.4+j*.12,.5,.09,27,9+j%2*3,cream,oak,[blue,teal,honey,orange][j])}
 return}
 if(k===2)return fern(X,Y,1.28)
 if(k===3){for(let j of [-7,7])rect(X+j,Y-12,3,15,walnut);oval(X,Y-12,13,7,walnut);oval(X,Y-15,13,6,honey);oval(X,Y-16,11,5,cream);return}
 if(k===14){drawers(0,0,1.5);fern(X+8,Y-30,.48);frame(X-14,Y-43,12,15,cream);rect(X-12,Y-41,8,9,mint);oval(X-8,Y-38,2,2,cream);flask(X+18,Y-17,teal);return}
 if(k===15){
 B(0,0,3,5,1,20,milk,'#d5b29d','#ba9682')
 B(-.05,-.05,3.1,5.1,20,4,milk,cotton,'#dac0a9','#b38b74')
 B(.24,.24,2.52,4.52,24,1,'#91cfc4',teal,blue)
 for(let j=0;j<84;j++){let [u,v]=iso(x+.28+(j*19%41)/17,y+.32+(j*23%67)/15,23);rect(u,v,j%6+1,1,[milk,'#69a8a7','#d3f6dc'][j%3])}
 sun(x+.25,y+.25,2.5,4.5,25,.62);for(let [a,b] of [[1,3.5],[1.8,1.55]]){let [u,v]=iso(x+a,y+b,24);oval(u,v,15,5,cream);oval(u,v,13,4,mint);oval(u+4,v-3,8,4,milk);head(u-3,v-13)}
 B(2.76,2.7,.51,1.24,25,1,milk);B(3.25,2.7,.04,1.24,8,18,milk,cream,cotton,'#af998a')
 return}
 if(k===16){B(0,0,1,2,0,21,honey,oak,walnut);for(let j=0;j<2;j++){B(1,j+.04,.04,.92,2,17,oak,oak,'#ac7756');B(1.05,j+.45,.08,.1,13,2,milk)}
 flask(X-22,Y-14,teal);B(0,0,1.3,2,21,3,cream);rect(X-10,Y-43,3,16,oak);rect(X-10,Y-43,10,3,honey);oval(X+3,Y-25,19,9,cotton);oval(X+3,Y-28,20,8,milk);oval(X+3,Y-28,15,5,'#acd5cd');return}
 if(k===17||k===4){
 B(0,0,w,1,0,39,honey,oak,walnut)
 for(let j=0;j<2;j++){
 B(.08,1,w-.16,.02,3+j*18,15,walnut,walnut,walnut)
 if(k===17){for(let a=0;a<3;a++)B(.14,1,.75,.17,4+j*18+a*4,3,milk,[cotton,milk,mint][a],cotton,'#a28574')}
 else for(let a=0;a<10;a++)B(.13+a*.17,1,.15,.04,4+j*18,9+(a*7+j)%6,cream,[blue,honey,mint,oak,milk][a%5])}
 fern(X,Y-40,.45);return}
 if(k===18){B(0,0,2,1,0,19,honey,oak,walnut);for(let j=0;j<2;j++){B(.08+j,1,.81,.03,2,14,oak,'#b97f58',walnut);B(.4+j,1,.2,.1,12,2,cream)}for(let j=0;j<4;j++)flask(X-5+j*9,Y-17+j*4,[mint,cream,blue,teal][j]);return}
 if(k===19){for(let j=0;j<3;j++)B(.12+j%2*.1,.1,.65,.85,j*3,3,[teal,honey,blue][j],cream,cotton);return}
 if(k===20){oval(X,Y,17,8,walnut);oval(X,Y-4,16,8,'#ca8869');oval(X,Y-6,14,6,cream);oval(X,Y-6,10,4,cotton);return}
 classic(k,x,y)
 if(k===6){for(let a of [.32,1])B(a,.27,.67,.73,11,3,'#ffd5a6',honey,oak);B(.36,.23,.5,.24,14,9,mint,teal,blue)}
 if(k===5){B(0,0,1,1,24,15,'#e9fff4',mint,teal);rect(X-11,Y-30,6,6,cream);rect(X-10,Y-29,3,2,orange)}
 if(k===7){oval(X,Y-42,7,3,cream);line(X+6,Y-28,X+6,Y-19,honey);rect(X+5,Y-19,3,3,oak)}
 if(k===9){rect(X+10,Y-24,2,5,cream);for(let j=0;j<4;j++)rect(X-8,Y-28+j*2,12,1,'#ffffff57')}
 if(k===10)for(let j=0;j<7;j++)rect(X+6+j%3,Y-23-j,1,1,milk)
 if(k===11){for(let j=0;j<4;j++)rect(X+4,Y-28+j*3,6,1,honey);oval(X,Y-44,12,5,cotton)}
 if(k===8)for(let j=0;j<40;j++)rect(X+35*Math.cos(j*.157),Y+10+17*Math.sin(j*.157),2,1,cream)
}

function chest(x,y){
 frame(x-13,y-6,27,15,teal);frame(x-14,y-9,29,6,cream);frame(x-6,y-12,13,4,honey);rect(x-11,y-2,3,9,mint)
 oval(x+1,y+2,5,3,milk);rect(x-6,y,3,5,milk);rect(x+3,y+1,1,1,ink)
}

let scenery
function shoreline(){
 let seed=83,r=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let y=0;y<300;y++)rect(0,y,360,1,y<90?['#f6a989','#ffc095','#ffd59e','#ffe2ae','#ffe9bc'][Math.floor(y/18)]:['#f6c592','#eeba88','#c6bb93','#92b797','#78b5a4','#66b0a7','#56a6a2','#499698','#43888b','#367782'][Math.floor((y-90)/21)])
 for(let i=0;i<42;i++)rect(r()*360,r()*56,6+r()*37,1+r()*2,'#fff2cb80')
 oval(247,49,34,34,'#ffeeae45');oval(247,49,25,25,'#fffacc')
 for(let j=0;j<3;j++)for(let x=0;x<360;x++){
 let y=R(44+j*17+Math.cos((x-232)/48)*22+6*Math.sin(x/15+j)+r()*2)
 if(y<90)rect(x,y,1,90-y,['#ce9683','#998481','#587875'][j])
 if(j===2&&y<88&&x%3===0){
 let h=4+r()*12
 for(let k=0;k<h;k++){let w=k*.22;rect(x-w,y-h+k,w*2+1,1,k<h*.6?'#507772':'#496962')}
 rect(x,90,3,Math.max(1,91-y),'#55777591')
 }}
 for(let i=0;i<440;i++){
 let x=r()*360,y=90+r()*206
 rect(x,y,r()*14+1,1,r()<.5?'#fff7bd33':'#1c65722f')
 }
 for(let i=0;i<82;i++){
 let x=r()*360
 rect(x,89+r()*12,r()*16,1,'#ffecab9c')
 }
 for(let j=0;j<8;j++){
 let y=160+j*10
 frame(-1,y,134,11,['#ba7655','#ac694c','#c57f56'][j%3]);rect(0,y+1,132,1,honey)
 for(let i=0;i<17;i++)rect(r()*113,y+2+r()*6,r()*18+1,1,i%2?'#ffcc8666':'#74363355')
 for(let x of [8,121])rect(x,y+4,2,2,walnut)
 }
 rect(0,241,133,7,walnut);rect(0,248,133,8,'#283a4c70')
 for(let y of [160,237]){
 frame(110,y-15,14,34,dark);rect(112,y-12,3,28,wood)
 oval(117,y-15,7,4,ink);oval(117,y-15,6,3,light);oval(117,y-15,4,2,oak);oval(117,y-15,2,1,honey)
 for(let j=0;j<3;j++)rect(109,y-8+3*j,16,2,'#ffd890')
 }
 for(let i=0;i<28;i++){
 let x=278+r()*87,y=158+r()*130
 oval(x,y+2,8,3,'#336d70');oval(x,y,8,3,'#547957');oval(x,y-1,7,2,'#93b864');rect(x+1,y,6,1,'#456d61')
 if(i%4===0){oval(x,y-3,4,2,'#ffa496');rect(x-1,y-6,3,3,cream)}
 }
 for(let i=0;i<175;i++){
 let x=i%2?r()*83:268+r()*92,y=x<100?106-x*.15:300-(x-268)*.19
 y+=r()*10
 let h=r()*28
 line(x,y,x-5,y-h,'#345948',2);line(x,y,x+5,y-h*.67,'#90ac59',2)
 if(i%8===0)rect(x-6,y-h-4,3,8,'#9f542f')
 oval(x,y,6,3,'#2e584c');oval(x,y-3,5,3,i%3?'#638645':'#aabc59')
 if(i%7===0){rect(x,y-6,3,3,cream);rect(x+1,y-5,1,1,orange)}
 }
}
function gleam(x,y,s){
 rect(x-s,y,s*2+1,1,'#fffdda');rect(x,y-s,1,s*2+1,milk)
}
function lake(){
 if(!scenery){scenery=document.createElement('canvas');scenery.width=360;scenery.height=300;art(scenery,shoreline)}
 g.drawImage(scenery,0,0)
 for(let j=0;j<245;j++){
 let y=91+j*73%194,t=T/530+j*19,x=247+Math.sin(j*71)*(13+(y-90)*.19)+Math.sin(t)*4
 if(y>257&&x>265)continue
 rect(x,y,2+Math.cos(t)*4+5,1,Math.sin(t)>.28?'#fff4bcd9':'#ffd88870')
 if(j%7===0&&Math.sin(t)>.6)gleam(x,y,R(3*Math.sin(t)))
 }
 for(let j=0;j<6;j++){
 let x=142+(T/74+j*47)%230,y=120+j*24+Math.sin(T/650+j)*3
 oval(x,y,8,3,'#215b6877');rect(x-11,y-2,4,5,'#215b6877')
 }
 tackle()
}
function tackle(){
 const hook=phase==='caught',bite=phase==='bite',cast=phase==='cast',idle=phase==='idle'
 const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>clamp(v)**2*(3-2*clamp(v))
 let age=T-castAt,h=T-hookAt,t=hook?clamp(h/1050):0
 let wind=cast?ease(age/350)-ease((age-350)/280):0
 let fly=cast?clamp((age-530)/520):1
 let tug=bite?Math.sin((T-biteAt)/75):0
 let pull=hook?ease(h/300):0,jump=Math.sin(Math.PI*t)
 let lean=R(-6*wind+3*fly-7*pull+2*tug),cy=R(199-12*jump+3*wind+2*tug)
 oval(86,201,24,6,'#4a293955')
 g.save();g.translate(35,189);g.scale(1.6,1.6);chest(0,0);g.restore()
 let angle=.52+1.72*wind+.82*pull+(idle?.43:0)-(bite?.28:0)+tug*.09
 let hx=101+lean,hy=cy-21-9*(wind+pull)
 let u=hx+81*Math.cos(angle),v=hy-81*Math.sin(angle)
 let bend=5+10*wind+15*jump+(bite?12:0)
 let x=hook?218-136*ease(t):u+(218-u)*fly
 let y=hook?202-65*ease(t)-87*jump:v+15+(184-v)*fly-48*Math.sin(Math.PI*fly)+Math.sin(T/260)*2+(bite?6:0)
 if(idle){x=u;y=v+20}
 if((cast&&fly===1)||bite||hook&&t<.65){
 for(let j=0;j<3;j++){
 let p=((hook?h:bite?T-biteAt:age-1050)+j*510)%1530/1530
 let r=4+p*(bite?32:24)
 for(let i=0;i<80;i++)if(i%11>1)rect(218+r*Math.cos(i*.07854),202+r*.31*Math.sin(i*.07854),2,1,p>.7?'#fffcca55':'#ffffddaa')
 }
 let splash=hook?t*2:cast?(age-1050)/390:.5+tug*.18
 if(splash<1)for(let j=0;j<14;j++)rect(218+Math.sin(j*13)*(4+28*splash),201-Math.sin(splash*Math.PI)*(6+j*1.4),2,2,milk)
 }
 if(t<.98){
 for(let i=0;i<=80;i++){
 let f=i/80
 rect(u+(x-u)*f,v+(y-v)*f+Math.sin(f*Math.PI)*(cast?7:2),1,1,'#fffbe4')
 }
 if(!hook){oval(x,y,3,5,ink);oval(x,y,2,4,'#f45131');rect(x-2,y,5,2,milk);rect(x,y-8,1,4,walnut)}
 }
 if(t<.86)for(let i=0;i<85;i++){let f=i/84
 let a=hx+(u-hx)*f,b=hy+(v-hy)*f-Math.sin(f*Math.PI)*bend
 rect(a,b,i<55?3:2,3,ink);rect(a,b,1,1,i%18<4?cream:light)}
 g.save();g.translate(86+lean,cy);g.scale(2,2);cat(0,0,false,false);g.restore()
 for(let j of [0,1]){
 let px=hx-j*7,py=hy+j*6
 if(t>.86){px=86+lean+(j?18:-18);py=cy-45}
 let sx=86+lean+(t>.86?(j?10:-12):2);line(sx,cy-17,px,py,ink,5);line(sx+1,cy-17,px,py,milk,3)
 oval(px,py,5,5,ink);oval(px,py,4,4,milk)
 }
 if(bite){frame(210,158,17,23,cream);rect(217,162,3,11,'#db5036');rect(217,175,3,3,'#db5036')}
 if(hook){
 g.save();g.translate(R(x),R(y));g.scale(2,2);fish(0,0,catchId);g.restore()
 if(t>.87){
 for(let j=0;j<5;j++)gleam(82+35*Math.cos(j*1.26),137+18*Math.sin(j*1.26),2)
 frame(133,45,153,61,walnut);frame(135,47,149,56,cream,honey)
 g.save();g.translate(164,75);g.scale(1.7,1.7);fish(0,0,catchId);g.restore()
 g.save();g.fillStyle=ink;g.font='bold 14px sans-serif';g.fillText(names[catchId],195,74)
 g.font='11px sans-serif';g.fillStyle=oak;g.fillText(fmt(pay[catchId])+' C',195,90);g.restore()
 }}
}
