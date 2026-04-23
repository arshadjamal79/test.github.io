const storage = (() => {
  try {
    const key = '__pm_test__';
    window.localStorage.setItem(key, '1');
    window.localStorage.removeItem(key);
    return window.localStorage;
  } catch (error) {
    return {
      getItem(key) {
        const match = document.cookie.match(new RegExp(`(?:^|; )${key}=([^;]*)`));
        return match ? decodeURIComponent(match[1]) : null;
      },
      setItem(key, value) {
        document.cookie = `${key}=${encodeURIComponent(value)}; path=/; max-age=31536000; SameSite=Lax`;
      }
    };
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  const doc = document.documentElement;
  const body = document.body;
  const navToggle = document.querySelector('[data-nav-toggle]');
  const nav = document.querySelector('[data-nav]');
  const ageGate = document.querySelector('[data-age-gate]');
  const ageAccept = document.querySelector('[data-age-accept]');
  const ageExit = document.querySelector('[data-age-exit]');
  const cookieBanner = document.querySelector('[data-cookie-banner]');
  const cookieAccept = document.querySelector('[data-cookie-accept]');

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('is-open', !expanded);
    });
  }

  if (ageGate && ageAccept) {
    const acceptedAge = storage.getItem('pm_age_ok');
    if (!acceptedAge) {
      ageGate.hidden = false;
      body.classList.add('is-locked');
    }

    ageAccept.addEventListener('click', () => {
      storage.setItem('pm_age_ok', '1');
      ageGate.hidden = true;
      body.classList.remove('is-locked');
    });

    if (ageExit) {
      ageExit.addEventListener('click', () => {
        body.classList.remove('is-locked');
      });
    }
  }

  if (cookieBanner && cookieAccept) {
    const cookieChoice = storage.getItem('pm_cookie_ok');
    if (!cookieChoice) {
      cookieBanner.hidden = false;
    }

    cookieAccept.addEventListener('click', () => {
      storage.setItem('pm_cookie_ok', '1');
      cookieBanner.hidden = true;
    });
  }

  doc.classList.add('js-ready');
});
