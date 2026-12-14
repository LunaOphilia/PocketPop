// Each cut has its own outline, stepped girdle, reflected facets and table.
const cuts=['爱心','五角星','圆钻','祖母绿切','小雏菊','水滴','菱形','椭圆','四芒星','小熊','蝴蝶结','马眼','珍珠','纽扣','方糖']
const shades=['#f74a9a','#b673ed','#599aff','#53dada','#6ed275','#ffb643','#db2948','#eeeefa','#80b2f3','#ef9075','#576090','#d9fb6b','#ab62b2','#ffd4df','#239875']
const cutCache=new Map()
function cutId(i,j){return 100+i*shades.length+j}
function cutOutline(i){
 const polar=(n,inner,ang=-PI/2)=>Array.from({length:n*2},(_,j)=>{
  const a=ang+j*PI/n,r=j%2?inner:45;return [r*Math.cos(a),r*Math.sin(a)]
 })
 const loop=(n,f)=>Array.from({length:n},(_,j)=>{let a=PI*2*j/n;return f(a,Math.cos(a),Math.sin(a))})
 switch(i){
 case 0:return loop(24,(a,x,y)=>[43*y**3,-2.52*(13*x-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))-4])
 case 1:return polar(5,24)
 case 3:return [[-22,-42],[22,-42],[33,-30],[33,30],[22,42],[-22,42],[-33,30],[-33,-30]]
 case 4:return loop(40,(a,x,y)=>{const r=38+7*Math.cos(a*5+PI/2);return [r*x,r*y]})
 case 5:return loop(20,(a,x,y)=>[32*y*(1-.48*x),-45*x])
 case 6:return [[0,-46],[36,0],[0,46],[-36,0]]
 case 7:return loop(16,(a,x,y)=>[34*x,45*y])
 case 8:return polar(4,20)
 case 9:return [[0,-32],[17,-29],[22,-41],[34,-42],[43,-35],[43,-22],[35,-15],[40,-2],[39,15],[28,31],[10,38],[-10,38],[-28,31],[-39,15],[-40,-2],[-35,-15],[-43,-22],[-43,-35],[-34,-42],[-22,-41],[-17,-29]]
 case 10:return [[0,-10],[25,-31],[39,-33],[45,-22],[39,0],[45,22],[36,34],[24,31],[0,11],[-24,31],[-36,34],[-45,22],[-39,0],[-45,-22],[-39,-33],[-25,-31]]
 case 11:return loop(16,(a,x,y)=>[25*y,-45*x*(.84+.16*x*x)])
 case 14:return [[-30,-39],[30,-39],[39,-30],[39,30],[30,39],[-30,39],[-39,30],[-39,-30]]
 default:return polar(10,44)
 }
}
function stone(id){
 if(cutCache.has(id))return cutCache.get(id)
 const i=Math.floor((id-100)/shades.length),col=shades[(id-100)%shades.length],tone=v=>tint(col,v)
 const old=c;c=ctx2(320,320);c.translate(160,160);c.scale(3.17,3.17)
 const poly=(p,f,stroke,l)=>{c.beginPath();p.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y));c.closePath();shape(f,stroke,l)}
 const outline=cutOutline(i),rand=sequence(i*39+317)
 const ring=(r,dy=0)=>outline.map(([x,y])=>[x*r,y*r+dy])
 if(i===12||i===13){
  circ(0,0,43,radial(-15,-21,66,'#fff',tone(.51),tone(.2),tone(-.24),tone(.7)),tone(-.34),1)
  if(i===13){
   circ(0,0,32,grad(-14,-24,13,30,tone(-.26),tone(.33)),tone(.64),2)
   for(let a of [-9,9])for(let b of [-9,9])circ(a,b,5,tone(-.64),tone(.55),1.4)
  }else circ(-12,-19,11,radial(-12,-19,11,'#fff','#ffffff00'))
 }else{
  const rim=grad(-40,-39,29,42,tone(-.55),tone(.78),tone(-.32),tone(.52),tone(-.6))
  poly(ring(1,2),rim,tone(-.54),1.9)
  poly(outline,rim,tone(.33),1)
  c.save();poly(outline);c.clip()
  const rings=[ring(.99),ring(.9),ring(.65,-1),ring(.52,-1)]
  for(let j=0;j<3;j++){
   const a=rings[j],b=rings[j+1]
   for(let k=0;k<a.length;k++){
    const u=(k+1)%a.length
    const brightness=rand()*.97-.48+(a[k][1]<0?.12:0)
    const paintFace=(points,v)=>poly(points,grad(...points[0],...points[2],tone(clamp(v,-.6,.96)),tone(clamp(v+rand()*.57,-.36,1))),'#ffffff38',.4)
    paintFace([a[k],a[u],b[k]],brightness)
    paintFace([a[u],b[u],b[k]],rand()<.19?.87:rand()*.67-.32)
   }
  }
  poly(rings[3],grad(-14,-32,12,22,tone(.95),tone(.12),tone(.39),tone(.61),tone(.11)),tone(.68),.8)
  c.save();c.clip()
  for(let j=0;j<outline.length;j+=2){
   const p=outline[j],q=outline[(j+2)%outline.length]
   poly([p,q,[rand()*6-3,rand()*6-3]],j%4?'#fff2':'#48174a12')
  }
  c.restore()
  poly(outline,grad(-27,-43,13,39,[0,'#ffffffe0'],[.33,'#fff0'],[.55,'#fff0'],[.56,'#fff3'],[1,'#fff0']))
  if(i===4||i===10)circ(0,0,12,radial(-4,-7,19,'#fff',tone(.16),tone(-.28),tone(.79)),tone(.72),1)
  texture(-48,-48,96,96,.052);c.restore()
 }
 const [x,y]=outline.reduce((p,q)=>p[0]+p[1]<q[0]+q[1]?p:q)
 sparkle(x*.77,y*.77,6.5,'#fffe')
 let pic=c.canvas;c=old;cutCache.set(id,pic);return pic
}
// Alpha-based die cut makes sticker rendering independent of OS emoji fonts.
function dieCut(img){
 const k=ctx2(300,300),mask=ctx2(300,300)
 const scale=268/Math.max(img.width,img.height),w=img.width*scale,h=img.height*scale
 mask.drawImage(img,150-w/2,150-h/2,w,h)
 for(let i=0;i<24;i++)k.drawImage(mask.canvas,10*Math.cos(i*PI/12),10*Math.sin(i*PI/12))
 k.globalCompositeOperation='source-in';k.fillStyle='white';k.fillRect(0,0,300,300)
 k.globalCompositeOperation='source-over';k.drawImage(mask.canvas,0,0)
 return k.canvas
}
