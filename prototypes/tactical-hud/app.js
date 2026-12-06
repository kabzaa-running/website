const cityPreviews = {
  Mumbai: {
    title: 'Marine Drive 5K Tempo',
    sub: 'Rohan Deshmukh · Mumbai · Today 06:24',
    path: 'M 36 132 L 96 118 L 154 88 L 222 92 L 284 56 L 356 44',
    sx: 36, sy: 132, ex: 356, ey: 44,
    dist: '5.14 km',
    pace: '4:38 /km',
    elev: '+24 m',
    segment: 'Segment: Nariman Point Straight (1.8 km)',
    leaders: [
      { name: '1. Rohan Deshmukh', time: '07:42' },
      { name: '2. Meera Nair', time: '07:58' },
      { name: '3. Kabir Malhotra', time: '08:14' }
    ]
  },
  Delhi: {
    title: 'Lodhi Garden Morning Loop',
    sub: 'Ananya Verma · Delhi · Today 06:08',
    path: 'M 52 126 L 128 60 L 246 46 L 332 96 L 268 142 L 68 134',
    sx: 52, sy: 126, ex: 68, ey: 134,
    dist: '6.40 km',
    pace: '4:52 /km',
    elev: '+42 m',
    segment: 'Segment: Lodhi Perimeter Track (2.4 km)',
    leaders: [
      { name: '1. Ananya Verma', time: '10:18' },
      { name: '2. Siddharth Rao', time: '10:31' },
      { name: '3. Vikram Sethi', time: '10:55' }
    ]
  },
  Bangalore: {
    title: 'Cubbon Park Canopy Run',
    sub: 'Karthik Hegde · Bangalore · Today 06:40',
    path: 'M 48 92 L 116 42 L 210 68 L 290 38 L 352 112 L 240 144',
    sx: 48, sy: 92, ex: 240, ey: 144,
    dist: '8.20 km',
    pace: '5:04 /km',
    elev: '+78 m',
    segment: 'Segment: Queen Victoria Climb (1.2 km)',
    leaders: [
      { name: '1. Karthik Hegde', time: '05:12' },
      { name: '2. Divya Menon', time: '05:29' },
      { name: '3. Arjun Krishnan', time: '05:44' }
    ]
  },
  Pune: {
    title: 'Vetal Tekdi Ridge',
    sub: 'Pranav Kulkarni · Pune · Yesterday 06:15',
    path: 'M 40 144 L 112 104 L 188 48 L 268 74 L 348 36',
    sx: 40, sy: 144, ex: 348, ey: 36,
    dist: '7.05 km',
    pace: '5:22 /km',
    elev: '+164 m',
    segment: 'Segment: Tekdi Quarry Ascent (1.4 km)',
    leaders: [
      { name: '1. Pranav Kulkarni', time: '06:48' },
      { name: '2. Neha Joshi', time: '07:02' },
      { name: '3. Omkar Patil', time: '07:19' }
    ]
  },
  Kolkata: {
    title: 'Maidan Victoria Loop',
    sub: 'Sourav Chatterjee · Kolkata · Today 05:55',
    path: 'M 64 136 L 92 52 L 218 42 L 336 72 L 312 140 L 82 138',
    sx: 64, sy: 136, ex: 82, ey: 138,
    dist: '9.10 km',
    pace: '4:46 /km',
    elev: '+18 m',
    segment: 'Segment: Red Road Mile (1.6 km)',
    leaders: [
      { name: '1. Sourav Chatterjee', time: '06:34' },
      { name: '2. Riya Sen', time: '06:51' },
      { name: '3. Debashish Roy', time: '07:08' }
    ]
  }
};

const cityBtns = document.querySelectorAll('.city-btn');
const citySelect = document.getElementById('waitlist-city');
const previewTitle = document.getElementById('preview-title');
const previewSub = document.getElementById('preview-sub');
const routePath = document.getElementById('route-path');
const routeStart = document.getElementById('route-start');
const routeEnd = document.getElementById('route-end');
const mDist = document.getElementById('m-dist');
const mPace = document.getElementById('m-pace');
const mElev = document.getElementById('m-elev');
const lbName = document.getElementById('lb-name');
const lbList = document.getElementById('lb-list');

cityBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    cityBtns.forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');

    const city = btn.dataset.city;
    const data = cityPreviews[city];
    if (!data) return;

    previewTitle.textContent = data.title;
    previewSub.textContent = data.sub;
    routePath.setAttribute('d', data.path);
    routeStart.setAttribute('cx', data.sx);
    routeStart.setAttribute('cy', data.sy);
    routeEnd.setAttribute('cx', data.ex);
    routeEnd.setAttribute('cy', data.ey);
    mDist.textContent = data.dist;
    mPace.textContent = data.pace;
    mElev.textContent = data.elev;
    lbName.textContent = data.segment;

    lbList.innerHTML = data.leaders
      .map(
        (row, idx) =>
          `<li class="${idx === 0 ? 'is-leader' : ''}"><span>${row.name}</span><span class="mono">${row.time}</span></li>`
      )
      .join('');

    if (citySelect) {
      citySelect.value = city;
    }
  });
});

const waitlistForm = document.getElementById('waitlist');
const emailInput = document.getElementById('waitlist-email');
const feedback = document.getElementById('form-feedback');

if (waitlistForm) {
  waitlistForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    const city = citySelect.value;

    if (!email || !email.includes('@') || !email.includes('.')) {
      feedback.textContent = 'Enter a valid email address to join the beta list.';
      feedback.classList.add('is-error');
      emailInput.focus();
      return;
    }

    feedback.classList.remove('is-error');
    feedback.textContent = `Added ${email} for the ${city} beta on iOS & Android.`;
    emailInput.value = '';
  });
}
