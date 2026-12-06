const toggleBtns = document.querySelectorAll('.toggle-btn');
const viewSplits = document.getElementById('view-splits');
const viewSegments = document.getElementById('view-segments');

toggleBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    toggleBtns.forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');

    const showSplits = btn.dataset.view === 'splits';
    viewSplits.hidden = !showSplits;
    viewSegments.hidden = showSplits;
  });
});

const tabBtns = document.querySelectorAll('.tab-btn');
const panels = {
  tracking: document.getElementById('tab-tracking'),
  feed: document.getElementById('tab-feed'),
  segments: document.getElementById('tab-segments')
};

tabBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    tabBtns.forEach((b) => {
      b.classList.remove('is-active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('is-active');
    btn.setAttribute('aria-selected', 'true');

    Object.entries(panels).forEach(([key, panel]) => {
      const show = key === btn.dataset.tab;
      panel.hidden = !show;
      panel.classList.toggle('is-active', show);
    });
  });
});

const clubForm = document.getElementById('join');
const clubEmail = document.getElementById('club-email');
const clubCity = document.getElementById('club-city');
const clubMsg = document.getElementById('club-msg');

if (clubForm) {
  clubForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = clubEmail.value.trim();
    const city = clubCity.value;

    if (!email || !email.includes('@') || !email.includes('.')) {
      clubMsg.textContent = 'Enter a valid email address.';
      clubMsg.classList.add('is-error');
      clubEmail.focus();
      return;
    }

    clubMsg.classList.remove('is-error');
    clubMsg.textContent = `Added ${email} to the ${city} beta waitlist.`;
    clubEmail.value = '';
  });
}
