(function () {
  'use strict';

  /* ===== 1. VARIABLES ===== */
  var filtroArea = 'all';
  var busqueda = '';

  var $areas = document.getElementById('areas');
  var $vacio = document.getElementById('vacio');

  var ESTADOS = {
    base: 'Se usa en la carrera',
    suggested: 'Sugerida',
    pending: 'Por definir'
  };

  /* ===== 2. LOGOS ===== */
  function normalizar(texto) {
    return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function iniciales(nombre) {
    var partes = nombre.replace(/\(.*?\)/g, '').split(/[\s\-]+/).filter(Boolean);
    var letras = partes.length > 1 ? partes[0][0] + partes[1][0] : nombre.slice(0, 2);
    return letras.toUpperCase();
  }

  /* Cuadrito con iniciales, para cuando no hay logo o no carga */
  function crearRespaldo(item) {
    var span = document.createElement('span');
    span.className = 'icono-letras';
    span.textContent = iniciales(item.name);
    var color = COLORES_RESPALDO[item.slug] || '#334155';
    span.style.color = color;
    span.style.background = color + '1f';
    span.style.borderColor = color;
    return span;
  }

  function crearIcono(item) {
    if (!item.icon) return crearRespaldo(item);

    var img = document.createElement('img');
    img.src = item.icon;
    img.alt = item.name;
    img.loading = 'lazy';
    img.addEventListener('error', function () {
      if (img.parentNode) img.parentNode.replaceChild(crearRespaldo(item), img);
    });
    return img;
  }

  /* ===== 3. TARJETAS ===== */
  function render() {
    $areas.innerHTML = '';
    var visibles = 0;

    AREAS.forEach(function (area, areaIdx) {
      if (filtroArea !== 'all' && filtroArea !== area.id) return;

      var items = [];
      area.items.forEach(function (it, i) {
        var coincide = !busqueda ||
          normalizar(it.name).indexOf(busqueda) !== -1 ||
          normalizar(area.title).indexOf(busqueda) !== -1;
        if (coincide) items.push({ item: it, idx: i });
      });

      if (!items.length) return;
      visibles++;

      var bloque = document.createElement('section');
      bloque.className = 'area-block';

      var cab = document.createElement('div');
      cab.className = 'area-header';

      var grupo = document.createElement('div');
      grupo.className = 'area-title-group';

      var punto = document.createElement('span');
      punto.className = 'area-dot';
      punto.style.background = area.color;
      punto.style.boxShadow = '0 0 10px ' + area.color;

      var titulo = document.createElement('h2');
      titulo.className = 'area-title';
      titulo.textContent = area.title;

      grupo.appendChild(punto);
      grupo.appendChild(titulo);

      var contador = document.createElement('span');
      contador.className = 'area-badge';
      contador.textContent = items.length + (items.length === 1 ? ' herramienta' : ' herramientas');

      cab.appendChild(grupo);
      cab.appendChild(contador);

      var grilla = document.createElement('div');
      grilla.className = 'icons-grid';

      items.forEach(function (o, pos) {
        var estado = o.item.status || 'base';

        var tile = document.createElement('button');
        tile.type = 'button';
        tile.className = 'tech-tile' + (estado === 'pending' ? ' is-pending' : '');
        tile.style.animationDelay = Math.min(pos * 25, 300) + 'ms';
        tile.dataset.area = areaIdx;
        tile.dataset.item = o.idx;
        tile.setAttribute('aria-label', 'Ver detalles de ' + o.item.name);

        if (estado === 'suggested' || estado === 'pending') {
          var dot = document.createElement('span');
          dot.className = 'status-dot ' + (estado === 'suggested' ? 'dot-sug' : 'dot-pen');
          dot.title = ESTADOS[estado];
          tile.appendChild(dot);
        }

        var caja = document.createElement('div');
        caja.className = 'tech-icon-wrap';
        caja.appendChild(crearIcono(o.item));

        var nombre = document.createElement('span');
        nombre.className = 'tech-name';
        nombre.textContent = o.item.name;

        tile.appendChild(caja);
        tile.appendChild(nombre);
        grilla.appendChild(tile);
      });

      bloque.appendChild(cab);
      bloque.appendChild(grilla);
      $areas.appendChild(bloque);
    });

    $vacio.hidden = visibles > 0;
  }
    /* ===== 4. BUSCADOR ===== */
  var $buscar = document.getElementById('buscar');

  $buscar.addEventListener('input', function (e) {
    busqueda = normalizar(e.target.value.trim());
    render();
  });

    /* ===== 5. FILTROS POR AREA ===== */
  var $pills = document.getElementById('pills');

  function crearPills() {
    var datos = [{ id: 'all', title: 'Todas' }].concat(AREAS);
    datos.forEach(function (a) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'pill' + (a.id === 'all' ? ' active' : '');
      b.dataset.area = a.id;
      b.textContent = a.title;
      $pills.appendChild(b);
    });

    $pills.addEventListener('click', function (e) {
      var b = e.target.closest('.pill');
      if (!b) return;
      Array.prototype.forEach.call($pills.children, function (p) {
        p.classList.remove('active');
      });
      b.classList.add('active');
      filtroArea = b.dataset.area;
      render();
    });
  }
  /* ===== 6. CONTADORES ===== */
  var totalHerramientas = 0;
  AREAS.forEach(function (a) { totalHerramientas += a.items.length; });

  document.getElementById('chip-areas').textContent = AREAS.length + ' áreas';
  document.getElementById('chip-total').textContent = totalHerramientas + ' herramientas';
  crearPills();
    /* ===== 7. FICHA DE DETALLE ===== */
  var tileActivo = null;

  var $modal = document.getElementById('tec-modal');
  var $cerrar = document.getElementById('tec-cerrar');
  var $logo = document.getElementById('tec-logo');
  var $titulo = document.getElementById('tec-titulo');
  var $area = document.getElementById('tec-area');
  var $estado = document.getElementById('tec-estado');
  var $desc = document.getElementById('tec-desc');
  var $learn = document.getElementById('tec-learn');

  function abrirModal(areaIdx, itemIdx, tile) {
    var area = AREAS[areaIdx];
    var item = area.items[itemIdx];
    var estado = item.status || 'base';
    tileActivo = tile;

    $logo.innerHTML = '';
    $logo.appendChild(crearIcono(item));
    $titulo.textContent = item.name;
    $area.textContent = area.title;
    $estado.textContent = ESTADOS[estado];
    $estado.className = 'tec-estado ' + estado;
    $desc.textContent = item.desc;
    $learn.textContent = item.learn;

    $modal.classList.add('open');
    $cerrar.focus();
  }

  function cerrarModal() {
    $modal.classList.remove('open');
    if (tileActivo) tileActivo.focus();
  }

  /* Un solo escuchador para todos los cuadritos */
  $areas.addEventListener('click', function (e) {
    var tile = e.target.closest('.tech-tile');
    if (!tile) return;
    abrirModal(Number(tile.dataset.area), Number(tile.dataset.item), tile);
  });

  $cerrar.addEventListener('click', cerrarModal);

  $modal.addEventListener('click', function (e) {
    if (e.target === $modal) cerrarModal();
  });
    /* ===== 8. TECLADO ===== */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && $modal.classList.contains('open')) cerrarModal();
  });
  /* ===== ARRANQUE ===== */
  render();
})();