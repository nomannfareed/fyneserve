/* Fyne Serve - shared site script */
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
          if(t >= 32){ tip.className='ww-tip hot'; tip.innerHTML='<strong>'+t+'&deg;C</strong>, peak AC season. Book servicing before the queue builds.'; }
          else if(t >= 20){ tip.className='ww-tip'; tip.innerHTML='<strong>'+t+'&deg;C</strong>, mild. Best window for AC servicing before summer.'; }
          else { tip.className='ww-tip cold'; tip.innerHTML='<strong>'+t+'&deg;C</strong>, cold spell. Good time for heating checks, wiring and solar installs.'; }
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

/* Enquiry form: WhatsApp and Book Service buttons open a short form,
   then hand the details to WhatsApp as a ready-made message. */
(function(){
  var NUM = '923128605068';
  var SERVICES = [
    ['AC repair or service','ac'], ['AC installation','ac'], ['Gas refill','ac'],
    ['Refrigerator repair','ac'], ['Electrical work','el'], ['Plumbing','pl'],
    ['Solar 3kW quotation','so'], ['Solar 5kW quotation','so'], ['Solar 10kW quotation','so'],
    ['Something else','']
  ];
  function guess(){
    var p = location.pathname.toLowerCase();
    if (/solar/.test(p)) return 'so';
    if (/plumb|geyser/.test(p)) return 'pl';
    if (/electric|wiring/.test(p)) return 'el';
    if (/ac-|refrigerator|air-con/.test(p)) return 'ac';
    return '';
  }
  var modal, form, openerFocus;
  function build(){
    var opts = '<option value="">Choose a service</option>' + SERVICES.map(function(s){
      return '<option value="'+s[0]+'" data-k="'+s[1]+'">'+s[0]+'</option>'; }).join('');
    modal = document.createElement('div');
    modal.className = 'enq'; modal.hidden = true;
    modal.innerHTML =
      '<div class="enq-bg" data-close></div>' +
      '<div class="enq-box" role="dialog" aria-modal="true" aria-labelledby="enq-t">' +
      '<button type="button" class="enq-x" data-close aria-label="Close">&times;</button>' +
      '<h2 id="enq-t">Tell us what you need</h2>' +
      '<p class="enq-sub">Fill this in and we will message you back on WhatsApp.</p>' +
      '<form novalidate>' +
      '<label>Your name<input name="name" type="text" autocomplete="name" required placeholder="e.g. Ahmed"></label>' +
      '<label>Phone or WhatsApp number<input name="phone" type="tel" inputmode="tel" autocomplete="tel" required placeholder="03xx xxxxxxx"></label>' +
      '<label>Service you need<select name="service" required>'+opts+'</select></label>' +
      '<label>Area and message <span class="enq-opt">(optional)</span><textarea name="msg" rows="3" placeholder="Area, what is wrong, best time to call"></textarea></label>' +
      '<p class="enq-err" role="alert" hidden></p>' +
      '<button type="submit" class="cta big wa enq-go">Send on WhatsApp</button>' +
      '<p class="enq-note">WhatsApp will open with your details filled in. Press Send there and we reply.</p>' +
      '</form></div>';
    document.body.appendChild(modal);
    form = modal.querySelector('form');
    modal.addEventListener('click', function(e){ if (e.target.hasAttribute('data-close')) close(); });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && !modal.hidden) close(); });
    form.addEventListener('submit', submit);
  }
  function open(pref){
    if (!modal) build();
    var sel = form.elements.service, k = pref || guess();
    if (k) for (var i=0;i<sel.options.length;i++){ if (sel.options[i].getAttribute('data-k') === k){ sel.selectedIndex = i; break; } }
    modal.querySelector('.enq-err').hidden = true;
    modal.hidden = false; document.documentElement.classList.add('enq-open');
    openerFocus = document.activeElement;
    setTimeout(function(){ form.elements.name.focus(); }, 30);
  }
  function close(){
    modal.hidden = true; document.documentElement.classList.remove('enq-open');
    if (openerFocus && openerFocus.focus) openerFocus.focus();
  }
  function submit(e){
    e.preventDefault();
    var f = form.elements, err = form.querySelector('.enq-err');
    var name = f.name.value.trim(), phone = f.phone.value.replace(/[^\d+]/g,''), svc = f.service.value, msg = f.msg.value.trim();
    var digits = phone.replace(/\D/g,'');
    var bad = !name ? 'Please enter your name.' :
              (digits.length < 10 || digits.length > 13) ? 'Please enter a valid phone number.' :
              !svc ? 'Please choose a service.' : '';
    if (bad){ err.textContent = bad; err.hidden = false; return; }
    err.hidden = true;
    var text = 'Hi Fyne Serve, new enquiry from the website.\n' +
      'Name: ' + name + '\nPhone: ' + phone + '\nService: ' + svc +
      (msg ? '\nMessage: ' + msg : '') + '\nPage: ' + location.pathname;
    var url = 'https://wa.me/' + NUM + '?text=' + encodeURIComponent(text);
    var w = window.open(url, '_blank', 'noopener');
    if (!w) location.href = url;
    close(); form.reset();
  }
  document.addEventListener('click', function(e){
    var a = e.target.closest ? e.target.closest('a') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var isWa = href.indexOf('https://wa.me/' + NUM) === 0;
    var isBook = href.indexOf('tel:') === 0 && /book service/i.test(a.textContent);
    if (!isWa && !isBook) return;
    e.preventDefault(); open(a.getAttribute('data-service') || '');
  });
})();

/* ---- Google Ads conversion tracking: call and WhatsApp button clicks ---- */
(function(){
  var IDS={call:'AW-18628932109/3buLCLTX1tQdEI3k-7JF',wa:'AW-18628932109/EzwXCLfX1tQdEI3k-7JF'};
  document.addEventListener('click',function(e){
    var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;
    if(!a||typeof window.gtag!=='function')return;
    var h=a.getAttribute('href')||'',k=null;
    if(h.indexOf('tel:')===0)k='call';
    else if(h.indexOf('wa.me')>-1||h.indexOf('api.whatsapp.com')>-1)k='wa';
    if(!k)return;
    try{window.gtag('event','conversion',{send_to:IDS[k],transport_type:'beacon'});}catch(_){}
  },true);
})();
