const isEnglish = document.documentElement.lang === 'en';
const formMessages = isEnglish ? {
  sending: 'Sending...',
  success: "Thank you! We'll be in touch soon.",
  error: 'Something went wrong. Please try again or email us at infostudybrew@gmail.com.'
} : {
  sending: 'Στέλνεται...',
  success: 'Ευχαριστούμε! Θα επικοινωνήσουμε μαζί σου σύντομα.',
  error: 'Κάτι πήγε στραβά. Δοκίμασε ξανά ή γράψε μας στο infostudybrew@gmail.com.'
};

const forms = document.querySelectorAll('form[data-form]');

forms.forEach((form) => {
  const button = form.querySelector('button[type="submit"]');
  const status = form.querySelector('.form-status');
  const buttonLabel = button.textContent;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    button.disabled = true;
    button.textContent = formMessages.sending;
    status.textContent = '';
    status.removeAttribute('data-state');

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });

      if (!response.ok) {
        throw new Error('Form submission failed');
      }

      form.reset();
      status.dataset.state = 'success';
      status.textContent = formMessages.success;
    } catch (error) {
      status.dataset.state = 'error';
      status.textContent = formMessages.error;
    } finally {
      button.disabled = false;
      button.textContent = buttonLabel;
    }
  });
});

document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const photoViewer = document.querySelector('#photo-viewer');
const photoViewerImage = photoViewer?.querySelector('img');
const photoClose = photoViewer?.querySelector('.photo-close');

document.querySelectorAll('.event-photo, .partner-photo').forEach((photo) => {
  photo.addEventListener('click', (event) => {
    if (!photoViewer || !photoViewerImage) return;
    event.preventDefault();
    photoViewerImage.src = photo.href;
    photoViewerImage.alt = photo.querySelector('img').alt;
    photoViewer.showModal();
  });
});

photoClose?.addEventListener('click', () => photoViewer.close());
photoViewer?.addEventListener('click', (event) => {
  if (event.target === photoViewer) photoViewer.close();
});
photoViewer?.addEventListener('close', () => {
  photoViewerImage?.removeAttribute('src');
});
