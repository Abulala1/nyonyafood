const menu = document.querySelector('.menu');
const nav = document.getElementById('nav');
menu.addEventListener('click', () => {
 const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
 nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false');
}));
document.addEventListener('keydown', e => { if(e.key==='Escape') {nav.classList.remove('open');menu.setAttribute('aria-expanded','false');} });
document.querySelectorAll('a[href^="#r-"]').forEach(link => link.addEventListener('click', () => {
 document.querySelector('.sourcebox').open=true;
}));
const stops=document.querySelector('.stops');
const places=[...document.querySelectorAll('[data-place]')];
places.forEach((place,i)=>{
 const b=document.createElement('button');
 b.textContent=place.dataset.place;
 place.id='place-'+i;
 b.setAttribute('aria-controls',place.id);
 b.onclick=()=>places.forEach((p,j)=>{
   p.hidden=i!==j;
   stops.children[j].setAttribute('aria-pressed',String(i===j));
 });
 stops.append(b);
});
stops.firstElementChild.click();
document.querySelector('#print').onclick=()=>window.print();
const progress=document.createElement('div');
progress.className='progress';
document.querySelector('header').append(progress);
function updateProgress(){progress.style.width=100*scrollY/(document.documentElement.scrollHeight-innerHeight)+'%'}
addEventListener('scroll',updateProgress,{passive:true});
updateProgress();
document.querySelectorAll('.play').forEach(button=>button.onclick=()=>{
 const frame=button.nextElementSibling.content.querySelector('iframe').cloneNode(true);
 frame.src+='?autoplay=1';
 frame.allow+='; autoplay';
 button.replaceWith(frame);
});
const points=[[118.3,25.5],[102.25,2.2],[100.33,5.42],[103.82,1.3],[138.6,-34.93],[-79.4,43.65],[101.7,3.14]];
function drawMap(id,west,east,south,north,indices,lines){
 const el=document.getElementById(id),canvas=document.createElement('canvas');
 canvas.width=1200;canvas.height=700;el.append(canvas);
 const c=canvas.getContext('2d'),xy=([x,y])=>[(x-west)*1200/(east-west),(north-y)*700/(north-south)];
 c.fillStyle='#c4dfdb';c.fillRect(0,0,1200,700);c.fillStyle='#f6edd7';c.strokeStyle='#94ada0';
 for(const ring of coast){c.beginPath();ring.forEach((p,i)=>i?c.lineTo(...xy(p)):c.moveTo(...xy(p)));c.closePath();c.fill();c.stroke()}
 c.strokeStyle='#994638';c.lineWidth=3;c.setLineDash([9,8]);
 for(const [i,j] of lines){const [x,y]=xy(points[i]),[u,v]=xy(points[j]);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+u)/2,(y+v)/2-55,u,v);c.stroke()}
 for(const i of indices){const [x,y]=xy(points[i]),b=document.createElement('button'),label=document.createElement('span');
 label.textContent=places[i].dataset.place;b.append(label);b.style.left=x/12+'%';b.style.top=y/7+'%';if([0,1,4].includes(i))b.className='left';
 b.onclick=()=>stops.children[i].click();b.dataset.index=i;el.append(b)}
}
drawMap('regional',85,132,-4,30,[0,1,2,3],[[0,1],[0,2]]);
drawMap('global',-130,180,-60,79,[4,5],[[1,4],[6,5]]);
function highlight(){document.querySelectorAll('.geo button').forEach(b=>b.setAttribute('aria-pressed',String(!places[b.dataset.index].hidden)))}
stops.addEventListener('click',highlight);highlight();
const comparisons={
 'Ingredients':['Fermented soybeans give the sauce its salty depth. Palm sugar balances it in Low’s version.','Coconut milk gives one broth richness. Tamarind lends another its sharp edge.','Pandan scents the custard in seri muka. Its green top makes the two layers easy to see.'],
 'Technique':['Braising lets the chicken and potatoes take up the seasoning together.','Grinding and frying the spice paste develops the aroma before the liquid goes in.','For kuih lapis, a cook waits for each layer to set before pouring the next.'],
 'What travels':['A cook can carry knowledge of the braise even when the available mushrooms or seasonings change.','A café sample helped first-time diners in Adelaide learn what the word laksa meant.','A child helping at the steamer learns by watching. That knowledge can move between generations without a written recipe.']
};
const choices=document.querySelector('.choices'),answers=document.querySelector('.answers');
for(const [title,items] of Object.entries(comparisons)){
 const b=document.createElement('button');b.textContent=title;choices.append(b);
 b.onclick=()=>{for(const x of choices.children)x.setAttribute('aria-pressed',String(x===b));
 answers.replaceChildren(...items.map((item,i)=>{const card=document.createElement('article'),a=document.createElement('a'),p=document.createElement('p');a.href='#'+['pongteh','laksa','kuih'][i];a.textContent=['Ayam pongteh','Nyonya laksa','Nyonya kuih'][i];p.textContent=item;card.append(a,p);return card}))}
}
choices.firstElementChild.click();
document.querySelector('[data-singapore]').addEventListener('click',()=>stops.children[3].click());
