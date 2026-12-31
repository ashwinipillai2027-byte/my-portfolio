(() => {
'use strict';
const $=id=>document.getElementById(id),reduced=matchMedia('(prefers-reduced-motion: reduce)');
const galleries={'think-school':[3],goodfellows:[6,7,13,16,17,24,25,26,32,36,38],speaking:[4,35,39],expression:[10,14,18,19,22,40],sports:[2,15,28,29,30,31,37],ecell:[5,9,12],bachpana:[11,23]};
const names={'think-school':'Think School',goodfellows:'Goodfellows India',speaking:'Taking the Stage',expression:'The Art of Expression',sports:'Beyond the Finish Line',ecell:'E-Cell · Networking',bachpana:'Dropshipping challenge'};
const original={speaking:'assets/me/candid-3-stage.jpg',expression:'assets/me/candid-2-bharatanatyam.jpg'};
const path=(n,thumb=false)=>'assets/photos/photo-'+String(n).padStart(2,'0')+(thumb?'-thumb':'')+'.webp';
const dialog=$('photoGallery'),grid=$('galleryGrid'),large=$('galleryLarge'),photo=$('galleryImage');
let trigger,last,files=[],photoIndex=0,key='';
const galleryNav=document.createElement('div');galleryNav.className='gallery-nav';galleryNav.innerHTML='<button type="button" id="photoPrevious" aria-label="Previous photo">‹</button><span id="photoCounter" aria-live="polite"></span><button type="button" id="photoNext" aria-label="Next photo">›</button>';if(large)large.prepend(galleryNav);
function showPhoto(i){photoIndex=(i+files.length)%files.length;last=grid.children[photoIndex];photo.src=files[photoIndex][1];photo.alt=names[key]+' photo '+(photoIndex+1);$('photoCounter').textContent=(photoIndex+1)+' / '+files.length;grid.hidden=true;large.hidden=false}
document.addEventListener('click',e=>{const b=e.target.closest('[data-gallery]');if(!b||!dialog||!galleries[b.dataset.gallery])return;e.stopPropagation();trigger=b;key=b.dataset.gallery;$('galleryTitle').textContent=names[key];grid.replaceChildren();grid.hidden=false;large.hidden=true;files=galleries[key].map(n=>[path(n,true),path(n)]);if(original[key])files.push([original[key],original[key]]);files.forEach(([thumb,full],i)=>{const btn=document.createElement('button');btn.type='button';btn.setAttribute('aria-label','Open photo '+(i+1)+' of '+files.length+' in '+names[key]);const img=new Image();img.src=thumb;img.alt=names[key]+' photo '+(i+1);img.loading='eager';img.decoding='async';btn.append(img);btn.onclick=()=>{showPhoto(i);$('galleryBack').focus()};grid.append(btn)});dialog.showModal();$('galleryClose').focus()});
$('photoPrevious')?.addEventListener('click',()=>showPhoto(photoIndex-1));$('photoNext')?.addEventListener('click',()=>showPhoto(photoIndex+1));
$('galleryClose')?.addEventListener('click',()=>dialog.close());
$('galleryBack')?.addEventListener('click',()=>{large.hidden=true;grid.hidden=false;photo.removeAttribute('src');last?.focus()});
dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog?.addEventListener('keydown',e=>{if(large.hidden)return;if(e.key==='ArrowLeft'){e.preventDefault();showPhoto(photoIndex-1)}if(e.key==='ArrowRight'){e.preventDefault();showPhoto(photoIndex+1)}});
dialog?.addEventListener('close',()=>{photo.removeAttribute('src');trigger?.focus()});
// Interactive journey: one panel at a time, keyboard-operated tabs with smooth visual transition.
const chapters=[...document.querySelectorAll('[data-stage]')],nodes=[...document.querySelectorAll('[data-stage-link]')],map=document.querySelector('.journey-map');
let current=0,query='';
function activate(i,focus=false){if(!chapters.length)return;current=i;chapters.forEach((c,k)=>{c.hidden=k!==i;c.classList.toggle('is-current',k===i);if(k===i){c.classList.remove('panel-arrive');if(!reduced.matches){void c.offsetWidth;c.classList.add('panel-arrive')}}});nodes.forEach((n,k)=>{n.classList.toggle('is-current',k===i);n.setAttribute('aria-selected',String(k===i));n.tabIndex=k===i?0:-1});map?.style.setProperty('--journey-progress',(i/4*100)+'%');if(focus)nodes[i]?.focus({preventScroll:true})}
if(chapters.length){
 activate(0);
 nodes.forEach((n,i)=>{n.addEventListener('click',()=>activate(i));n.addEventListener('keydown',e=>{let dest=null;if(e.key==='ArrowRight'||e.key==='ArrowDown')dest=(i+1)%nodes.length;if(e.key==='ArrowLeft'||e.key==='ArrowUp')dest=(i+nodes.length-1)%nodes.length;if(e.key==='Home')dest=0;if(e.key==='End')dest=nodes.length-1;if(dest!==null){e.preventDefault();activate(dest,true)}})});
 document.addEventListener('portfolio-search',e=>{query=e.detail;nodes.forEach((n,k)=>{let count=chapters[k].querySelectorAll('.stage-case:not(.is-filtered-out)').length;n.classList.toggle('no-match',!!query&&!count)});if(query){let index=chapters.findIndex(c=>c.querySelector('.stage-case:not(.is-filtered-out)'));if(index>=0)activate(index)}});
}
// Whole-card navigation and keyboard activation.
document.addEventListener('click',e=>{const card=e.target.closest('[data-go]');if(card&&!e.target.closest('a,button'))location.href=card.dataset.go});
document.addEventListener('keydown',e=>{const card=e.target.closest('article[data-open-modal],article[data-go]');if(card&&e.target===card&&(e.key==='Enter'||e.key===' ')){e.preventDefault();card.click()}});
document.querySelectorAll('article[data-open-modal],article[data-go]').forEach(c=>{c.tabIndex=0;c.classList.add('interactive-card')});
const progress=document.querySelector('.reading-progress');
function readProgress(){if(progress){const total=document.documentElement.scrollHeight-innerHeight;progress.style.width=(total>0?Math.min(100,scrollY/total*100):0)+'%'}}
window.addEventListener('scroll',readProgress,{passive:true});readProgress();
if(matchMedia('(pointer:fine)').matches)document.querySelectorAll('.interactive-card,.gallery-card,.stat-tile').forEach(card=>{card.addEventListener('pointermove',e=>{if(reduced.matches)return;const r=card.getBoundingClientRect();card.style.setProperty('--spot-x',(e.clientX-r.left)+'px');card.style.setProperty('--spot-y',(e.clientY-r.top)+'px')});card.addEventListener('pointerleave',()=>{card.style.removeProperty('--spot-x');card.style.removeProperty('--spot-y')})});
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target)}}},{threshold:0.10});document.querySelectorAll('.nf-row,.company-main>section').forEach(n=>{if(!reduced.matches){n.classList.add('motion-section');observer.observe(n)}})}
// The introduction is loaded only when a visitor requests it.
const media=window.PORTFOLIO_INTRO_MEDIA,full=$('introVideo'),intro=$('introDialog');
if(media&&intro&&full){
 let trigger;
 document.querySelectorAll('[data-open-video]').forEach(b=>b.addEventListener('click',()=>{trigger=b;full.src=matchMedia('(max-width:700px)').matches?media.mobile:media.full;full.muted=false;intro.showModal();full.play().catch(()=>{})}));
 $('introClose')?.addEventListener('click',()=>intro.close());
 intro.addEventListener('click',e=>{if(e.target===intro)intro.close()});
 intro.addEventListener('close',()=>{full.pause();full.removeAttribute('src');full.load();trigger?.focus()});
}
})();
