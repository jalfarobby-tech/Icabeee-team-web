/* ICABEEE — memutar ilustrasi "Cara kerja" saat terlihat di layar.
   Kelas .play dipasang sekali (tidak berulang). Teks angka sudah ada di HTML; hitung-naik hanya hiasan
   dan dilewati bila pengguna memilih mengurangi gerak. */
(function(){
  var d=document,w=window,scenes=[].slice.call(d.querySelectorAll('.proc-scene'));
  if(!scenes.length)return;
  var reduce=w.matchMedia&&w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function fmt(v,dec,suf){return v.toLocaleString('id-ID',{minimumFractionDigits:dec,maximumFractionDigits:dec})+suf;}
  function count(el){
    var to=parseFloat(el.getAttribute('data-to')),dec=+el.getAttribute('data-dec')||0,suf=el.getAttribute('data-suf')||'';
    if(!isFinite(to))return;
    var t0=0,dur=1300,delay=300;
    function tick(t){
      if(!t0)t0=t;
      var p=Math.min(1,Math.max(0,(t-t0-delay)/dur)),e=1-Math.pow(1-p,3);
      el.textContent=fmt(to*e,dec,suf);
      if(p<1)w.requestAnimationFrame(tick);else el.textContent=fmt(to,dec,suf);
    }
    el.textContent=fmt(0,dec,suf);
    w.requestAnimationFrame(tick);
  }
  function play(s){
    if(s.classList.contains('play'))return;
    s.classList.add('play');
    if(!reduce)[].forEach.call(s.querySelectorAll('[data-to]'),count);
  }
  if(reduce||!('IntersectionObserver' in w)){scenes.forEach(play);return;}
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){play(e.target);io.unobserve(e.target);}});
  },{threshold:.5,rootMargin:'0px 0px -6% 0px'});
  scenes.forEach(function(s){io.observe(s);});
})();
