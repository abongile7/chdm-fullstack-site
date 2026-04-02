
const menuButton = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
}

document.querySelectorAll('.ajax-form').forEach((form) => {
  const status = form.querySelector('.form-status');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    status.textContent = 'Submitting...';
    status.className = 'form-status';
    const endpoint = form.dataset.endpoint;
    const formData = new FormData(form);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: formData
      });
      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        throw new Error(payload.message || 'Submission failed.');
      }
      status.textContent = `${payload.message} Reference: ${payload.reference || 'Saved'}`;
      status.classList.add('success');
      form.reset();
    } catch (error) {
      status.textContent = error.message || 'Something went wrong.';
      status.classList.add('error');
    }
  });
});

const wardForm = document.getElementById('ward-lookup-form');
if (wardForm) {
  const resultsTarget = document.getElementById('ward-results');
  wardForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const q = new FormData(wardForm).get('q') || '';
    const response = await fetch(`/api/lookup/ward?q=${encodeURIComponent(q)}`);
    const payload = await response.json();
    resultsTarget.innerHTML = payload.results.length
      ? payload.results.map((ward) => `
        <article class="list-card">
          <h3>${ward.area}, ${ward.municipality}</h3>
          <p><strong>${ward.ward}</strong> · ${ward.councillor}</p>
          <p>${ward.notes}</p>
        </article>
      `).join('')
      : `<article class="list-card"><h3>No match found</h3><p>Try Komani, Whittlesea, Cala or Engcobo.</p></article>`;
  });
}

document.querySelectorAll('.filter-input').forEach((input) => {
  input.addEventListener('input', () => {
    const query = input.value.trim().toLowerCase();
    const targetSelector = input.dataset.filterTarget;
    const sourceSelector = input.dataset.filterSource;
    document.querySelectorAll(targetSelector).forEach((card) => {
      const text = sourceSelector
        ? Array.from(card.querySelectorAll(sourceSelector)).map((node) => node.textContent).join(' ').toLowerCase()
        : card.textContent.toLowerCase();
      card.style.display = text.includes(query) ? '' : 'none';
    });
  });
});
