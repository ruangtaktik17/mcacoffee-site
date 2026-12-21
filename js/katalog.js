(function(){
"use strict";
var K=window.MCA_KAT,M=window.MCA;
if(!K||!M)return;
var $=function(i){return document.getElementById(i);};
var fmt=M.fmt,esc=M.esc;
var IC=['📄','☕','🫙','🫖','♨️','🥛','🛠️','✨','🍵'];
var cat=-1,q='',sel=K.data.map(function(){return 0;});
function stat(s){return s<0?['q','Cek ketersediaan']:s===0?['no','Habis']:s<=3?['lo','Sisa sedikit']:['ok','Tersedia'];}
function chips(){
  var el=$('kchips');if(!el)return;
  var L=[['Semua',-1,K.data.length]].concat(K.cats.map(function(c,i){return [c,i,K.data.filter(function(x){return x[0]===i;}).length];}));
  el.innerHTML=L.map(function(a){return '<button type="button" class="chip'+(cat===a[1]?' on':'')+'" data-kc="'+a[1]+'">'+esc(a[0])+'<small>'+a[2]+'</small></button>';}).join('');
}
function grid(){
  var el=$('kgrid');if(!el)return;
  var L=K.data.map(function(x,i){return [x,i];}).filter(function(p){
    var x=p[0];
    return (cat<0||x[0]===cat)&&(!q||(x[1]+' '+x[2].map(function(v){return v[1];}).join(' ')+' '+K.cats[x[0]]).toLowerCase().indexOf(q)>-1);
  });
  $('kcount').textContent=L.length+' produk';
  el.innerHTML=L.map(function(p){
    var x=p[0],i=p[1],v=x[2][sel[i]],s=stat(v[3]),img=K.im[v[0]];
    var vs=x[2].length>1?'<div class="kvs">'+x[2].map(function(a,j){return '<button type="button" class="kv'+(j===sel[i]?' on':'')+'" data-kg="'+i+'" data-kj="'+j+'"'+(a[3]===0?' disabled':'')+'>'+esc(a[1])+'</button>';}).join('')+'</div>':'<div class="kvs"><span class="kv on">'+esc(v[1])+'</span></div>';
    return '<article class="kcard"><div class="kph">'+(img?'<img src="'+img+'" alt="'+esc(x[1]+' '+v[1])+'" loading="lazy" onerror="this.remove()">':'')+'<span aria-hidden="true">'+IC[x[0]]+'</span></div><div class="kbd"><span class="kcat">'+esc(K.cats[x[0]])+'</span><h3>'+esc(x[1])+'</h3>'+vs+'<div class="kpr">'+fmt(v[2])+'</div><div class="kst '+s[0]+'">'+s[1]+'</div><button type="button" class="btn gold kadd" data-ka="'+i+'"'+(v[3]===0?' disabled':'')+'>Masukkan keranjang</button></div></article>';
  }).join('')||'<p class="note">Tidak ada produk yang cocok. Coba kata lain.</p>';
}
function menu(){
  var el=$('menu-kedai');if(!el||!window.MCA_MENU)return;
  var gs=window.MCA_MENU.map(function(g){
    return '<div class="mk-g"><h4>'+esc(g.g)+'</h4>'+g.items.map(function(m){return '<div class="mk-i"><div><b>'+esc(m[0])+'</b>'+(m[1]?'<span>'+esc(m[1])+'</span>':'')+(m[2]?'<em>'+esc(m[2])+'</em>':'')+'</div><strong>'+fmt(m[3])+'</strong></div>';}).join('')+'</div>';
  });
  var cols=gs.length>2?gs[0]+'<div>'+gs.slice(1).join('')+'</div>':gs.join('');
  el.innerHTML='<div class="mk-head"><h3>Menu Kedai</h3><p>Satu menu yang sama di semua kedai MCA Coffee.</p></div><p class="mk-flag">Harga belum termasuk pajak.</p><div class="mk-cols">'+cols+'</div>';
}
document.addEventListener('click',function(e){
  try{
    var t=e.target.closest&&e.target.closest('button');if(!t)return;
    var d=t.dataset;
    if(d.kc!==undefined){cat=Number(d.kc);chips();grid();}
    else if(d.kg!==undefined){sel[Number(d.kg)]=Number(d.kj);grid();}
    else if(d.ka!==undefined){
      var i=Number(d.ka),x=K.data[i],v=x[2][sel[i]];
      var ok=M.add({key:'k'+v[0],name:x[1],size:v[1],price:v[2],qty:1,grind:'',gear:true,g:K.w[x[0]]||500,mx:v[3]<0?99:v[3]});
      t.textContent=ok?'Ditambah ✓':'Sudah maksimal';
      setTimeout(function(){t.textContent='Masukkan keranjang';},900);
    }
  }catch(err){console.error('MCA katalog error:',err);}
});
var qi=$('kq');if(qi)qi.addEventListener('input',function(e){q=e.target.value.trim().toLowerCase();grid();});
chips();grid();menu();
})();
