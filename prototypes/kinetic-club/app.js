// Set your Formspree, Supabase, or custom waitlist API endpoint URL here.
// When empty, submissions are validated and stored locally in localStorage as a preview fallback.
const WAITLIST_ENDPOINT = '';

const toggleBtns = document.querySelectorAll('.toggle-btn');
const loopPoly = document.getElementById('loop-poly');
const loopLine = document.getElementById('loop-line');
const loopEnd = document.getElementById('loop-end');
const capResult = document.getElementById('cap-result');
const capFinish = document.getElementById('cap-finish');
const capNote = document.getElementById('cap-note');

toggleBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    toggleBtns.forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');

    if (btn.dataset.mode === 'closed') {
      loopPoly.setAttribute('opacity', '1');
      loopLine.setAttribute('d', 'M 64 64 L 186 34 L 294 88 L 226 144 L 82 126 Z');
      loopLine.setAttribute('stroke', '#e5a00d');
      loopEnd.setAttribute('cx', '74');
      loopEnd.setAttribute('cy', '72');
      capResult.textContent = '0.82 km² captured';
      capResult.className = 'readout-val accent';
      capFinish.textContent = '95 m from start';
      capNote.textContent = 'Finished within 200 m of your start point, so the enclosed polygon is captured.';
    } else {
      loopPoly.setAttribute('opacity', '0');
      loopLine.setAttribute('d', 'M 64 64 L 296 124');
      loopLine.setAttribute('stroke', '#e5484d');
      loopEnd.setAttribute('cx', '296');
      loopEnd.setAttribute('cy', '124');
      capResult.textContent = '0 m² captured';
      capResult.className = 'readout-val negative';
      capFinish.textContent = 'Out-and-back line';
      capNote.textContent = 'Straight lines and unclosed routes enclose no area. Finish within 200 m of start to capture.';
    }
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

const likeBtns = document.querySelectorAll('.feed-action-btn[aria-label="Like post"]');
likeBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const liked = btn.classList.toggle('liked');
    btn.setAttribute('aria-pressed', String(liked));
  });
});

const clubForm = document.getElementById('join');
const clubEmail = document.getElementById('club-email');
const clubCity = document.getElementById('club-city');
const clubSubmit = document.getElementById('club-submit');
const clubMsg = document.getElementById('club-msg');

async function submitWaitlist(email, city) {
  if (WAITLIST_ENDPOINT) {
    const res = await fetch(WAITLIST_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ email, city, prototype: 'warm-track', submittedAt: new Date().toISOString() })
    });
    if (!res.ok) {
      throw new Error(`Waitlist request failed (${res.status})`);
    }
    return 'remote';
  }

  try {
    const key = 'kabzaa_waitlist_preview';
    const existing = JSON.parse(localStorage.getItem(key) || '[]');
    existing.push({ email, city, prototype: 'warm-track', submittedAt: new Date().toISOString() });
    localStorage.setItem(key, JSON.stringify(existing));
  } catch (_) {
    // Ignore storage errors in restricted contexts.
  }
  return 'local';
}

if (clubForm) {
  clubForm.addEventListener('submit', async (e) => {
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
    clubSubmit.disabled = true;
    clubSubmit.textContent = 'Submitting...';

    try {
      await submitWaitlist(email, city);
      clubMsg.textContent = `Added ${email} to the ${city} beta waitlist.`;
      clubEmail.value = '';
    } catch (err) {
      clubMsg.textContent = 'Could not submit right now. Please try again in a moment.';
      clubMsg.classList.add('is-error');
    } finally {
      clubSubmit.disabled = false;
      clubSubmit.textContent = 'Join beta waitlist';
    }
  });
}
