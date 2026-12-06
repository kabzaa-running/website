const metroFeed = {
  delhi: {
    runner: 'Ananya Verma',
    meta: 'Delhi · Today at 06:12',
    title: 'Lodhi Garden Morning Loop',
    path: 'M 48 112 L 116 44 L 224 36 L 308 82 L 246 124 L 64 116',
    sx: 48, sy: 112, ex: 64, ey: 116,
    dist: '6.40 km',
    pace: '4:52 /km',
    elev: '+42 m',
    seg: 'Matched segment: Lodhi Perimeter (2.4 km)',
    rank: '#1 · 10:18',
    kudos: 14
  },
  mumbai: {
    runner: 'Rohan Deshmukh',
    meta: 'Mumbai · Today at 06:24',
    title: 'Marine Drive 5K Tempo',
    path: 'M 36 116 L 108 102 L 176 74 L 248 80 L 324 36',
    sx: 36, sy: 116, ex: 324, ey: 36,
    dist: '5.14 km',
    pace: '4:38 /km',
    elev: '+24 m',
    seg: 'Matched segment: Nariman Point Straight (1.8 km)',
    rank: '#1 · 07:42',
    kudos: 19
  },
  bangalore: {
    runner: 'Karthik Hegde',
    meta: 'Bangalore · Today at 06:40',
    title: 'Cubbon Park Canopy Run',
    path: 'M 44 84 L 112 36 L 198 62 L 274 32 L 326 98 L 224 126',
    sx: 44, sy: 84, ex: 224, ey: 126,
    dist: '8.20 km',
    pace: '5:04 /km',
    elev: '+78 m',
    seg: 'Matched segment: Queen Victoria Climb (1.2 km)',
    rank: '#2 · 05:12',
    kudos: 11
  },
  pune: {
    runner: 'Pranav Kulkarni',
    meta: 'Pune · Yesterday at 06:15',
    title: 'Vetal Tekdi Ridge',
    path: 'M 42 122 L 114 88 L 188 42 L 264 64 L 322 32',
    sx: 42, sy: 122, ex: 322, ey: 32,
    dist: '7.05 km',
    pace: '5:22 /km',
    elev: '+164 m',
    seg: 'Matched segment: Tekdi Quarry Ascent (1.4 km)',
    rank: '#1 · 06:48',
    kudos: 23
  },
  kolkata: {
    runner: 'Sourav Chatterjee',
    meta: 'Kolkata · Today at 05:55',
    title: 'Maidan Victoria Loop',
    path: 'M 64 118 L 88 44 L 208 36 L 314 64 L 292 122 L 78 120',
    sx: 64, sy: 118, ex: 78, ey: 120,
    dist: '9.10 km',
    pace: '4:46 /km',
    elev: '+18 m',
    seg: 'Matched segment: Red Road Mile (1.6 km)',
    rank: '#1 · 06:34',
    kudos: 16
  }
};

const tabs = document.querySelectorAll('.feed-tab');
const f1Runner = document.getElementById('f1-runner');
const f1Meta = document.getElementById('f1-meta');
const f1Title = document.getElementById('f1-title');
const f1Path = document.getElementById('f1-path');
const f1Start = document.getElementById('f1-start');
const f1End = document.getElementById('f1-end');
const f1Dist = document.getElementById('f1-dist');
const f1Pace = document.getElementById('f1-pace');
const f1Elev = document.getElementById('f1-elev');
const f1Seg = document.getElementById('f1-seg');
const f1Rank = document.getElementById('f1-rank');
const kudosBtn = document.getElementById('kudos-btn');
const kudosCount = document.getElementById('kudos-count');
const citySelect = document.getElementById('atlas-city');

let baseKudos = 14;
let liked = false;

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => {
      t.classList.remove('is-active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('is-active');
    tab.setAttribute('aria-selected', 'true');

    const data = metroFeed[tab.dataset.metro];
    if (!data) return;

    f1Runner.textContent = data.runner;
    f1Meta.textContent = data.meta;
    f1Title.textContent = data.title;
    f1Path.setAttribute('d', data.path);
    f1Start.setAttribute('cx', data.sx);
    f1Start.setAttribute('cy', data.sy);
    f1End.setAttribute('cx', data.ex);
    f1End.setAttribute('cy', data.ey);
    f1Dist.textContent = data.dist;
    f1Pace.textContent = data.pace;
    f1Elev.textContent = data.elev;
    f1Seg.textContent = data.seg;
    f1Rank.textContent = data.rank;

    baseKudos = data.kudos;
    liked = false;
    kudosBtn.classList.remove('is-liked');
    kudosBtn.setAttribute('aria-pressed', 'false');
    kudosCount.textContent = String(baseKudos);

    if (citySelect) {
      citySelect.value = tab.textContent.trim();
    }
  });
});

if (kudosBtn) {
  kudosBtn.addEventListener('click', () => {
    liked = !liked;
    kudosBtn.classList.toggle('is-liked', liked);
    kudosBtn.setAttribute('aria-pressed', String(liked));
    kudosCount.textContent = String(liked ? baseKudos + 1 : baseKudos);
  });
}

const form = document.getElementById('atlas-waitlist');
const emailInput = document.getElementById('atlas-email');
const msg = document.getElementById('atlas-msg');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    const city = citySelect.value;

    if (!email || !email.includes('@') || !email.includes('.')) {
      msg.textContent = 'Enter a valid email address.';
      msg.classList.add('is-error');
      emailInput.focus();
      return;
    }

    msg.classList.remove('is-error');
    msg.textContent = `Added ${email} to the ${city} beta waitlist.`;
    emailInput.value = '';
  });
}
