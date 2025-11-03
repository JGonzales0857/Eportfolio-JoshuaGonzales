document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();

  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', (e) => {
      const link = card.getAttribute('data-link') || '#';
      if (!link || link === '#' || link.trim() === '') {
        toast('This project link is not yet set. You can add it in the HTML file.');
        return;
      }
      window.open(link, '_blank', 'noopener');
    });

    card.tabIndex = 0;
    card.addEventListener('keypress', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') card.click();
    });
  });

  const sendBtn = document.getElementById('sendBtn');
  sendBtn.addEventListener('click', () => {
    const email = document.getElementById('visitorEmail').value.trim();
    const msg = document.getElementById('visitorMessage').value.trim();
    if (!email || !msg) {
      toast('Please enter your email and a short message before sending.');
      return;
    }
    const target = 'jagonzales@mcm.edu.ph'; 
    const subject = encodeURIComponent('Portfolio inquiry from ' + email);
    const body = encodeURIComponent(msg + '\n\n— sent from portfolio');
    window.location.href = `mailto:${target}?subject=${subject}&body=${body}`;
  });

  window.toast = function(txt) {
    const t = document.getElementById('toast');
    t.textContent = txt;
    t.classList.add('visible');
    setTimeout(()=> t.classList.remove('visible'), 3000);
  };

});
