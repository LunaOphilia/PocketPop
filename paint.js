// Device geometry uses local coordinates. The same paths render the library, preview and export.
const $=q=>document.querySelector(q), PI=Math.PI;
const models=[
 ['iPod classic','Apple',300,498,33,[24,28,252,189],[150,353,105],'#d5d5d8 #363639','#f7a6c5'],
 ['iPod nano 3','Apple',335,450,32,[28,23,279,209],[167.5,338,90],'#ccd2d3 #28282c #90c7da #bbe3b6 #eeb3c9 #c93446','#9dd5ec'],
 ['iPod nano 4','Apple',205,498,9,[19,25,167,229],[102.5,373,87],'#caced4 #424448 #75bde9 #a599df #ef6ca7 #c32b45 #fa9142 #f9d35c #b7de56','#ac96ea'],
 ['iPod mini','Apple',257,492,12,[28,57,201,132],[128.5,342,105],'#cbd0d6 #e9a6bc #92c5e0 #ade2ae #d8c496','#abe0be'],
 ['Sony 香水瓶','Sony',155,498,74,null,null,'#2539af #cdd6dd #c3aa71','#2539af','NW-E507'],
 ['ECHO MINI','飞傲',486,330,8,[72,38,342,180],null,'#f1b9c7 #353437 #98cdec #cabaad','#efb4be','SNOWSKY'],
 ['iPod video','Apple',293,498,27,[22,27,249,187],[146.5,355,102],'#fafafa #26252a','#27262a'],
 ['Sony A55','Sony',270,494,12,[18,61,234,372],null,'#4a545e #bc4345 #9fcaca #e6d1b0 #466493','#6c829d','NW-A55'],
 ['iPod nano 7','Apple',227,490,20,[13,41,201,347],null,'#dbdedf #61616a #68b6df #b9a3d2 #ef80ac #f9db5d #9bdd8b #e12a4a','#f5d175']
].map(([name,brand,w,h,r,screen,wheel,colors,cover,code],id)=>({name,brand,w,h,r,screen,wheel,colors:colors.split(' '),cover,code,id}))
const images={},sheet=[],ctx2=(w,h)=>{let el=document.createElement('canvas');el.width=w;el.height=h;return el.getContext('2d')};
function loadImage(src){return new Promise((ok,no)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=no;im.src=src})}
let c;
function conic(a,x,y){return c.createConicGradient?c.createConicGradient(a,x,y):c.createLinearGradient(x-40,y-40,x+40,y+40)}
function stops(g,a){a.forEach((t,i)=>Array.isArray(t)?g.addColorStop(...t):g.addColorStop(i/(a.length-1),t));return g}
const grad=(x,y,u,v,...a)=>stops(c.createLinearGradient(x,y,u,v),a);
const radial=(x,y,r,...a)=>stops(c.createRadialGradient(x,y,0,x,y,r),a)
function shape(fill,stroke,l=1){if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=l;c.stroke()}}
function rect(x,y,w,h,r,f,s,l){
 c.beginPath()
 if(c.roundRect)c.roundRect(x,y,w,h,r)
 else{
  if(w<0){x+=w;w=-w}if(h<0){y+=h;h=-h}
  r=Math.min(r,w/2,h/2);c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r)
  c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()
 }
 shape(f,s,l)
}
function circ(x,y,r,f,s,l){c.beginPath();c.arc(x,y,r,0,PI*2);shape(f,s,l)}
function path(d,f,s,l){const p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=l;c.stroke(p)}}
function shadow(color='#30223244',blur=4,x=0,y=2){
 const a=c.getTransform(),k=Math.hypot(a.a,a.b);c.shadowColor=color;c.shadowBlur=blur*k;c.shadowOffsetX=x*k;c.shadowOffsetY=y*k
}
function label(str,x,y,size,col,align='center',weight=500,width=999,font='Arial'){
 c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';c.font=weight+' '+size+'px '+font+', "Microsoft YaHei", sans-serif';c.fillText(str,x,y,width)
}
function fitImage(img,x,y,w,h,s={}){
 const k=Math.max(w/img.width,h/img.height)*(s.zoom||1),iw=img.width*k,ih=img.height*k
 c.save();rect(x,y,w,h,0);c.clip();c.drawImage(img,x+(w-iw)*(1+(s.x||0))/2,y+(h-ih)*(1+(s.y||0))/2,iw,ih);c.restore()
}
function clock(n){return Math.floor(n/60)+':'+('0'+n%60).slice(-2)}
function songText(s,t,x,y,size,color,align,weight,max){
 if(!s.pixel)return label(t,x,y,size,color,align,weight,max)
 const px=Math.round(size*1.05)
 c.save();c.font=px+'px FusionPixel, monospace'
 const measured=c.measureText(t).width
 let str=t
 if(measured>max*1.14){
  let chars=Array.from(t)
  while(chars.length>1&&c.measureText(chars.join('')+'…').width>max*1.12)chars.pop()
  str=chars.join('')+'…'
 }
 label(str,x,Math.round(y),px,color,align,400,max,'FusionPixel, monospace');c.restore()
}
function display(s,w,h){
 if(s.blank){rect(0,0,w,h,0,grad(0,0,w,h,'#3d414b','#11131b'));return}
 if(s.mode==='photo'){fitImage(images[s.photo.id],0,0,w,h,s.photo);return}
 c.save();c.scale(w/250,w/250);h=h*250/w
 const tall=h>240,flat=h<155,dark=s.frame===2,pink=s.frame===1,glass=s.frame===3
 const text=dark?'#acfece':glass?'#fff':'#21212b',accent=s.accent
 rect(0,0,250,h,0,dark?'#141d29':pink?'#fff1fa':'#fff')
 if(glass){fitImage(images[s.album.id],0,0,250,h,s.album);rect(0,0,250,h,0,'#301e458e')}
 if(!glass)rect(0,0,250,23,0,dark?'#253a44':pink?grad(0,0,0,23,'#fff','#ffbbdc'):grad(0,0,0,23,'#fff','#e0e5eb','#b9c2ce'))
 label(['Now Playing','♡  My Music  ♡','PLAY  01/12','Now Playing'][s.frame],125,12,13,text,'center',700)
 path('M11 6L21 12 11 18Z',dark?accent:glass?'white':'#427fd7')
 rect(216,6,23,11,2,null,text,1);rect(240,9,2,5,1,text);rect(218,8,17,7,0,dark||glass?accent:grad(0,8,0,15,'#c1f880','#70bd37'))
 const bottom=h-32,sz=tall?Math.min(198,h-166):Math.min(104,h-68),ax=tall?125-sz/2:12,ay=tall?(h-116-sz)/2:(h-7-sz)/2
 if(pink){
  rect(4,26,242,h-29,8,null,'#fda2cb',1.4)
  for(let i=0;i<3;i++)sparkle(218+i*9,34,3+i%2*2,'#f966ab')
 }
 c.save();shadow('#271a3730',4)
 if(glass) circ(ax+sz/2,ay+sz/2,sz/2,'white')
 else rect(ax,ay,sz,sz,pink?10:2,'#fff')
 c.clip()
 fitImage(images[s.album.id],ax,ay,sz,sz,s.album);c.restore()
 if(glass){
  circ(ax+sz/2,ay+sz/2,sz/2,null,'#ffffff80',2)
  circ(ax+sz/2,ay+sz/2,sz*.1,'#332f3c','#ffffff9c',4)
 }
 if(pink)rect(ax,ay,sz,sz,10,null,'#ff9aca',2)
 let tx=tall?125:ax+sz+12,ty=tall?ay+sz+22:ay+sz*.29,al=tall?'center':'left',tw=tall?224:240-tx
 songText(s,s.title,tx,ty,flat?15:17,text,al,700,tw)
 songText(s,s.artist,tx,ty+(flat?19:24),flat?13:14,text,al,500,tw)
 songText(s,s.record,tx,ty+(flat?37:45),flat?12:13,glass||dark?text:'#686778',al,400,tw)
 rect(13,bottom,224,6,3,dark?'#425163':glass?'#ffffff66':'#dfe2e7')
 if(s.progress>0)rect(13,bottom,224*s.progress/100,6,3,accent)
 if(dark){
  for(let i=0;i<28;i++)rect(13+i*8,bottom,2,6,0,'#141d29')
 }else circ(13+224*s.progress/100,bottom+3,4.3,accent)
 let time=Math.round(s.duration*s.progress/100)
 label(clock(time),13,bottom+18,11,text,'left',600);label('-'+clock(s.duration-time),237,bottom+18,11,text,'right',600)
 if(dark)for(let i=0;i<10;i++)rect(99+i*5,h-11,3,-(3+i*7%10),0,text)
 if(pink)label('♥',125,h-13,13,accent)
 c.restore()
}
const chrome=(x,w)=>grad(x,0,x+w,0,'#494552','#fff','#aaabb4','#f5f6f7','#6c6c74','#f9fafc','#807c80')
function paint(s,w,h){
 const a=s.angle*PI/180,dx=Math.sin(a)*w/2,dy=Math.cos(a)*h/2
 return s.gradient?grad(w/2-dx,h/2-dy,w/2+dx,h/2+dy,s.color,s.end):s.color
}
let grain;
function texture(x,y,w,h,power=.08){
 if(!grain){
 const k=ctx2(360,360),im=k.createImageData(360,360*1);let seed=7
 for(let j=0;j<im.data.length;j+=4){
  seed=seed*16807%2147483647
  im.data[j]=im.data[j+1]=im.data[j+2]=seed%256;im.data[j+3]=255
 }
 k.putImageData(im,0,0);grain=k.canvas
 }
 c.save();c.globalAlpha=power;c.scale(.5,.5);c.fillStyle=c.createPattern(grain,'repeat');c.fillRect(2*x,2*y,2*w,2*h);c.restore()
}
function shell(s,m){
 const {w,h,r,id}=m,round=id===2||id===3,glass=s.finish===2
 const shapeCase=(v,col)=>rect(v,v,w-2*v,h-2*v,Math.max(2,r-v),col)
 shapeCase(0,grad(0,0,w,h,'#fefefe','#898392','#fff','#aaa1a5','#5d505b','#c7c0c6'))
 shapeCase(1.5,grad(0,0,0,h,'#fff','#fafffc','#938492','#49394a'))
 if(glass){
  c.save();c.globalCompositeOperation='destination-out';shapeCase(3,'#000');c.restore()
 }
 c.save();c.globalAlpha=glass?.25:1;shapeCase(3,paint(s,w,h));c.restore()
 c.save();shapeCase(3);c.clip()
 if(glass)board(s,w,h,r,m.screen)
 let b=round?.12:.045
 shapeCase(3,grad(0,0,w,0,[0,'#42002766'],[.012,'#ffffff99'],[b,'#ffffff30'],[.5,'#ffffff00'],[1-b,'#30021a0d'],[.989,'#5a052c42'],[1,'#fff8']))
 shapeCase(3,grad(0,0,0,h,[0,'#fffe'],[.016,'#fff4'],[.25,'#fff1'],[.65,'#ffffff00'],[.964,'#42162c0c'],[.993,'#4b06294d'],[1,'#fff9']))
 if(s.finish>=2)caseFinish(s,w,h,r)
 else if(s.finish===1){
  shapeCase(4,grad(0,0,w,h,[0,'#ffffff99'],[.28,'#ffffff08'],[.52,'#ffffff55'],[.523,'#fff0'],[.92,'#ffffff20'],[1,'#fff8']))
  rect(6,6,w-12,h-12,Math.max(r-5,3),null,'#fff9',3)
 }else texture(0,0,w,h,.115)
 c.restore()
 if(round)for(let y of [0,h-5])rect(3,y,w-6,5,2,chrome(3,w-6))
 if(id===5){
  rect(19,8,w-38,242,3,glass?'#17163266':'#25222c')
  for(let x of [38,122,182,242,367])rect(x,-9,42,10,2,chrome(x,42))
  label('✣ SNOWSKY',33,287,19,'#fff','left',700)
  label('ECHO',406,287,19,'#fff','right',700);rect(414,279,39,16,3,'#faab5c');label('MINI',433,288,12,'white')
 }
 if(id===7){rect(6,5,w-12,h-10,6,glass?'#201f2666':'#201f26');label('SONY',135,32,20,'#bfc0c6','center',700,90,'Georgia');label('W.',135,461,23,'#aaa')
 for(let i=0;i<4;i++)rect(w,95+i*61,4,35,2,'#6e6e75')}
 if(id===8){rect(4,5,w-8,h-10,18,glass?'#ffffff66':'#fafafa');circ(w/2,438,29,'#efedef','#cfced1');rect(w/2-10,428,20,20,4,null,'#fff',3)}
}
function wheel(s,m){
 const [x,y,r]=m.wheel
 c.save();c.translate(x,y);c.scale(r/105,r/105)
 const mode=s.key,black=mode===1,color=black?'#dddce4':mode>=3?'#ffffff':'#87868a'
 if(mode!==3&&mode!==4)circ(0,1,106.7,grad(0,-102,0,103,'#60384788','#fff9','#fff'))
 let rim=mode===4?grad(-20,-105,25,105,tint(s.color,-.08),tint(s.color,-.37)):mode===2?stops(conic(0,0,0),['#999ca6','#fafaff','#afb2be','#fff','#979aa4','#eeeef1','#999ca6']):mode===3?'#9592e515':black?grad(0,-105,0,105,'#45454a','#18181c'):radial(-30,-44,152,'#fff','#fbfaf8','#e5e4e3')
 circ(0,0,105,rim,'#3e1f3729',1.4)
 wheelFinish(s)
 if(mode===3)shadow('#4e34826e',1.5,0,.6)
 label('MENU',0,-74,15,color,'center',700)
 for(let dir of [-1,1]){
  c.save();c.translate(76*dir,0);c.scale(dir,1)
  path('M-10 -6 L-1 0 -10 6 Z M-1 -6 L8 0 -1 6 Z M8 -6 H11 V6 H8Z',color)
  c.restore()
 }
 path('M-10 69 L0 75 -10 81Z M2 69H5V81H2Z M8 69H11V81H8Z',color)
 c.shadowColor='transparent';if(mode!==4)circ(0,0,43,grad(0,-43,0,43,'#0005','#0001','#fff9'))
 c.save();c.translate(-41,-41)
 circ(41,41,41,paint(s,82,82));c.clip()
 circ(41,41,41,grad(0,0,63,86,'#fffe','#fff4','#fff1','#3504162b','#fff8'))
 if(mode===3)lens();else if(mode===4)circ(41,41,40,grad(0,0,0,82,tint(s.color,-.41),tint(s.color,-.24)));else texture(0,0,82,82,.09);c.restore();c.restore()
}
function bottle(s){
 const {w,h}=models[4]
 rect(2,60,w-4,h-60,72,chrome(0,w));rect(8,58,w-16,h-69,66,paint(s,w,h))
 rect(8,58,w-16,h-69,66,grad(8,0,w-8,0,'#0d051fbb','#fff9','#fff0','#0003','#05021899','#fffc','#2f1a3488'))
 if(s.finish===0)texture(22,135,w-44,290,.09)
 if(s.finish===2){
  c.save();c.globalCompositeOperation='destination-out';rect(12,87,w-24,393,61,'#0007');c.restore()
  c.save();rect(11,87,w-22,393,61);c.clip();board(s,w,h,74);caseFinish(s,w,h,74);c.restore()
  rect(12,87,w-24,393,61,'#ffffff15','#fffd',3)
 }
 if(s.finish>=3){c.save();rect(9,77,w-18,h-89,65);c.clip();caseFinish(s,w,h,74);c.restore()}
 rect(29,25,97,105,44,chrome(29,97));rect(42,0,71,106,30,chrome(42,71))
 for(let i=0;i<9;i++)rect(41,20+4*i,73,1,0,'#4449')
 rect(46,63,63,40,18,s.key===1?'#292531':chrome(46,63));label('▶Ⅱ',78,83,14,'#fff')
 c.save();c.translate(78,419);c.rotate(-PI/2)
 label('SONY',5,0,23,'#ffffffdc','left',700,80,'Georgia')
 rect(90,-26,191,52,13,'#05091b69')
 songText(s,s.message,182,0,18,s.led,'center',600,172)
 c.restore()
 rect(17,130,7,235,4,'#fffa')
}
function device(s,resolution=4){
 const old=c,m=models[s.model],{w,h,screen,id}=m
 const pad=s.stickers.some(t=>t.size>68)?102:50
 c=ctx2((w+2*pad)*resolution,(h+2*pad)*resolution);c.scale(resolution,resolution);c.translate(pad,pad)
 if(id===4)bottle(s)
 else{
  shell(s,m)
  const [x,y,a,b]=screen
  rect(x-6,y-6,a+12,b+12,10,grad(0,y,0,y+b,'#38182999','#fff8'))
  rect(x-5,y-5,a+10,b+10,9,id===3?'#666':'#191921')
  c.save();c.translate(x,y);rect(0,0,a,b,4);c.clip();display(s,a,b)
  rect(0,0,a,b,3,grad(0,0,a,b,[0,'#fff3'],[.42,'#fff1'],[.422,'#fff0'],[1,'#24244209']),'#12121e50',2);c.restore()
  if(m.wheel)wheel(s,m)
 }
 for(const v of s.stickers){
  c.save();c.translate(w*v.x,h*v.y);c.rotate(v.rot*PI/180);shadow('#37152a44',2.8,1,2);sticker(v.src,v.size);c.restore()
 }
 const result=c.canvas;result.pad=pad;result.resolution=resolution;c=old;return result
}
function sticker(src,size){
 const pic=typeof src==='number'?(src>=100?stone(src):sheet[src]):images[src]
 if(pic){
  const k=size/Math.max(pic.width,pic.height)
  c.drawImage(pic,-pic.width*k/2,-pic.height*k/2,pic.width*k,pic.height*k)
 }else label(src,0,0,size*.8,'#fff','center',400,size,'Segoe UI Emoji')
}

