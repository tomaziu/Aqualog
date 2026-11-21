/* ÁquaLog — comportamento visual do admin (somente apresentação).
   Arquivo novo e independente: apenas alterna a classe "sidebar-collapsed" no <body>
   e fecha a gaveta mobile ao escolher um item. Nenhum arquivo JS existente foi alterado. */
(function () {
  var KEY = 'aqualog_sidebar_collapsed';
  var btn = document.getElementById('sidebarCollapse');
  function lerPref() { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
  function salvarPref(v) { try { localStorage.setItem(KEY, v ? '1' : '0'); } catch (e) {} }
  function aplicar(v) {
    document.body.classList.toggle('sidebar-collapsed', v);
    if (btn) btn.setAttribute('aria-expanded', String(!v));
  }
  aplicar(lerPref());
  if (btn) btn.addEventListener('click', function () {
    var v = !document.body.classList.contains('sidebar-collapsed');
    aplicar(v);
    salvarPref(v);
  });
  var sidebar = document.getElementById('sidebar');
  var nav = document.querySelector('.sidebar-nav');
  if (nav && sidebar) nav.addEventListener('click', function (e) {
    if (e.target.closest('button') && window.matchMedia('(max-width: 980px)').matches) {
      sidebar.classList.remove('mobile-show');
      sidebar.classList.add('mobile-hidden');
    }
  });
})();
