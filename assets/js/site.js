/* Fyne Serve — shared site script */
(function(){
  'use strict';

  /* ---- Mobile drawer (previously the hamburger did nothing) ---- */
  var drawer = document.getElementById('drawer');
  var openBtn = document.querySelector('.menu-btn');
  var closeBtn = document.querySelector('.drawer-close');
  function setDrawer(open){
    if(!drawer) return;
    drawer.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if(openBtn) openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
  }
  if(openBtn) openBtn.addEventListener('click', function(){ setDrawer(true); });
  if(closeBtn) closeBtn.addEventListener('click', function(){ setDrawer(false); });
  if(drawer) drawer.addEventListener('click', function(e){ if(e.target === drawer) setDrawer(false); });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape') setDrawer(false); });

  /* ---- FAQ accordion ---- */
  document.querySelectorAll('.fq').forEach(function(b){
    b.setAttribute('aria-expanded','false');
    b.addEventListener('click', function(){
      var item = b.closest('.fi');
      var wasOpen = item.classList.contains('open');
      document.querySelectorAll('.fi').forEach(function(x){
        x.classList.remove('open');
        var q = x.querySelector('.fq');
        if(q) q.setAttribute('aria-expanded','false');
      });
      if(!wasOpen){ item.classList.add('open'); b.setAttribute('aria-expanded','true'); }
    });
  });

  /* ---- Scroll reveal ---- */
  var targets = document.querySelectorAll('.rv,.rv-left,.rv-right,.rv-scale');
  if('IntersectionObserver' in window){
    var ro = new IntersectionObserver(function(entries){
      entries.forEach(function(x){
        if(x.isIntersecting){ x.target.classList.add('in'); ro.unobserve(x.target); }
      });
    },{threshold:.1, rootMargin:'0px 0px -60px 0px'});
    targets.forEach(function(el){ ro.observe(el); });
  } else {
    targets.forEach(function(el){ el.classList.add('in'); });
  }

  /* ---- Live weather (Islamabad) ----
     On failure the widget is hidden rather than showing invented weather. */
  var wrap = document.getElementById('weather');
  if(wrap){
    var WC={0:['Clear sky','sun'],1:['Mostly clear','sun'],2:['Partly cloudy','cloud'],3:['Overcast','cloud'],
      45:['Fog','cloud'],48:['Freezing fog','cloud'],51:['Light drizzle','rain'],53:['Drizzle','rain'],55:['Heavy drizzle','rain'],
      61:['Light rain','rain'],63:['Rain','rain'],65:['Heavy rain','rain'],71:['Light snow','cloud'],73:['Snow','cloud'],
      80:['Rain showers','rain'],81:['Heavy showers','rain'],82:['Violent showers','rain'],
      95:['Thunderstorm','storm'],96:['Storm','storm'],99:['Severe storm','storm']};
    var IC={
      sun:'<circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.6"/><path d="M12 3v2M12 19v2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M3 12h2M19 12h2M5.6 18.4L7 17M17 7l1.4-1.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
      cloud:'<path d="M18 10a5 5 0 00-9.9-1A4 4 0 007 17h11a4 4 0 000-8h0z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
      rain:'<path d="M18 10a5 5 0 00-9.9-1A4 4 0 007 17h11a4 4 0 000-8h0z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M8 20l1-2M12 20l1-2M16 20l1-2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
      storm:'<path d="M18 10a5 5 0 00-9.9-1A4 4 0 007 17h11a4 4 0 000-8h0z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 15l-2 4h3l-2 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>'
    };
    var set = function(id,html){ var el=document.getElementById(id); if(el) el.innerHTML=html; };
    fetch('https://api.open-meteo.com/v1/forecast?latitude=33.6844&longitude=73.0479&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=Asia/Karachi')
      .then(function(r){ if(!r.ok) throw new Error('weather'); return r.json(); })
      .then(function(d){
        var c = d.current;
        var t = Math.round(c.temperature_2m);
        var info = WC[c.weather_code] || ['Current conditions','cloud'];
        set('wcT', t + '<span class="u">&deg;C</span>');
        set('wcC', info[0]);
        set('wcF', Math.round(c.apparent_temperature) + '&deg;');
        set('wcH', Math.round(c.relative_humidity_2m) + '%');
        set('wcW', Math.round(c.wind_speed_10m) + ' km/h');
        set('wcI', IC[info[1]]);
        var tip = document.getElementById('wcTip');
        if(tip){
          if(t >= 32){ tip.className='ww-tip hot'; tip.innerHTML='<strong>'+t+'&deg;C</strong> &mdash; peak AC season. Book servicing before the queue builds.'; }
          else if(t >= 20){ tip.className='ww-tip'; tip.innerHTML='<strong>'+t+'&deg;C</strong> &mdash; mild. Best window for AC servicing before summer.'; }
          else { tip.className='ww-tip cold'; tip.innerHTML='<strong>'+t+'&deg;C</strong> &mdash; cold spell. Good time for heating checks, wiring and solar installs.'; }
        }
        wrap.hidden = false;
      })
      .catch(function(){ wrap.hidden = true; });
  }

  /* ---- Cutout tilt on pointer ---- */
  var fw = document.querySelector('.ac-float'), fi = document.querySelector('.ac-float img');
  if(fw && fi && window.matchMedia('(hover:hover)').matches){
    fw.addEventListener('mousemove', function(e){
      var r = fw.getBoundingClientRect();
      var x = (e.clientX - r.left)/r.width - .5, y = (e.clientY - r.top)/r.height - .5;
      fi.style.transform = 'translateY(' + (-12 + y*-6) + 'px) rotate(' + (x*3) + 'deg) scale(1.02)';
    });
    fw.addEventListener('mouseleave', function(){ fi.style.transform = ''; });
  }
})();
