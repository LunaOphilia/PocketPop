// The preview can expand for sticker placement or shrink for form entry.
const grip=document.querySelector('#grip')
const mainView=document.querySelector('main')
let resizeStart, ratio=41
function setRatio(n){
 ratio=Math.max(25,Math.min(64,n))
 mainView.style.setProperty('--stage',ratio+'%')
 grip.setAttribute('aria-valuenow',Math.round(ratio))
}
grip.addEventListener('pointerdown',e=>{
 delete grip.dataset.tap;resizeStart={y:e.clientY,ratio}
 grip.setPointerCapture(e.pointerId)
})
grip.addEventListener('pointermove',e=>{
 if(!resizeStart||!grip.hasPointerCapture(e.pointerId))return
 const shift=e.clientY-resizeStart.y
 if(Math.abs(shift)>4)resizeStart.moved=true
 if(resizeStart.moved)setRatio(resizeStart.ratio+100*shift/mainView.clientHeight)
})
grip.addEventListener('pointerup',e=>{
 if(resizeStart&&!resizeStart.moved)grip.dataset.tap='1'
 resizeStart=null
})
grip.addEventListener('click',()=>{if(grip.dataset.tap)setRatio(ratio<50?60:41)})
grip.addEventListener('lostpointercapture',()=>{resizeStart=null})
grip.addEventListener('keydown',e=>{
 if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();setRatio(ratio+(e.key==='ArrowUp'?-5:5))}
 if(e.key==='Enter')setRatio(ratio<50?60:41)
})
const viewport=window.visualViewport
function handleKeyboard(){
 const focused=document.activeElement
 const typing=focused?.matches('#panel input[type=text],#panel input[type=number]')
 const compact=typing&&viewport&&viewport.height<innerHeight-90&&viewport.scale===1
 document.body.classList.toggle('typing',!!compact)
 if(compact){
  document.body.style.setProperty('--keyboard',Math.floor(viewport.height)+'px')
  requestAnimationFrame(()=>{if(focused===document.activeElement)focused.scrollIntoView({block:'nearest'})})
 }
}
viewport?.addEventListener('resize',handleKeyboard)
document.addEventListener('focusin',handleKeyboard)
document.addEventListener('focusout',()=>requestAnimationFrame(handleKeyboard))

// A real PNG image supports the phone's native long-press save menu.
function mobileProof(dialog,canvas){
 if(!matchMedia('(pointer:coarse), (max-width:820px)').matches)return
 const download=dialog.querySelector('[data-do=download]')
 const holder=canvas.parentNode
 download.disabled=true
 canvas.toBlob(blob=>{
  if(!dialog.open||!holder.isConnected)return
  download.disabled=false
  if(!blob)return
  const url=URL.createObjectURL(blob)
  const img=new Image()
  img.alt='长按保存 PNG 图片'
  img.src=url
  canvas.replaceWith(img)
  holder.insertAdjacentHTML('afterend','<p class="saveTip">长按上图保存，或下载 PNG</p>')
  download.onclick=e=>{
   e.stopPropagation()
   const a=document.createElement('a')
   a.href=url;a.download='PocketPop-'+models[s.model].name+'.png'
   document.body.append(a);a.click();a.remove()
  }
  dialog.addEventListener('close',()=>{img.remove();setTimeout(()=>URL.revokeObjectURL(url),20000)},{once:true})
  if(!navigator.canShare||!navigator.share)return
  const file=new File([blob],'PocketPop.png',{type:'image/png'})
  if(!navigator.canShare({files:[file]}))return
  const share=document.createElement('button')
  share.className='option nativeShare';share.textContent='分享图片'
  share.onclick=async()=>{
   try{await navigator.share({files:[file]})}catch(err){if(err.name!=='AbortError')share.textContent='请长按图片保存'}
  }
  download.after(share)
 },'image/png')
}

