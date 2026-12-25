'use strict';
const config = window.BRAND_CONFIG || {};
const menu = document.querySelector('.menu'), nav = document.querySelector('#navlinks');
function closeMenu(){ nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Open menu'); }
menu.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(opened));menu.setAttribute('aria-label',opened?'Close menu':'Open menu');});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click', closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
function expose(id,url){const link=document.getElementById(id);if(url){link.href=url;link.hidden=false;}}
if(/^\+\d{8,15}$/.test(config.phone||''))expose('phoneLink','tel:'+config.phone);
const hasWhatsapp=/^\d{8,15}$/.test(config.whatsapp||'');
function whatsappLink(message){return 'https://wa.me/'+config.whatsapp+'?text='+encodeURIComponent(message);}
if(hasWhatsapp)expose('waLink',whatsappLink('Hi Deepak, I would like to book a hair consultation. Please share your availability.'));
function httpsOnly(value){try{return new URL(value).protocol==='https:'?value:'';}catch{return '';}}
expose('mapLink',httpsOnly(config.mapsUrl));expose('reviewLink',httpsOnly(config.reviewsUrl));
const gallery=document.getElementById('gallery');
for(const photo of Array.isArray(config.portfolio)?config.portfolio:[]){if(!photo.src||!photo.alt||!photo.title)continue;const f=document.createElement('figure'), img=document.createElement('img'), cap=document.createElement('figcaption');img.src=photo.src;img.alt=photo.alt;img.loading='lazy';const name=document.createElement('strong');name.textContent=photo.title;cap.append(name);if(httpsOnly(photo.reelUrl)){const a=document.createElement('a');a.href=photo.reelUrl;a.target='_blank';a.rel='noopener noreferrer';a.className='text-link reel-link';a.textContent='View original reel ↗';a.setAttribute('aria-label','View original Instagram reel: '+photo.title);cap.append(a);}f.append(img,cap);gallery.append(f);}
if(gallery.children.length){gallery.hidden=false;document.getElementById('portfolio-empty').hidden=true;}
const form=document.getElementById('enquiry'), date=document.getElementById('date'), status=document.getElementById('status'), service=document.getElementById('service');
const today=new Date();date.min=[today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-');
document.querySelectorAll('.service-link').forEach(link=>link.addEventListener('click',()=>{service.value=link.dataset.service;}));
function enquiry(){return ['Hi Deepak, I would like to enquire about a hair consultation.','Name: '+document.getElementById('client').value.trim(),'Service: '+service.value,'Preferred date: '+(date.value||'Flexible'),'Desired look: '+(document.getElementById('details').value.trim()||'To discuss')].join('\n');}
function mailLink(){return 'mailto:'+(config.email||'blendsbydeepak@gmail.com')+'?subject='+encodeURIComponent('Hair consultation enquiry')+'&body='+encodeURIComponent(enquiry());}
const whatsappButton=document.getElementById('whatsappEnquiry');
if(whatsappButton && hasWhatsapp){whatsappButton.hidden=false;whatsappButton.addEventListener('click',()=>{if(!form.reportValidity())return;status.textContent='WhatsApp will open with your enquiry. Please press Send there to contact Deepak.';window.open(whatsappLink(enquiry()),'_blank','noopener,noreferrer');});}
form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;status.textContent='Your email app should open with your enquiry. Please press Send there to contact Deepak.';window.location.href=mailLink();});
document.getElementById('copyEnquiry').addEventListener('click',async()=>{if(!form.reportValidity())return;try{await navigator.clipboard.writeText(enquiry());status.textContent='Enquiry copied. Open Instagram and paste the message into a direct message.';}catch{status.textContent='Copy was unavailable. Please use the email enquiry or type your message in Instagram.';}});
document.getElementById('site-icon').href=document.querySelector('.brand-emblem').src;
