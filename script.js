document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('pigmentForm');
  const feedback = document.getElementById('formFeedback');

  if (!form || !feedback) {
    return;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nameInput = document.getElementById('visitorName');
    const colorSelect = document.getElementById('favoriteColor');
    const noteInput = document.getElementById('visitorNote');

    const name = nameInput.value.trim();
    const color = colorSelect.value.trim();
    const note = noteInput.value.trim();

    if (!name || !color || !note) {
      feedback.innerHTML = `
        <div class="error-card">
          Lütfen ad soyad, favori pigment ve kısa yorum alanlarının tamamını doldur.
        </div>
      `;
      return;
    }

    const safeName = escapeHtml(name);
    const safeColor = escapeHtml(color);
    const safeNote = escapeHtml(note);

    feedback.innerHTML = `
      <div class="result-card">
        <p><strong>Kaydedilen Not</strong></p>
        <p><strong>Ziyaretçi:</strong> ${safeName}</p>
        <p><strong>Seçilen Renk:</strong> ${safeColor}</p>
        <p><strong>Not:</strong> ${safeNote}</p>
      </div>
    `;
  });

  form.addEventListener('reset', () => {
    feedback.innerHTML = '';
  });
});

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}