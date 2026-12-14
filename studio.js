const icons={
 undo:'M9 4 3 10l6 6M3 10h11a6 6 0 0 1 0 12',redo:'M15 4l6 6-6 6m6-6H10a6 6 0 0 0 0 12',
 reset:'M3 4v6h6M3.5 9A9 9 0 1 1 3 15',rotate:'M21 4v6h-6m5.5-1A9 9 0 1 0 21 15',
 download:'M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
 minus:'M5 12h14',plus:'M5 12h14M12 5v14',fit:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
 model:'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2ZM8 5.5h8V11H8Z M15 16.5a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 palette:'M12 22C6 22 2 17.5 2 12a10 10 0 1 1 20 0c0 3-2 4-4 4h-3q-2 0-1 2.5Q16 22 12 22ZM7 11a.7.7 0 1 0 0 .1M11 7a.7.7 0 1 0 0 .1M16 8a.7.7 0 1 0 0 .1M18 12a.7.7 0 1 0 0 .1',
 layers:'M2 7.5 12 2l10 5.5L12 13ZM2 12l10 5.5L22 12M2 16.5 12 22l10-5.5',
 sticker:'M3 8q0-5 5-5h8q5 0 5 5v5q0 2-2 4l-2 2q-2 2-4 2H8q-5 0-5-5ZM14 21v-4q0-3 3-3h4M8 9v.5m6-.5v.5M8 13q2 2 4 0',
 screen:'M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM3 16l5-5 4 4 3-3 6 5M16.5 8.5a1.5 1.5 0 1 0 0 .1',
 scene:'m6 3 1.3 3.7L11 8l-3.7 1.3L6 13l-1.3-3.7L1 8l3.7-1.3ZM16 7l2 5 5 2-5 2-2 5-2-5-5-2 5-2ZM6 17v4m-2-2h4M18 2v3m-1.5-1.5h3',
 next:'M4 12h16m-6-6 6 6-6 6',back:'M19 12H4m6 6-6-6 6-6',down:'m6 9 6 6 6-6',check:'m5 12 4 4 10-10',
 close:'M6 6l12 12M6 18 18 6',upload:'M12 16V3M7 8l5-5 5 5M4 15v4q0 2 2 2h12q2 0 2-2v-4'
}
function icon(name){return '<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8" aria-hidden="true"><path d="'+icons[name]+'"/></svg>'}
const tabs=['机型','配色','材质','贴纸','屏幕','场景'],keys=['model','palette','layers','sticker','screen','scene']
const titles=['选择机型','选择配色','外壳与按键','装饰贴纸','设计屏幕','成图场景']
const initial=()=>({
 model:0,color:'#f8a8c7',end:'#baa7ff',angle:0,gradient:false,finish:3,key:0,rotation:0,
 stickers:[{src:100,x:.868,y:.525,size:42,rot:13},{src:8,x:.934,y:.597,size:14,rot:0},{src:8,x:.903,y:.627,size:10,rot:0},
 {src:116,x:.131,y:.856,size:42,rot:-14},{src:8,x:.19,y:.906,size:15,rot:0},{src:8,x:.254,y:.92,size:11,rot:0}],
 mode:'song',title:'Pink Clouds',artist:'Luna',record:'Daydream',progress:36,duration:225,frame:0,pixel:false,
 album:{id:'sky',zoom:1,x:0,y:0},photo:{id:'sky',zoom:1,x:0,y:0},message:'♪ Pink Clouds',led:'#deffff',accent:'#f979a8',
 earStyle:0,earColor:'#f8f8fc',wireColor:'#f8f8fc',dots:false,dotColor:'#fc5995',radius:3,density:65,layout:0,split:null,lighting:0,light:58,
 bg:0,scene:0,solid:'#ffedf4',filter:0,bubbles:false,flares:false
})
let stickerTab=0,stoneShade=0,sceneTab=0,s=initial(),past=[],future=[],step=0,zoom=1,active=-1,brand='全部品牌',pic,transform,drag,group='',timer,seq=0
const panel=$('#panel'),preview=$('#preview'),dialog=$('dialog'),cache={}
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
function toast(t){$('#toast').textContent=t;$('#toast').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>$('#toast').classList.remove('show'),2200)}
function historyButtons(){
 $('[data-do=undo]').disabled=!past.length;$('[data-do=redo]').disabled=!future.length
}
function remember(key=''){
 if(!key||group!==key){past.push(JSON.parse(JSON.stringify(s)));if(past.length>70)past.shift()}
 group=key;future=[];historyButtons()
}
function undo(back=true){
 let a=back?past:future,b=back?future:past;if(!a.length)return
 b.push(s);s=a.pop();active=-1;group='';brand='全部品牌';refresh()
}
function move(i){
 step=i;active=-1;group='';panel.scrollTop=0;form();draw(false)
}
function draw(rebuild=true){
 if(rebuild||!pic)pic=device(s,2)
 let v=$('#view'),d=$('#deco'),f=Math.max(1.5,Math.min(2,devicePixelRatio))
 let w=Math.round(v.clientWidth*f),h=Math.round(v.clientHeight*f)
 if(!w||!h)return
 if(preview.width!==w||preview.height!==h){
  for(let el of [d,preview]){el.width=w;el.height=h}
  ornaments(d,Math.min(h/610,w/675))
 }
 d.style.display=s.bg===0&&zoom<=1.12?'':'none'
 renderProduct(preview.getContext('2d'),s,pic,true)
 $('#scale').textContent=Math.round(100*zoom)+'%'
 preview.style.cursor=step===4&&s.model!==4?'move':step===3||step===5&&sceneTab===1?'grab':'default'
}
function refresh(){form();draw();historyButtons()}
const tick='<span class="tick">'+icon('check')+'</span>'
function btn(action,name,cls='',extra=''){return '<button data-do="'+action+'" class="'+cls+'" '+extra+'>'+name+'</button>'}
function choice(k,names,values=names.map((_,i)=>i)){
 return '<div class="row">'+names.map((n,i)=>setBtn(k,values[i],n,s[k]===values[i])).join('')+'</div>'
}
function setBtn(k,v,title,on,cls='option'){
 return btn('set',title,cls+(on?' on':''),'data-k="'+k+'" data-v="'+esc(JSON.stringify(v))+'"')
}
function getObj(k){
 if(k.startsWith('t.'))return s.stickers[active]
 return k.includes('.')?s[k.split('.')[0]]:s
}
const keyOf=k=>k.split('.').pop(),value=k=>getObj(k)[keyOf(k)]
function range(k,name,min,max,unit='',inc=1){
 const v=value(k)
 return '<label class="line"><span>'+name+'</span><input type="range" data-k="'+k+'" min="'+min+'" max="'+max+'" step="'+inc+'" value="'+v+'"><output data-unit="'+unit+'">'+v+unit+'</output></label>'
}
function color(k){
 return '<div class="field"><input type="color" aria-label="选择颜色" data-k="'+k+'" value="'+value(k)+'"><input aria-label="十六进制色号" type="text" data-hex="'+k+'" maxlength="7" value="'+value(k).toUpperCase()+'"></div>'
}
function palette(colors,k='color'){
 return '<div class="swatches">'+colors.map(col=>{
 let [a,b]=col.split('/'),v=b?'linear-gradient(145deg,'+a+','+b+')':a
 return btn('swatch','','swatch'+(value(k)===a&&(k!=='color'||!!b===s.gradient&&(!b||s.end===b))?' on':''),'data-k="'+k+'" title="'+col+'" style="background:'+v+'" data-v="'+col+'"')
 }).join('')+'</div>'
}
const input=(k,t,num=false)=>'<label>'+t+'<input type="'+(num?'number':'text')+'" '+(num?'min="1" max="5999"':'maxlength="64"')+' value="'+esc(s[k])+'" data-k="'+k+'"></label>'
const upload=(k,title)=>'<label class="upload">'+icon('upload')+title+'<input type="file" accept="image/*" hidden data-file="'+k+'"></label>'
function card(k,v,text,selected){
 return setBtn(k,v,text+(selected?tick:''),selected,'card')
}
function cutPicker(){
 const item=s.stickers[active],picked=typeof item?.src==='number'&&item.src>=100
 const shade=picked?(item.src-100)%shades.length:stoneShade
 return '<div class="line"><b>水钻颜色</b><small>'+(picked?'为选中的水钻换色':'先选颜色，再点造型添加')+'</small></div>'+
 '<div class="colors">'+shades.map((color,i)=>btn('shade','','swatch'+(shade===i?' on':''),'style="background:radial-gradient(circle at 32% 24%,white,'+color+' 42%,'+tint(color,-.25)+')" data-v="'+i+'" title="'+color+'"')).join('')+'</div>'+
 '<h3>水钻造型</h3>'+gallery(cuts.map((_,i)=>cutId(i,shade)))+
 '<h3>银饰与蕾丝</h3>'+gallery([1,2,8,5])
}
const names=['耳机','粉钻爱心','银色星星','缎带蝴蝶结','蝴蝶','蕾丝珍珠','樱桃','翅膀','水钻',...Array(8),...emojiLabels,...charmNames,...words]
function gallery(a){
 return '<div class="grid stickers">'+a.map((item,i)=>btn('add',typeof item==='number'?'<canvas width="160" height="160" data-sticker="'+item+'"></canvas>':item,'card','data-v="'+item+'" title="'+(item>=100?cuts[Math.floor((item-100)/shades.length)]:names[item]||item)+'"')).join('')+'</div>'
}
function picEditor(k){
 return upload(k,k==='album'?'导入专辑封面':'导入照片')+
 '<div class="grid">'+['sky','field','silk'].map((id,i)=>btn('sample','<canvas width="180" height="110" class="sample" data-photo="'+id+'"></canvas>','card'+(s[k].id===id?' on':''),'data-v="'+id+'" title="'+['云朵','草地','丝绸'][i]+'"')).join('')+'</div>'+
 range(k+'.zoom','放大裁切',1,4,'×',.01)+range(k+'.x','水平位置',-1,1,'',.01)+range(k+'.y','垂直位置',-1,1,'',.01)+
 '<div class="line"><span class="hint">放大后可在预览屏幕上拖动裁切</span>'+btn('cropReset','重置裁切','textbtn')+'</div>'
}
function form(){
 const m=models[s.model],scroll=panel.scrollTop
 $('nav').innerHTML=tabs.map((t,i)=>btn('tab',icon(keys[i])+t,i===step?'on':'','data-v="'+i+'" aria-current="'+(i===step?'step':'false')+'"')).join('')
 $('footer').innerHTML=(step?btn('prev',icon('back')+'上一步','small'):'')+(step===5?btn('export',icon('download')+'导出图片','primary'):btn('next','下一步 · '+tabs[step+1]+icon('next'),'primary'))
 panel.className=step===0?'models':''
 let html='<div class="split"><h2>'+titles[step]+'</h2>'
 if(!step)html+='<div class="drop"><select aria-label="筛选品牌">'+['全部品牌','Apple','Sony','飞傲'].map(n=>'<option '+(brand===n?'selected':'')+'>'+n+'</option>').join('')+'</select>'+icon('down')+'</div>'
 else html+='<span style="color:#928794;font-size:13px">'+(m.id===4?'Sony NW-E507':m.name)+'</span>'
 html+='</div>'
 if(step===0){
  html+='<div class="grid library">'+models.filter(o=>brand==='全部品牌'||brand===o.brand).map(o=>card('model',o.id,'<div class="thumb"><canvas width="440" height="390" data-thumb="'+o.id+'" title="'+(o.code||o.name)+'"></canvas></div>'+o.name,o.id===s.model)).join('')+'</div>'
 }
 if(step===1){
  html+=choice('gradient',['纯色','渐变'],[false,true])
  if(!s.gradient)html+='<h3>原版参考色</h3>'+palette(m.colors)+'<h3>糖果色系</h3>'+palette(['#f8a8c7','#ffc7d7','#ff7199','#e15d6f','#ffb988','#ffe49a','#b2e4c0','#83dfdf','#95c5fa','#a89ced','#ddb9fa','#fcf2da'])
  html+='<h3>渐变预设</h3>'+palette(['#ffbfda/#b79cfc','#9de9ff/#f7b2d7','#ffe992/#ff90b8','#9bf5d0/#76a9fd','#dcedff/#988dc7','#423075/#ef96c0'])+
  '<h3>自定义色号</h3><div class="row">'+color('color')+(s.gradient?color('end'):'')+'</div>'+(s.gradient?range('angle','渐变方向',0,360,'°'):'')
 }
 if(step===2){
  html+='<div class="grid finishGrid">'+[3,4,2,0,1].map(i=>card('finish',i,'<canvas class="sample" style="height:112px" width="260" height="320" data-material="'+i+'"></canvas>'+finishLabels[i],s.finish===i)).join('')+'</div>'
  if(m.wheel)html+='<h3>圆盘按键</h3>'+choice('key',['珍珠白','曜石黑','镭射银','透明','同色'])
  else if(s.model===4)html+='<h3>顶部按键</h3>'+choice('key',['银色','黑色'])
  if(m.id===0)html+='<h3>参考图套装</h3><div class="row">'+btn('look','薰衣草水钻','option','data-v="0"')+btn('look','冰蓝透视','option','data-v="1"')+'</div><p class="hint">套装会替换配色、材质和贴纸，保留屏幕内容。可用撤销恢复。</p>'
  if(s.finish===2)html+='<p class="hint">透视果冻外壳可透出芯片与排线。选择同色按键可搭配深色圆盘。</p>'
 }
 if(step===3){
  html+='<div class="line"><span>已添加 '+s.stickers.length+' 枚</span>'+btn('clear','全部清除','textbtn',s.stickers.length?'':'disabled')+'</div>'
  if(active>=0&&s.stickers[active])html+=range('t.size','贴纸大小',10,136)+range('t.rot','旋转角度',-180,180,'°')+'<div class="row">'+btn('top','置顶','option')+btn('copy','复制','option')+btn('delete','删除','option')+'</div>'
  else html+='<p class="hint">点选机身上的贴纸来调整大小和角度，拖动可移动位置。</p>'
  html+='<div class="subtabs">'+['水钻与蕾丝','立体贴纸','Emoji 贴纸'].map((n,i)=>btn('stickerTab',n,stickerTab===i?'on':'','data-v="'+i+'"')).join('')+'</div>'
  const selects=charmNames.map((_,j)=>76+j)
  html+=stickerTab===0?cutPicker():stickerTab===1?'<h3>立体吊饰</h3>'+gallery(selects)+'<h3>银色手写字贴</h3>'+gallery(words.map((_,i)=>86+i)):gallery([0,3,4,6,7,...emojiKeys.map((_,i)=>17+i)])
  html+=upload('sticker','导入自己的贴纸')
 }
 if(step===4){
  if(m.id===4)html+='<p class="hint">NW-E507 香水瓶使用竖向文字屏。</p><div class="form" style="grid-template-columns:1fr">'+input('message','屏显文字')+'</div><h3>文字颜色</h3>'+color('led')
  else{
   html+=choice('mode',['歌曲播放','纯图模式'],['song','photo'])
   if(s.mode==='photo')html+=picEditor('photo')
   else html+='<h3>播放界面</h3>'+choice('frame',['经典','甜心','夜光','黑胶唱片'])+
    '<h3>歌曲信息</h3><div class="form">'+input('title','歌名')+input('artist','歌手')+input('record','专辑')+input('duration','总时长（秒）',true)+'</div>'+
    range('progress','播放进度',0,100,'%')+('<div class="line"><span>进度条</span>'+color('accent')+'</div>')
  }
  if(m.id===4||s.mode==='song')html+='<h3>字体</h3>'+choice('pixel',['普通字体','像素字体'],[false,true])
  if(m.id!==4&&s.mode==='song')html+='<h3>专辑封面</h3>'+picEditor('album')
 }
 if(step===5){
  html+=choice('bg',['透明背景','纯色背景','场景 + 耳机'])
  if(s.bg===0)html+='<p class="hint">导出透明 PNG，仅保留机身和贴纸。预览中的圆点、星星和泡泡不会出现在成图中。</p>'
  if(s.bg===1)html+='<h3>背景颜色</h3>'+palette(['#ffffff','#ffedf4','#e5f6ff','#f4edff','#deffec','#fff4d7','#29262f'],'solid')+'<h3>自定义背景</h3>'+color('solid')
  if(s.bg===2){
   html+='<div class="subtabs">'+['场景模板','耳机 DIY','滤镜与点缀'].map((t,i)=>btn('sceneTab',t,i===sceneTab?'on':'','data-v="'+i+'"')).join('')+'</div>'
   if(sceneTab===0)html+='<div class="line"><b>自然光影</b></div>'+choice('lighting',['左侧窗光','右侧窗光','百叶窗'])+range('light','光影强度',0,100,'%')+'<div class="grid sceneGrid">'+sceneNames.map((n,i)=>card('scene',i,'<canvas class="sample" width="360" height="160" data-bg="'+i+'"></canvas>'+n,i===s.scene)).join('')+'</div>'
   if(sceneTab===1){
    html+='<div class="line"><small>拖动预览中的粉色圆环，调整耳线分叉位置。</small>'+btn('splitReset','复位','textbtn')+'</div><h3>耳塞款式</h3><div class="row">'+['流线半入耳','复古平头塞'].map((label,i)=>card('earStyle',i,'<canvas width="300" height="140" class="sample" data-ear="'+i+'"></canvas>'+label,s.earStyle===i)).join('')+'</div>'
    html+='<h3>耳线摆放</h3>'+choice('layout',['自然垂落','左右舒展','向上环绕'])
    html+='<div class="line"><span>耳壳颜色</span>'+color('earColor')+btn('match','取机身色','option')+'</div>'
    html+='<div class="line"><span>耳线颜色</span>'+color('wireColor')+btn('linkColor','同耳壳色','option')+'</div>'
    html+=choice('dots',['纯色耳机','波点耳机'],[false,true])
    if(s.dots)html+='<div class="line"><span>波点颜色</span>'+color('dotColor')+'</div>'+range('radius','波点大小',1.5,5,'',.5)+range('density','波点密度',0,100,'%')
   }
   if(sceneTab===2)html+='<h3>滤镜</h3>'+choice('filter',['原图','梦核','Frutiger Aero'])+'<h3>点缀</h3><div class="row">'+setBtn('bubbles',!s.bubbles,'泡泡',s.bubbles)+setBtn('flares',!s.flares,'炫光',s.flares)+'</div>'
  }
  html+=range('rotation','机身角度',-180,180,'°')
 }
 panel.innerHTML=html
 panel.querySelectorAll('canvas').forEach(el=>{
  c=el.getContext('2d');let d=el.dataset,w=el.width,h=el.height
  if('ear'in d){c.translate(w/2-6,38);c.scale(.79,.79);earbud({...s,earStyle:+d.ear},0,0,.05,1)}
  else if('thumb'in d||'material'in d){
   const library='thumb'in d,i=library?+d.thumb:s.model,o=models[i]
   let p=library?cache[i]:null
   if(!p){
    const state=library?{...initial(),model:i,color:o.cover,stickers:[],key:i===6?1:0,frame:[0,0,3,2,0,1,2,0,3][i],mode:i===1||i===8?'photo':'song'}:{...s,finish:+d.material,stickers:[]}
    if(i===1&&library)state.photo.id='field'
    p=device(state,1)
    if(library)cache[i]=p
   }
   let z=Math.min((w-10)/o.w,(h-15)/o.h)
   c.translate(w/2,h/2);c.scale(z,z);c.drawImage(p,-o.w/2-50,-o.h/2-50,o.w+100,o.h+100)
  }else if('sticker'in d){c.translate(80,80);sticker(+d.sticker,146)}
  else if('photo'in d)fitImage(images[d.photo],0,0,w,h)
  else surface(+d.bg,w,h)
 })
 panel.scrollTop=scroll
}

