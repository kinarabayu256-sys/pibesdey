/* ======================= CONFIG (ganti sesuai orangnya) =======================
   Untuk FOTO: taruh file gambar di folder /images (mis: images/foto1.jpg),
   lalu tulis path-nya di array "photos" di bawah. Foto akan langsung tampil,
   tidak ada tombol upload lagi di halaman web.
   Kalau path foto dikosongkan (""), bingkai akan menampilkan ikon kamera saja.
================================================================================= */
const CONFIG = {
  recipientName: "Kamu",
  coverTitle: "Untuk Kamu,<br>yang Ulang Tahun!",
  greetings: [
    "Selamat ulang tahun! Semoga setiap langkahmu tahun ini dipenuhi hal-hal baik dan orang-orang yang menyayangimu.",
    "Terima kasih sudah jadi kamu yang sekarang: hangat, kuat, dan selalu berusaha. Semoga makin bahagia ya!",
    "Semoga di usia yang baru ini, semua rencana yang kamu perjuangkan pelan-pelan terwujud satu per satu.",
    "Jangan lupa istirahat, jangan lupa bahagia. Kamu pantas dapat semua hal baik di dunia ini.",
    "Selamat bertambah usia! Semoga sehat selalu, rezekinya lancar, dan hatinya selalu tenang."
  ],
  envelopeMessage: "Halo! 👋<br><br>Di hari spesialmu ini, aku cuma mau bilang: makasih udah jadi bagian penting dalam hidup orang-orang di sekitarmu. Semoga umur baru ini bawa banyak cerita indah buat kamu.<br><br>Selamat ulang tahun! 🎂",
  stickers: ["💖","🌸","✨","🎀","🍰","🌈"],
  secretMessage: "SELAMAT ULANG TAHUN SAYANG",
  photos: [
    { src: "images/foto1.jpg", caption: "Kenangan #1" },
    { src: "images/foto2.jpg", caption: "Kenangan #2" },
    { src: "images/foto3.jpg", caption: "Kenangan #3" },
    { src: "images/foto4.jpg", caption: "Kenangan #4" }
  ]
};
document.getElementById('coverTitle').innerHTML = CONFIG.coverTitle;

/* ======================= background floating shapes ======================= */
const decor = document.getElementById('bgDecor');
const emojiSet = ['🎈','✨','🎉','💖','🌸','🍰'];
for(let i=0;i<14;i++){
  const s = document.createElement('span');
  s.textContent = emojiSet[i % emojiSet.length];
  s.style.left = Math.random()*94+'%';
  s.style.top = Math.random()*90+'%';
  s.style.animationDelay = (Math.random()*4)+'s';
  s.style.animationDuration = (7+Math.random()*5)+'s';
  s.style.fontSize = (1.2+Math.random()*1.6)+'rem';
  decor.appendChild(s);
}

/* ======================= page navigation ======================= */
const pages = Array.from(document.querySelectorAll('.page'));
const navBar = document.getElementById('navBar');
let current = 0;

pages.forEach((_, i)=>{
  const d = document.createElement('div');
  d.className = 'dot' + (i===0?' active':'');
  d.addEventListener('click', ()=> goTo(i));
  navBar.appendChild(d);
});
const dots = Array.from(navBar.children);

function goTo(idx){
  if(idx<0 || idx>=pages.length) return;
  pages[current].classList.remove('active');
  current = idx;
  pages[current].classList.add('active');
  dots.forEach((d,i)=> d.classList.toggle('active', i===current));
  document.getElementById('prevBtn').disabled = current===0;
  document.getElementById('nextBtn').disabled = current===pages.length-1;
  window.scrollTo(0,0);
  if(current === 4){ spawnBalloons(); } // reposisi ulang balon tiap halaman dibuka
}
pages[0].classList.add('active');
document.getElementById('prevBtn').disabled = true;
document.getElementById('prevBtn').addEventListener('click', ()=> goTo(current-1));
document.getElementById('nextBtn').addEventListener('click', ()=> goTo(current+1));
document.getElementById('startBtn').addEventListener('click', ()=> goTo(1));

