const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
  navigation?.classList.toggle('is-open', !isOpen);
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('is-open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Abrir menú');
  });
});

const priceButtons = document.querySelectorAll('.period-button');
const priceElements = document.querySelectorAll('.price-amount[data-monthly]');
const periodNames = { monthly: 'Mensual', quarterly: 'Trimestral', halfyear: 'Semestral', annual: 'Anual' };
const periodSummaries = { monthly: 'Mostrando el valor por mes.', quarterly: 'Mostrando el valor total por 3 meses.', halfyear: 'Mostrando el valor total por 6 meses.', annual: 'Mostrando el valor total por 12 meses.' };
const WHATSAPP_NUMBER = '56962194525';
// El enlace compartido permite que cada persona complete los datos del plan en Mercado Pago.
const MERCADO_PAGO_LINKS = { DEFAULT: 'https://link.mercadopago.cl/laoficinacf' };

function updatePurchaseLinks() {
  const period = document.querySelector('.period-button.is-active')?.dataset.period || 'monthly';
  document.querySelectorAll('.buy-link').forEach((link) => {
    const plan = link.dataset.plan;
    const paymentUrl = MERCADO_PAGO_LINKS[`${plan}:${period}`] || MERCADO_PAGO_LINKS[plan] || MERCADO_PAGO_LINKS.DEFAULT;
    if (paymentUrl) {
      link.href = paymentUrl;
      link.textContent = 'Comprar por Mercado Pago ↗';
    } else {
      const message = `Hola, quiero comprar el plan ${plan} (${periodNames[period]}). ¿Me ayudan a completar el pago?`;
      link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      link.textContent = plan === 'DAY PASS' ? 'Coordinar por WhatsApp ↗' : 'Comprar por WhatsApp ↗';
    }
  });
}

priceButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const period = button.dataset.period;
    priceButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    priceElements.forEach((price) => {
      price.textContent = `$${price.dataset[period]}`;
      price.setAttribute('aria-label', `${periodNames[period]}: ${price.textContent}`);
    });
    document.querySelector('#price-period-summary').textContent = periodSummaries[period];
    updatePurchaseLinks();
  });
});

document.querySelector('#trial-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const message = `Hola, soy ${form.get('name')}. Quiero coordinar una clase de prueba de ${form.get('class')}. Me acomoda: ${form.get('schedule')}.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});

updatePurchaseLinks();

const revealItems = document.querySelectorAll('.intro-content, .value-strip, .class-card, .day-card, .booking-callout, .trial-copy, .trial-form, .price-card, .location-copy, .map-frame, .faq-list, .instagram-copy, .instagram-profile-card');
document.body.classList.add('motion-ready');
revealItems.forEach((item, index) => {
  item.classList.add('reveal');
  item.style.setProperty('--reveal-delay', `${(index % 4) * 80}ms`);
});
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

document.querySelector('#year').textContent = new Date().getFullYear();
