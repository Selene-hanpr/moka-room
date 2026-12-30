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
function room(){
 poly([[12,208],[180,124],[348,208],[180,292]],'#86502926',null)
 box(0,0,8,8,-11,11,'#f6cb97','#b2714f','#93563d')
 for(let i=0;i<8;i++)for(let j=0;j<8;j++){
 box(i,j,1,1,0,0,['#f5cd96','#f4c48d','#ffdaa5','#f9ce99'][(i*3+j*7+i*j)%4],wood,wood,'#d69b6c')
 if((i+j)%3===1)line(...iso(i+.2,j+.5),...iso(i+.53,j+.5),'#e5ad76')
 }
 for(let s of [-1,1]){
 wall(s,0,0,160,99,s<0?'#efd0a3':'#ffe4b4')
 for(let i=3;i<160;i+=9)wall(s,i,3,2,93,s<0?'#eac395':'#f7daac',null)
 wall(s,0,0,160,6,wood);wall(s,0,5,160,2,light)
 wall(s,0,94,160,5,wood);wall(s,0,98,160,3,light)
 wall(s,157,-1,5,101,wood);wall(s,0,0,3,96,dark)
 }
 wall(-1,39,27,84,57,dark);wall(-1,42,30,78,51,cream)
 wall(-1,45,33,72,45,'#93d7e1',wood)
 for(let k=0;k<9;k++)wall(-1,45+8*k,33,8,9+(k*7)%12,'#7aae83',null)
 for(let k=0;k<13;k++)wall(-1,45+k*5,33,6,6+k%3,'#487e64',null)
 wall(-1,52,64,23,4,cream,null);wall(-1,57,68,10,3,cream,null)
 wall(-1,77,31,4,49,cream,wood);wall(-1,43,58,76,3,cream,wood)
 wall(-1,35,25,92,4,light)
 for(let k of [39,107])for(let j=0;j<4;j++)wall(-1,k+j*4,30+j%2*3,4,54-j%2*3,j%2?'#cf8561':'#ffa977',null)
 wall(1,119,55,23,23,dark);wall(1,121,57,19,19,cream)
 line(310,111,310,104,ink,2);line(310,111,315,115,ink)
 wall(1,48,43,55,40,wood);wall(1,51,46,49,34,cream,null);wall(1,54,49,43,28,'#89c9ca',null)
 wall(1,80,65,8,8,'#ffe08a',null)
 for(let k=0;k<43;k++){let h=R(8+Math.sin(k/6)*5);wall(1,54+k,49,1,h,'#538b78',null)}
 wall(1,54,49,43,5,teal,null)
 for(let k=0;k<11;k++){
 let x=182+k*15,y=26+k*7.5+Math.sin(k*.63)*7
 if(k<10)line(x,y,x+15,y+7.5+(Math.sin((k+1)*.63)-Math.sin(k*.63))*7,dark)
 oval(x,y+3,5,5,'#fff1a544');oval(x,y+3,2,3,'#ffe48f');rect(x-1,y+2,3,3,'#fffcd4')
 }
 for(let j=0;j<3;j++)poly([iso(0,2+j),iso(0,2.85+j),iso(5,3.7+j),iso(5,2.85+j)],'#fff6bb55',null)
}
function leaves(X,Y){
 frame(X-6,Y-10,13,11,'#d47749');frame(X-8,Y-12,17,5,light)
 for(let [a,b] of [[-10,-20],[9,-23],[2,-30],[-6,-26],[10,-15],[-3,-17]]){
 line(X,Y-13,X+a,Y+b,'#346051',2)
 oval(X+a,Y+b,5,4,'#315749');oval(X+a,Y+b-1,4,3,'#529764');rect(X+a-2,Y+b-3,4,2,'#a4c86a')
 }}
