(function () {
  // Мобильное меню
  var burger = document.querySelector('.burger'), nav = document.querySelector('.nav');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  }
  burger.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); burger.focus(); }
  });

  // Калькулятор стоимости
  var form = document.getElementById('calc');
  if (!form) return;

  // Цены в месяц, ₽. Меняете тариф — поправьте и здесь, и на странице obsluzhivanie.html
  var PRICES = {
    ip:  { patent: 3000, usn6: 4000, usn15: 5000, osno: 6000 },
    ooo: { usn6: 5000, usn15: 6000, osno: 7000 }
  };
  var FULL = 1000;      // за каждого из первых двух работников
  var REDUCED = 500;    // за каждого, начиная с третьего
  var MAX_STAFF = 30;

  var staff = 0;
  function $(id) { return document.getElementById(id); }

  function money(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0') + '\u00a0₽'; }
  function people(n) {
    var d = n % 10, h = n % 100;
    return n + '\u00a0' + (d === 1 && h !== 11 ? 'работника' : 'работников');
  }

  function render() {
    var type = form.elements.type.value;
    var patent = $('patent');
    patent.hidden = type === 'ooo';
    if (type === 'ooo' && form.elements.tax.value === 'patent') form.elements.tax.value = 'usn6';

    var base = PRICES[type][form.elements.tax.value];
    var extra = Math.min(staff, 2) * FULL + Math.max(staff - 2, 0) * REDUCED;
    var total = base + extra;

    form.querySelector('output').textContent = staff;
    $('base').textContent = money(base);
    $('staff-label').textContent = staff ? 'За ' + people(staff) : 'Без работников';
    $('extra').textContent = money(extra);
    $('sum').textContent = money(total);
    $('what').href = 'obsluzhivanie.html#' + type;
  }

  form.addEventListener('change', render);
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  form.querySelectorAll('[data-step]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      staff = Math.max(0, Math.min(MAX_STAFF, staff + Number(btn.dataset.step)));
      render();
    });
  });
  render();
})();
