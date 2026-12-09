// Sets the theme before first paint (architecture 3.7). Default is always "paper";
// only "paper" and "rock" are accepted from storage.
(function () {
  var theme = 'paper';
  try {
    var stored = window.localStorage.getItem('e2r:theme');
    if (stored === 'paper' || stored === 'rock') theme = stored;
  } catch {
    // Storage blocked: keep the default.
  }
  document.documentElement.setAttribute('data-theme', theme);
})();
