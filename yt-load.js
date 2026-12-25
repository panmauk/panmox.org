/* Nothing loads from YouTube until the visitor clicks. */
(function () {
  var css = document.createElement('style');
  css.textContent = '.yt-load{position:absolute;inset:0;width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:16px;border:0;background:#05070d;color:#ebe2d0;font:600 17px/1.4 system-ui,sans-serif;text-align:center;cursor:pointer}.yt-load:hover{background:#0b1020}.yt-load:focus-visible{outline:3px solid #00e5ff;outline-offset:-3px}.yt-load small{font-weight:400;font-size:14px;color:#c9c0ae}.yt-play{font-size:40px;line-height:1;color:#00e5ff}';
  document.head.appendChild(css);
  document.querySelectorAll('.yt-load').forEach(function (b) {
    b.addEventListener('click', function () {
      var id = b.getAttribute('data-yt');
      if (location.protocol === 'file:') { window.open('https://www.youtube.com/watch?v=' + id, '_blank', 'noopener'); return; }
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
      f.title = b.getAttribute('data-title');
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin';
      b.replaceWith(f); f.focus();
    });
  });
})();