// Preview-only ornaments are drawn on their own canvas.
function sparkle(x,y,r,col){
 c.save();c.translate(x,y);c.scale(r*.8,r);path('M0 -1 Q.1 -.1 1 0 Q.1 .1 0 1 Q-.1 .1 -1 0 Q-.1 -.1 0 -1',col);c.restore()
}
function bubble(x,y,r){
 c.save();c.translate(x,y);c.scale(r,r)
 circ(0,0,1,radial(.02,-.03,1.06,[0,'#fff1'],[.65,'#fff2'],[.79,'#fecbff66'],[.9,'#d5ccffbb'],[.96,'#fff9'],[1,'#e296ee88']))
 circ(0,0,.94,null,stops(conic(.1,0,0),['#ff9bc966','#fff','#a2e5ff','#ffaadf','#fff','#bdceff','#fff','#ff9bc966']),.06)
 c.lineCap='round';path('M-.76 -.27Q-.69 -.62 -.29 -.77',null,'#fffffff0',.13)
 path('M.28 .8 Q.56 .75 .66 .56',null,'#fff9',.08);circ(-.45,-.38,.09,'white');c.restore()
}
function ornaments(el,k){
 c=el.getContext('2d');c.clearRect(0,0,el.width,el.height);c.save();c.translate(el.width/2,el.height/2);c.scale(k,k)
 for(let [x,y,r] of [[-246,120,28],[226,-170,38],[262,-119,12],[172,234,17]])bubble(x,y,r)
 for(let [x,y,a,t] of [[-232,-158,63,-.3],[235,140,45,.27]]){
  c.save();c.translate(x,y);c.rotate(t);shadow('#a45b7e24',6,1,4);sticker(2,a);c.restore()
 }
 for(let [x,y,r] of [[-190,-210,15],[-174,-188,8],[267,79,13],[202,175,9],[-210,187,15],[-281,-65,9],[176,-74,13]]){
  sparkle(x,y,r,'#fd93bb');sparkle(x-1,y-1,r*.55,'white')
 }
 c.restore()
}
function atmosphere(s){
 if(s.filter===1){
  rect(-400,-400,800,800,0,grad(0,-400,0,400,'#fad1ff66','#ff9dc222','#c4a3fa5e'))
  rect(-400,-400,800,800,0,radial(0,0,580,'#ffddea00','#6b47ac55'));texture(-400,-400,800,800,.11)
 }
 if(s.filter===2)rect(-400,-400,800,800,0,grad(0,-400,0,400,'#00daff55','#ffffff16','#8bff4050'))
 if(s.bubbles)for(let a of [[-307,153,65],[-201,270,33],[-180,312,13],[286,-228,74],[316,239,32],[-231,-283,43],[138,-310,20]])bubble(...a)
 if(s.flares){
  for(let [x,y,r] of [[-182,-202,67],[152,141,45],[221,262,31],[-213,45,41],[286,-282,28],[-253,254,21],[176,-185,38]]){
   circ(x,y,r*1.6,radial(x,y,r*1.6,'#fff','#ffd9d84a','#ffffff00'));sparkle(x,y,r,'#fff')
  }
 }
}
function renderProduct(target,s,pic,preview=false){
 c=target;const m=models[s.model],W=c.canvas.width,H=c.canvas.height,
 scene=s.bg===2,a=s.rotation*PI/180,scale=preview?zoom:1
 c.clearRect(0,0,W,H);c.save();c.translate(W/2,H/2)
 if(s.bg===1)rect(-W/2,-H/2,W,H,0,s.solid)
 const side=Math.min(W,H),k=scene?side/800:preview?Math.min(H/615,W/Math.max(560,m.w+100)):4
 const f=scale*(scene?Math.min(1,405/m.w,468/m.h):1)
 if(scene){
  c.save();c.scale(k,k);rect(-400,-400,800,800,preview?20:0);c.clip()
  c.filter=s.filter===2?'saturate(150%) contrast(106%)':s.filter===1?'saturate(78%) brightness(110%)':'none'
  c.save();c.translate(-400,-400);surface(s.scene);c.restore();c.filter='none';phones(s,a,f)
 }
 c.save()
 if(!scene)c.scale(k,k)
 c.rotate(a);c.scale(f,f)
 if(preview&&!scene)shadow('#77446038',19,5,14)
 if(scene){
  const side=s.lighting===1?-1:1
  c.save();shadow('#21223655',17,side*(7+s.light*.12),13+s.light*.12)
  rect(-m.w/2+1,-m.h/2+1,m.w-2,m.h-2,m.r,'#1813282b');c.restore()
  shadow('#1b142970',5,side*2,4)
 }
 const pw=pic.width/pic.resolution,ph=pic.height/pic.resolution
 c.drawImage(pic,-pw/2,-ph/2,pw,ph)
 if(preview&&step===3&&active>=0&&s.stickers[active]){
  c.shadowColor='transparent';const t=s.stickers[active]
  c.translate((t.x-.5)*m.w,(t.y-.5)*m.h);c.rotate(t.rot*PI/180)
  c.setLineDash([5,3]);rect(-t.size/2-2,-t.size/2-2,t.size+4,t.size+4,3,null,'#db327c',1.5)
 }
 c.restore()
 if(scene){sunlight(s);atmosphere(s);if(preview&&step===5&&sceneTab===1)splitOverlay(s);c.restore()}
 c.restore()
 if(preview)transform={k:k*f,a,W,H}
}
function output(s,pic){
 const m=models[s.model],a=s.rotation*PI/180
 let w=m.w,h=m.h
 if(m.id===5)h+=20
 if(m.id===7)w+=10
 for(let v of s.stickers){
  const margin=v.size*(Math.abs(Math.cos(v.rot*PI/180))+Math.abs(Math.sin(v.rot*PI/180)))+12
  w=Math.max(w,Math.min(m.w+2*pic.pad,Math.abs(2*v.x-1)*m.w+margin))
  h=Math.max(h,Math.min(m.h+2*pic.pad,Math.abs(2*v.y-1)*m.h+margin))
 }
 let p=Math.abs(Math.cos(a)),q=Math.abs(Math.sin(a)),pad=s.bg===1?100:6
 const out=s.bg===2?ctx2(2400,2400):ctx2(Math.ceil((p*w+q*h+pad)*4),Math.ceil((p*h+q*w+pad)*4))
 renderProduct(out,s,pic);return out.canvas
}
