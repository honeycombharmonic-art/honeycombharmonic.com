(() => {
  const button = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#navigation');
  if (button && nav) {
    document.documentElement.classList.add('js');
    button.hidden = false;
    const close = () => {
      button.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
      button.querySelector('span').textContent = '+';
    };
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
      button.querySelector('span').textContent = open ? '−' : '+';
    });
    nav.addEventListener('click', event => { if (event.target.closest('a')) close(); });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
        close();
        button.focus();
      }
    });
    matchMedia('(min-width: 961px)').addEventListener('change', close);
  }
  const copy = document.querySelector('.copy-email');
  if (copy && navigator.clipboard) {
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      const status = document.querySelector('.copy-status');
      try {
        await navigator.clipboard.writeText('honeycombharmonic@gmail.com');
        status.textContent = 'Email address copied.';
      } catch {
        status.textContent = 'Copy was unavailable. Select the email address above to copy it.';
      }
    });
  }
})();

// Review tools load only through an explicit review link.
if (new URLSearchParams(location.search).get('review') === '1') {
  const styles = document.createElement('link');
  styles.rel = 'stylesheet';
  styles.href = '/review.css';
  document.head.append(styles);
  const review = document.createElement('script');
  review.src = '/review.js';
  document.body.append(review);
}

// A general entry into Honeycomb Harmonic, independent of the saved product list.
(() => {
  const form = document.querySelector('[data-signup-form]');
  if (!form) return;
  const interest = new URLSearchParams(location.search).get('interest');
  const select = form.querySelector('[name="interest"]');
  if (['all', 'writing', 'bodywork', 'products'].includes(interest)) select.value = interest;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const button = form.querySelector('[type="submit"]');
    const status = form.querySelector('.signup-status');
    if (button.disabled) return;
    button.disabled = true;
    form.setAttribute('aria-busy', 'true');
    status.textContent = 'Sending your signup…';
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: {'Content-Type': 'application/x-www-form-urlencoded'},
        body: new URLSearchParams(new FormData(form)).toString()
      });
      if (!response.ok) throw new Error('Signup failed');
      location.assign('/join-thanks');
    } catch {
      status.textContent = 'Your signup could not be sent. Your details are still here. Please try again or write directly to Anson.';
      button.disabled = false;
      form.removeAttribute('aria-busy');
    }
  });
})();
