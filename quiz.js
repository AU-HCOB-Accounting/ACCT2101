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

   Screen readers: each button's name is its visible text followed by the box's number, hidden from sight
   ("Show answer (Quick Check 3)"), so a list of buttons tells the boxes apart and the name still starts with what
   is on screen. A hidden role="status" line says "Time is up for Quick Check 3" when a countdown ends, and is
   emptied when a countdown starts or is reset.

   A mouse click takes the focus off the button (as in the lecture notes, deck.js), so a Space pressed afterwards
   scrolls the page instead of resetting the timer or closing the answer. A key press keeps the focus.
*/
(function () {
  'use strict';

  function fmt(x) { return Math.floor(x / 60) + ':' + ('0' + (x % 60)).slice(-2); }

  function hidden(text, cls) {
    var s = document.createElement('span');
    s.className = 'qc-sr' + (cls ? ' ' + cls : '');
    s.textContent = text;
    return s;
  }

  function makeButton(cls, text, name) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = cls;
    var shown = document.createElement('span');
    shown.className = 'qc-btn-text';
    shown.textContent = text;
    b.appendChild(shown);
    b.appendChild(hidden(' (' + name + ')'));
    return b;
  }

  function say(b, text) { b.querySelector('.qc-btn-text').textContent = text; }

  function boxName(q, n) {
    var label = q.querySelector('.callout-label');
    var m = label && /Quick Check\s*(\d+)/.exec(label.textContent);
    return 'Quick Check ' + (m ? m[1] : n + 1);
  }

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
    say(b, on ? 'Hide answer' : 'Show answer');
  }

  function setup(q, n) {
    var bad = problem(q);
    if (bad) {
      if (window.console) console.error('Quick Check ' + (q.id || '#' + (n + 1)) + ': ' + bad + '; answer left visible');
      return;
    }
    var sol = q.querySelector('.sol');
    if (!sol.id) sol.id = (q.id || 'quick-check-' + (n + 1)) + '-answer';

    var name = boxName(q, n);
    var bar = document.createElement('div');
    bar.className = 'qc-controls';
    var b = makeButton('solbtn', 'Show answer', name);
    b.setAttribute('aria-expanded', 'false');
    b.setAttribute('aria-controls', sol.id);
    b.addEventListener('click', function (e) {
      setAnswer(q, !q.classList.contains('revealed'));
      if (e.detail) b.blur();                             // mouse click: a later Space scrolls the page
    });
    bar.appendChild(b);

    if (q.hasAttribute('data-min')) {
      var secs = Math.round(parseFloat(q.getAttribute('data-min')) * 60), left = secs, h = null;
      var t = makeButton('timer', 'Work time ' + fmt(secs), name);
      t.title = 'Start or reset a ' + fmt(secs) + ' countdown';
      var status = hidden('', 'qc-status');
      status.setAttribute('role', 'status');
      t.addEventListener('click', function (e) {
        status.textContent = '';
        if (h) {                                          // running: a second click resets it
          clearInterval(h); h = null;
          say(t, 'Work time ' + fmt(secs));
          t.classList.remove('run', 'done');
        } else {
          left = secs;
          t.classList.add('run'); t.classList.remove('done');
          say(t, fmt(left));
          h = setInterval(function () {
            left--;
            say(t, left > 0 ? fmt(left) : 'Time');
            if (left <= 0) {
              clearInterval(h); h = null;
              t.classList.remove('run'); t.classList.add('done');
              // the timer is hidden while the answer is open: say nothing then (astra r2 P3)
              if (!q.classList.contains('revealed')) status.textContent = 'Time is up for ' + name;
            }
          }, 1000);
        }
        if (e.detail) t.blur();                           // mouse click: a later Space scrolls the page
      });
      bar.appendChild(t);
      bar.appendChild(status);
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
