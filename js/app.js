(function(){
"use strict";
/* Isi nomor WhatsApp resmi (format 62xxxxxxxxxx) agar tombol pesan aktif. */
const WA_NUMBER="628990934651";
/* URL Web App Apps Script (Google Sheet "MCA Leads & Pesanan"). Kosong = data tidak disimpan. */
const LEADS_URL="https://script.google.com/macros/s/AKfycbx5xXJ_mHK7PMxUuJQUMUnaGGy7Hdy4kGOF53KC7fGGgxkRAFpqhhwYv0yu98bItN-rGw/exec";
const PT=[[170000,90000,40000,25000],[180000,95000,45000,28000],[250000,130000,60000,35000],[220000,115000,50000,30000],[315000,165000,80000,45000],[280000,145000,70000,40000],[345000,175000,90000,50000],[340000,170000,85000,48000],[500000,260000,140000,75000],[600000,310000,165000,90000],[450000,230000,100000,60000]];const RW={"Blend":"Kopi Susu Blend|0,Blend Premium|1,Blend Specialty (Full Arabica)|2,MCA Signature Blend|3","Arabica":"Gayo Natural|4,Flores Bajawa|5,Solok|5,Toraja|5,Mandailing|5,Sidikalang|5,Gayo Wine|6,Cikuray|5,Ciwidey|5,Bali Kintamani|5,Papua|5,Kerinci|5,Puntang Wine|6,Puntang Wash|5,Halu Banana|7,Garut Nanas|5,Jagong Jeget Anaerob|6,Arabica Black Jasmine|8,Arabica Sindoro|5,Arabica Markisa|9","Robusta":"Dampit|0,Temanggung|0,Lampung|0,Toraja|0,Sidikalang|0,Bengkulu|0,Bogor|0","Beans Import":"R. Vietnam|1,Brazil|10,Geisha|10,Ethiopia|10","Liberica & Excelsa":"Liberica Jambi|4,Excelsa Ijen|4,Liberica Bogor|4"};const raw={};for(const c in RW)raw[c]=RW[c].split(',').map(x=>{const[n,t]=x.split('|');return [n,...PT[+t]];});
const FX='https://files.leadconnectorhq.com/file/';
const learn=[{n:"Arabika",g:"◒",d:"Umumnya aromatik dengan rasa yang beragam. Tiap asal punya ceritanya sendiri.",f:"Arabica",img:FX+"6b26cf65b5461a1d58ba8fb5/image-6vdtuujgnpbei6vr.jpeg"},{n:"Robusta",g:"◉",d:"Umumnya lebih strong dan pahit. Cocok buat kamu yang butuh kopi yang nendang.",f:"Robusta",img:FX+"6b26cf870fa10ffa2cd34d95/image-n49hkroj6hfopqvp.jpeg"},{n:"Liberika",g:"◌",d:"Bijinya besar, aromanya khas. Belum banyak yang kenal, makanya seru dicoba.",f:"Liberica & Excelsa",img:FX+"6b26cfab2bf66533594c9b06/image-zzxpegupzee6uobs.jpeg"},{n:"Ekselsa",g:"✦",d:"Karakternya unik dan beda dari yang lain. Buat kamu yang suka eksplor rasa baru.",f:"Liberica & Excelsa",img:FX+"6b26cfcc4654d87179e6f38f/image-oejobpwf516kgoap.jpeg"}];
const sizes=[['100 g',4],['200 g',3],['500 g',2],['1 kg',1]];
const stores=[
 {name:'Toko Kopi Depok',label:'TOKO PUSAT',addr:'Jl. Raya Krukut No. 34B',hrs:'Setiap hari 07.00–22.00 WIB',maps:'Jl. Raya Krukut No. 34B, Depok',desc:'Paling lengkap: Menu Kedai, biji kopi, matcha, alat seduh, sampai mesin kopi. Surganya para home brewer.',has:['Biji Kopi','Alat & Aksesoris','Mesin Kopi']},
 {name:'Jago Rasa Kopi',label:'KEDAI & ALAT SEDUH',addr:'Jl. Cinere Raya No. 28',hrs:'Senin–Sabtu 07.00–22.00, Minggu 07.00–10.00 WIB',maps:'Jl. Cinere Raya No. 28, Cinere, Depok',desc:'Ngopi santai di kedai sambil lengkapi alat seduh buat di rumah.',has:['Alat & Aksesoris']},
 {name:'Pawon Coffee',label:'PERKANTORAN',addr:'Kementerian Kehutanan, Lobi 7',hrs:'Setiap hari 09.00–22.00 WIB',maps:'Gedung Manggala Wanabakti, Jl. Gatot Subroto No. 1, Jakarta Pusat',desc:'Kopi andalan buat nemenin jam kerja. Minum di tempat atau bawa ke meja kerja.',has:[]},
 {name:'MCA TSO',label:'PERKANTORAN',addr:'Telkom Landmark Tower, Lantai 7',hrs:'Setiap hari 09.00–22.00 WIB',maps:'Telkom Landmark Tower, Jl. Gatot Subroto Kav. 52, Jakarta Selatan',desc:'Kopi andalan buat nemenin jam kerja. Minum di tempat atau bawa ke meja kerja.',has:[]}
];
const filters=['Semua','Biji Kopi','Alat & Aksesoris','Mesin Kopi'];
const $=id=>document.getElementById(id);
let cat='Blend',cart=[],selMap={},storeFilter='Semua';
window.MCA={fmt:n=>'Rp '+Number(n).toLocaleString('id-ID'),esc:s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),add:function(it){const old=cart.find(x=>x.key===it.key);if(old){if(old.qty>=(old.mx||999))return false;old.qty++;}else cart.push(it);paintCart();return true;}};
const fmt=n=>'Rp '+Number(n).toLocaleString('id-ID');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SHOPS=[{n:'TikTok Shop',u:'https://vt.tiktok.com/ZS9aHEEnxpfCa-NRF6i/',c:'#FE2C55'},{n:'Tokopedia',u:'https://tk.tokopedia.com/ZSGbsS6sx/',c:'#03AC0E'}];
const shopBtns=()=>SHOPS.map((x,i)=>`<a class="mk" href="${x.u}" target="_blank" rel="noopener" data-shop="${i}"><i style="background:${x.c}"></i>${x.n}</a>`).join('');
function renderShops(){document.querySelectorAll('[data-mkt]').forEach(el=>{el.innerHTML=`<span class="lbl">${esc(el.dataset.mkt)}</span>`+shopBtns();});}
const XPROD=[{t:'Manual Brew & Perlengkapan',g:'Untuk rumah',d:'Dripper, kertas V60, moka pot, kettle, timbangan, sampai gelas saji.',i:'6b26e6262bf665335950098d/image-8avcyn4zhcbqgqtw.jpeg',w:'Alat & Aksesoris',kat:1},{t:'Coffee Machines & Grinders',g:'Rumah & usaha',d:'Mesin espresso dan grinder untuk rumah maupun kedai. Kami bantu pilih yang pas.',i:'6b26e648b5461a1d58be0e19/image-q0iio6slpmuwj6f6.jpeg',w:'Mesin Kopi'},{t:'Drip Bag Simple',g:'Praktis',d:'Sobek, gantung di cangkir, tuang air panas. Pas buat di kantor, traveling, atau jadi hadiah.',i:'6b26e6669e14be218eefa959/image-jk4nf031ywzx98l6.jpeg',w:''}];
const XSERV=[{t:'Jasa Service Mesin',g:'Teknisi',d:'Perawatan rutin, pembersihan, dan perbaikan mesin espresso serta grinder.',f:'Cocok untuk pemilik mesin di rumah maupun kedai. Merek dan tipe mesin cukup ditanyakan ke admin.',i:'6b26e684b5461a1d58be16f5/image-cjlag4lfk9pfgh2j.jpeg',k:'Service Mesin',b:'Minta Service Mesin'},{t:'Training Barista',g:'Kelas praktik',d:'Untuk pemula sampai tim kedai: espresso, steaming susu, latte art, manual brew.',f:'Cocok untuk pemula, barista baru, dan tim kedai.',i:'6b26e6ac9e14be218eefb328/image-gmnxrjbzoysujtx3.jpeg',k:'Training Barista',b:'Daftar Training'},{t:'Konsultasi End-to-End',g:'Buka kedai',d:'Mau buka kedai? Kami dampingi dari konsep, mesin, menu, sampai buka.',f:'Cocok untuk kamu yang mau membuka atau menata kedai.',i:'6b26e6dd4654d87179ea8a13/image-ecs9r6zjmdwfl5ra.jpeg',k:'Konsultasi Bisnis Kopi',b:'Mulai Konsultasi'}];
function xcard(x,act){return `<article class="xc reveal in"><figure><img loading="lazy" alt="${esc(x.t)}" src="${FX+x.i}"></figure><div class="bd"><span class="xtag">${esc(x.g)}</span><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p>${x.f?`<p class="xf">${esc(x.f)}</p>`:''}<div class="xa">${act}</div></div></article>`;}
function renderXP(){
  $('xprod').innerHTML=XPROD.map(x=>xcard(x,(x.kat?`<a class="btn gold" href="#katalog">Lihat katalog</a><button type="button" class="btn ghost" data-where="${esc(x.w)}">Cek di kedai</button>`:(x.w?`<button type="button" class="btn ghost" data-where="${esc(x.w)}">Cek di kedai</button>`:`<button type="button" class="btn ghost" data-inq="Tanya Produk" data-iqm="${esc(x.t)}">Tanya admin</button>`)+`<a class="btn gold" href="${SHOPS[1].u}" target="_blank" rel="noopener" data-shop="1">Beli online</a>`))).join('');
  $('xserv').innerHTML=XSERV.map(x=>xcard(x,`<button type="button" class="btn gold" data-inq="${esc(x.k)}">${esc(x.b)}</button>`)).join('');}
function wireWa(){document.querySelectorAll('[data-wa]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();openIq('Kemitraan B2B','order biji partai besar');});});} wireWa();
var SRC=(function(){var k='mca_src',w=7*864e5,now=Date.now();try{var m=/[?&]src=([a-z0-9_-]{1,20})(&|#|$)/i.exec(location.search);if(m){localStorage.setItem(k,JSON.stringify({s:m[1].toLowerCase(),t:now}));return m[1].toLowerCase();}var o=JSON.parse(localStorage.getItem(k)||'null');if(o&&o.s&&now-o.t<w)return String(o.s);}catch(_){var m2=/[?&]src=([a-z0-9_-]{1,20})(&|#|$)/i.exec(location.search);if(m2)return m2[1].toLowerCase();}return '';})();
function saveLead(type,data){if(SRC){data.catatan=[data.catatan,'Sumber: '+SRC].filter(Boolean).join(' | ');}if(!LEADS_URL)return Promise.resolve(0);try{const b=JSON.stringify(Object.assign({type:type},data));if(window.fetch){return fetch(LEADS_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:b,keepalive:true}).then(function(){return 1;},function(){if(navigator.sendBeacon){try{navigator.sendBeacon(LEADS_URL,new Blob([b],{type:'text/plain'}));}catch(_){}}return 0;});}if(navigator.sendBeacon){navigator.sendBeacon(LEADS_URL,new Blob([b],{type:'text/plain'}));}}catch(_){}return Promise.resolve(0);}
  function openWaAfter(url,p){var w=null;try{w=window.open('','_blank');if(w){w.opener=null;}}catch(_){}var go=function(){try{if(w&&!w.closed){w.location.href=url;}else{location.href=url;}}catch(_){location.href=url;}};Promise.race([p,new Promise(function(r){setTimeout(r,2000);})]).then(go,go);}
  function iqMsg(){return `Halo MCA Coffee! Saya ingin bertanya soal: ${$('iq-k').value}\nNama: ${$('iq-n').value.trim()}\nWhatsApp: ${$('iq-p').value.trim()}${$('iq-b').value.trim()?'\nUsaha: '+$('iq-b').value.trim():''}\n${$('iq-m').value.trim()}`;}
function openIq(k,m){$('iq-k').value=k||'Tanya Produk';$('iq-m').value=m?'Saya tertarik dengan '+m+'.':'';$('iqnote').textContent='';$('iqsend').textContent=WA_NUMBER?'Kirim via WhatsApp':'Kirim Permintaan';$('iqmodal').hidden=false;$('iq-n').focus();}
function renderLearn(){
  $('learn').innerHTML=learn.map(c=>`<article class="learn-card"><div class="media"><img loading="lazy" alt="Biji kopi ${esc(c.n)}" src="${esc(c.img)}" onerror="this.parentNode.classList.add('failed')"><span class="glyph" aria-hidden="true">${c.g}</span></div><div class="body"><h3>${esc(c.n)}</h3><p>${esc(c.d)}</p><a class="link" href="#beans" data-filter="${esc(c.f)}">Lihat Biji ${esc(c.n)} →</a></div></article>`).join('');
}
function renderStores(){
  $('chips').innerHTML=filters.map(f=>`<button type="button" class="chip ${storeFilter===f?'on':''}" data-sf="${esc(f)}" aria-pressed="${storeFilter===f}">${esc(f)}</button>`).join('');
  $('stores').innerHTML=stores.map((s,i)=>{
    const show=storeFilter==='Semua'||s.has.includes(storeFilter);
    return `<article class="store ${show?'':'hide'}"><small>${esc(s.label)}</small><h3>${esc(s.name)}</h3><div class="pills"><span class="hours">${esc(s.hrs)}</span><span class="menu-pill">☕ Menu Kedai · Dine-in &amp; Take Away</span></div><p class="address">${esc(s.addr)}</p><p>${esc(s.desc)}</p><div class="actions"><button type="button" class="btn ghost" data-map="${i}">Lihat Rute</button><button class="btn gold" data-pick="${i}" type="button">Ambil di Sini</button></div></article>`;
  }).join('');
}
function render(){
  if(!raw[cat])cat=Object.keys(raw)[0];
  $('tabs').innerHTML=Object.keys(raw).map(k=>`<button type="button" class="tab ${cat===k?'active':''}" data-cat="${esc(k)}">${esc(k)} (${raw[k].length})</button>`).join('');
  $('count').textContent=`${cat}: ${raw[cat].length} produk`;
  $('products').innerHTML=raw[cat].map(p=>{
    const key=cat+'|'+p[0];
    const sel=typeof selMap[key]==='number'&&sizes[selMap[key]]?selMap[key]:0;
    const size=sizes[sel];
    return `<article class="product"><small class="eyebrow">${esc(cat)}</small><h3>${esc(p[0])}</h3><div class="prices">${sizes.map(([s,k],j)=>`<button type="button" class="size ${sel===j?'active':''}" data-key="${esc(key)}" data-sel="${j}" aria-pressed="${sel===j}">${s}<b>${fmt(p[k])}</b></button>`).join('')}</div><div class="price" aria-live="polite">${fmt(p[size[1]])}</div><p class="note">Ketersediaan: cek ke tim MCA Coffee, ya.</p><button type="button" class="btn" data-add="${esc(key)}" data-name="${esc(p[0])}" data-price="${p[size[1]]}" data-size="${size[0]}">Tambah ke Keranjang</button></article>`;
  }).join('');
}
const GRINDS=['Biji utuh','Espresso','Moka pot','V60 / pour over','Tubruk / French press'];
const co={step:1,mode:'pickup',store:-1,slot:'',courier:'reguler',sd:'admin',region:'',name:'',phone:'',addr:'',area:'',postal:'',note:'',pay:'qris',order:''};
const sum=()=>cart.reduce((a,x)=>a+x.qty*x.price,0);
const eligible=s=>s.has.includes('Biji Kopi');
const SD_CUTOFF='20.00';
const REGIONS=[['Jabodetabek',10000],['Jawa Barat & Banten (luar Jabodetabek)',13000],['Jawa Tengah & DI Yogyakarta',18000],['Jawa Timur',20000],['Bali & Nusa Tenggara',28000],['Sumatera',30000],['Kalimantan',38000],['Sulawesi',42000],['Maluku & Papua',75000]];
const FREE_MIN=0;
const GRAMS={'100 g':100,'200 g':200,'500 g':500,'1 kg':1000};
function sameDayOpen(){const n=wib(),c=SD_CUTOFF.split('.').map(Number);return n.getHours()*60+n.getMinutes()<c[0]*60+c[1];}
function ongkir(){if(co.region===''||!REGIONS[co.region])return null;const r=cart.reduce((a,x)=>a+(x.g||GRAMS[x.size]||250)*x.qty,0)*1.05/1000;const kg=Math.max(1,Math.floor(r)+(r%1>0.3?1:0));const free=FREE_MIN>0&&sum()>=FREE_MIN;return {kg,fee:free?0:kg*REGIONS[co.region][1],free};}
function wib(){const d=new Date();return new Date(d.getTime()+(d.getTimezoneOffset()+420)*60000);}
function slots(){const n=wib(),out=[];let m=n.getHours()*60+n.getMinutes()+60;m=Math.ceil(m/30)*30;
  for(let t=Math.max(m,540);t<=1290&&out.length<4;t+=30)out.push('Hari ini '+String(Math.floor(t/60)).padStart(2,'0')+'.'+String(t%60).padStart(2,'0'));
  ['09.00','11.00','14.00','17.00'].forEach(h=>out.push('Besok '+h));return out;}
function message(){const s=stores[co.store];
  const lines=cart.map(x=>`• ${x.name} — ${x.size}${x.gear?'':' — '+x.grind} — ${x.qty}x = ${fmt(x.qty*x.price)}`);
  const how=co.mode==='pickup'?`Ambil di: ${s?s.name:'-'} (${co.slot||'-'})`:`Kirim ke: ${co.addr}, ${co.area} ${co.postal}\nKurir: ${co.courier==='sameday'?'Sameday GoSend/GrabExpress · '+(co.sd==='admin'?'dipesankan admin':'pembeli pesan kurir sendiri'):'Reguler JNE/SiCepat/J&T · '+(REGIONS[co.region]?REGIONS[co.region][0]:'')+(ongkir()?' · estimasi ongkir '+fmt(ongkir().fee)+' ('+ongkir().kg+' kg)':'')}`;
  return `Halo MCA Coffee! Pesanan ${co.order||'(baru)'}\n${lines.join('\n')}\nSubtotal: ${fmt(sum())}\n${how}\nNama: ${co.name}\nWhatsApp: ${co.phone}\nPembayaran: ${co.pay==='qris'?'QRIS':'Transfer bank'}${co.note?'\nCatatan: '+co.note:''}\nMohon konfirmasi ${co.mode==='delivery'&&!(co.courier==='sameday'&&co.sd==='self')?'ongkir, ':''}ketersediaan, dan instruksi pembayaran. Terima kasih.`;}
function stepper(){[...$('steps').children].forEach((li,i)=>{li.className=i+1<co.step?'on':(i+1===co.step?'now':'');});}
function paintCart(){
  const n=cart.reduce((a,x)=>a+x.qty,0);
  $('nc').textContent=String(n);document.querySelector('.cartbar').classList.toggle('empty',n===0);
  $('bar').textContent=`Keranjang · ${n} item · ${fmt(sum())}`;
  if(!cart.length&&co.step<5)co.step=1;
  stepper();const el=$('co');let h='';
  if(co.step===1){
    h=cart.length?cart.map((x,i)=>`<div class="ci"><div><b>${esc(x.name)}</b><div class="sub">${esc(x.size)} · ${fmt(x.price)}</div>${x.gear?'':`<select data-grind="${i}" aria-label="Gilingan ${esc(x.name)}">${GRINDS.map(g=>`<option${g===x.grind?' selected':''}>${g}</option>`).join('')}</select>`}</div><div style="text-align:right"><b>${fmt(x.price*x.qty)}</b><br><span class="qty"><button type="button" data-q="${i}" data-dq="-1" aria-label="Kurangi">−</button><span>${x.qty}</span><button type="button" data-q="${i}" data-dq="1" aria-label="Tambah">+</button></span><br><button type="button" class="del" data-del="${i}">Hapus</button></div></div>`).join('')
      +`<div class="rv t"><span>Subtotal</span><span>${fmt(sum())}</span></div><p class="note">Pilih gilingan sesuai alat seduhmu. Belum yakin? Pilih "Biji utuh" supaya lebih awet.</p><p class="note">Lebih nyaman checkout di marketplace? ${SHOPS.map((x,i)=>`<a href="${x.u}" target="_blank" rel="noopener" data-shop="${i}" style="color:var(--orange);font-weight:700">${x.n}</a>`).join(' · ')}</p><div class="nav2"><a class="btn ghost lt" href="#beans">+ Tambah biji lain</a><button class="btn gold" type="button" data-go="2">Lanjut ke Pengiriman</button></div>`
      :`<p>Keranjangmu masih kosong. Yuk, pilih biji dulu.</p><a class="btn gold" href="#beans">Pilih Biji Kopi</a>`;
  }else if(co.step===2){
    h=`<div class="seg2" role="tablist"><button type="button" data-mode="pickup" class="${co.mode==='pickup'?'on':''}">🏬 Ambil di Toko</button><button type="button" data-mode="delivery" class="${co.mode==='delivery'?'on':''}">🛵 Kirim ke Alamat</button></div>`;
    if(co.mode==='pickup'){
      const el2=stores.map((s,i)=>eligible(s)?i:-1).filter(i=>i>=0);if(co.store<0&&el2.length===1)co.store=el2[0];
      h+=`<label>Ambil di toko mana?</label><div class="optl">${stores.map((s,i)=>{const ok=eligible(s);return `<button type="button" class="opt2 ${co.store===i?'sel':''}" data-store="${i}" ${ok?'':'disabled'}><span><b>${esc(s.name)}</b><small>${ok?esc(s.addr)+' · Gratis, tanpa ongkir':'Biji kopi belum dijual di kedai ini'}</small></span><span>${co.store===i?'✓':''}</span></button>`;}).join('')}</div><p class="err" id="e-store"></p>
      <label>Jam ambil</label><div class="slots">${slots().map(t=>`<button type="button" class="slot ${co.slot===t?'sel':''}" data-slot="${t}">${t}</button>`).join('')}</div><p class="err" id="e-slot"></p><p class="note">Jam buka tiap kedai ada di bagian Kedai. Pesanan siap paling cepat 1 jam setelah dikonfirmasi.</p>`;
    }else{
      const sdOpen=sameDayOpen();
      h+=`<label>Mau dikirim kapan?</label><div class="optl"><button type="button" class="opt2 ${co.courier==='sameday'?'sel':''}" data-courier="sameday" ${sdOpen?'':'disabled'}><span><b>⚡ Sameday · GoSend / GrabExpress</b><small>${sdOpen?'Sampai hari ini · khusus Jabodetabek · pesan sebelum '+SD_CUTOFF+' WIB':'Sameday hari ini sudah tutup (batas '+SD_CUTOFF+' WIB). Pilih Reguler atau Ambil di Toko.'}</small></span><span>${co.courier==='sameday'?'✓':''}</span></button><button type="button" class="opt2 ${co.courier==='reguler'?'sel':''}" data-courier="reguler"><span><b>📦 Reguler · JNE / SiCepat / J&amp;T</b><small>2–4 hari kerja · seluruh Indonesia · ada estimasi ongkir</small></span><span>${co.courier==='reguler'?'✓':''}</span></button></div>`;
      if(co.courier==='sameday'){
        h+=`<label>Siapa yang pesan kurir?</label><div class="seg2"><button type="button" data-sd="admin" class="${co.sd==='admin'?'on':''}">Pesankan oleh admin</button><button type="button" data-sd="self" class="${co.sd==='self'?'on':''}">Aku pesan sendiri</button></div>`
        +(co.sd==='admin'
          ?`<ol class="how"><li>Kirim pesanan dari halaman ini.</li><li>Admin cek tarif GoSend/Grab ke alamatmu, lalu kirim total + ongkir via WhatsApp.</li><li>Kamu bayar, admin langsung pesankan kurir dan kirim link lacak.</li><li>Kopi sampai di hari yang sama. ☕</li></ol>`
          :`<ol class="how"><li>Kirim pesanan dan bayar seperti biasa (tanpa ongkir).</li><li>Tunggu WhatsApp <b>"Pesanan siap"</b>, sekitar 1 jam setelah dibayar.</li><li>Buka GoSend / GrabExpress, isi titik jemput: <b>Toko Kopi Depok, ${esc(stores[0].addr)}</b> <button type="button" class="del" id="copyorigin">salin alamat</button></li><li>Di catatan kurir tulis nomor pesananmu, barista serahkan paketnya ke kurir.</li></ol>`);
      }
      h+=`<label for="f-addr">Alamat lengkap</label><textarea id="f-addr" data-f="addr" placeholder="Nama jalan, nomor rumah, RT/RW, patokan">${esc(co.addr)}</textarea><p class="err" id="e-addr"></p>
      <div class="f2"><div><label for="f-area">Kecamatan, Kota</label><input id="f-area" data-f="area" value="${esc(co.area)}" placeholder="Cinere, Depok"><p class="err" id="e-area"></p></div><div><label for="f-postal">Kode pos</label><input id="f-postal" data-f="postal" inputmode="numeric" maxlength="5" value="${esc(co.postal)}" placeholder="16514"><p class="err" id="e-postal"></p></div></div>`;
      if(co.courier==='reguler'){
        const e=ongkir();
        h+=`<label for="f-region">Wilayah tujuan</label><select id="f-region" data-region="1"><option value="">Pilih wilayah</option>${REGIONS.map((r,i)=>`<option value="${i}"${String(co.region)===String(i)?' selected':''}>${r[0]}</option>`).join('')}</select><p class="err" id="e-region"></p>
        <div class="est" id="est">${e?`Berat kirim <b>${e.kg} kg</b> · Estimasi ongkir <b>${fmt(e.fee)}</b>${e.free?' <span class="free">Gratis ongkir!</span>':''}<br><small>Estimasi JNE/SiCepat/J&amp;T reguler. Angka final dikonfirmasi admin.</small>`:'Pilih wilayah untuk melihat estimasi ongkir.'}</div>`;
      }
    }
    h+=`<div class="nav2"><button class="btn ghost lt" type="button" data-go="1">← Keranjang</button><button class="btn gold" type="button" data-go="3">Lanjut ke Data &amp; Bayar</button></div>`;
  }else if(co.step===3){
    h=`<div class="f2"><div><label for="f-name">Nama</label><input id="f-name" data-f="name" autocomplete="name" value="${esc(co.name)}" placeholder="Nama kamu"><p class="err" id="e-name"></p></div><div><label for="f-phone">Nomor WhatsApp</label><input id="f-phone" data-f="phone" type="tel" autocomplete="tel" value="${esc(co.phone)}" placeholder="08xxxxxxxxxx"><p class="err" id="e-phone"></p></div></div>
    <label>Metode pembayaran</label><div class="optl"><button type="button" class="opt2 ${co.pay==='qris'?'sel':''}" data-pay="qris"><span><b>QRIS</b><small>Bayar pakai e-wallet atau m-banking apa saja. Kodenya muncul setelah pesanan dibuat.</small></span><span>${co.pay==='qris'?'✓':''}</span></button><button type="button" class="opt2 ${co.pay==='transfer'?'sel':''}" data-pay="transfer"><span><b>Transfer bank</b><small>Nomor rekening dikirim saat konfirmasi</small></span><span>${co.pay==='transfer'?'✓':''}</span></button></div>
    <label for="f-note">Catatan (opsional)</label><textarea id="f-note" data-f="note" placeholder="Contoh: tolong digiling sedikit lebih kasar">${esc(co.note)}</textarea>
    <div class="nav2"><button class="btn ghost lt" type="button" data-go="2">← Pengiriman</button><button class="btn gold" type="button" data-go="4">Cek Pesanan</button></div>`;
  }else if(co.step===4){
    const s=stores[co.store];
    h=cart.map(x=>`<div class="rv"><span>${esc(x.name)} · ${esc(x.size)}${x.gear?'':' · '+esc(x.grind)} × ${x.qty}</span><span>${fmt(x.qty*x.price)}</span></div>`).join('')
    +`<div class="rv t"><span>Subtotal</span><span>${fmt(sum())}</span></div>
    ${(()=>{if(co.mode==='pickup')return '<div class="rv"><span>Ambil di toko</span><span>Gratis</span></div>';if(co.courier==='sameday')return '<div class="rv"><span>Ongkir sameday</span><span>'+(co.sd==='admin'?'Sesuai tarif aplikasi, dikonfirmasi admin':'Kamu bayar langsung di aplikasi kurir')+'</span></div>';const e=ongkir();return e?'<div class="rv"><span>Estimasi ongkir ('+e.kg+' kg)</span><span>'+fmt(e.fee)+'</span></div><div class="rv t"><span>Estimasi total</span><span>'+fmt(sum()+e.fee)+'</span></div>':'';})()}
    <div class="summary" style="white-space:normal"><b>${co.mode==='pickup'?'🏬 Ambil di '+esc(s?s.name:'-'):'🛵 Dikirim · '+(co.courier==='sameday'?'Sameday ('+(co.sd==='admin'?'dipesankan admin':'kurir kamu pesan sendiri')+')':'Reguler · '+(REGIONS[co.region]?REGIONS[co.region][0]:''))}</b><br>${co.mode==='pickup'?esc(co.slot)+' · '+esc(s?s.addr:''):esc(co.addr)+', '+esc(co.area)+' '+esc(co.postal)}<br>${esc(co.name)} · ${esc(co.phone)} · ${co.pay==='qris'?'QRIS':'Transfer bank'}</div>
    <div class="nav2"><button class="btn ghost lt" type="button" data-go="3">← Ubah data</button><button class="btn gold" type="button" id="place">${co.pay==='qris'?'Buat Pesanan &amp; Lihat QRIS':(WA_NUMBER?'Kirim Pesanan via WhatsApp':'Buat Pesanan')}</button></div><p class="note" style="text-align:center">${co.pay==='qris'?'Setelah pesanan dibuat, kode QRIS untuk membayar langsung muncul di halaman ini.':(WA_NUMBER?'WhatsApp akan terbuka untuk mengirim pesananmu ke admin.':'')}</p>`;
  }else{
    h=`<div class="ok"><div style="font-size:40px">✅</div><div class="big">Pesanan dibuat!</div><p>Nomor pesanan <b>${esc(co.order)}</b></p><ul class="tl"><li class="d">Pesanan dibuat</li>${co.mode==='delivery'&&co.courier==='sameday'&&co.sd==='self'?`<li>Admin konfirmasi ketersediaan via WhatsApp</li><li>Kamu bayar lewat ${co.pay==='qris'?'QRIS':'transfer bank'}</li><li>Tunggu WhatsApp "Pesanan siap" (±1 jam)</li><li>Pesan GoSend/Grab dari Toko Kopi Depok, tulis nomor pesanan di catatan kurir</li>`:`<li>Admin konfirmasi ketersediaan${co.mode==='delivery'?' &amp; ongkir':''} via WhatsApp</li><li>Kamu bayar lewat ${co.pay==='qris'?'QRIS':'transfer bank'}</li><li>${co.mode==='pickup'?'Pesanan siap diambil · '+esc(co.slot):(co.courier==='sameday'?'Admin pesankan kurir + kirim link lacak':'Pesanan dikirim + nomor resi')}</li>`}</ul>${orderDetail()}${payBlock()}<div class="nav2" style="justify-content:center"><button class="btn ghost lt" type="button" id="copy">Salin Ringkasan</button><button class="btn gold" type="button" id="again">Belanja Lagi</button></div><p class="note" id="sendnote"></p></div>`;
  }
  el.innerHTML=h;
}
function orderDetail(){
  const s=stores[co.store];const reg=co.mode==='delivery'&&co.courier==='reguler';const og=reg?ongkir():null;const t=sum()+(og?og.fee:0);
  const rows=cart.map(x=>'<div class="rv"><span>'+esc(x.name)+' · '+esc(x.size)+(x.gear?'':' · '+esc(x.grind))+' × '+x.qty+'</span><span>'+fmt(x.qty*x.price)+'</span></div>').join('');
  let fee='';
  if(co.mode==='pickup')fee='<div class="rv"><span>Ambil di toko</span><span>Gratis</span></div>';
  else if(co.courier==='sameday')fee='<div class="rv"><span>Ongkir sameday</span><span>'+(co.sd==='admin'?'Sesuai tarif aplikasi':'Dibayar langsung ke kurir')+'</span></div>';
  else if(og)fee='<div class="rv"><span>Estimasi ongkir ('+og.kg+' kg)</span><span>'+fmt(og.fee)+'</span></div>';
  const where=co.mode==='pickup'?'🏬 Ambil di '+esc(s?s.name:'-')+'<br>'+esc(co.slot)+' · '+esc(s?s.addr:''):'🛵 '+esc(co.addr)+', '+esc(co.area)+' '+esc(co.postal);
  return '<div class="rvbox"><h4>Rincian pesananmu</h4>'+rows+'<div class="rv"><span>Subtotal</span><span>'+fmt(sum())+'</span></div>'+fee
  +'<div class="rv t"><span>'+(reg?'Estimasi total':'Total bayar')+'</span><span>'+fmt(t)+'</span></div>'
  +'<div class="summary" style="white-space:normal">'+where+'<br>'+esc(co.name)+' · '+esc(co.phone)+'</div>'
  +'<p class="note" style="margin:10px 0 8px">Alamat atau data ada yang salah? Ubah dulu <b>sebelum membayar</b>.</p>'
  +'<button class="btn ghost lt" type="button" id="edit">← Ubah alamat / data</button></div>';
}
function payBlock(){
  const reg=co.mode==='delivery'&&co.courier==='reguler';const og=reg?ongkir():null;const t=sum()+(og?og.fee:0);
  const wa=m=>'https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent(m);
  const orderBtn=WA_NUMBER?'<a class="btn gold" target="_blank" rel="noopener" href="'+wa(message())+'">Kirim Pesanan ke Admin via WhatsApp</a>':'';
  if(co.pay!=='qris')return '<div class="qr"><h4>Bayar dengan transfer bank</h4><p class="qrt">Admin akan mengirim nomor rekening lewat WhatsApp. Kalau WhatsApp belum terbuka, ketuk tombol di bawah.</p>'+orderBtn+'</div>';
  const msg='Halo MCA Coffee! Saya sudah bayar pesanan '+co.order+' via QRIS.\nJumlah: '+fmt(t)+'\nNama: '+co.name+'\n'+cart.map(x=>'• '+x.name+' — '+x.size+' x'+x.qty).join('\n')+'\nBukti bayar saya lampirkan di chat ini. Terima kasih.';
  const proofBtn=WA_NUMBER?'<a class="btn gold" target="_blank" rel="noopener" href="'+wa(msg)+'">Kirim Bukti Bayar via WhatsApp</a>':'';
  return '<div class="qr"><h4>Bayar dengan QRIS</h4><p class="qrt">'+(reg?'Estimasi total <b>'+fmt(t)+'</b><br><small>Ongkir final dikonfirmasi admin lewat WhatsApp. Bayar setelah ada jumlah akhir.</small>':'Jumlah yang dibayar <b>'+fmt(t)+'</b>')+'</p>'
  +'<a class="qrimg" href="images/qris-mca.jpg" target="_blank" rel="noopener"><img src="images/qris-mca.jpg" alt="QRIS MCA COFFEE" width="908" height="1280" loading="lazy"></a><small class="qrh">Ketuk gambar untuk memperbesar</small>'
  +'<ol class="qrs"><li>Buka e-wallet atau m-banking, lalu scan QRIS di atas.</li><li>Pastikan nama merchant <b>MCA COFFEE</b>.</li><li>Ketik jumlah bayar sesuai total, karena kode QRIS ini belum mengisi nominal otomatis.</li><li>Kirim bukti bayar ke admin lewat WhatsApp, sertakan nomor pesanan <b>'+esc(co.order)+'</b>.</li></ol>'
  +'<p class="qrw"><b>Penting:</b> setelah bayar, <b>screenshot bukti pembayaran QRIS</b> kamu, lalu lampirkan di chat WhatsApp admin. Admin akan mencocokkan pembayaranmu dengan bukti tersebut.'+(reg?'<br>Pesanan kirim: chat admin dulu lewat tombol di bawah, bayar setelah admin mengirim jumlah akhir, lalu kirim buktinya di chat yang sama.':'')+'</p>'+'<div class="qrb">'+(reg?orderBtn:proofBtn)+'</div></div>';}
function check(step){const e={};
  if(step===2){if(co.mode==='pickup'){if(co.store<0)e.store='Pilih toko pengambilan dulu.';if(!co.slot)e.slot='Pilih jam ambil.';}
    else{if(co.addr.trim().length<10)e.addr='Tulis alamat lengkap (min. 10 karakter).';if(co.area.trim().length<3)e.area='Isi kecamatan dan kota.';if(!/^\d{5}$/.test(co.postal.trim()))e.postal='Kode pos 5 angka.';if(co.courier==='reguler'&&co.region==='')e.region='Pilih wilayah tujuan.';if(co.courier==='sameday'&&!sameDayOpen())e.region='Sameday hari ini sudah tutup.';}}
  if(step===3){if(co.name.trim().length<2)e.name='Isi nama kamu.';if(!/^(\+?62|0)8\d{7,12}$/.test(co.phone.replace(/[\s-]/g,'')))e.phone='Contoh: 081234567890';}
  Object.keys(e).forEach(k=>{const n=$('e-'+k);if(n)n.textContent=e[k];});return !Object.keys(e).length;}
function go(n){if(n>co.step&&!check(co.step))return;co.step=n;paintCart();const k=$('keranjang');if(k&&k.scrollIntoView)k.scrollIntoView({behavior:'smooth',block:'start'});}
function setPick(i){if(stores[i]&&eligible(stores[i])){co.mode='pickup';co.store=i;}else if(stores[i]){co.mode='pickup';}
  if(cart.length&&co.step!==2)co.step=2;paintCart();}
function openMap(i){const st=stores[i];if(!st)return;const q=encodeURIComponent(st.maps);
  $('mapname').textContent=st.name;$('mapaddr').textContent=st.addr+' · '+st.hrs;
  $('mapframe').src='https://maps.google.com/maps?q='+q+'&z=16&output=embed';
  $('maplink').href='https://www.google.com/maps/search/?api=1&query='+q;$('mapnote').textContent='';
  $('mapcopy').dataset.addr=st.name+', '+st.maps;$('maplink').hidden=(window.origin==='null');$('mapmodal').hidden=false;$('mapclose').focus();}
function closeMap(){$('mapmodal').hidden=true;$('mapframe').src='about:blank';}
try{const sy=document.getElementById('mca');if(sy){const l=document.createElement('link');l.rel='icon';l.href=URL.createObjectURL(new Blob(['<svg xmlns="http://www.w3.org/2000/svg" viewBox="150 150 675 675">'+sy.innerHTML+'</svg>'],{type:'image/svg+xml'}));document.head.appendChild(l);}}catch(_){}
try{renderShops();renderXP();renderLearn();renderStores();render();paintCart();}catch(err){console.error('MCA render error:',err);}
const nav=$('nav');const onScroll=()=>{if(nav)nav.classList.toggle('solid',window.scrollY>40);};window.addEventListener('scroll',onScroll,{passive:true});onScroll();
try{if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));}else{document.querySelectorAll('.reveal').forEach(el=>el.classList.add('in'));}}catch(e){document.querySelectorAll('.reveal').forEach(el=>el.classList.add('in'));}
document.addEventListener('click',e=>{
  const t=e.target&&e.target.closest?e.target.closest('button,a'):null;
  if(!t)return;
  const d=t.dataset||{};
  try{
    if(d.shop!==undefined&&window.origin==='null'){e.preventDefault();const x=SHOPS[Number(d.shop)];$('lkname').textContent=x.n;$('lkurl').value=x.u;$('lknote').textContent='';$('lkmodal').hidden=false;$('lkcopy').focus();return;}
    if(t.id==='lkclose'){$('lkmodal').hidden=true;}
    if(t.id==='lkcopy'){const u=$('lkurl').value;const ok=()=>{$('lknote').textContent='Link tersalin.';};const fb=()=>{$('lkurl').select();$('lknote').textContent='Link sudah ditandai, tekan Ctrl+C / tahan untuk menyalin.';};try{navigator.clipboard.writeText(u).then(ok,fb);}catch(_){fb();}}
    if(d.sf){storeFilter=d.sf;renderStores();}
    if(d.where!==undefined){storeFilter=d.where;renderStores();const k=$('toko');if(k&&k.scrollIntoView)k.scrollIntoView({behavior:'smooth'});}
    if(d.inq){openIq(d.inq,d.iqm);}
    if(t.id==='iqclose'){$('iqmodal').hidden=true;}
    if(t.id==='iqsend'){let ok=true;$('iqe-n').textContent='';$('iqe-p').textContent='';if($('iq-n').value.trim().length<2){$('iqe-n').textContent='Isi nama kamu.';ok=false;}if(!/^(\+?62|0)8\d{7,12}$/.test($('iq-p').value.replace(/[\s-]/g,''))){$('iqe-p').textContent='Contoh: 081234567890';ok=false;}
      if(ok){const pl=saveLead('lead',{kebutuhan:$('iq-k').value,nama:$('iq-n').value.trim(),wa:$('iq-p').value.trim(),usaha:$('iq-b').value.trim(),catatan:$('iq-m').value.trim()});if(WA_NUMBER){openWaAfter('https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent(iqMsg()),pl);}$('iqnote').textContent=WA_NUMBER?'Terima kasih! Membuka WhatsApp untuk lanjut ngobrol dengan tim MCA.':'Permintaan tercatat (mode prototype). Admin akan menghubungimu begitu WhatsApp resmi aktif.';}}
    if(d.go){go(Number(d.go));}
    if(d.q!==undefined){const it=cart[Number(d.q)];if(it){it.qty=Math.min(it.mx||999,Math.max(1,it.qty+Number(d.dq)));paintCart();}}
    if(d.mode){co.mode=d.mode;paintCart();}
    if(d.store!==undefined&&!t.disabled){co.store=Number(d.store);paintCart();}
    if(d.slot){co.slot=d.slot;paintCart();}
    if(d.courier&&!t.disabled){co.courier=d.courier;paintCart();}
    if(d.sd){co.sd=d.sd;paintCart();}
    if(t.id==='copyorigin'){const a='Toko Kopi Depok, '+stores[0].maps;try{navigator.clipboard.writeText(a).then(()=>{t.textContent='tersalin ✓';},()=>{t.textContent=a;});}catch(_){t.textContent=a;}}
    if(d.pay){co.pay=d.pay;paintCart();}
    if(t.id==='edit'){co.rev=true;co.step=2;paintCart();const c=$('keranjang');if(c&&c.scrollIntoView)c.scrollIntoView({behavior:'smooth'});}
    if(t.id==='place'){const n=wib();const isRev=!!(co.rev&&co.order);if(!isRev)co.order='MCA-'+String(n.getFullYear()).slice(2)+String(n.getMonth()+1).padStart(2,'0')+String(n.getDate()).padStart(2,'0')+'-'+String(Math.floor(1000+Math.random()*9000));co.rev=false;
      const sa=stores[co.store];const og=(co.mode==='delivery'&&co.courier==='reguler')?ongkir():null;const plo=saveLead('order',{order:co.order,nama:co.name,wa:co.phone,alamat:co.mode==='pickup'?'Ambil di '+(sa?sa.name:'-')+' ('+(co.slot||'-')+')':co.addr+', '+co.area+' '+co.postal,kirim:co.mode==='pickup'?'Ambil di kedai':(co.courier==='sameday'?'Sameday':'Reguler')+(REGIONS[co.region]?' · '+REGIONS[co.region][0]:''),ongkir:og?og.fee:0,item:cart.map(function(x){return x.name+' — '+x.size+(x.gear?'':' — '+x.grind)+' x'+x.qty;}).join('\n'),total:sum()+(og?og.fee:0),catatan:[isRev?'REVISI: pakai data ini, abaikan baris sebelumnya dengan nomor sama':'',co.note||'','Bayar: '+(co.pay==='qris'?'QRIS':'Transfer')].filter(Boolean).join(' | ')});
      if(WA_NUMBER&&co.pay!=='qris'){openWaAfter('https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent(message()),plo);}co.step=5;paintCart();}
    if(t.id==='copy'){const txt=message();const done=()=>{$('sendnote').textContent='Ringkasan tersalin.';};try{navigator.clipboard.writeText(txt).then(done,done);}catch(_){done();}}
    if(t.id==='again'){cart.length=0;Object.assign(co,{step:1,store:-1,slot:'',order:'',rev:false});paintCart();const b=$('beans');if(b&&b.scrollIntoView)b.scrollIntoView({behavior:'smooth'});}
    if(d.map!==undefined){openMap(Number(d.map));}
    if(t.id==='mapclose'){closeMap();}
    if(t.id==='mapcopy'){const a=t.dataset.addr||'';const ok=()=>{$('mapnote').textContent='Alamat tersalin. Tempel di aplikasi peta favoritmu.';};try{navigator.clipboard.writeText(a).then(ok,()=>{$('mapnote').textContent=a;});}catch(_){$('mapnote').textContent=a;}}
    if(d.cat&&raw[d.cat]){cat=d.cat;render();}
    if(d.sel&&d.key){selMap[d.key]=Number(d.sel);render();}
    if(d.add){
      const old=cart.find(x=>x.key===d.add&&x.size===d.size);
      if(old)old.qty++;else cart.push({key:d.add,name:d.name,size:d.size,price:Number(d.price),qty:1,grind:'Biji utuh'});
      paintCart();
    }
    if(d.del!==undefined){const i=Number(d.del);if(!Number.isNaN(i)){cart.splice(i,1);paintCart();}}
    if(d.pick!==undefined){setPick(Number(d.pick));const k=$('keranjang');if(k&&k.scrollIntoView)k.scrollIntoView({behavior:'smooth'});}
    if(d.filter&&raw[d.filter]){cat=d.filter;render();}
  }catch(err){console.error('MCA click error:',err);}
});
document.addEventListener('input',e=>{const f=e.target&&e.target.dataset&&e.target.dataset.f;if(f&&f in co){co[f]=e.target.value;const n=$('e-'+f);if(n)n.textContent='';}});
document.addEventListener('change',e=>{if(e.target&&e.target.dataset&&e.target.dataset.region){co.region=e.target.value===''?'':Number(e.target.value);const n=$('e-region');if(n)n.textContent='';const sc=window.scrollY;paintCart();window.scrollTo(0,sc);return;}const g=e.target&&e.target.dataset&&e.target.dataset.grind;if(g!==undefined&&cart[Number(g)])cart[Number(g)].grind=e.target.value;});
$('iqmodal').addEventListener('click',e=>{if(e.target.id==='iqmodal')$('iqmodal').hidden=true;});
$('lkmodal').addEventListener('click',e=>{if(e.target.id==='lkmodal')$('lkmodal').hidden=true;});
$('mapmodal').addEventListener('click',e=>{if(e.target.id==='mapmodal')closeMap();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('mapmodal').hidden)closeMap();$('lkmodal').hidden=true;$('iqmodal').hidden=true;}});
})();

(function(){const RT={belanja:'shop',layanan:'serv'},HS={shop:'belanja',serv:'layanan'};
function setView(v,q){const b=document.body;if(b.dataset.view!==v){b.dataset.view=v;try{history.replaceState(null,'','#/'+(HS[v]||''))}catch(e){}}document.querySelectorAll('[data-nv]').forEach(a=>a.classList.toggle('on',a.dataset.nv===v));if(!q)scrollTo(0,0);}
const sv=Element.prototype.scrollIntoView;Element.prototype.scrollIntoView=function(o){const w=this.closest('[data-v]');if(w)setView(w.dataset.v,1);sv.call(this,o);};
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;const h=a.getAttribute('href');if(h.slice(0,2)==='#/'){e.preventDefault();setView(RT[h.slice(2)]||'home');return;}const el=h.length>1&&document.getElementById(h.slice(1));if(el){e.preventDefault();el.scrollIntoView({behavior:'smooth',block:'start'});}});
function fromHash(){let h='';try{h=location.hash}catch(e){}const v=h.slice(0,2)==='#/'?(RT[h.slice(2)]||'home'):'home';setView(v,1);}
addEventListener('hashchange',fromHash);fromHash();})();