function furniture(k,x,y){
 const [X,Y]=iso(x+.5,y+.5),B=(a,b,w,d,z,h,...c)=>box(x+a,y+b,w,d,z,h,...c)
 if(k!==8)oval(X,Y+1,14,6,'#66392335')
 switch(k){
 case 0:
 B(0,0,2,3,1,9);B(0,0,2,.16,3,28);B(0,.1,2,2.9,10,7,cream,'#e5bb95','#bb8663')
 B(.24,.24,1.5,.67,17,5,'#fffbea','#f4d8b9','#c89f76')
 B(-.03,1,2.06,2.02,10,9,mint,'#569991',teal)
 for(let i=0;i<4;i++){
 B(i*.5,1,.12,2,19,0,'#bde1c9',0,0,null)
 B(0,1+i*.5,2,.1,19,0,'#bde1c9',0,0,null)
 line(...iso(x+i*.5,y+3,19),...iso(x+i*.5,y+3,11),'#9bd4bd',2)}
 B(0,1,2,.26,19,2,cream,'#f6debf','#d1b391');break
 case 1:
 for(let a of [0,.77])for(let b of [0,1.77])B(a,b,.18,.18,0,17)
 B(0,0,1,2,16,4);B(.2,.8,.6,.7,20,1,cream);B(.2,.3,.23,.23,20,6,'#965339',cream,'#f4d8a6')
 frame(X-16,Y-34,10,7,orange);rect(X-12,Y-27,2,9,dark);rect(X-15,Y-20,8,2,ink);break
 case 2:leaves(X,Y);break
 case 3:B(0,0,1,1,2,11);B(0,0,1,1,13,4,'#edaa6d');break
 case 4:B(0,0,2,1,0,35);for(let j=0;j<2;j++)for(let i=0;i<9;i++)B(.11+i*.2,.94,.16,.08,3+j*16,9+i%4,['#eba34a',mint,cream][i%3],[mint,'#e37955',cream,blue][(i+j)%4]);break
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
 let c=['#ff9050','#74c7cd','#c097c8','#89b26a','#ffc547'][i]
 poly([[x-5,y],[x-12,y-5],[x-12,y+5]],c)
 oval(x,y,9,6,ink);oval(x,y,8,5,c);rect(x-5,y+2,11,2,cream);rect(x+4,y-2,2,2,ink);rect(x-3,y-4,2,5,'#fff8')
 }else if(i===5){frame(x-7,y-9,10,14,wood);frame(x-7,y,17,7,wood);rect(x-6,y,8,2,wood);rect(x-8,y-10,12,3,ink)}
 else if(i===6){frame(x-5,y-8,11,16,blue);rect(x-4,y-6,9,3,cream);rect(x-4,y+4,9,2,cream)}
 else{frame(x-9,y-7,18,15,'#a675bd');rect(x-1,y-7,3,15,cream);rect(x-9,y-2,18,3,cream);oval(x-3,y-9,3,2,orange);oval(x+3,y-9,3,2,orange)}
}
function lake(){
 rect(0,0,360,300,'#ffe2ae')
 oval(249,48,23,23,'#fff9cf')
 for(let i=0;i<2;i++)for(let x=0;x<360;x++){
 let h=R(54+i*17+11*Math.sin(x/31+i*3)+5*Math.cos(x/12))
 rect(x,h,1,100-h,i?'#649785':'#b0c99f')}
 rect(0,87,360,213,'#69baae')
 for(let j=0;j<140;j++){
 let x=(j*91+R(T/300)%360)%360,y=90+j*47%210
 rect(x,y,j%12+3,1,j%4?'#92d4bf':'#488f8c')
 if(j%4===0)rect(230+j%41,y,j%15+5,2,'#ffe8ab')}
 for(let i=0;i<7;i++){
 let x=(R(T/55)+i*101)%390-20,y=118+i*25
 oval(x,y,9,3,'#428883');rect(x-11,y-2,4,5,'#428883')}
 for(let j=0;j<8;j++){frame(0,160+j*10,133,11,wood);rect(0,161+j*10,132,2,light);rect(121,165+j*10,3,2,dark)}
 for(let y of [162,236]){frame(110,y-15,14,33,dark);oval(117,y-15,7,4,ink);oval(117,y-15,6,3,light)}
 for(let k=0;k<2;k++){
 for(let i=0;i<17;i++){
 let x=k?360-i*7:i*7,y=(k?299:101)-i*.68+Math.sin(i*2)*3
 oval(x,y,15,8,'#376c58');oval(x,y-5,14,8,'#569363');oval(x,y-9,11,6,'#83b964')
 if(i%3===0){rect(x,y-10,4,4,cream);rect(x+1,y-9,2,2,orange)}
 }
 }
 for(let i=0;i<14;i++){
 let x=266+(i*29)%93,y=194+(i*37)%59
 oval(x,y+2,9,3,'#398b78');oval(x,y,8,3,'#83b763');rect(x-7,y,6,1,'#599465')
 if(i%4===0){oval(x,y-3,5,2,'#ffafa1');rect(x-1,y-6,3,4,'#fff3d2')}}
 for(let i=0;i<3;i++){
 let x=54+i*130,y=23+i%2*15
 for(let j=0;j<4;j++)oval(x+j*8,y,9,[3,7,5,2][j],cream)
 }
 g.save();g.translate(87,197);g.scale(2,2);cat(0,0,false,false);g.restore()
 line(94,181,173,119,ink,3);line(94,180,173,118,light)
 let y=199+R(Math.sin(T/240)*2)+(phase==='bite'?6:0)
 if(phase!=='caught'){
 line(174,119,214,y,cream)
 oval(214,y+2,14,3,'#def9d9');oval(214,y+2,12,2,mint)
 oval(214,y,4,4,cream);rect(211,y-5,7,5,'#d56347')
 if(phase==='bite'){frame(206,y-40,17,23,cream);rect(213,y-36,3,11,'#db5036');rect(213,y-23,3,3,'#db5036')}}
 if(phase==='caught'){line(174,119,204,150,cream);g.save();g.translate(207,155);g.scale(2,2);fish(0,0,catchId);g.restore()}
}
function icon(k){
 if(k==='shop'){frame(6,11,20,13,light);frame(9,14,6,10,wood);frame(17,14,7,7,mint);frame(4,5,24,8,ink);for(let i=0;i<5;i++)rect(5+i*4,6,5,8-i%2,i%2?cream:'#df7455')}
 if(k==='bag'){frame(10,5,12,7,light);frame(5,10,22,14,wood);frame(5,9,22,7,light);frame(14,13,5,6,'#ffc647')}
 if(k==='task'){frame(8,4,17,21,cream);frame(12,2,9,5,wood);for(let i=0;i<3;i++){rect(11,10+i*4,2,2,teal);rect(15,10+i*4,7,1,dark)}}
 if(k==='fish'){fish(16,15,1);line(19,9,26,2,ink);rect(7,22,20,2,teal)}
 if(k==='book'){frame(3,6,26,17,light);frame(5,5,12,16,cream);frame(16,5,12,16,cream);rect(8,9,6,6,teal);rect(19,10,6,1,wood);rect(19,14,6,1,wood)}
 if(k==='home'){frame(7,11,18,13,light);poly([[3,13],[16,3],[29,13]],wood);frame(13,16,6,8,dark)}
}
