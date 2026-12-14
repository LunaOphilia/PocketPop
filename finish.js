const finishLabels=['磨砂金属','高光亮面','透视果冻','拉丝金属','星砂珠光']
function sequence(seed){return ()=>((seed=seed*16807%2147483647)/2147483647)}
function board(s,w,h,r,screen){
 // Metal carrier, perimeter rail, circuit board, socket and flex connectors.
 const dark=tint(s.color,-.66),ink=tint(s.color,-.81),pale=tint(s.color,.74),base=tint(s.color,-.35)
 const rand=sequence(3277),edge=chrome(0,w)
 c.save();rect(4,5,w-8,h-10,Math.max(3,r-2));c.clip()
 c.globalAlpha=.89;rect(4,6,w-8,h-12,r,grad(0,0,w,h,pale,base,dark));c.globalAlpha=1
 rect(10,9,w-20,h-18,r*.8,null,edge,3)
 rect(15,14,w-30,h-28,r*.58,grad(0,0,w,h,base,dark,ink),pale,1)
 const y0=screen?screen[1]+screen[3]:120
 function chip(x,y,a,b){
  rect(x-1,y-1,a+2,b+2,2,ink,pale,.4)
  rect(x,y,a,b,2,grad(x,y,x+a,y+b,base,ink,dark),'#080918',1)
  rect(x+2,y+2,a-4,b-4,1,ink,'#ffffff16',.7)
  circ(x+5,y+5,1.3,base)
  for(let i=3;i<a-2;i+=2.8)for(let v of [y-2.6,y+b])rect(x+i,v,1.5,2.6,.4,pale)
  for(let i=3;i<b-2;i+=2.8)for(let u of [x-2.6,x+a])rect(u,y+i,2.6,1.5,.4,pale)
  if(a>24)label('A'+Math.floor(100+899*rand()),x+a/2,y+b/2,5,'#ffffff77')
 }
 for(let y=21;y<h-22;y+=8){
  for(let x=20;x<w-22;x+=7){
   if(rand()<.54){rect(x,y,6,.5,0,'#d9eaff63');rect(x,y,.55,8,0,'#d9eaff44');continue}
   c.save();c.translate(x,y);if(rand()<.45)c.rotate(PI/2)
   const u=rand()>.76?4.5:2.5
   rect(-1,0,6,u,1,'#0008')
   rect(-1,-.5,5.8,u,.5,grad(-1,0,4,0,pale,'#afc2d7',dark,ink,pale))
   c.restore()
  }
 }
 for(const x of [6,w-12]){
  for(let y=38;y<h-52;y+=66){
   rect(x,y,6,28,1,dark)
   rect(x+1,y+4,4,12,1,pale)
  }
 }
 const a=Math.min(40,w*.17),b=Math.min(35,Math.max(14,(h-y0)*.18))
 for(let x of [24,w-24-a])for(let y of [y0+39,h-31-b]){
  if(y+b<h-16&&y>y0+20){if(x===24&&y===y0+39){chip(x,y,a,b);chip(x,y+b+9,16,15)}else if(x>24&&y>y0+40)chip(x,y,a,b)}
 }
 for(let x=27;x<w-36;x+=54){
  rect(x,16,34,8,1,dark);rect(x,17,32,5,1,pale)
  for(let j=0;j<12;j++)rect(x+3+j*2,17,1,6,0,base)
 }
 if(screen){
  const [x,y,u,v]=screen
  rect(x-10,y-15,u+20,v+40,9,grad(0,0,w,h,pale,base,ink),'#e0f6ffbb',1)
  rect(x-8,y-11,u+16,v+31,7,grad(x,y,x,y+v,base,ink))
  for(const p of [x+10,x+u-20]){
   rect(p,y0+24,16,10,2,edge)
   circ(p+8,y0+28,3,ink)
  }
 }
 // Ribbon cable and lower dock.
 rect(w*.38,h-42,w*.24,28,2,base,pale,1)
 for(let i=0;i<24;i++)rect(w*.39+w*.009*i,h-40,1,23,0,i%2?pale:'#d1ad75')
 rect(w*.34,h-18,w*.32,14,3,ink,pale,.8)
 rect(w*.36,h-15,w*.28,8,1,edge)
 rect(w*.16,0,24,22,5,chrome(w*.16,24))
 for(let x of [18,w-18])for(let y of [21,h-21]){
  circ(x,y,5,edge,ink,.6);rect(x-3,y-.8,6,1.6,.5,dark);rect(x-.8,y-3,1.6,6,.5,dark)
 }
 texture(0,0,w,h,.1);c.restore()
}
function caseFinish(s,w,h,r){
 const metallic=s.finish===3,glass=s.finish===2,pearl=s.finish===4
 const rand=sequence(15190)
 c.save();rect(2,2,w-4,h-4,Math.max(3,r-2));c.clip()
 if(glass){
  c.globalAlpha=.31;rect(0,0,w,h,0,paint(s,w,h));c.globalAlpha=1
  rect(0,0,w,h,0,grad(0,0,w*.67,h,[0,'#ffffff83'],[.35,'#dbefff17'],[.62,'#ffffff05'],[1,'#12143828']))
  rect(11,10,w-22,h-20,Math.max(2,r-7),null,'#e5f5ff55',1)
 }else if(metallic){
  rect(0,0,w,h,0,grad(0,0,w*.76,h*.96,[0,'#11121f4a'],[.1,'#fff1'],[.235,'#fff9'],[.39,'#f0f6ff1c'],[.58,'#100e202b'],[.76,'#f5edff48'],[.98,'#19172739']))
  rect(0,0,w,h,0,grad(0,0,w,0,'#fff6','#fff0','#03102016','#fff3','#fff0'))
  for(let i=0;i<h*4;i++){
   let x=rand()*w*1.45-w*.45
   c.globalAlpha=.03+rand()*.085
   rect(x,i/4,rand()*w*.55,.3,0,rand()<.53?'#fff':'#18141b')
  }
  c.globalAlpha=1;texture(0,0,w,h,.035)
 }else if(pearl){
  rect(0,0,w,h,0,grad(0,0,w*.8,h,'#fff9','#fff2','#aedcfe26','#796eff35','#fff3'))
  for(let i=0;i<w*h/48;i++){
   const x=rand()*w,y=rand()*h
   c.globalAlpha=rand()*.85
   if(rand()<.023){
    circ(x,y,5,radial(x,y,5,'#fff','#ffffff00'));sparkle(x,y,1.7+rand()*2.6,'white')
   }else circ(x,y,rand()*.56+.13,rand()<.8?'#fff':'#eff3ff')
  }
  c.globalAlpha=1;texture(0,0,w,h,.042)
 }
 // Smooth roll-off around the bevel, with a narrow reflected light at its rim.
 const depth=metallic?9:15
 for(let i=0;i<depth;i+=.5){
  const t=i/depth,v=2+i
  c.globalAlpha=(glass?.46:.77)*(1-t)**2
  rect(v,v,w-2*v,h-2*v,Math.max(2,r-v),null,grad(0,0,w*.24,h,t<.12?'#22243b':'#fff','#fff5','#15172dac','#12132c'),.85)
 }
 c.globalAlpha=1
 rect(4,4,w-8,h-8,Math.max(2,r-4),null,grad(0,0,w,h,'#fff','#fff3','#fff9','#fff2'),1.3)
 if(!metallic){
  if(glass)c.globalAlpha=.35
  rect(0,0,w,h,0,grad(0,0,w,0,[0,'#071c4566'],[.035,'#fff6'],[.092,'#fff0'],[.914,'#fff0'],[.97,'#fff5'],[1,'#15215166']))
  rect(0,0,w,h,0,grad(0,0,0,h,[0,'#111c4766'],[.03,'#fffb'],[.082,'#fff0'],[.94,'#fff0'],[1,'#0c1b4855']))
 }
 c.restore()
}
function wheelFinish(s){
 if(s.key===3){
  circ(0,0,103,radial(-23,-29,139,'#ffffff00','#ffffff07','#eef1ff1a','#ffffff52'),grad(0,-104,0,104,'#473b766e','#fff5','#fff8'),2)
  c.beginPath();c.arc(0,0,101,PI*1.15,PI*1.77);shape(null,null)
  c.strokeStyle=grad(-100,0,70,0,'#fff1','#fff','#fff0');c.lineWidth=2.6;c.stroke()
 }
}
function lens(){
 circ(41,41,41,radial(48,25,59,'#fff0','#567dd131','#ffbcf77a','#fffc'),'#fff9',2)
 circ(41,41,39,grad(13,7,64,78,'#fff9','#fff0','#fff0','#fffb'))
 path('M9 40 Q10 8 39 6 Q15 15 15 38Z','#fffc')
 path('M69 18 Q79 22 78 44 Q76 30 69 18','#fffd')
}
