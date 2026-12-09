// Menú móvil del header compartido de las páginas secundarias.
(function () {
  var btn = document.querySelector('.gx-menu');
  var links = document.getElementById('gx-links');
  if (!btn || !links) return;
  function setOpen(open) {
    links.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  }
  btn.addEventListener('click', function () {
    setOpen(!links.classList.contains('is-open'));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && links.classList.contains('is-open')) {
      setOpen(false);
      btn.focus();
    }
  });
})();
