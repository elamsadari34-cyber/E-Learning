'use strict';
/* ====== DATA ====== */
const KOMP=[
{id:'motherboard',n:'Motherboard',i:'🧩',d:'Papan sirkuit utama tempat CPU, RAM, dan komponen lain dipasang.',f:['Menghubungkan semua komponen agar bisa saling berkomunikasi','Mendistribusikan listrik dari PSU ke komponen lain','Menyediakan slot dan port untuk CPU, RAM, penyimpanan, dan perangkat tambahan']},
{id:'cpu',n:'CPU',i:'🧠',d:'Central Processing Unit, otak komputer yang memproses instruksi.',f:['Menjalankan instruksi dari program','Melakukan perhitungan dan pengambilan keputusan','Mengatur kerja komponen lain']},
{id:'ram',n:'RAM',i:'💾',d:'Random Access Memory, memori sementara untuk data yang sedang dipakai.',f:['Menyimpan data dan program yang sedang berjalan','Membuat CPU mengakses data dengan cepat','Isinya hilang saat komputer dimatikan']},
{id:'storage',n:'SSD/HDD',i:'💽',d:'Penyimpan data permanen. HDD memakai piringan magnetik yang berputar, SSD memakai chip memori flash.',f:['Menyimpan sistem operasi, aplikasi, dan file','HDD: kapasitas besar dan murah, tetapi lebih lambat','SSD: jauh lebih cepat dan tahan guncangan karena tanpa bagian bergerak']},
{id:'psu',n:'PSU',i:'🔌',d:'Power Supply Unit, komponen yang memasok listrik ke seluruh bagian komputer.',f:['Mengubah listrik AC dari stopkontak menjadi DC','Membagikan daya ke motherboard dan komponen lain','Menjaga tegangan listrik tetap stabil']}];
const LAT=[
{t:'Komputerku butuh 3 menit untuk menyala!',o:['SSD','VGA','Casing'],k:0},
{t:'Aku buka banyak aplikasi, lalu komputerku macet.',o:['Casing','RAM','PSU'],k:1}];
const EV=[
{t:'Komponen yang menjadi papan sirkuit utama, tempat CPU, RAM, dan komponen lain terpasang dan saling terhubung, adalah...',o:['PSU','SSD','Motherboard','VGA'],k:2},
{t:'Komponen yang disebut otak komputer karena memproses instruksi adalah...',o:['RAM','Motherboard','SSD','CPU'],k:3},
{t:'Komponen yang mengubah listrik AC dari stopkontak menjadi DC untuk komponen komputer adalah...',o:['SSD','PSU','CPU','RAM'],k:1},
{t:'Penyimpan data permanen yang memakai chip memori flash tanpa bagian bergerak adalah...',o:['HDD','RAM','SSD','Motherboard'],k:2},
{t:'Memori sementara yang menyimpan program yang sedang dipakai dan isinya hilang saat komputer mati adalah...',o:['RAM','SSD','PSU','CPU'],k:0}];

