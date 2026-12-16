/* A bar at the bottom of the tool pages (simulators, Ch 1-2 Practice and Test) with one link, bottom left: the
   course home page. The textbook pages have the same link at the foot of their sidebar (nav.js).
   - The bar covers nothing: the page gets as much extra room at its end as the bar is high.
   - The link opens a new tab, so a click in the middle of a test or a simulator loses no work.
   - Dialogs of the tools (z-index 100 and up) stay above it; it is not printed.
   - Outside the days of use a simulator shows only a notice (#aw-notice, over everything): the bar stays in front of it. */
(function () {
  var H = 36;
  function build() {
    if (document.getElementById('home-bar')) return;
    var css = document.createElement('style');
    css.textContent =
      '#home-bar{position:fixed;left:0;right:0;bottom:0;height:' + H + 'px;z-index:90;display:flex;align-items:center;' +
      'background:#1a2332;font-family:"Helvetica Neue",Arial,sans-serif;font-size:14px}' +
      '#home-bar a{display:inline-flex;align-items:center;gap:8px;height:100%;padding:0 16px;color:#e0e8f0;' +
      'text-decoration:none;font-weight:600}' +
      '#home-bar a:hover{background:rgba(255,255,255,.1);color:#fff}' +
      '#home-bar a:focus-visible{outline:2px solid #4a9eff;outline-offset:-3px}' +
      '#home-bar svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
      'html{scroll-padding-bottom:' + (H + 8) + 'px}' +
      '@media print{#home-bar{display:none}}';
    document.head.appendChild(css);
    var bar = document.createElement('nav');
    bar.id = 'home-bar';
    bar.setAttribute('aria-label', 'Course home');
    bar.innerHTML = '<a href="index.html" target="_blank" rel="noopener" aria-label="ACCT 2101 Home (opens in a new tab)">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/></svg>' +
      'ACCT 2101 Home</a>';
    var room = parseFloat(getComputedStyle(document.body).paddingBottom) || 0;
    document.body.style.paddingBottom = (room + H) + 'px';
    var notice = document.getElementById('aw-notice');
    if (notice && getComputedStyle(notice).display !== 'none') bar.style.zIndex = getComputedStyle(notice).zIndex;
    document.body.appendChild(bar);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
