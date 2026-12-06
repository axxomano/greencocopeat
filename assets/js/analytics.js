/* Google Analytics 4 event tracking for gogreencocopeat.com.
   The gtag snippet in each page's <head> loads GA4; this file only adds events. */
(function () {
  function track(name, params) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, params || {});
    }
  }

  // Enquiry forms: the submit event only fires after the browser's own
  // required-field checks pass. Listening in the capture phase leaves the
  // forms' own submit handlers untouched.
  var leadForms = {
    numberSubmit: 'callback_form',
    contactForm: 'contact_form'
  };

  document.addEventListener('submit', function (event) {
    var form = event.target;
    if (!form || !form.id || !leadForms[form.id]) return;
    track('generate_lead', {
      form_id: form.id,
      form_name: leadForms[form.id],
      page_location: window.location.href
    });
  }, true);

  // Email, phone and WhatsApp links.
  document.addEventListener('click', function (event) {
    var link = event.target.closest ? event.target.closest('a[href]') : null;
    if (!link) return;
    var href = link.getAttribute('href') || '';
    var lower = href.toLowerCase();
    var name = null;

    if (lower.indexOf('mailto:') === 0) {
      name = 'email_click';
    } else if (lower.indexOf('tel:') === 0) {
      name = 'phone_click';
    } else if (lower.indexOf('wa.me/') !== -1 || lower.indexOf('whatsapp.com/') !== -1 || lower.indexOf('whatsapp:') === 0) {
      name = 'whatsapp_click';
    }
    if (!name) return;

    track(name, {
      link_url: href.split('?')[0],
      link_text: ((link.textContent || '').trim() || link.getAttribute('aria-label') || '').slice(0, 100)
    });
  }, true);
})();
