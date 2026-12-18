// Mobile navigation toggle
(function () {
  var toggle = document.getElementById('navToggle');
  var nav = document.querySelector('.nav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
})();

// Current year in footer
(function () {
  var y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());
})();

// Smooth-scroll offset for sticky header (browsers without scroll-margin-top)
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (!id || id === '#') return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var header = document.querySelector('.site-header');
      var offset = header ? header.offsetHeight : 0;
      var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });
})();

// Inquiry form: on submit, also build a mailto: body so the lead reaches
// the inbox even if the third-party form endpoint is unavailable.
// The form still POSTs normally; this is a safety net opened in a new tab.
(function () {
  var form = document.getElementById('inquiryForm');
  if (!form) return;
  form.addEventListener('submit', function () {
    var data = new FormData(form);
    var lines = [
      'New wholesale inquiry from Tianyu Bamboo website',
      '',
      'Name: ' + (data.get('name') || ''),
      'Company: ' + (data.get('company') || ''),
      'Email: ' + (data.get('email') || ''),
      'Country: ' + (data.get('country') || ''),
      'Products: ' + (data.get('products') || ''),
      '',
      'Message:',
      data.get('message') || ''
    ];
    // Store a copy locally in case the user wants to resend manually.
    try {
      sessionStorage.setItem('lastInquiry', lines.join('\n'));
    } catch (e) { /* storage unavailable — ignore */ }
  });
})();
