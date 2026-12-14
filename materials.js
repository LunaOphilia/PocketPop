// 0–8 keep the original design's sticker slots. Photos are keyed by Pexels ID.
const backgrounds=['white_planks_clean',28513850,11312604,7116585,2061990,30047176,'rough_linen',4890585]
const sceneNames=['白蜡木桌','奶油棉布','青草地','薄暮微云','淡蓝晴空','午后窗影','亚麻织纹','晨光被单']
const emojiKeys=['pink_heart','gem_stone','cherry_blossom','heart_with_ribbon','strawberry','bubbles','optical_disk','mirror_ball','white_heart','teddy_bear','dove','ring','four_leaf_clover','snowflake','glowing_star','rose','heart_with_arrow','rainbow','crescent_moon','sparkles','hibiscus']
const emojiLabels=['粉心','宝石','樱花','礼物心','草莓','泡泡','光碟','镜面球','白心','小熊','白鸽','钻戒','幸运草','雪花','发光星','玫瑰','一箭穿心','彩虹','月亮','闪光','扶桑花']
const extraStickers='rabbit_face rabbit star sparkling_heart shooting_star unicorn seal paw_prints candy doughnut lollipop panda cat_face ice_cream peach tulip dolphin blossom balloon love_letter heart_decoration ringed_planet camera crown high-heeled_shoe musical_notes ballet_shoes nazar_amulet cloud snowman bow_and_arrow kiss_mark poodle spiral_shell soft_ice_cream swan penguin sunflower'.split(' ')
emojiKeys.push(...extraStickers)
emojiLabels.push(...'兔脸 白兔 星星 闪亮爱心 流星 独角兽 海豹 爪印 糖果 甜甜圈 棒棒糖 熊猫 猫咪 冰淇淋 蜜桃 郁金香 海豚 花朵 气球 情书 心形装饰 行星 相机 皇冠 高跟鞋 音符 芭蕾舞鞋 蓝眼睛 云朵 雪人 丘比特之箭 唇印 贵宾犬 海螺 甜筒 天鹅 企鹅 向日葵'.split(' '))
function jewel(id){
 const old=c;c=ctx2(320,320);c.translate(160,160);c.scale(3.1,3.1)
 function diamond(x,y,r,pink=false){
  const colors=pink?['#ffc4e5','#ac255a','#ffe3f8','#fc7abd','#d8457e','#fff']:['#f5f9ff','#8a8495','#fff','#c3d1e3','#6a6b78','#fff']
  c.save();c.translate(x,y)
  circ(0,0,r,chrome(-r,2*r),'#60606c',r*.04)
  for(let i=0;i<24;i++){
   c.rotate(PI/12)
   path('M0 0 L'+r*.91+' 0 L'+r*.88+' '+r*.24+' Z',colors[i*7%6])
  }
  circ(0,0,r*.53,grad(-r/2,-r/2,r/2,r/2,...colors))
  sparkle(-r*.44,-r*.5,r*.47,'white')
  c.restore()
 }
 if(id===8)diamond(0,0,46)
 if(id===1){
  const heart='M0 41 C-10 33 -48 6 -45 -16 Q-41 -52 0 -30 Q41 -52 45 -16 C48 6 10 33 0 41Z'
  path(heart,chrome(-40,80),'#666',2)
  c.save();c.clip(new Path2D(heart));diamond(0,-8,54,true);c.restore()
  const curve=document.createElementNS('http://www.w3.org/2000/svg','path')
  curve.setAttribute('d',heart)
  for(let i=0;i<33;i++){const p=curve.getPointAtLength(i*curve.getTotalLength()/33);diamond(p.x,p.y,4.5)}
  sparkle(-27,-21,11,'white')
 }
 if(id===2){
  const star='M-6 -40 Q0 -54 6 -40 L16 -19 L39 -16 Q54 -14 42 -3 L25 13 L29 37 Q31 50 18 43 L0 33 L-18 43 Q-31 50 -29 37 L-25 13 L-42 -3 Q-54 -14 -39 -16 L-16 -19Z'
  path(star,grad(-22,-40,14,41,'#7b7b8a','#fff','#b2baca','#fcfcff','#646475','#cccdd9','#fff','#777'), '#797483',1.8)
  path(star,radial(-8,-10,44,'#ffffff99','#fff0','#28284166','#fff7'), '#fff9',1)
  path('M-37 -10 L-12 -14 -1 -38 Q-6 -8 -37 -10','#fff')
  sparkle(21,19,11,'white')
 }
 if(id===5){
  for(let i=0;i<12;i++){
   c.rotate(PI/6)
   for(let k=0;k<5;k++){
    c.beginPath();c.ellipse(0,-23,10-k*1.8,24-k*2,0,0,2*PI);shape(null,k%2?'#e0d1c3':'#fff',1.65)
   }
   diamond(0,-45,3)
  }
  circ(0,0,14,radial(-5,-6,21,'#fff','#f7efe6','#d2bcb1','#fff'),'#fff',2)
 }
 let out=c.canvas;c=old;return out
}
async function assets(){
 const sources=window.mediaLibrary||{},failed=[]
 if(sources.pixel&&window.FontFace){
  const face=new FontFace('FusionPixel','url("'+sources.pixel+'")')
  try{document.fonts.add(await face.load())}catch{failed.push('pixel')}
 }
 const art=['headphone',null,null,'ribbon','butterfly',null,'cherries','wing',null,...backgrounds,...emojiKeys]
 await Promise.all(art.map(async(key,i)=>{
  if(!key){sheet[i]=jewel(i);return}
  try{
   if(!sources[key])throw Error()
   const img=await loadImage(sources[key])
   sheet[i]=(i<9||i>=17)?dieCut(img):img
  }catch{
   failed.push(key)
   const old=c;c=ctx2(320,320)
   if(typeof key==='number')rect(0,0,320,320,0,grad(0,0,320,320,'#b9dcff','#ffcfe8'))
   else label('♥',160,160,250,'#f16c96')
   sheet[i]=c.canvas;c=old
  }
 }))
 await loadCharms(sources)
 images.sky=sheet[12];images.field=sheet[11];images.silk=sheet[10]
 const l=$('#logo').getContext('2d');l.drawImage(sheet[0],0,0,152,152)
 l.drawImage(sheet[17],37,50,78,78)
 if(failed.length)toast('部分素材未能加载，已用备用图形替代')
}
