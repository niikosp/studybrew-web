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

  function disableGoogleAnalytics() {
    setAnalyticsDisabled(true);
    if (window.gtag) {
      window.gtag('consent', 'update', { analytics_storage: 'denied' });
    }
  }

  function hideBanner() {
    const banner = document.getElementById('cookie-consent-banner');
    if (banner) banner.remove();
  }

  function buildBanner() {
    const banner = document.createElement('div');
    banner.id = 'cookie-consent-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-live', 'polite');
    banner.setAttribute('aria-label', bannerCopy.ariaLabel);
    banner.innerHTML =
      '<div class="cookie-consent-inner"><p>' + bannerCopy.message +
      ' <a href="' + bannerCopy.privacyUrl + '">' + bannerCopy.privacyLink + '</a>.</p>' +
      '<div class="cookie-consent-actions">' +
      '<button type="button" id="cookie-consent-reject" class="cookie-btn cookie-btn-secondary">' + bannerCopy.reject + '</button>' +
      '<button type="button" id="cookie-consent-accept" class="cookie-btn cookie-btn-primary">' + bannerCopy.accept + '</button>' +
      '</div></div>';
    document.body.appendChild(banner);

    banner.querySelector('#cookie-consent-accept').addEventListener('click', () => {
      setConsent('granted');
      loadGoogleAnalytics();
      hideBanner();
    });
    banner.querySelector('#cookie-consent-reject').addEventListener('click', () => {
      setConsent('denied');
      disableGoogleAnalytics();
      hideBanner();
    });
  }

  function showBanner() {
    if (!document.getElementById('cookie-consent-banner')) buildBanner();
  }

  window.sbOpenCookieSettings = showBanner;

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-cookie-settings]').forEach((button) => {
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