const clamp=(n,a,b)=>Math.min(b,Math.max(a,n))
function addSticker(src){
 remember()
 const m=models[s.model],x=m.wheel ? .2 : .34
 s.stickers.push({src,x:x+.055*(s.stickers.length%4),y:m.wheel ? .57 : .72,size:src>=86&&src<100?83:Math.min(src>=100?36:57,m.w*.29),rot:0})
 active=s.stickers.length-1;panel.scrollTop=0;refresh()
}
function cropKey(){return s.mode==='song'?'album':'photo'}
function exportDialog(){
 const out=output(s,device(s))
 $('#dialogBody').innerHTML='<div class="line"><h2>导出图片</h2>'+btn('cancel',icon('close'),'','aria-label="关闭"')+'</div><div id="proof"></div><p class="hint">'+models[s.model].name+' · '+out.width+' × '+out.height+' px · '+['透明背景','纯色背景','耳机场景'][s.bg]+'</p>'+btn('download',icon('download')+'下载 PNG','primary')+btn('editScene','调整成图场景','textbtn','style="width:100%;margin-top:15px"')
 $('#proof').append(out);dialog.showModal();mobileProof(dialog,out)
}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('button');if(!b)return
 let {do:op,k,v}=b.dataset;group=''
 switch(op){
 case 'prev':return move(step-1)
 case 'next':return move(step+1)
 case 'tab':return move(+v)
 case 'undo':return undo()
 case 'redo':return undo(false)
 case 'reset':
  $('#dialogBody').innerHTML='<h2>重置设计？</h2><p class="hint">恢复初始机型、屏幕和贴纸。重置后仍可撤销。</p><div class="row">'+btn('cancel','取消','small')+btn('confirm','重置','primary')+'</div>'
  return dialog.showModal()
 case 'cancel':return dialog.close()
 case 'confirm':remember();s=initial();stickerTab=stoneShade=sceneTab=0;step=0;brand='全部品牌';active=-1;zoom=1;dialog.close();break
 case 'rotate':remember();s.rotation=(s.rotation+195)%360-180;break
 case 'minus':case 'plus':case 'fit':
  zoom=op==='fit'?1:clamp(Math.round((zoom+(op==='minus'?-.1:.1))*10)/10,.5,1.8)
  return draw(false)
 case 'export':return exportDialog()
 case 'editScene':dialog.close();return move(5)
 case 'download':
  $('#proof canvas').toBlob(blob=>{
   if(!blob){dialog.close();toast('导出失败，请重试');return}
   const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='PocketPop-'+models[s.model].name+'.png';a.click()
   setTimeout(()=>URL.revokeObjectURL(a.href),20000);dialog.close();toast('PNG 图片已生成')
  });return
 case 'sceneTab':sceneTab=+v;panel.scrollTop=0;form();return draw(false)
 case 'stickerTab':stickerTab=+v;panel.scrollTop=0;return form()
 case 'shade':{
  stoneShade=+v
  const it=s.stickers[active]
  if(typeof it?.src==='number'&&it.src>=100){remember();it.src=cutId(Math.floor((it.src-100)/shades.length),stoneShade);draw()}
  return form()
 }
 case 'look':remember();applyLook(+v);break
 case 'splitReset':remember();s.split=null;return draw(false)
 case 'match':remember();s.earColor=s.color;break
 case 'linkColor':remember();s.wireColor=s.earColor;break
 case 'swatch':{
  remember();let [a,z]=v.split('/');s[k]=a
  if(k==='color'){s.gradient=!!z;if(z)s.end=z}
  break
 }
 case 'set':{
  const val=JSON.parse(v)
  if(s[k]===val)return
  remember();s[k]=val
  if(k==='layout')s.split=null
  if(k==='bg'){sceneTab=0;panel.scrollTop=0}
  if(k==='frame'&&['#f979a8','#6aff8a','#ffffff'].includes(s.accent))s.accent=['#f979a8','#f979a8','#6aff8a','#ffffff'][val]
  if(k==='model'){
   s.layouts??={}
   const {color,end,gradient,angle,finish,key,stickers}=s
   s.layouts[past[past.length-1].model]={color,end,gradient,angle,finish,key,stickers}
   Object.assign(s,s.layouts[val]||{color:models[val].cover,gradient:false,key:val===6?1:0,stickers:[]})
   zoom=1;active=-1
  }
  break
 }
 case 'add':return addSticker(/^\d+$/.test(v)?+v:v)
 case 'top':remember();s.stickers.push(s.stickers.splice(active,1)[0]);active=s.stickers.length-1;break
 case 'copy':{
  remember();let t=s.stickers[active];s.stickers.push({...t,x:clamp(t.x+.06,.03,.96),y:clamp(t.y+.04,.03,.96)});active=s.stickers.length-1;break
 }
 case 'clear':remember();s.stickers=[];active=-1;break
 case 'delete':if(active<0)return;remember();s.stickers.splice(active,1);active=-1;break
 case 'cropReset':case 'sample':{
  remember();let obj=s[cropKey()];Object.assign(obj,{id:v||obj.id,x:0,y:0,zoom:1});break
 }
 default:return
 }
 refresh()
})
panel.addEventListener('input',ev=>{
 let el=ev.target,k=el.dataset.k||el.dataset.hex
 if(!k)return
 let v=el.value
 if(el.dataset.hex){
  if(!/^#?[a-f0-9]{6}$/i.test(v))return
  v='#'+v.replace('#','').toLowerCase();el.previousElementSibling.value=v
 }
 if(el.type==='range'||el.type==='number')v=clamp(Number(v),+el.min,+el.max)
 if(k==='duration')v=Math.round(v)
 if(el.type==='range')el.nextElementSibling.textContent=v+el.nextElementSibling.dataset.unit
 if(el.type==='color')el.nextElementSibling.value=v.toUpperCase()
 remember(k);getObj(k)[keyOf(k)]=v
 if(el.type==='color'||el.dataset.hex)panel.querySelectorAll('.swatch.on').forEach(b=>b.classList.remove('on'))
 if(['earColor','wireColor','radius','dotColor','density'].includes(k)){
  panel.querySelectorAll('[data-ear]').forEach(el=>{
   c=el.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,el.width,el.height);c.translate(el.width/2-6,38);c.scale(.79,.79);earbud({...s,earStyle:+el.dataset.ear},0,0,.05,1)
  })
 }
 draw(!['rotation','light','solid','earColor','wireColor','radius','dotColor','density'].includes(k))
})
panel.addEventListener('change',async ev=>{
 const el=ev.target;group=''
 if(el.tagName==='SELECT'){brand=el.value;form();return}
 if(el.dataset.hex||el.type==='number')el.value=value(el.dataset.k||el.dataset.hex)
 if(!el.files?.length)return
 const file=el.files[0],k=el.dataset.file,url=URL.createObjectURL(file)
 try{
  const im=await loadImage(url),id='custom'+seq++,factor=Math.min(1,3000/Math.max(im.width,im.height))
  if(!im.width||!im.height)throw Error()
  const buf=ctx2(Math.max(1,im.width*factor),Math.max(1,im.height*factor))
  buf.drawImage(im,0,0,buf.canvas.width,buf.canvas.height)
  buf.getImageData(0,0,1,1);images[id]=buf.canvas
  if(k==='sticker')addSticker(id)
  else{remember();s[k]={id,x:0,y:0,zoom:1};refresh()}
 }catch{toast('无法读取图片，请尝试 PNG、JPG 或 WebP')}
 finally{URL.revokeObjectURL(url);el.value=''}
})
function coords(e){
 const {k,a,W,H}=transform,r=preview.getBoundingClientRect(),x=((e.clientX-r.left)/r.width-.5)*W/k,y=((e.clientY-r.top)/r.height-.5)*H/k,m=models[s.model]
 return {x:x*Math.cos(a)+y*Math.sin(a)+m.w/2,y:y*Math.cos(a)-x*Math.sin(a)+m.h/2}
}
preview.addEventListener('pointerdown',ev=>{
 if(!transform)return
 const p=coords(ev),m=models[s.model]
 if(s.bg===2){
  const pt=stagePoint(ev),sp=splitPoint(s)
  if(Math.hypot(pt.x-sp.x,pt.y-sp.y)<=Math.max(25,pt.u*16)){
   step=5;sceneTab=1;active=-1;form();draw(false)
   drag={p,split:true,dx:pt.x-sp.x,dy:pt.y-sp.y}
   preview.setPointerCapture(ev.pointerId);return
  }
 }
 if(step===4&&m.screen){
  const [x,y,w,h]=m.screen
  if(p.x<x||p.x>x+w||p.y<y||p.y>y+h)return
  drag={p,key:cropKey()}
 }else{
  let idx=s.stickers.length-1
  for(;idx>=0;idx--){let v=s.stickers[idx];if(Math.hypot(p.x-v.x*m.w,p.y-v.y*m.h)<Math.max(ev.pointerType==="touch"?16*(transform.W/preview.clientWidth)/transform.k:13,v.size*.59))break}
  if(idx<0){active=-1;if(step===3){form();draw(false)}return}
  if(step!==3)move(3)
  active=idx;if(typeof s.stickers[idx].src==='number'){const n=s.stickers[idx].src;stickerTab=n>=100||[1,2,5,8].includes(n)?0:n>=76?1:2};form();draw(false);drag={p,dx:p.x-s.stickers[idx].x*m.w,dy:p.y-s.stickers[idx].y*m.h}
 }
 preview.setPointerCapture(ev.pointerId)
})
preview.addEventListener('pointermove',ev=>{
 if(!drag||!preview.hasPointerCapture(ev.pointerId))return
 const p=coords(ev),m=models[s.model],dx=p.x-drag.p.x,dy=p.y-drag.p.y
 if(!drag.changed){remember();drag.changed=true}
 if(drag.split){
  const q=stagePoint(ev)
  s.split={x:clamp(q.x-drag.dx,-360,360),y:clamp(q.y-drag.dy,-345,365)}
  return draw(false)
 }
 if(drag.key){
  let t=s[drag.key],im=images[t.id],w=m.screen[2],h=m.screen[3]
  if(drag.key==='album'){
   let H=h*250/w
   w=h=w/250*(H>240?Math.min(198,H-166):Math.min(104,H-68))
  }
  const f=Math.max(w/im.width,h/im.height)*t.zoom,ex=im.width*f-w,ey=im.height*f-h
  if(ex>0.1)t.x=+clamp(t.x-2*dx/ex,-1,1).toFixed(2)
  if(ey>0.1)t.y=+clamp(t.y-2*dy/ey,-1,1).toFixed(2)
  drag.p=p
 }else{
  const t=s.stickers[active];if(!t)return
  t.x=clamp((p.x-drag.dx)/m.w,.045,.955);t.y=clamp((p.y-drag.dy)/m.h,.045,.955)
 }
 draw()
})
preview.addEventListener('lostpointercapture',()=>{if(drag?.key)form();drag=null})
document.addEventListener('keydown',ev=>{
 if(dialog.open||['INPUT','SELECT'].includes(ev.target.tagName))return
 let k=ev.key.toLowerCase()
 if((ev.ctrlKey||ev.metaKey)&&['y','z'].includes(k)){ev.preventDefault();undo(k==='z'&&!ev.shiftKey)}
 if(step===3&&active>=0&&['delete','backspace'].includes(k))$('[data-do=delete]').click()
})
document.querySelectorAll('[data-icon]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.icon)))
assets().then(()=>{
 refresh()
 if(window.ResizeObserver)new ResizeObserver(()=>draw(false)).observe($('#view'))
 else window.addEventListener('resize',()=>draw(false))
 $('#boot').remove()
}).catch(err=>{console.error(err);$('#boot').textContent='启动失败，请使用新版 Chrome 或 Edge 打开 PocketPop.html。'+err.message})


