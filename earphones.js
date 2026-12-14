// Dimensions are in the same 800-unit composition as the device. Every cable
// starts at its stem and terminates at a shared splitter or a rotated plug.
function tint(hex,amount){
 const rgb=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16))
 return 'rgb('+rgb.map(v=>Math.round(v*(1-Math.abs(amount))+(amount>0?255*amount:0))).join(',')+')'
}
function cylinder(color,r){
 return grad(-r,0,r,0,tint(color,-.38),tint(color,.13),tint(color,.58),color,tint(color,-.09),tint(color,-.39))
}
function dots(s,x,y,w,h){
 if(!s.dots)return
 c.save();c.clip()
 const r=s.radius,g=r*(5.8-s.density*.036)
 for(let j=0;j<=h/g+1;j++)for(let i=0;i<=w/g+1;i++)
  circ(x+g*(i+(j%2)*.5),y+j*g,r,s.dotColor)
 c.restore()
}
function grille(x,y,w,h,a){
 c.save();c.translate(x,y);c.rotate(a)
 c.beginPath();c.ellipse(0,0,w+2,h+2,0,0,2*PI);shape(grad(0,-h,0,h,'#0006','#fffd'))
 c.beginPath();c.ellipse(0,0,w,h,0,0,2*PI);shape(grad(-w,-h,w,h,'#16141d','#3a3841','#14131a'),'#11111a',1.2);c.clip()
 for(let j=-14;j<=14;j++)for(let i=-14;i<=14;i++)circ(i*2.25+j%2,j*2,.76,'#10101a')
 c.restore()
}
function earbud(s,x,y,a,side){
 const col=s.earColor,wire=s.wireColor,flat=s.earStyle===1
 c.save();c.translate(x,y);c.rotate(a);c.scale(side,1)
 c.save();shadow('#241a2844',6,4,6)
 rect(-6,85,12,29,3,cylinder(wire,6))
 rect(-9.5,0,19,96,3,cylinder(col,10))
 c.restore()
 rect(-9.5,25,19,69,2,null);dots(s,-6,32,19,62)
 rect(-9.5,25,19,69,2,grad(-10,0,10,0,'#201b2526','#ffffff37','#fff0','#100d1c49'))
 rect(-9.5,93,19,2,1,'#0002')
 if(flat){
  c.save();shadow('#211b324a',7,4,6);circ(0,-2,38,col);c.restore()
  circ(0,-2,38,col);dots(s,-36,-38,75,75)
  circ(0,-2,38,radial(-12,-19,60,'#fff8','#fff0','#12122355'),'#63616a77',1)
  circ(0,-3,32,null,'#fff9',2)
  grille(0,-4,26,26,0)
  for(let i=0;i<3;i++)rect(-8+i*6,36,3,8,1.5,'#302d38')
 }else{
  // Angled oval outlet and a small oblong side vent. Mirror the mould for R.
  const shapeD='M-9 39 C-9 22 -18 12 -19 -8 C-20 -36 1 -48 22 -37 C47 -24 51 13 32 27 C18 38 8 29 8 43 Z'
  const form=new Path2D(shapeD)
  c.save();shadow('#2a1d3544',7,4,7);path(shapeD,col);c.restore()
  c.save();c.clip(form)
  rect(-22,-45,80,89,0,col);dots(s,-16,-37,63,78)
  rect(-22,-45,80,89,0,radial(side===1?-3:26,-24,64,'#fffb','#ffffff18','#16142920','#1513267a'))
  c.restore()
  grille(-5,-10,8.7,16.1,.14)
  c.save();c.translate(35,-1);c.rotate(.22);rect(-5,-3.5,10,7,2.8,'#13111c');c.restore()
  path('M-13 -25 Q-4 -42 14 -37',null,'#ffffffa6',2.5)
  path('M9 34 Q11 30 18 31',null,'#19112224',1)
 }
 if(!s.dots){c.scale(side,1);label(side===1?'L':'R',0,64,10,tint(col,-.5),'center',500)}
 c.restore()
}
function cable(s,d,r){
 c.save();shadow('#16122466',4,2.5,3)
 path(d,null,tint(s.wireColor,-.42),2*r)
 c.restore()
 path(d,null,s.wireColor,r*1.7)
 c.save();c.translate(-.55,-.8);path(d,null,tint(s.wireColor,.48),r*.74);c.restore()
}
function phones(s,a,f){
 c.save();c.lineCap='round';c.lineJoin='round'
 const m=models[s.model],tx=m.w*.13*f,ty=m.h*.5*f-5
 const px=tx*Math.cos(a)-(ty+52)*Math.sin(a),py=tx*Math.sin(a)+(ty+52)*Math.cos(a)
 const wide=s.layout===1,top=s.layout===2
 const L=wide?[-300,-212,.15]:top?[-216,-293,.58]:[-256,-148,.31]
 const R=wide?[298,-159,-.21]:top?[216,-260,-.53]:[264,-60,-.26]
 const start=([x,y,b])=>'M'+(x-112*Math.sin(b))+' '+(y+112*Math.cos(b))
 const {x:endX,y:endY}=splitPoint(s)
 const end=endX+' '+endY
 const bend=Math.min(375,endY+50)
 const left=start(L)+' C-345 106 '+Math.max(-390,endX-172)+' '+bend+' '+end
 const right=start(R)+' C360 170 351 '+bend+' '+(endX+(318-endX)*.54)+' '+Math.min(364,endY+33)+' S'+Math.min(355,endX+100)+' '+(endY-18)+' '+end
 cable(s,left,3.3);cable(s,right,3.3)
 const guideX=px-52*Math.sin(a),guideY=py+52*Math.cos(a)
 const lead=py<0?'M'+endX+' '+endY+' C-347 382 -370 -320 -95 -343 Q'+guideX+' '+guideY+' '+px+' '+py:
  'M'+endX+' '+endY+' C'+(endX+37)+' 389 '+guideX+' '+guideY+' '+px+' '+py
 cable(s,lead,4.15)
 c.save();c.translate(endX,endY);c.rotate(-.68)
 rect(-8,-11,16,26,6,cylinder(s.wireColor,8));c.restore()
 earbud(s,...L,1);earbud(s,...R,-1)
 c.rotate(a);c.translate(tx,ty)
 shadow('#1a122935',5,3,4);rect(-7,27,14,26,3,cylinder(s.wireColor,7))
 rect(-11,0,22,39,6,cylinder(s.earColor,11));c.shadowColor='transparent'
 rect(-11,4,22,32,4,null);dots(s,-6,8,22,32)
 rect(-11,5,22,2,0,'#0002')
 c.restore()
}

