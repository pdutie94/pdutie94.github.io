/* Kinda Games Lab: chọn ngôn ngữ cho mọi trang trên pdutie94.github.io.
   Theo ngôn ngữ của trình duyệt (tiếng Việt → vi, còn lại → en); nút VI/EN để đổi và được nhớ lại.
   Khối theo ngôn ngữ đánh dấu data-l="vi" | "en"; dấu ngăn giữa hai thứ tiếng là data-l="sep".
   Không chạy được JavaScript thì trang hiện như HTML gốc. */
(function () {
  var KEY = 'kgl-lang';
  var doc = document;
  var root = doc.documentElement;
  var current;

  function saved() {
    try {
      var v = localStorage.getItem(KEY);
      return v === 'vi' || v === 'en' ? v : null;
    } catch (e) { return null; }
  }

  function device() {
    var l = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    return /^vi\b/i.test(l) ? 'vi' : 'en';
  }

  // Tiêu đề trang, mô tả và nhãn đọc màn hình: đọc từ data-vi / data-en.
  function text(lang) {
    var nodes = doc.querySelectorAll('[data-vi][data-en]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var value = el.getAttribute('data-' + lang);
      if (el.tagName === 'TITLE') doc.title = value;
      else if (el.tagName === 'META') el.setAttribute('content', value);
      else el.setAttribute('aria-label', value);
    }
    var buttons = doc.querySelectorAll('.kgl-lang button');
    for (var j = 0; j < buttons.length; j++) {
      buttons[j].setAttribute('aria-pressed', String(buttons[j].value === lang));
    }
  }

  function apply(lang) {
    current = lang;
    root.setAttribute('data-ui', lang);
    root.lang = lang;
    text(lang);
  }

  function choose(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) { /* không lưu được thì chỉ đổi trang này */ }
    apply(lang);
  }

  var style = doc.createElement('style');
  style.textContent =
    'html[data-ui="vi"] [data-l="en"],html[data-ui="en"] [data-l="vi"],html[data-ui] [data-l="sep"]{display:none !important}' +
    '.kgl-lang{display:flex;justify-content:flex-end;gap:6px;margin-bottom:8px}' +
    '.kgl-lang button{min-width:44px;min-height:36px;padding:0 10px;border:0;border-radius:99px;background:#fff;color:#15151a;font:700 13px/1 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;cursor:pointer}' +
    '.kgl-lang button[aria-pressed="true"]{background:#15151a;color:#fff}' +
    '.kgl-lang button:focus-visible{outline:3px solid #ff5a4d;outline-offset:2px}';
  doc.head.appendChild(style);

  apply(saved() || device());

  function addSwitch() {
    var main = doc.querySelector('main');
    if (!main) return;
    var box = doc.createElement('div');
    box.className = 'kgl-lang';
    [['vi', 'VI', 'Tiếng Việt'], ['en', 'EN', 'English']].forEach(function (item) {
      var b = doc.createElement('button');
      b.type = 'button';
      b.value = item[0];
      b.textContent = item[1];
      b.title = item[2];
      b.addEventListener('click', function () { choose(item[0]); });
      box.appendChild(b);
    });
    main.insertBefore(box, main.firstChild);
    text(current);
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', addSwitch);
  else addSwitch();

  // Quay lại bằng nút Back sau khi đã đổi ngôn ngữ ở trang khác.
  window.addEventListener('pageshow', function () {
    var v = saved();
    if (v && v !== current) apply(v);
  });
})();
