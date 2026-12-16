/* ACCT 2101 textbook: plays a chapter's videos inside the page.

   Every video link (the tags next to the headings and the list at the top of a chapter) is an ordinary link to the
   video at the second where its topic begins, with the video's title in data-video-title. A click opens that video in
   a player right below the heading, or below the line of the list. One player is open at a time. A link in a card
   (the three ratios of chapter 8, the lists of videos on the introduction page) opens it after its card; player.css
   gives it the whole width there, because one card is too narrow for a player.

   The link itself stays an ordinary link: without JavaScript, or with Ctrl-click, it opens the video in a new tab. The
   player carries the same link, because a browser that blocks third-party cookies (a private window in Chrome, for
   example) shows an empty player (measured 2026-12-15).

   ?video=V02-C1 in the page address opens that video from its beginning, and ?video=V04-P4&scene=mixed from a named
   point in it, both in the list at the top; the lecture notes use these addresses. (On the introduction page a video of
   chapter 1 or 2 opens below its card.) ?video=V04-C1&at=206 opens the tag that starts at that second, under its heading;
   the concept map uses these. The address follows the open video, so that a reload or a copied address shows the same
   one. */
(function () {
  'use strict';

  var box = null, opener = null;

  function address(link) {
    var u = new URL(location.href), q = u.searchParams;
    ['video', 'scene', 'at'].forEach(function (k) { q.delete(k); });
    if (link) {
      q.set('video', link.getAttribute('data-video'));
      if (link.hasAttribute('data-scene')) q.set('scene', link.getAttribute('data-scene'));
      // 0 stays for a heading's tag: an address without "at" opens the chapter's list
      else if (link.closest('.vlinks') || link.getAttribute('data-start') !== '0') q.set('at', link.getAttribute('data-start'));
    }
    history.replaceState(history.state, '', u);
  }

  function close() {
    if (!box) return;
    box.remove();                       // removing the frame also stops the sound
    opener.setAttribute('aria-expanded', 'false');
    box = null;
    opener = null;
    address(null);
  }

  function open(link) {
    var title = link.getAttribute('data-video-title');
    close();
    opener = link;

    box = document.createElement('div');
    box.className = 'vplayer';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Video: ' + title);
    box.tabIndex = -1;

    var head = document.createElement('div');
    head.className = 'vplayer-head';
    var name = document.createElement('span');
    name.textContent = title;
    var shut = document.createElement('button');
    shut.type = 'button';
    shut.textContent = 'Close video';
    shut.addEventListener('click', function () {
      var back = opener;
      close();
      if (back) back.focus();
    });
    head.appendChild(name);
    head.appendChild(shut);

    var frame = document.createElement('iframe');
    frame.src = link.href;
    frame.title = 'Video: ' + title;
    frame.allow = 'fullscreen; autoplay';

    var foot = document.createElement('p');
    foot.className = 'vplayer-foot';
    foot.appendChild(document.createTextNode('If the video does not appear, '));
    var tab = document.createElement('a');
    tab.href = link.href;
    tab.target = '_blank';
    tab.rel = 'noopener';
    tab.textContent = 'open it in a new tab';
    foot.appendChild(tab);
    foot.appendChild(document.createTextNode('.'));

    box.appendChild(head);
    box.appendChild(frame);
    box.appendChild(foot);

    var above = link.closest('.ratio-card, .video-block') || link.closest('h1, h2, h3, h4');
    if (above) above.insertAdjacentElement('afterend', box);
    else link.closest('li').appendChild(box);
    link.setAttribute('aria-expanded', 'true');
    address(link);
    box.focus({ preventScroll: true });
    // A tag near the lower edge of the window: bring the player into view. Nothing moves when all of it is visible.
    box.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }

  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[data-video-title]');
    if (!link || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (link === opener) close(); else open(link);
  });

  // A closed list hides its player and the Close button, but would not stop the sound.
  Array.prototype.forEach.call(document.querySelectorAll('details.vmap'), function (list) {
    list.addEventListener('toggle', function () { if (!list.open && box && list.contains(box)) close(); });
  });

  var ask = new URLSearchParams(location.search), id = ask.get('video'), scene = ask.get('scene'), at = ask.get('at');
  if (id) {
    var links = Array.prototype.filter.call(document.querySelectorAll('a[data-video]'), function (a) {
      return a.getAttribute('data-video') === id;
    });
    var want = links.filter(function (a) { return at && a.closest('.vlinks') && a.getAttribute('data-start') === at; })[0] ||
      links.filter(function (a) { return scene && a.getAttribute('data-scene') === scene; })[0] ||
      links.filter(function (a) { return a.closest('.vmap'); })[0] ||
      links.filter(function (a) { return a.closest('.video-block'); })[0];
    if (want) {
      if (want.closest('details')) want.closest('details').open = true;
      open(want);
      // a phone on its side is lower than the player: show its top, where the Close button is
      box.scrollIntoView({ block: box.offsetHeight > innerHeight ? 'start' : 'center', behavior: 'instant' });
    }
  }
})();
