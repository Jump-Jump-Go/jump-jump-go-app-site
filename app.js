// Highlight the visitor's own platform (a guess from the browser; nothing is sent anywhere).
(function () {
  var ua = navigator.userAgent || '';
  var touchMac = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1; // iPadOS asks for desktop sites
  var p = /iPhone|iPad|iPod/.test(ua) || touchMac ? 'ios'
    : /Android/.test(ua) ? 'android'
    : /Macintosh|Mac OS X/.test(ua) ? 'mac'
    : /Windows/.test(ua) ? 'windows'
    : 'web'; // anything else (Linux, ChromeOS...): the browser version
  if (!p) return;
  var card = document.querySelector('.card[data-platform="' + p + '"]');
  if (!card) return;
  card.classList.add('mine');
  // your device first
  card.parentNode.insertBefore(card, card.parentNode.firstChild);
})();
