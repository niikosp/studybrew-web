(function () {
  const gaMeasurementId = 'G-FJTVTQZW7K';
  const storageKey = 'sb_cookie_consent';
  const isEnglish = document.documentElement.lang === 'en';
  const bannerCopy = isEnglish ? {
    ariaLabel: 'Cookie consent',
    message: 'We use cookies to measure site traffic through Google Analytics. You can accept or reject them. Read more in the',
    privacyUrl: 'privacy.en.html#cookies',
    privacyLink: 'Cookie Policy',
    reject: 'Reject',
    accept: 'Accept'
  } : {
    ariaLabel: 'Συναίνεση cookies',
    message: 'Χρησιμοποιούμε cookies για να μετράμε την επισκεψιμότητα του site μέσω Google Analytics. Μπορείς να τα αποδεχτείς ή να τα απορρίψεις. Δες περισσότερα στην',
    privacyUrl: 'privacy.html#cookies',
    privacyLink: 'Πολιτική Cookies',
    reject: 'Απόρριψη',
    accept: 'Αποδοχή'
  };

  function getConsent() {
    try {
      return localStorage.getItem(storageKey);
    } catch (error) {
      return null;
    }
  }

  function setConsent(value) {
    try {
      localStorage.setItem(storageKey, value);
    } catch (error) {
      return;
    }
  }

  function setAnalyticsDisabled(disabled) {
    window[`ga-disable-${gaMeasurementId}`] = disabled;
  }

  function loadGoogleAnalytics() {
    setAnalyticsDisabled(false);
    if (window.__sbGaLoaded) {
      if (window.gtag) {
        window.gtag('consent', 'update', { analytics_storage: 'granted' });
      }
      return;
    }

    window.__sbGaLoaded = true;
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('consent', 'default', { analytics_storage: 'granted' });
    gtag('config', gaMeasurementId);
  }

  function deleteAnalyticsCookies() {
    const hostParts = window.location.hostname.split('.');
    const domains = hostParts.map((_, index) => hostParts.slice(index).join('.'));

    document.cookie.split(';').forEach((cookie) => {
      const name = cookie.split('=')[0].trim();
      if (name !== '_ga' && !name.startsWith('_ga_')) return;

      const expired = `${name}=; Max-Age=0; path=/`;
      document.cookie = expired;
      domains.forEach((domain) => {
        document.cookie = `${expired}; domain=${domain}`;
      });
    });
  }

  function disableGoogleAnalytics() {
    setAnalyticsDisabled(true);
    if (window.gtag) {
      window.gtag('consent', 'update', { analytics_storage: 'denied' });
    }
    deleteAnalyticsCookies();
  }

  function hideBanner() {
    const banner = document.getElementById('sb-choices-banner');
    if (banner) banner.remove();
  }

  function buildBanner() {
    const banner = document.createElement('div');
    banner.id = 'sb-choices-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-live', 'polite');
    banner.setAttribute('aria-label', bannerCopy.ariaLabel);
    banner.innerHTML =
      '<div class="sb-choices-inner"><p>' + bannerCopy.message +
      ' <a href="' + bannerCopy.privacyUrl + '">' + bannerCopy.privacyLink + '</a>.</p>' +
      '<div class="sb-choices-actions">' +
      '<button type="button" id="sb-choices-reject" class="sb-choices-btn sb-choices-btn-secondary">' + bannerCopy.reject + '</button>' +
      '<button type="button" id="sb-choices-accept" class="sb-choices-btn sb-choices-btn-primary">' + bannerCopy.accept + '</button>' +
      '</div></div>';
    document.body.appendChild(banner);

    banner.querySelector('#sb-choices-accept').addEventListener('click', () => {
      setConsent('granted');
      loadGoogleAnalytics();
      hideBanner();
    });
    banner.querySelector('#sb-choices-reject').addEventListener('click', () => {
      setConsent('denied');
      disableGoogleAnalytics();
      hideBanner();
    });
  }

  function showBanner() {
    if (!document.getElementById('sb-choices-banner')) buildBanner();
  }

  window.sbOpenCookieSettings = showBanner;

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-sb-choices]').forEach((button) => {
      button.addEventListener('click', showBanner);
    });

    const consent = getConsent();
    if (consent === 'granted') {
      loadGoogleAnalytics();
    } else if (consent === 'denied') {
      disableGoogleAnalytics();
    } else {
      showBanner();
    }
  });
})();
