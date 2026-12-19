/* Koresque Kristmas: retire seasonal promotion after 25 Dec 2026, 23:59:59 Melbourne time (AEDT, UTC+11).
   Adds class "kristmas-ended" to <html>, which hides the Kristmas nav tab and the promotional
   price/offer and reveals the "festive offer has ended" state. On the homepages it also hides the
   Kristmas discount box (.k-home-offer) and restores the regular US$39.99 Complete set box
   (.k-regular-offer), via css/kristmas.css. Re-checks every minute so a page
   left open over midnight updates itself. */
(function () {
  var END = Date.parse('2026-12-26T00:00:00+11:00');
  function apply() {
    var ended = Date.now() >= END;
    document.documentElement.classList.toggle('kristmas-ended', ended);
    return ended;
  }
  apply();
  document.addEventListener('DOMContentLoaded', apply);
  setInterval(apply, 60000);
})();
