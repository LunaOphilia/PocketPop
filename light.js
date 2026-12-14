// Use a small, softly feathered light map for both the device and the surface.
const maps=new Map()
function sunlight(s){
 if(!s.light)return
 if(!maps.has(s.lighting)){
  const k=ctx2(640,640)
  k.fillStyle='#a5b1c4';k.fillRect(0,0,640,640)
  k.save();k.translate(320,320);k.rotate(s.lighting===1?.58:-.48)
  k.filter='blur(16px)';k.fillStyle='#fffbf1'
  if(s.lighting===0){
   k.fillRect(-315,-470,574,940)
   k.fillStyle='#a7aaba';k.fillRect(-317,-305,580,29);k.fillRect(162,-466,31,932)
  }else if(s.lighting===1){
   k.fillRect(-302,-480,530,965);k.fillStyle='#969fb4';k.fillRect(-300,166,560,45)
  }else{
   k.fillStyle='#fffcf6';k.fillRect(-490,-490,980,980)
   k.fillStyle='#a2aabe'
   for(let j=-3;j<4;j++)k.fillRect(-500,j*161+57,1000,46)
  }
  k.restore();maps.set(s.lighting,k.canvas)
 }
 c.save();c.globalCompositeOperation='multiply';c.globalAlpha=s.light/100
 c.drawImage(maps.get(s.lighting),-400,-400,800,800)
 c.globalCompositeOperation='screen';c.globalAlpha=s.light*.0015
 rect(-400,-400,800,800,0,radial(-247,-277,714,'#ffefc6','#fff0'));c.restore()
}
function surface(scene,width=800,height=800){
 const img=sheet[9+scene]
 const zoom=[1.9,1.62,1.15,1.12,1.5,1.2,1.5,1.12][scene]
 fitImage(img,0,0,width,height,{zoom,x:scene===0?-.33:0,y:scene===1?.85:0})
 if(scene===0||scene===1||scene===6){
  rect(0,0,width,height,0,scene===6?'#f9f4efa8':scene===0?'#fffefdce':'#fff9f140')
 }else if(scene===5)rect(0,0,width,height,0,'#fff7ec39')
}
function splitPoint(s){
 return s.split || (s.layout===1?{x:-85,y:335}:{x:-172,y:295})
}
function stagePoint(e){
 const b=preview.getBoundingClientRect(),u=800/Math.min(b.width,b.height)
 return {x:(e.clientX-b.left-b.width/2)*u,y:(e.clientY-b.top-b.height/2)*u,u}
}
function splitOverlay(s){
 const {x,y}=splitPoint(s)
 c.save();c.translate(x,y)
 circ(0,0,19,'#ffffff45','white',5)
 circ(0,0,19,null,'#ed458a',2.5)
 c.restore()
}
