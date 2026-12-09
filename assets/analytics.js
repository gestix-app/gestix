// Google Analytics 4 (G-S56KC7910G) y eventos de conversión de gestix.com.ar.
// Se carga en todas las páginas. Eventos que envía:
//   clic_prueba_gratis  -> links a app.gestix.com.ar/prueba-gratis
//   clic_elegir_plan    -> links a app.gestix.com.ar/suscribirse (parámetro plan)
//   clic_ingresar       -> links a la raíz de app.gestix.com.ar
// Cada evento lleva "ubicacion": header, menu, hero, planes, barra_movil, footer, etc.
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag('js', new Date());
gtag('config', 'G-S56KC7910G');

(function () {
  function ubicacion(a) {
    if (a.closest('.mobile-cta')) return 'barra_movil';
    if (a.closest('.navlinks, .gx-links')) return 'menu';
    if (a.closest('header')) return 'header';
    if (a.closest('footer')) return 'footer';
    var section = a.closest('section[id]');
    if (section) return section.id;
    if (a.closest('section.cta')) return 'cta_final';
    return 'pagina';
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var url;
    try { url = new URL(a.href, location.href); } catch (err) { return; }
    if (url.hostname !== 'app.gestix.com.ar') return;

    var path = url.pathname.replace(/\/+$/, '');
    var params = { ubicacion: ubicacion(a), texto: a.textContent.trim().slice(0, 60) };

    if (path === '/prueba-gratis') {
      gtag('event', 'clic_prueba_gratis', params);
    } else if (path === '/suscribirse') {
      params.plan = url.searchParams.get('plan') || '';
      gtag('event', 'clic_elegir_plan', params);
    } else if (path === '') {
      gtag('event', 'clic_ingresar', params);
    }
  });
})();
