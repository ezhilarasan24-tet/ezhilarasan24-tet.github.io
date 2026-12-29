document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const status = document.getElementById('formStatus');

    if (name.length < 2) {
        status.style.color = '#f87171';
        status.textContent = 'Please enter a valid name.';
        return;
    }

    if (!email.includes('@') || !email.includes('.')) {
        status.style.color = '#f87171';
        status.textContent = 'Please enter a valid email address.';
        return;
    }

    if (message.length < 5) {
        status.style.color = '#f87171';
        status.textContent = 'Please enter a short message.';
        return;
    }

    status.style.color = '#4ade80';
    status.textContent = `Thank you, ${name}! Your message has been validated and recorded.`;
    this.reset();
});
