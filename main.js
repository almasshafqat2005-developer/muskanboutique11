const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav-links');
if(menuButton&&nav){menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.textContent=open?'×':'☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.textContent='☰'}))}
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

// Business WhatsApp number, digits only with country code, e.g. '923001234567'.
// While this is empty, the WhatsApp links stay hidden.
const WHATSAPP_NUMBER='';
if(WHATSAPP_NUMBER){
  document.querySelectorAll('.wa').forEach(a=>{a.href='https://wa.me/'+WHATSAPP_NUMBER;a.hidden=false});
  document.querySelectorAll('.wa-alt').forEach(a=>a.hidden=true);
}
document.getElementById('year').textContent=new Date().getFullYear();

function toast(text,type){
  const box=document.createElement('div');
  box.className='toast '+type;
  box.textContent=text;
  const close=document.createElement('button');
  close.textContent='×';close.setAttribute('aria-label','Dismiss');
  close.onclick=()=>box.remove();
  box.append(close);
  document.querySelector('.toast-stack').append(box);
  setTimeout(()=>box.remove(),8000);
}

// All forms are emailed through FormSubmit, so no backend is needed.
document.querySelectorAll('form').forEach(form=>form.addEventListener('submit',async event=>{
  event.preventDefault();
  const button=form.querySelector('[type=submit]');
  if(location.protocol==='file:'){
    toast('The forms only work once the website is online. Upload the folder to Netlify, then try again there.','error');return;
  }
  const data=Object.fromEntries(new FormData(form));
  if(data._honey)return;
  if(Object.entries(data).some(([key,value])=>key!=='_honey'&&!value.trim())){
    toast('Please complete all fields.','error');return;
  }
  const label=button.innerHTML;
  button.disabled=true;button.textContent='Sending…';
  try{
    const response=await fetch(form.action.replace('formsubmit.co/','formsubmit.co/ajax/'),{
      method:'POST',
      headers:{'Content-Type':'application/json',Accept:'application/json'},
      body:JSON.stringify(data)
    });
    const result=await response.json();
    if(!response.ok||String(result.success)!=='true')throw new Error(result.message);
    form.reset();
    const subscribing=form.classList.contains('subscribe-form');
    if(window.gtag)gtag('event',subscribing?'sign_up':'generate_lead',{form_name:subscribing?'subscribe':form.classList.contains('order-form')?'order':'contact'});
    toast(subscribing?'Thank you for subscribing!':'Thank you! Your message has been sent. We will contact you soon.','success');
  }catch(error){
    console.error(error);
    toast(/activat/i.test(error.message)
      ?'The form is not activated yet. Open the FormSubmit email in the site owner\u2019s inbox (check Spam), click the link, then send again.'
      :'Sorry, this could not be sent. '+(error.message||'Please try again.'),'error');
  }finally{
    button.disabled=false;button.innerHTML=label;
  }
}));