/* swipe support */
let touchX = null;
document.getElementById('pages').addEventListener('touchstart', e=>{ touchX = e.touches[0].clientX; });
document.getElementById('pages').addEventListener('touchend', e=>{
  if(touchX===null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if(Math.abs(dx) > 55){ dx<0 ? goTo(current+1) : goTo(current-1); }
  touchX = null;
});

/* ======================= PAGE 2: greeting cards ======================= */
const cardStack = document.getElementById('cardStack');
const cardDotsWrap = document.getElementById('cardDots');
let cardIdx = 0;
CONFIG.greetings.forEach((g,i)=>{
  const c = document.createElement('div');
  c.className = 'wish-card' + (i===0 ? ' show':'');
  c.innerHTML = `<div class="quote-mark">"</div><p>${g}</p>`;
  cardStack.appendChild(c);
  const dd = document.createElement('span');
  if(i===0) dd.className='on';
  cardDotsWrap.appendChild(dd);
});
const cardEls = Array.from(cardStack.children);
const cardDotEls = Array.from(cardDotsWrap.children);
function showCard(i){
  cardIdx = (i + cardEls.length) % cardEls.length;
  cardEls.forEach((c,idx)=> c.classList.toggle('show', idx===cardIdx));
  cardDotEls.forEach((d,idx)=> d.classList.toggle('on', idx===cardIdx));
}
document.getElementById('cardPrev').addEventListener('click', ()=> showCard(cardIdx-1));
document.getElementById('cardNext').addEventListener('click', ()=> showCard(cardIdx+1));

/* ======================= PAGE 3: envelope ======================= */
const envelope = document.getElementById('envelope');
const letterText = document.getElementById('letterText');
const stickerRow = document.getElementById('stickerRow');
letterText.innerHTML = CONFIG.envelopeMessage;
CONFIG.stickers.forEach(s=>{
  const el = document.createElement('span');
  el.textContent = s;
  stickerRow.appendChild(el);
});
let envelopeOpened = false;
envelope.addEventListener('click', ()=>{
  if(envelopeOpened) return;
  envelopeOpened = true;
  envelope.classList.add('open');
  launchConfetti();
  Array.from(stickerRow.children).forEach((el, i)=>{
    setTimeout(()=> el.classList.add('pop'), 400 + i*120);
  });
});

/* ======================= PAGE 4: gallery (tampil langsung, tanpa tombol upload) ======================= */
const galleryGrid = document.getElementById('galleryGrid');
CONFIG.photos.forEach((photo)=>{
  const wrap = document.createElement('div');
  wrap.className = 'polaroid';
  const frameContent = photo.src
photos: [
  { src: "kejutan-ulang-tahun\images\poto1.jpg", caption: "Kenangan #1" },
  { src: "kejutan-ulang-tahun\images\poto2.jpg", caption: "Kenangan #2" },
  { src: "kejutan-ulang-tahun\images\potobareng.jpg", caption: "Kenangan #3" },
  { src: "kejutan-ulang-tahun\images\potobareeng2.jpg", caption: "Kenangan #4" }
]
  wrap.innerHTML = `
    <div class="frame">${frameContent}</div>
    <div class="cap">${photo.caption}</div>
  `;
  galleryGrid.appendChild(wrap);
});

/* ======================= PAGE 5: balloon game ======================= */
const balloonField = document.getElementById('balloonField');
const secretBox = document.getElementById('secretBox');
const gameProgress = document.getElementById('gameProgress');
const secret = CONFIG.secretMessage;
const balloonColors = ['#FF6FA5','#FFD93D','#B57EDC','#6EC6FF','#7CE7C4','#FF9D6C'];
let poppedCount = 0;
let totalBalloons = 0;
let balloonsSpawned = false;

function buildSecretBox(){
  secretBox.innerHTML = '';
  [...secret].forEach((ch)=>{
    const s = document.createElement('span');
    if(ch === ' '){
      s.style.width = '10px';
    } else {
      s.className = 'ltr';
      s.textContent = '\u00A0\u00A0';
      s.dataset.char = ch;
    }
    secretBox.appendChild(s);
  });
}
buildSecretBox();

function spawnBalloons(){
  if(balloonsSpawned) return; // hanya sekali per sesi permainan, biar tidak reset progres
  balloonsSpawned = true;
  balloonField.innerHTML = '';
  const letters = [...secret].filter(c=>c!==' ');
  totalBalloons = letters.length;
  poppedCount = 0;
  updateProgress();

  const fieldWidth = balloonField.clientWidth || 320;
  const balloonWidth = 56;
  const slots = Math.max(letters.length, Math.floor(fieldWidth / (balloonWidth + 6)));
  const slotWidth = fieldWidth / slots;

  // acak urutan slot supaya posisi balon random & tidak berbaris rapi,
  // tapi tetap tidak saling menumpuk / keluar area
  const shuffledSlots = Array.from({length: slots}, (_, i) => i)
    .sort(() => Math.random() - 0.5)
    .slice(0, letters.length);

  letters.forEach((ch, i)=>{
    const b = document.createElement('div');
    b.className = 'balloon';
    b.textContent = ch;
    b.style.background = balloonColors[i % balloonColors.length];
    const slot = shuffledSlots[i];
    const jitter = (Math.random() * (slotWidth - balloonWidth) * 0.6);
    const left = Math.max(2, Math.min(fieldWidth - balloonWidth - 2, slot * slotWidth + jitter));
    b.style.left = left + 'px';
    b.style.animationDuration = (7 + Math.random()*4) + 's';
    b.style.animationDelay = (Math.random()*2) + 's';
    b.dataset.char = ch;
    b.dataset.index = i;
    b.addEventListener('click', ()=> popBalloon(b));
    balloonField.appendChild(b);
  });
}

function popBalloon(b){
  if(b.classList.contains('popped')) return;
  b.classList.add('popped');
  poppedCount++;
  revealLetter(b.dataset.char);
  updateProgress();
  if(poppedCount === totalBalloons){
    setTimeout(launchConfetti, 200);
  }
}
function revealLetter(ch){
  const slots = Array.from(secretBox.querySelectorAll('.ltr'));
  const slot = slots.find(s => s.dataset.char === ch && s.textContent.trim() === '');
  if(slot){ slot.textContent = ch; }
}
function updateProgress(){
  gameProgress.textContent = `${poppedCount} / ${totalBalloons} balon sudah pecah`;
}

/* ======================= PAGE 6: wish form (disimpan di browser) ======================= */
const wishInput = document.getElementById('wishInput');
const wishMsg = document.getElementById('wishMsg');
const notesWall = document.getElementById('notesWall');
const WISH_STORAGE_KEY = 'kejutan-ultah-wishes';

function loadWishes(){
  try{
    const raw = localStorage.getItem(WISH_STORAGE_KEY);
    const list = raw ? JSON.parse(raw) : [];
    renderNotes(list);
  }catch(e){
    renderNotes([]);
  }
}
function renderNotes(list){
  notesWall.innerHTML = '';
  list.forEach(text=>{
    const n = document.createElement('div');
    n.className = 'note';
    n.textContent = text;
    notesWall.appendChild(n);
  });
}
document.getElementById('wishSubmit').addEventListener('click', ()=>{
  const val = wishInput.value.trim();
  if(!val){
    wishMsg.textContent = 'Tulis dulu harapannya ya~';
    return;
  }
  try{
    const raw = localStorage.getItem(WISH_STORAGE_KEY);
    const list = raw ? JSON.parse(raw) : [];
    list.push(val);
    localStorage.setItem(WISH_STORAGE_KEY, JSON.stringify(list));
    renderNotes(list);
    wishInput.value = '';
    wishMsg.textContent = 'Harapanmu sudah tersimpan 🌟';
    launchConfetti(60);
  }catch(e){
    wishMsg.textContent = 'Yah, gagal menyimpan. Coba lagi ya.';
  }
});
loadWishes();

/* ======================= confetti ======================= */
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
function resizeCanvas(){ canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function launchConfetti(count=100){
  const colors = ['#FF6FA5','#FFD93D','#B57EDC','#6EC6FF','#7CE7C4'];
  const particles = Array.from({length: count}, ()=>({
    x: Math.random()*canvas.width,
    y: -20 - Math.random()*100,
    r: 4 + Math.random()*5,
    c: colors[Math.floor(Math.random()*colors.length)],
    vy: 2 + Math.random()*3,
    vx: -1.5 + Math.random()*3,
    rot: Math.random()*360,
    vr: -6 + Math.random()*12
  }));
  let frame = 0;
  const maxFrames = 140;
  function anim(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particles.forEach(p=>{
      p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x,p.y);
      ctx.rotate(p.rot*Math.PI/180);
      ctx.fillStyle = p.c;
      ctx.fillRect(-p.r/2,-p.r/2,p.r,p.r*0.6);
      ctx.restore();
    });
    frame++;
    if(frame < maxFrames){ requestAnimationFrame(anim); }
    else{ ctx.clearRect(0,0,canvas.width,canvas.height); }
  }
  anim();
}