/* ====== STATE (disimpan di localStorage) ====== */
const KEY='misi-teknisi-v1', KEYP='misi-teknisi-papan';
const AWAL={nama:'',xp:0,buka:[],pem:null,lat:[],n:0,benar:0,rec:false,refleksi:'',riwayat:[]};
function muat(k,def){try{return JSON.parse(localStorage.getItem(k))||def}catch(e){return def}}
function simpan(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
let S=Object.assign({},AWAL,muat(KEY,{}));
const save=()=>simpan(KEY,S);
let view='start',arg=null,umpan=null;

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ubahXP=p=>{S.xp=Math.max(0,S.xp+p);save()};
const badge=b=>b>=4?{n:'Master Teknisi',i:'🥇'}:b===3?{n:'Teknisi Handal',i:'🥈'}:{n:'Teknisi Pemula',i:'🥉'};
const HUR='ABCD';
function toast(m){const t=document.getElementById('toast');t.textContent=m;t.hidden=false;clearTimeout(toast.h);toast.h=setTimeout(()=>t.hidden=true,3500)}

/* ====== POTONGAN TAMPILAN ====== */
const SVG='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const arrow=(go,dir='')=>`<button class="panah ${dir}" data-go="${go}" aria-label="${dir?'Kembali':'Lanjut'}">${SVG}</button>`;
const act=(a,txt,k='')=>`<button class="tombol ${k}" data-act="${a}">${txt}</button>`;
const slide=(j,body,lab,next='',back='',cls='')=>`<section class="slide ${cls}"><h1 class="judul" tabindex="-1">${j}</h1><div class="garis"></div><div class="isi">${body}</div><div class="foot"><div class="kf">${back?arrow(back,'kiri'):''}<span class="lab">${lab}</span></div>${next?arrow(next):''}</div></section>`;
const gbr=k=>`<img src="img/${k.id}.png" alt="${k.n}" onerror="this.outerHTML='<div class=&quot;ikon b&quot; aria-hidden=&quot;true&quot;>${k.i}</div>'">`;
const pilihan=(name,o,sel=-1,off=false)=>`<div class="pg">${o.map((t,i)=>`<label class="pil"><input type="radio" name="${name}" value="${i}" required ${off?'disabled':''} ${sel===i?'checked':''}><span><b>${HUR[i]}.</b> ${esc(t)}</span></label>`).join('')}</div>`;

/* ====== HALAMAN (Adegan 1-8) ====== */
const V={
start:()=>`<section class="slide gelap hero"><div>
<p class="hk">MENGENAL KOMPONEN</p><h1 class="hb judul" tabindex="-1" style="text-align:left">KOMPUTER</h1>
<p>Jadi teknisi komputer, bantu para klien, dan kumpulkan badge.</p>
${S.nama?`<p>Selamat datang kembali, <b>${esc(S.nama)}</b>.</p>${act('petunjuk','START')}`:
`<form class="form" data-form="nama"><label>Nama kamu<input type="text" name="nama" maxlength="40" required autocomplete="off"></label><button class="tombol">START</button></form>`}
<p class="kecil">01 Pembukaan</p></div>
<svg viewBox="0 0 240 180" role="img" aria-label="Ilustrasi laptop"><rect x="40" y="20" width="160" height="104" rx="8" fill="#4a5a9e"/><rect x="50" y="30" width="140" height="84" rx="4" fill="#f0f0f0"/><rect x="62" y="42" width="48" height="8" fill="#26325a"/><rect x="62" y="56" width="70" height="8" fill="#aab8ff"/><rect x="140" y="42" width="38" height="30" fill="#f5a94a"/><path d="M20 130h200l-18 30H38z" fill="#6676bd"/></svg></section>`,

petunjuk:()=>slide('Petunjuk permainan',`<ol class="aturan">
<li>Kumpulkan XP dengan membuka materi dan menjawab soal. Jawaban benar +10 XP, jawaban salah -10 XP.</li>
<li>Kamu boleh mencoba lagi lewat tombol TRY AGAIN di akhir permainan.</li>
<li>Ada empat tahap: Pemantik, Materi, Latihan, dan Evaluasi.</li>
<li>Skor akhir menentukan badge yang kamu dapat.</li></ol>
<div class="bdg"><div><span>🥉</span><b>Teknisi Pemula</b><small>0-2 benar (skor di bawah 60)</small></div><div><span>🥈</span><b>Teknisi Handal</b><small>3 benar (skor 60-79)</small></div><div><span>🥇</span><b>Master Teknisi</b><small>4-5 benar (skor 80-100)</small></div></div>`,'01 Pembukaan','tujuan','','gelap'),

tujuan:()=>slide('Tujuan & manfaat',`<div class="dua"><div><h2>Tujuan</h2><ol>
<li>Menyebutkan komponen komputer: motherboard, CPU, RAM, HDD/SSD, dan PSU.</li><li>Menjelaskan fungsi setiap komponen internal komputer.</li><li>Membedakan HDD dan SSD berdasarkan cara kerja dan kecepatannya.</li><li>Memilih komponen yang tepat untuk menyelesaikan masalah atau kebutuhan pengguna.</li></ol></div>
<div><h2>Manfaat</h2><h3>Bagi siswa</h3><p>Kamu jadi lebih paham perangkat yang dipakai setiap hari dan fungsi tiap komponennya.</p><h3>Bagi proses belajar</h3><p>Karena berbentuk game dengan tahapan, poin, dan predikat, kamu lebih termotivasi menyelesaikan materi.</p></div></div>`,'02 Orientasi','pem1','petunjuk'),

pem1:()=>slide('Dengarkan klien',`<div class="klien"><div class="ikon b" aria-hidden="true">😵‍💫</div><blockquote class="bubble">“Halo, Teknisi! Laptopku lambat banget. Menyala saja butuh 3 menit, dan kalau aku buka banyak aplikasi sekaligus, langsung macet. Menurutmu, komponen apa yang perlu diganti?”</blockquote></div>`,'03 Pemantik','pem2'),

pem2:()=>slide('Menurutmu, apa penyebabnya?',`<form class="soal" data-form="pem"><p>Komponen apa yang paling mungkin jadi penyebab laptop klien lambat?</p>${pilihan('p',['Penyimpanan (SSD)','Memori (RAM)'])}<button class="tombol">SUBMIT</button></form>`,'03 Pemantik'),

pem3:()=>slide('Dua kemungkinan',`<p>Kamu memilih <b>${HUR[S.pem]}</b>. Kedua pilihan punya alasannya:</p><div class="dua">
<div class="pj ${S.pem===0?'pilih':''}"><h3>A. Penyimpanan (SSD)</h3><p>Sistem operasi dan aplikasi dibaca dari penyimpanan. Penyimpanan yang lambat membuat komputer lama menyala.</p></div>
<div class="pj ${S.pem===1?'pilih':''}"><h3>B. Memori (RAM)</h3><p>RAM menampung program yang sedang berjalan. RAM yang kecil membuat komputer macet saat banyak aplikasi dibuka.</p></div></div><p class="ajak">Yuk, kita cari tahu!</p>`,'03 Pemantik','materi'),

materi:()=>slide('Kenali komponen komputer',`<div class="grid5">${KOMP.map(k=>`<article class="kartu">${gbr(k).replace('ikon b','ikon').replace('class=&quot;ikon b&quot;','class=&quot;ikon&quot;')}<h2>${k.n}</h2>${act('komp:'+k.id,'Buka materi','k').replace('data-act','data-go')}${S.buka.includes(k.id)?'<span class="cek" title="Sudah dibuka">✔</span>':''}</article>`).join('')}</div>
<p class="kecil tengah">${S.buka.length} dari ${KOMP.length} kartu sudah dibuka. Tiap kartu baru memberi +5 XP.</p>`,'04 Penyajian Materi','latihan'),

komp:id=>{const k=KOMP.find(x=>x.id===id);return slide(k.n,`<div class="komp"><div>${gbr(k)}</div><div><h2>Pengertian</h2><p>${k.d}</p><h2>Fungsi</h2><ol>${k.f.map(f=>`<li>${f}</li>`).join('')}</ol></div></div>`,'04 Penyajian Materi','','materi')},

latihan:()=>{const semua=S.lat.length>=LAT.length;return slide('Pilih komponen yang tepat',`<p class="tengah">Dua klien butuh bantuanmu! Pilih komponen yang paling tepat untuk setiap keluhan.</p><div class="dua">${LAT.map((q,i)=>{const ok=S.lat.includes(i);return `<form class="ks" data-form="lat" data-i="${i}"><h2>Keluhan ${i+1}</h2><blockquote class="bubble">“${esc(q.t)}”</blockquote>${pilihan('j'+i,q.o,ok?q.k:-1,ok)}${ok?'<p class="ok">Selesai ✔</p>':'<button class="tombol k">SUBMIT</button>'}</form>`}).join('')}</div>${semua?'':'<p class="kecil tengah">Selesaikan kedua keluhan untuk lanjut ke evaluasi.</p>'}`,'05 Aktivitas Belajar',semua?'act:mulaiEval':'','materi')},

eval:()=>{const q=EV[S.n];return slide('Evaluasi akhir',`<form class="soal" data-form="ev"><p class="kecil">Soal ${S.n+1} dari ${EV.length}</p><p class="ts">${esc(q.t)}</p>${pilihan('j',q.o)}<button class="tombol">SUBMIT</button></form>`,'06 Evaluasi')},

umpan:()=>{const b=umpan.benar;return `<section class="slide umpan ${b?'benar':'salah'}" role="status">${b?'<div class="kf2" aria-hidden="true">'+Array.from({length:16},(_,i)=>`<i style="left:${4+i*6}%;animation-delay:${(i%5)*.15}s"></i>`).join('')+'</div>':''}
<h1 class="uj judul" tabindex="-1">${b?'BENAR':'SALAH'}</h1><div class="ui" aria-hidden="true">${b?'✔':'✖'}</div><p class="up">${b?'+10':'-10'} Points</p>${umpan.info?`<p><b>${esc(umpan.info)}</b></p>`:''}
<div class="foot"><span class="lab">07 Umpan Balik</span>${arrow(umpan.lanjut)}</div></section>`},

hasil:()=>{const tot=EV.length,sk=Math.round(S.benar/tot*100),b=badge(S.benar);
if(!S.rec){S.rec=true;S.riwayat.unshift({tgl:new Date().toLocaleString('id-ID'),skor:sk,badge:b.n});S.riwayat=S.riwayat.slice(0,10);save();
 const p=muat(KEYP,[]),x=p.find(r=>r.nama===S.nama);if(x){x.xp=S.xp;x.badge=b.n}else p.push({nama:S.nama,xp:S.xp,badge:b.n});simpan(KEYP,p)}
return slide('Refleksi & penutup',`<div class="dua"><div><h2>Misi selesai! 🎉</h2><p class="bb"><span>${b.i}</span> ${b.n}</p><p>Jawaban benar: <b>${S.benar}</b> dari ${tot} &nbsp;|&nbsp; Skor: <b>${sk}</b></p><p class="kecil">${S.benar>=3?'Tujuan pembelajaran tercapai.':'Ulangi materi dan coba lagi untuk naik badge.'}</p></div>
<div class="rk"><h3>Rangkuman komponen</h3><ul><li>Motherboard: papan utama</li><li>RAM: memori sementara</li><li>CPU: otak komputer</li><li>SSD/HDD: penyimpanan data</li><li>PSU: ubah listrik AC ke DC</li></ul></div></div>
<form data-form="ref" style="margin-top:16px;display:grid;gap:8px;justify-items:start"><label for="ref"><b>Komponen mana yang paling kamu pahami hari ini, dan mengapa?</b></label><textarea id="ref" rows="3" maxlength="1000">${esc(S.refleksi)}</textarea><button class="tombol k">Simpan refleksi</button></form>
<div class="aksi">${act('ulang','TRY AGAIN')}${act('papan','FINISH')}</div>`,'08 Penutup')},

papan:()=>{const p=muat(KEYP,[]).sort((a,b)=>b.xp-a.xp).slice(0,10);
return slide('Papan skor',`<div class="dua"><div><h2>Peringkat XP di perangkat ini</h2><table class="tabel"><thead><tr><th>#</th><th>Nama</th><th>XP</th><th>Badge</th></tr></thead><tbody>${p.map((r,i)=>`<tr class="${r.nama===S.nama?'saya':''}"><td>${i+1}</td><td>${esc(r.nama)}</td><td>${r.xp}</td><td>${esc(r.badge)}</td></tr>`).join('')||'<tr><td colspan="4">Belum ada data.</td></tr>'}</tbody></table></div>
<div><h2>Riwayat evaluasi kamu</h2>${S.riwayat.length?`<table class="tabel"><thead><tr><th>Waktu</th><th>Skor</th><th>Badge</th></tr></thead><tbody>${S.riwayat.map(r=>`<tr><td>${esc(r.tgl)}</td><td>${r.skor}</td><td>${esc(r.badge)}</td></tr>`).join('')}</tbody></table>`:'<p>Belum ada. Selesaikan evaluasi untuk mendapat badge pertamamu.</p>'}
<div class="aksi">${act('ulang','Main lagi','k')}${act('hapus','Hapus data saya','k')}</div></div></div>`,'Papan skor')}
};

/* ====== RENDER & NAVIGASI ====== */
function go(v,a){
  if(v==='komp'&&!S.buka.includes(a)){S.buka.push(a);ubahXP(5);toast('+5 XP untuk membuka materi '+KOMP.find(k=>k.id===a).n)}
  view=v;arg=a;render();
}
function render(){
  document.getElementById('app').innerHTML=V[view](arg);
  document.getElementById('nav').innerHTML=S.nama?`<span>Halo, ${esc(S.nama)}</span><span class="xp">${S.xp} XP</span><button class="lnk" data-go="papan">Papan skor</button>`:'';
  window.scrollTo(0,0);const h=document.querySelector('.judul');if(h)h.focus({preventScroll:true});
}
function jawab(q,i,formKind){
  const benar=i===q.k;ubahXP(benar?10:-10);return benar;
}
const AKSI={
  petunjuk:()=>go('petunjuk'),
  mulaiEval:()=>{S.n=0;S.benar=0;S.rec=false;save();go('eval')},
  ulang:()=>{S.n=0;S.benar=0;S.rec=false;save();go('start')},
  papan:()=>go('papan'),
  hapus:()=>{if(confirm('Hapus semua data progres di perangkat ini?')){localStorage.removeItem(KEY);localStorage.removeItem(KEYP);S=Object.assign({},AWAL);save();go('start')}}
};
document.addEventListener('click',e=>{
  const g=e.target.closest('[data-go]');if(g){const [v,a]=g.dataset.go.split(':');
    if(v==='act'){AKSI[a]()}else go(v,a);return}
  const a=e.target.closest('[data-act]');if(a)AKSI[a.dataset.act]();
});
document.addEventListener('submit',e=>{
  e.preventDefault();const f=e.target,k=f.dataset.form;const pilih=f.querySelector('input[type=radio]:checked');
  if(k==='nama'){S.nama=f.nama.value.trim().slice(0,40);if(!S.nama)return;save();go('petunjuk')}
  else if(k==='pem'&&pilih){S.pem=+pilih.value;save();go('pem3')}
  else if(k==='lat'&&pilih){const i=+f.dataset.i,b=+pilih.value===LAT[i].k;
    if(b){if(!S.lat.includes(i)){S.lat.push(i);ubahXP(10)}}else ubahXP(-10);
    umpan={benar:b,lanjut:'latihan',info:''};go('umpan')}
  else if(k==='ev'&&pilih){const q=EV[S.n],b=+pilih.value===q.k;ubahXP(b?10:-10);S.n++;if(b)S.benar++;save();
    umpan={benar:b,lanjut:S.n>=EV.length?'hasil':'eval',info:b?'':`Jawaban yang benar: ${HUR[q.k]}. ${q.o[q.k]}. Buka lagi materinya untuk mengulang.`};go('umpan')}
  else if(k==='ref'){S.refleksi=f.querySelector('textarea').value.slice(0,1000);save();toast('Refleksi tersimpan.')}
});
render();

/* ====== EFEK INTERAKSI VISUAL ====== */
document.addEventListener('pointerdown',e=>{
  const tombol=e.target.closest('.tombol,.panah,.lnk');
  if(!tombol || tombol.disabled) return;

  const rect=tombol.getBoundingClientRect();
  const ripple=document.createElement('span');

  ripple.className='ripple-effect';
  ripple.style.left=(e.clientX-rect.left)+'px';
  ripple.style.top=(e.clientY-rect.top)+'px';

  tombol.appendChild(ripple);

  ripple.addEventListener('animationend',()=>ripple.remove(),{once:true});
});

