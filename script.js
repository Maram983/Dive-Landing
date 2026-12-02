/*
  منطق تغيير الخلفية لكل الموقع:
  - يبدأ بأول صورة (slide1.jpg).
  - عند hover (ديسكتوب) أو tap (موبايل) على أي مصغّر → تتغير الخلفية بخاصية cross-fade.
  - في حال ما تفاعل المستخدم: سلايد شو تلقائي (كل 6 ثوانٍ)، ويقف عند المرور على الشريط.
*/

const bgA = document.getElementById('bgA');
const bgB = document.getElementById('bgB');
const thumbs = Array.from(document.querySelectorAll('.thumbs img'));

let active = 0;
let topIsA = true;
const SLIDE_MS = 6000;

// إعداد أول خلفية مباشرة لتفادي وميض أبيض
setBg(bgA, thumbs[0]?.dataset.full || 'images/slide1.jpg');
bgA.classList.add('show');
thumbs[0]?.classList.add('active');

// تبديل مع مؤثر تلاشي
function crossfadeTo(src){
  const top = topIsA ? bgB : bgA;     // الطبقة اللي راح تطلع
  const bottom = topIsA ? bgA : bgB;  // الطبقة الحالية
  setBg(top, src);
  top.classList.add('show');
  bottom.classList.remove('show');
  topIsA = !topIsA;
}

// تعيين الخلفية مع تظليل مدمج
function setBg(el, src){
  el.style.backgroundImage =
    `linear-gradient(180deg, rgba(0,0,0,.55), rgba(0,0,0,.35) 40%, rgba(0,0,0,.65)),
     url("${src}")`;
}

// Preload للنعومة
function preload(src){ const i = new Image(); i.src = src; }

// تفعيل عند hover/tap
thumbs.forEach((img, idx)=>{
  const src = img.dataset.full || img.src;
  preload(src);

  // ديسكتوب: hover
  img.addEventListener('mouseenter', ()=> switchTo(idx));
  // موبايل: tap
  img.addEventListener('click', ()=> switchTo(idx), {passive:true});
});

function switchTo(idx){
  if(idx === active) return;
  active = idx;
  thumbs.forEach(t=> t.classList.remove('active'));
  thumbs[active]?.classList.add('active');
  crossfadeTo(thumbs[active]?.dataset.full || thumbs[active]?.src);
}

// سلايد شو تلقائي + إيقاف عند التفاعل على الشريط
let timer = setInterval(()=> switchTo((active+1) % thumbs.length), SLIDE_MS);
const bar = document.querySelector('.thumbs');
bar.addEventListener('mouseenter', ()=> clearInterval(timer));
bar.addEventListener('mouseleave', ()=> { 
  timer = setInterval(()=> switchTo((active+1)%thumbs.length), SLIDE_MS); 
});

// دعم أسهم لوحة المفاتيح (اختياري)
window.addEventListener('keydown', (e)=>{
  if(e.key === 'ArrowRight') switchTo((active+1) % thumbs.length);
  if(e.key === 'ArrowLeft')  switchTo((active-1+thumbs.length) % thumbs.length);
});