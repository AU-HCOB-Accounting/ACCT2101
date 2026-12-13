/* ACCT 2101 textbook: Quick Check boxes.

   They work like the practice questions in the lecture notes (lectures/_assets/deck.js, .qbox): the reader works
   the question alone, may start a work-time countdown, and opens the answer at any moment. The countdown never
   opens the answer by itself.

   Markup, one box per concept check (the page holds the question, the choices and the answer; nothing else):
     <div class="callout quick-check" id="qc-02-01" data-min="1">
       <div class="callout-label"><span class="icon">&#9999;&#65039;</span> Quick Check 1</div>
       <p class="qc-example">Optional one- or two-sentence example.</p>
       <p class="qc-q">The question?</p>
       <ul class="choices">
         <li><b>A.</b> ...</li>
         <li class="correct"><b>B.</b> ...</li>
       </ul>
       <div class="sol">
         <span class="lbl">Answer</span>
         <p><b>B. ...</b> Why it is right.</p>
         <ul class="why"><li><b>A.</b> Why A is wrong.</li></ul>
       </div>
     </div>

   This script adds the "Show answer" button and, when data-min is set, the "Work time m:ss" button, then hides the
   answer. Without JavaScript the answer stays visible and there are no buttons; in print the answer is always shown
   (shared.css). A box whose markup is incomplete keeps its answer visible and reports the problem in the console.
*/
(function () {
  'use strict';

  function fmt(x) { return Math.floor(x / 60) + ':' + ('0' + (x % 60)).slice(-2); }

  function problem(q) {
    var list = q.querySelector('ul.choices'), sol = q.querySelector('.sol');
    if (!list) return 'no ul.choices';
    if (!sol) return 'no .sol answer box';
    if (list.querySelectorAll('li.correct').length !== 1) return 'needs exactly one li.correct';
    return '';
  }

  function setAnswer(q, on) {
    q.classList.toggle('revealed', on);
    var b = q.querySelector('.qc-controls .solbtn');
    b.setAttribute('aria-expanded', on ? 'true' : 'false');
    b.textContent = on ? 'Hide answer' : 'Show answer';
  }

  function setup(q, n) {
    var bad = problem(q);
    if (bad) {
      if (window.console) console.error('Quick Check ' + (q.id || '#' + (n + 1)) + ': ' + bad + '; answer left visible');
      return;
    }
    var sol = q.querySelector('.sol');
    if (!sol.id) sol.id = (q.id || 'quick-check-' + (n + 1)) + '-answer';

    var bar = document.createElement('div');
    bar.className = 'qc-controls';
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'solbtn';
    b.textContent = 'Show answer';
    b.setAttribute('aria-expanded', 'false');
    b.setAttribute('aria-controls', sol.id);
    b.addEventListener('click', function () { setAnswer(q, !q.classList.contains('revealed')); });
    bar.appendChild(b);

    if (q.hasAttribute('data-min')) {
      var secs = Math.round(parseFloat(q.getAttribute('data-min')) * 60), left = secs, h = null;
      var t = document.createElement('button');
      t.type = 'button';
      t.className = 'timer';
      t.textContent = 'Work time ' + fmt(secs);
      t.title = 'Start or reset a ' + fmt(secs) + ' countdown';
      t.addEventListener('click', function () {
        if (h) {                                          // running: a second click resets it
          clearInterval(h); h = null;
          t.textContent = 'Work time ' + fmt(secs);
          t.classList.remove('run', 'done');
          return;
        }
        left = secs;
        t.classList.add('run'); t.classList.remove('done');
        t.textContent = fmt(left);
        h = setInterval(function () {
          left--;
          t.textContent = left > 0 ? fmt(left) : 'Time';
          if (left <= 0) { clearInterval(h); h = null; t.classList.remove('run'); t.classList.add('done'); }
        }, 1000);
      });
      bar.appendChild(t);
    }

    sol.parentNode.insertBefore(bar, sol);
    q.classList.add('qc-ready');                          // shared.css hides the answer only from here on
  }

  function init() {
    var boxes = document.querySelectorAll('.quick-check');
    for (var i = 0; i < boxes.length; i++) setup(boxes[i], i);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
