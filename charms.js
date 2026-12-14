const words=['True music','Daydream','Angel','Love','Sweet','Lucky','Best Friends','Butterfly','Starlight','Forever']
const charmNames=['珍珠心','碎钻星','爱心翅膀','珍珠蝴蝶结','银链','粉钻皇冠','水钻十字','双星','珍珠花','满钻月亮']
function handwriting(text){
 const k=ctx2(760,260)
 k.font='152px GreatVibes, cursive';k.textAlign='center';k.textBaseline='middle'
 const x=379,y=152;k.lineJoin='round'
 const t=k.createLinearGradient(0,60,0,211)
 ;['#786f86','#fff','#b6b3d3','#524865','#fff','#8b84a7','#e1e1f2','#473c54','#fff'].forEach((v,i)=>t.addColorStop(i/8,v))
 k.strokeStyle='#40344d';k.lineWidth=15;k.strokeText(text,x,y+4,695)
 k.strokeStyle='#fdfaff';k.lineWidth=10;k.strokeText(text,x,y,695)
 k.strokeStyle=t;k.lineWidth=6;k.strokeText(text,x,y+1,695)
 k.fillStyle=t;k.fillText(text,x,y,695)
 return k.canvas
}
function accessory(n){
 const old=c;c=ctx2(384,384);c.scale(3.84,3.84);c.translate(50,50)
 function setGem(i,j,x,y,w,r=0){
  c.save();c.translate(x,y);c.rotate(r);shadow('#37203a65',1.2,.2,.8)
  c.drawImage(stone(cutId(i,j)),-w/2,-w/2,w,w);c.restore()
 }
 function strand(d,num,w,p=0){
  const curve=document.createElementNS('http://www.w3.org/2000/svg','path')
  curve.setAttribute('d',d);path(d,null,chrome(-40,80),3.4)
  for(let j=0;j<num;j++){
   const pos=curve.getPointAtLength(curve.getTotalLength()*j/(num-1))
   setGem(p?2:12,p===2?0:7,pos.x,pos.y,w)
  }
 }
 if(n===0)strand('M0 36 C-80 -12 -26 -54 0 -24 C26 -54 80 -12 0 36',23,12)
 if(n===1)strand('M0 -42 L11 -12 42 -11 18 8 26 39 0 22 -26 39 -18 8 -42 -11 -11 -12Z',31,11,1)
 if(n===2){
  for(const dir of [-1,1]){
   c.save();c.scale(dir,1);c.translate(27,-6);c.rotate(-.4);c.drawImage(sheet[7],-22,-22,44,44);c.restore()
  }
  setGem(0,0,0,6,45)
 }
 if(n===3){
  strand('M0 0 C-55 -77 -60 34 0 0 C55 -77 60 34 0 0',34,8)
  for(let a of [-1,1])strand('M0 0 Q'+(a*9)+' 31 '+(a*27)+' 39',8,8)
  setGem(0,0,0,0,23)
 }
 if(n===4){
  strand('M-45 -12 Q0 26 45 -12',15,8,1)
  strand('M-45 -12 Q0 61 45 -12',16,9)
  setGem(0,0,0,30,24)
 }
 if(n===5){
  strand('M-34 23 L-42 -17 -20 1 0 -28 20 1 42 -17 34 23Z',34,8,1)
  setGem(0,0,0,6,30)
  for(let x of [-42,0,42])setGem(2,0,x,x?-18:-30,15)
 }
 if(n===6){
  strand('M0 -40V42',10,10,1);strand('M-29 -13H29',7,10,1);setGem(0,1,0,-13,24)
 }
 if(n===7){setGem(1,1,-12,-8,70,-.2);setGem(1,7,20,18,50,.4)}
 if(n===8){
  for(let j=0;j<7;j++)setGem(12,13,26*Math.cos(j*2*PI/7),26*Math.sin(j*2*PI/7),30)
  setGem(2,7,0,0,34)
 }
 if(n===9){strand('M4 -38 C-54 -34 -37 59 29 26 C-9 30 -29 -12 4 -38',22,13,1);setGem(1,1,19,-15,42,.3)}
 let result=c.canvas;c=old;return result
}
async function loadCharms(sources){
 if(sources.script&&window.FontFace){
  try{document.fonts.add(await new FontFace('GreatVibes','url("'+sources.script+'")').load())}catch{}
 }
 for(let i=0;i<10;i++){sheet[76+i]=accessory(i);sheet[86+i]=handwriting(words[i])}
}
function applyLook(style){
 const pearl=style===0
 Object.assign(s,{color:pearl?'#ac9af4':'#407ae6',gradient:false,finish:pearl?4:2,key:pearl?3:4})
 if(s.model===0){
  s.stickers=pearl?[
   [0,0,.18,.56,38,-15],[1,1,.92,.12,26,14],[3,4,.089,.047,16,-17],[4,5,.8,.49,34,12],[1,2,.9,.52,13,14],[2,13,.13,.65,21,0],[3,8,.91,.64,22,-9],[13,1,.15,.88,24,0],[1,1,.86,.89,29,22],[1,7,.76,.92,15,0],[1,4,.2,.72,12,-14]
  ].map(([i,j,x,y,size,rot])=>({src:cutId(i,j),x,y,size,rot})):[]
  if(pearl)s.stickers.push({src:86,x:.194,y:.484,size:71,rot:-4})
 }
}
