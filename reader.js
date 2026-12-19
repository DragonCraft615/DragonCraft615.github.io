'use strict'
const $=id=>document.getElementById(id)
const frame=$('window'), chapters=[...document.querySelectorAll('article section')]
const book=Number(document.body.dataset.book)||1
const key='wick.trilogy.'+book
let saved={},chapter=0,page=0,total=1,line=0,rolling=false,size=20
try {let i=book,mark=JSON.parse(localStorage.getItem(key));if(!mark && i===1){mark=JSON.parse(localStorage.getItem('wick.book1'));if(mark){if(mark.chapter===2 && mark.line>=41){mark.chapter=4;mark.line=0}else if(mark.chapter===7 && mark.line>=43){mark.chapter=11;mark.line=0}else mark.chapter=[0,2,3,5,7,8,9,10][mark.chapter]||0}};saved=mark||{}
// Resume the old final chapter at the start of the new rescue.
if(book===2 && !saved.revision && saved.chapter===8)saved.line=0} catch {}
function remember(){
  try {localStorage.setItem(key,JSON.stringify({revision:2,chapter,line,size,rolling,night:document.body.classList.contains('night')}))}
  catch {$('storage').textContent='Saving is unavailable in this browser.'}
}
function position(){
  const box=frame.getBoundingClientRect()
  const nodes=[...chapters[chapter].children]
  // Prefer the first paragraph starting here, even when a previous paragraph spills over.
  let visible=nodes.findIndex(el=>{
    const r=el.getClientRects()[0]
    return r && r.left>=box.left-1 && r.left<box.right-1 && r.top>=box.top-1 && r.top<box.bottom-1
  })
  if(visible<0)visible=nodes.findIndex(el=>[...el.getClientRects()].some(r=>r.right>box.left+1 && r.left<box.right-1 && r.bottom>box.top+1 && r.top<box.bottom-1))
  line=Math.max(0,visible)
  remember()
}
function turn(n,anchor){
  page=Math.max(0,Math.min(total-1,n))
  if(!rolling){frame.scrollLeft=page*(frame.clientWidth+40);frame.scrollTop=0}
  $('progress').textContent=rolling?'Chapter '+(chapter+1)+' of '+chapters.length:'Page '+(page+1)+' of '+total
  $('prev').disabled=!chapter&&!page
  $('prev').ariaLabel=page?'Previous page':'Previous chapter'
  const end=page===total-1 && chapter===chapters.length-1
  $('next').textContent=end?'⌂':'→'
  $('next').ariaLabel=end?'Return to The Story':page===total-1?'Next chapter':'Next page'
  if(anchor>=0){line=anchor;remember()}else position()
}
function layout(target=0){
  document.body.classList.toggle('scroll',rolling)
  document.body.style.setProperty('--size',size+'px')
  $('smaller').disabled=size<=16
  $('larger').disabled=size>=28
  $('night').setAttribute('aria-pressed',document.body.classList.contains('night'))
  $('roll').setAttribute('aria-pressed',rolling)
  frame.scrollLeft=0
  frame.scrollTop=0
  total=rolling?1:Math.max(1,Math.round((frame.scrollWidth+40)/(frame.clientWidth+40)))
  const el=chapters[chapter].children[target]||chapters[chapter].firstElementChild
  const loc=el.getClientRects()[0],box=frame.getBoundingClientRect()
  if(rolling) frame.scrollTop=target===-1?frame.scrollHeight:Math.max(0,loc.top-box.top)
  turn(target===-1?total-1:Math.round((loc.left-box.left)/(frame.clientWidth+40)),target)
}
function openChapter(n,target=0){
  if(n>=chapters.length){location.assign('books.html');return}
  if(n<0)return
  chapter=n
  chapters.forEach((el,i)=>{
    el.hidden=i!==chapter
    $('list').children[i].toggleAttribute('aria-current',i===chapter)
  })
  $('running').textContent='Chapter '+(chapter+1)+'  ·  '+chapters[chapter].querySelector('h1').textContent
  layout(target)
}
function move(by){
  if(page+by>=0 && page+by<total)turn(page+by)
  else openChapter(chapter+by,by<0?-1:0)
}
chapters.forEach((el,i)=>{
 const b=document.createElement('button')
 b.textContent=(i+1)+'   '+el.querySelector('h1').textContent
 b.onclick=()=>{$('menu').close();openChapter(i)}
 $('list').append(b)
})
$('contents').onclick=()=>$('menu').showModal()
$('settings').onclick=()=>$('prefs').showModal()
$('larger').onclick=()=>{size+=2;layout(line)}
$('smaller').onclick=()=>{size-=2;layout(line)}
$('night').onclick=()=>{document.body.classList.toggle('night');remember()}
$('roll').onclick=()=>{rolling=!rolling;layout(line)}
$('next').onclick=()=>move(1)
$('prev').onclick=()=>move(-1)
document.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]')||e.altKey||e.ctrlKey||e.metaKey)return
 if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}
})
let start
frame.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
frame.addEventListener('touchend',e=>{
 if(!start||rolling||window.getSelection()?.toString())return
 const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
 if(Math.abs(dx)>55 && Math.abs(dx)>2*Math.abs(dy))move(dx<0?1:-1)
 start=null
},{passive:true})
frame.addEventListener('scroll',()=>{if(rolling)position()})
document.querySelectorAll('.picture').forEach(b=>b.onclick=()=>{
 const plate=$('plate')
 plate.className=b.className.split(' ')[1]
 plate.style.cssText=b.style.cssText
 plate.setAttribute('aria-label',b.getAttribute('aria-label'))
 $('art').showModal()
})
document.querySelector('.extra')?.addEventListener('click',()=>$('signal').showModal())
let timer
$('send').onclick=()=>{
 $('send').disabled=true
 $('sky').classList.add('lit')
 $('echo').textContent='Signal away…'
 timer=setTimeout(()=>{
  $('sky').classList.remove('lit')
  $('echo').textContent='Back aboard! Two seconds for 600,000 kilometres, there and back.'
  $('send').disabled=false
 },2000)
}
$('signal').onclose=()=>{clearTimeout(timer);$('sky').classList.remove('lit');$('send').disabled=false;$('echo').textContent='Light travels about 300,000 kilometres each second.'}
size=Math.min(28,Math.max(16,Number(saved.size)||20))
rolling=!!saved.rolling
document.body.classList.toggle('night',!!saved.night)
const fresh=location.hash==='#1'
if(fresh)history.replaceState(null,'',location.pathname)
openChapter(fresh?0:Number(saved.chapter)||0,fresh?0:Number(saved.line)||0)
let width=frame.clientWidth,height=frame.clientHeight
new ResizeObserver(()=>{
 if(width!==frame.clientWidth||height!==frame.clientHeight){
  width=frame.clientWidth;height=frame.clientHeight;layout(line)
 }
}).observe(frame)
