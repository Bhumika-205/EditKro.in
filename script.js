(function(){
  // ---------- DATA ----------
  var CATS = [
    {key:'short', label:'Short-form videos', desc:'Fast hooks, jump cuts and captions built for the first three seconds.'},
    {key:'long', label:'Long-form videos', desc:'Structured narratives, chapter markers and pacing that hold a full episode.'},
    {key:'gaming', label:'Gaming videos', desc:'Kill-cams, montages and stream highlights synced to the beat.'},
    {key:'football', label:'Football edits', desc:'Matchday recaps, skill reels and slow-motion goal breakdowns.'},
    {key:'ecommerce', label:'eCommerce ads', desc:'Product-first cuts built to convert scrollers into buyers.'},
    {key:'doc', label:'Documentary style', desc:'Interview-led storytelling with restrained, observational pacing.'},
    {key:'grade', label:'Color grading', desc:'Look development and grading passes that give footage a signature tone.'},
    {key:'anime', label:'Anime videos', desc:'Frame-accurate AMV cuts synced to sakuga and soundtrack beats.'},
    {key:'ads', label:'Ads', desc:'15 to 30 second brand spots built for TV, YouTube and paid social.'}
  ];

  var PROJECTS = [
    {cat:'short', tag:'Short-form', title:'Reel Rush — weekly shorts pack', desc:'A 6-part vertical series edited for retention on Reels and Shorts.', dur:'0:34', ep:'01', img: 'images/image1.jpg', video: 'https://www.youtube.com/@AdobeCreativeCloud?utm_source=chatgpt.com'},
    {cat:'short', tag:'Short-form', title:'The 3-second hook series', desc:'Pattern-interrupt openers tested across 20 client accounts.', dur:'0:22', ep:'02', img: 'images/image2.jpg', video: 'https://www.youtube.com/@CapCutOfficial?utm_source=chatgpt.com'},
    {cat:'long', tag:'Long-form', title:'The deep dive — YouTube doc series', desc:'A 12-minute episodic format with chapter cards and B-roll layering.', dur:'11:48', ep:'03', img: 'images/image3.jpg', video: 'https://www.youtube.com/@NatGeo?utm_source=chatgpt.com'},
    {cat:'gaming', tag:'Gaming', title:'Clutch moments — BGMI highlights', desc:'Round-ending clips synced to trap beats for a gaming creator.', dur:'0:47', ep:'04', img: 'images/image4.jpg', video: 'https://www.youtube.com/@PUBGMOBILE?utm_source=chatgpt.com'},
    {cat:'gaming', tag:'Gaming', title:'Boss rush montage', desc:'Fast-cut boss-fight compilation with impact-frame emphasis.', dur:'1:12', ep:'05', img: 'images/image5.jpg', video: 'https://www.youtube.com/@VALORANT?utm_source=chatgpt.com'},
    {cat:'football', tag:'Football', title:'Matchday mixtape', desc:'90 minutes compressed into a 60-second stadium-energy recap.', dur:'0:58', ep:'06', img: 'images/image6.jpg', video: 'https://www.youtube.com/@FIFA?utm_source=chatgpt.com'},
    {cat:'football', tag:'Football', title:'Golazo cuts', desc:'Slow-motion goal breakdowns with tracked graphic overlays.', dur:'0:41', ep:'07', img: 'images/image7.jpg', video: 'https://www.youtube.com/@UEFA?utm_source=chatgpt.com'},
    {cat:'ecommerce', tag:'eCommerce', title:'Unbox &amp; convert — product ad', desc:'Unboxing-led ad built for paid Meta placements.', dur:'0:28', ep:'08', img: 'images/image8.jpg', video: 'https://www.youtube.com/@Apple?utm_source=chatgpt.com'},
    {cat:'ecommerce', tag:'eCommerce', title:'Flash sale spot', desc:'Countdown-driven urgency cut for a 48-hour sale campaign.', dur:'0:19', ep:'09', img: 'images/image9.jpg', video: 'https://www.youtube.com/@Samsung?utm_source=chatgpt.com'},
    {cat:'doc', tag:'Documentary', title:'Behind the grind — founder story', desc:'Interview-led brand documentary shot over three days.', dur:'6:03', ep:'10', img: 'images/image10.jpg', video: 'https://www.youtube.com/@BBCEarth?utm_source=chatgpt.com'},
    {cat:'grade', tag:'Color grade', title:'Golden hour grade pack', desc:'A warm, filmic LUT pass applied across a travel campaign.', dur:'2:15', ep:'11', img: 'images/image11.jpg', video: 'https://www.youtube.com/@DarrenMostyn?utm_source=chatgpt.com'},
    {cat:'grade', tag:'Color grade', title:'Teal &amp; orange showreel', desc:'Cinematic grading showreel for a commercial production house.', dur:'1:40', ep:'12', img: 'images/image12.jpg', video: 'https://www.youtube.com/@CullenKelly?utm_source=chatgpt.com'},
    {cat:'anime', tag:'Anime', title:'AMV — frame by frame', desc:'A sakuga-focused edit synced beat-for-beat to the score.', dur:'2:31', ep:'13', img: 'images/image13.jpg', video: 'https://www.youtube.com/@crunchyroll?utm_source=chatgpt.com'},
    {cat:'ads', tag:'Ads', title:'15-second brand spot', desc:'Broadcast-ready brand ad cut for TV and pre-roll.', dur:'0:15', ep:'14', img: 'images/image14.jpg', video: 'https://www.youtube.com/@Nike?utm_source=chatgpt.com'}
  ];

  // ---------- BUILD MARQUEE ----------
  var marqueeItems = ['500+ edits delivered','40+ brands served','9 formats mastered','1 studio, every platform'];
  var mHtml = '';
  for (var r=0;r<2;r++){
    marqueeItems.forEach(function(t){ mHtml += '<span>'+t+' <em>//</em></span>'; });
  }
  document.getElementById('marquee').innerHTML = mHtml;

  // ---------- BUILD SERVICES ----------
  var svcHtml = '';
  CATS.forEach(function(c,i){
    svcHtml += '<div class="svc"><span class="num">'+String(i+1).padStart(2,'0')+'</span><h4>'+c.label+'</h4><p>'+c.desc+'</p></div>';
  });
  document.getElementById('svcGrid').innerHTML = svcHtml;

  // ---------- BUILD GRID ----------
  var grid = document.getElementById('grid');
  var gHtml = '';
  PROJECTS.forEach(function(p,i){
    gHtml += ''+
      '<article class="card" data-cat="'+p.cat+'" data-title="'+p.title+'" data-tag="'+p.tag+'" data-video="'+p.video+'" style="animation-delay:'+(i*0.04)+'s">'+
        '<div class="thumb" data-thumb>'+
          '<img src="'+p.img+'" alt="'+p.title+'" loading="lazy" onerror="this.style.display=\'none\'">'+
          '<span class="frame-index mono">EP.'+p.ep+'</span>'+
          '<span class="dur mono">'+p.dur+'</span>'+
          '<div class="play-ring"><svg viewBox="0 0 16 16"><path d="M4 2l10 6-10 6V2z"/></svg></div>'+
          '<div class="scan-hint"><span>SCRUBBING</span><span data-tc>00:00:00</span></div>'+
        '</div>'+
        '<div class="card-body">'+
          '<div class="tag-row"><span class="tag">'+p.tag+'</span></div>'+
          '<h3>'+p.title+'</h3>'+
          '<p>'+p.desc+'</p>'+
        '</div>'+
      '</article>';
  });
  grid.innerHTML = gHtml;

  // ---------- SCRUB HOVER EFFECT + CLICK-THROUGH ----------
  document.querySelectorAll('.card').forEach(function(card){
    var thumb = card.querySelector('[data-thumb]');
    var tc = card.querySelector('[data-tc]');

    card.addEventListener('mousemove', function(e){
      var rect = thumb.getBoundingClientRect();
      var pct = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      thumb.style.backgroundPosition = (pct*160)+'% '+(pct*90)+'%, center';
      if (tc){
        var totalSec = Math.round(pct * 240);
        var mm = String(Math.floor(totalSec/60)).padStart(2,'0');
        var ss = String(totalSec%60).padStart(2,'0');
        tc.textContent = '00:'+mm+':'+ss;
      }
    });

    // Redirect to the project's video URL in a new tab
    card.addEventListener('click', function(){
      var url = card.dataset.video;
      if (url) window.open(url, '_blank', 'noopener');
    });
  });

  // ---------- FILTERS ----------
  document.getElementById('filters').addEventListener('click', function(e){
    var btn = e.target.closest('.filter-btn');
    if (!btn) return;
    document.querySelectorAll('.filter-btn').forEach(function(b){ b.classList.remove('active'); });
    btn.classList.add('active');
    var f = btn.dataset.filter;
    document.querySelectorAll('.card').forEach(function(card){
      var show = (f === 'all' || card.dataset.cat === f);
      card.classList.toggle('hide', !show);
    });
  });

  // ---------- MOBILE NAV ----------
  var burger = document.getElementById('burger');
  var navLinks = document.getElementById('navLinks');
  burger.addEventListener('click', function(){
    var open = navLinks.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  navLinks.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', function(){ navLinks.classList.remove('open'); burger.setAttribute('aria-expanded', false); });
  });

  // ---------- FOOTER YEAR ----------
  document.getElementById('year').textContent = new Date().getFullYear();
})();