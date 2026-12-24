const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  menuToggle.textContent = isOpen ? '×' : '☰';
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

// Filter event cards by category.
const filters = document.querySelectorAll('.filter');
const eventCards = document.querySelectorAll('.event-card');
filters.forEach(button => {
  button.addEventListener('click', () => {
    filters.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const category = button.dataset.filter;
    eventCards.forEach(card => {
      card.hidden = category !== 'all' && card.dataset.category !== category;
    });
  });
});

// Front-end demo registration: validates fields and displays a confirmation.
// Connect this handler to a backend/database to store real registrations.
const registrationForm = document.getElementById('registrationForm');
const formMessage = document.getElementById('formMessage');
const toast = document.getElementById('toast');
registrationForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!registrationForm.checkValidity()) {
    registrationForm.reportValidity();
    return;
  }
  const data = new FormData(registrationForm);
  const participant = data.get('fullName').trim();
  const selectedEvent = data.get('eventChoice');
  formMessage.textContent = `Thanks, ${participant}! Your demo registration for ${selectedEvent} is complete. This prototype does not send data to a server.`;
  formMessage.className = 'form-message success';
  toast.textContent = 'Registration details validated successfully!';
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 3500);
  registrationForm.reset();
});
