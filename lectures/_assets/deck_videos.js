/* ACCT 2101 lecture notes: a link to the textbook video that goes with a slide.

   A slide names its video: <section class="slide" data-video="V04-P4" data-scene="mixed">. ../videos.js (loaded before this
   file) gives each video's textbook page and title. The link opens that page in a new tab with the video open, so the
   notes stay at the slide the reader was on.
     slide view      "Watch video" in the band at the bottom of the slide, always on the screen; on a touch screen it
                     stands in the navigation bar, which is always there and is not scaled down with the slide
     document view   a line with the video's title below each slide that has one
     overview, print nothing */
(function () {
  'use strict';
  var videos = window.ACCT2101_VIDEOS, deck = window.vitaDeck, nav = document.getElementById('nav'), foot = document.getElementById('foot');
  if (!videos || !deck || !nav || !foot) return;
  var slides = [].slice.call(document.querySelectorAll('#stage > .slide'));

  function fill(a, slide, words, mark) {
    var id = slide.getAttribute('data-video'), scene = slide.getAttribute('data-scene'), v = videos[id];
    var title = v.title + (scene ? ' — ' + v.jumps[scene] : '');
    a.href = '../' + v.page + '.html?video=' + id + (scene ? '&scene=' + scene : '');
    a.title = title;
    a.textContent = words;
    if (mark) {
      var m = document.createElement('span');
      m.setAttribute('aria-hidden', 'true');
      m.textContent = '\u25B6\uFE0E ';                                     // a plain triangle, never the emoji
      a.insertBefore(m, a.firstChild);
    }
    var more = document.createElement('span');
    if (words === 'Watch video') more.className = 'sr-only';
    more.textContent = ': ' + title;
    a.appendChild(more);
    var tab = document.createElement('span');
    tab.className = 'sr-only';
    tab.textContent = ' (opens in a new tab)';
    a.appendChild(tab);
  }
  function link(cls) {
    var a = document.createElement('a');
    a.className = cls;
    a.target = '_blank';
    a.rel = 'noopener';
    return a;
  }

  slides.forEach(function (s) {
    if (!videos[s.getAttribute('data-video')]) return;
    var p = document.createElement('p'), a = link('');
    p.className = 'vid-doc';
    fill(a, s, 'Watch the video');
    p.appendChild(a);
    s.insertBefore(p, s.querySelector(':scope > .fit').nextSibling);     // outside .fit: the slide's scaling does not see it
  });

  var low = link('vid'), top = link('vid');                              // deck.css shows one of the two
  low.hidden = top.hidden = true;
  foot.insertBefore(low, foot.querySelector('.num'));
  nav.insertBefore(top, nav.querySelector('.hint'));
  // after a mouse click the keys belong to the slides again: Space would open the video a second time
  low.addEventListener('click', function (e) { if (e.detail) low.blur(); });
  function update(slide) {
    var has = slide && videos[slide.getAttribute('data-video')];
    low.hidden = top.hidden = !has;
    if (has) { fill(low, slide, 'Watch video', true); fill(top, slide, 'Watch video'); }
  }
  document.addEventListener('vita:enter', function (e) { update(e.detail.slide); });
  document.addEventListener('vita:leave', function () { update(null); });
  if (deck.view === 'slide') update(slides[deck.current()]);             // the first slide was entered before this file ran
})();
