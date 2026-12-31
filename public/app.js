const $ = selector => document.querySelector(selector)
const services = [
  ['Snow Removal','snowflake','Clear snow from your driveway, front steps and walkways. Let us know how much space needs clearing.'],
  ['House Cleaning','sparkles','Get help with kitchens, bathrooms, floors and more. Tell us which rooms need attention.'],
  ['Moving Services','truck','Move furniture, boxes and other household belongings. Share the pickup and drop-off locations for an estimate.'],
  ['Renovations','hammer','Planning an update to your home? Tell us about the room, the changes you want and your timeline.']
]
const icon = name => '<svg class="icon" aria-hidden="true"><use href="#i-'+name+'"/></svg>'
services.forEach(([name, symbol, description], i) => {
  $('.shortcuts').insertAdjacentHTML('beforeend', `<a href="#service${i}"><span>${icon(symbol)}</span>${name}${icon('arrow-up-right')}</a>`)
  $('.cards').insertAdjacentHTML('beforeend', `<article id="service${i}"><img src="service${i}.jpg" alt=""><h3>${name}</h3><p>${description}</p><button class="link" data-quote="${name}">Get a free quote ${icon('arrow-right')}</button></article>`)
  $('select').add(new Option(name,name))
})
const menu = $('#menu')
function toggle(open){
  $('nav').classList.toggle('open',open)
  menu.setAttribute('aria-expanded',open)
  menu.innerHTML=icon(open?'x':'menu')
}
document.addEventListener('click',e=>toggle(menu.contains(e.target) && !$('nav').classList.contains('open')))
document.addEventListener('keydown',e=>{ if(e.key==='Escape') toggle(false) })
const dialog=$('dialog'), form=$('form'), output=$('output')
document.querySelectorAll('[data-quote]').forEach(btn=>btn.onclick=()=>{
  $('select').value=btn.dataset.quote
  output.textContent=''
  dialog.showModal()
})
$('#close').onclick=()=>dialog.close()
form.oninput=()=>output.textContent=''
function message(){
  const [service,name,location,details]=Array.from(form.elements,el=>el.value.trim())
  return `Hi HARMANspot, I'm ${name}. Could I get a quote for ${service} in ${location}? ${details}`
}
form.onsubmit=e=>{
  e.preventDefault()
  const separator=/iPhone|iPad|iPod/.test(navigator.userAgent)?'&':'?'
  location.href='sms:+14377997988'+separator+'body='+encodeURIComponent(message())
}
$('#copy').onclick=async()=>{
  if(!form.reportValidity()) return
  try{
    await navigator.clipboard.writeText(message())
    output.textContent='Copied. Text your request to (437) 799-7988.'
  }catch{
    output.textContent=message()
    const range=document.createRange()
    range.selectNodeContents(output)
    getSelection().removeAllRanges()
    getSelection().addRange(range)
  }
}
const links=document.querySelectorAll('nav a')
function active(){
  let current=links[0]
  links.forEach(a=>{if($(a.hash).getBoundingClientRect().top<=130) current=a})
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-3) current=links[links.length-1]
  links.forEach(a=>a.classList.toggle('active',a===current))
}
addEventListener('scroll',active)
active()
