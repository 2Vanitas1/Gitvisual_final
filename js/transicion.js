(function () {
  document.body.classList.add('page-enter');

  window.addEventListener('pageshow', function (e) {
    if (e.persisted) document.body.classList.remove('is-leaving');
  });

  document.addEventListener('click', function (e) {
    const link = e.target.closest('a[data-transition]');
    if (!link) return;
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey) return;

    e.preventDefault();
    const url = link.href;
    document.body.classList.add('is-leaving');
    setTimeout(function () {
      window.location.href = url;
    }, 500);
  });
})();