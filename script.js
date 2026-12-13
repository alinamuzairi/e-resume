function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

function printResume() {
  window.print();
}

document.addEventListener('DOMContentLoaded', function () {
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const senderName = document.getElementById('senderName').value.trim();
      const senderEmail = document.getElementById('senderEmail').value.trim();
      const message = document.getElementById('message').value.trim();

      if (senderName === '' || senderEmail === '' || message === '') {
        formFeedback.style.color = '#DC2626';
        formFeedback.textContent = 'Please complete all required fields (*) before submitting.';
        return;
      }

      formFeedback.style.color = '#15803D';
      formFeedback.textContent = 'Thank you, ' + senderName + '! Your inquiry has been received by Nor Alina Natasha Binti Muzairi.';
      contactForm.reset();
    });
  }
});
