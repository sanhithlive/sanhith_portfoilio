const $ = (s) => document.querySelector(s),
  all = (s) => Array.from(document.querySelectorAll(s));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const github = 'https://github.com/Sanhith30/',
  ml = 'Data-Science-And-ML-Projects/tree/main/';
const tags = (tools) => '<div class="tags">' + tools.map((t) => '<span>' + t + '</span>').join('') + '</div>';
const ext = (url, label, c = '') =>
  '<a target="_blank" rel="noopener noreferrer" class="' + c + '" href="' + url + '">' + label + '</a>';
const art = (title, svg) =>
  '<svg viewBox="0 0 300 166" role="img" aria-label="' + title + '">' + svg + '</svg>';
const thumb = (key) => '<img alt="Application screenshot" src="image/' + key + '.png" loading="lazy">';
const projects = [
  [
    'Summarization Platform',
    '500+',
    'concurrent users',
    'Summaries for documents and videos.',
    'My app breaks long PDFs, text and transcripts into passages, then combines the key points into one summary.',
    ['BART', 'T5', 'FastAPI'],
    'summarization-platform',
    '',
    thumb('summary'),
  ],
  [
    'RideSense AI',
    '1M+',
    'rides analysed',
    'Where and when do people book rides?',
    'I built six interactive views to compare demand, revenue and trip patterns across a million ride records.',
    ['Python', 'SQL', 'Plotly'],
    'ridesense-ai-uber-analytics-dashboard',
    '',
    art(
      'Illustration of a ride route and demand chart',
      '<rect width="300" height="166" rx="10" fill="#242239"/><g fill="none" stroke="#524960" stroke-width="5"><path d="M0 114 153 9 285 22M53 166 208 47 300 100M195 0 102 166M80 0 98 48 154 92 177 166M0 24 75 53 36 99 102 166M238 0 211 91 300 136"/></g><path d="M27 96 95 49 154 94 206 47 271 85" stroke="#ffa13c" stroke-width="5" stroke-linejoin="round" fill="none"/><g fill="#fe5139" stroke="white" stroke-width="3"><circle cx="27" cy="96" r="7"/><circle cx="271" cy="85" r="7"/></g><rect x="148" y="100" width="145" height="60" rx="8" fill="#15121d"/><path stroke="#81dbc6" fill="none" stroke-width="3" d="m157 143 18-12 16 6 16-19 19 9 11-6 15 14 14-18 16-5"/>',
    ),
  ],
  [
    'Quora Question Matcher',
    '90%',
    'accuracy',
    'Do two questions mean the same thing?',
    'At NUNC Systems, I compared text features, LSTMs and BERT on more than 400,000 question pairs.',
    ['BERT', 'Python', 'NLP'],
    ml + 'Quora_question',
    '',
    art(
      'Two questions with matching intent',
      '<rect width="300" height="166" rx="12" fill="#261622"/><path d="M14 22h241v48H64L38 84V70H14z" fill="#ff6350"/><path d="M286 94H45v46h178l23 16v-16h40z" fill="#fdf3e0"/><g font-family="Inter" font-size="14" fill="#20131a" font-weight="700"><text x="30" y="52">Chennai to Hyderabad by rail?</text><text x="60" y="123">Which trains run that route?</text></g>',
    ),
  ],
  [
    'Hyderabad Housing',
    'Live',
    'rent estimator',
    'A price estimate for a Hyderabad home.',
    'I trained a random forest on Hyderabad listings and built a Streamlit app to explore how features affect rent.',
    ['Python', 'Streamlit'],
    ml + 'House%20price%20prediction',
    'https://hyderabad-house-price.streamlit.app/',
    thumb('housing'),
  ],
  [
    'Oral Ulcer AI',
    'CNN',
    'image classifier',
    'Computer vision for oral images.',
    'I used convolutional neural networks to classify oral images and built a mobile interface for the model.',
    ['TensorFlow', 'OpenCV'],
    '',
    'https://sanhith30.github.io/Sanhith_PDD_app/',
    art(
      'Illustration of an image classifier',
      '<rect width="300" height="166" fill="#152630" rx="10"/><g stroke="#9adfcf" fill="none" stroke-width="3"><path d="M105 18H77v27m118-27h28v27M105 148H77v-27m118 27h28v-27"/><circle cx="150" cy="83" r="53" stroke-dasharray="3 6"/><circle cx="150" cy="83" r="43" opacity=".3"/></g><path d="M137 48h26v22h22v26h-22v22h-26V96h-22V70h22z" fill="#88dfd0"/><path d="M14 83h265" stroke="#fe755d" stroke-width="2"/>',
    ),
  ],
];
projects.forEach(([title, m, unit, short, desc, tech, repo, demo, media], i) => {
  $('#wheel').insertAdjacentHTML(
    'beforeend',
    '<a class="projectcard" href="#project-' +
      i +
      '" aria-label="' +
      title +
      ' details">' +
      media +
      '<h3>' +
      title +
      '</h3><p>' +
      short +
      '</p>' +
      tags(tech.slice(0, 2)) +
      '</a>',
  );
  $('#project-list').insertAdjacentHTML(
    'beforeend',
    '<article id="project-' +
      i +
      '" style="--i:' +
      i +
      '"><div class="metric"><b>' +
      m +
      '</b>' +
      unit +
      '</div><h3>' +
      title +
      '</h3><p>' +
      desc +
      '</p>' +
      tags(tech) +
      '<div class="button-row">' +
      (repo ? ext(github + repo, 'Code', 'button') : '') +
      (demo ? ext(demo, 'Open app', 'button primary') : '') +
      '</div></article>',
  );
});
const more = [
  ['Smart Research Copilot', 'Smart-Research-Copilot'],
  ['Sunny AI Meeting Intelligence', 'sunny-ai-meeting-intelligence'],
  ['Multi-Agent Chatbot', 'Multi-agent_chatbot'],
  ['Blinkit Sales Data', 'Blinkit-Sales-Data'],
  ['Customer Churn Prediction', 'Data-Science-And-ML-Projects/blob/main/customer-churn-prediction-ml.ipynb'],
  ['Netflix Recommendation System', 'netflix-recommendation-system'],
  ['Fake News Detection', ml + 'Fake%20News%20Detection'],
  ['Customer Segmentation', ml + 'Cust_Segmentation(Clustering)'],
  ['Meteorological Data Analysis', 'EDA-on-Meteorological-Data'],
];
$('.other-links').innerHTML = more.map(([title, path]) => ext(github + path, title)).join('');
$('#tools').innerHTML = [
  [
    'Machine learning',
    'Regression, classification and clustering for housing, churn and customer data.',
    ['Scikit-learn', 'Python'],
  ],
  [
    'Language models',
    'Matching question pairs and summarising documents and transcripts.',
    ['PyTorch', 'BERT', 'T5'],
  ],
  [
    'Computer vision',
    'Processing images and training convolutional neural networks.',
    ['TensorFlow', 'OpenCV'],
  ],
  [
    'Data analysis',
    'Cleaning ride records, querying sales data and charting demand.',
    ['Pandas', 'SQL', 'Power BI'],
  ],
  [
    'APIs & applications',
    'Building interfaces and serving model predictions with cached responses.',
    ['FastAPI', 'Redis', 'React'],
  ],
  [
    'Cloud & deployment',
    'Packaging services and running applications in the cloud.',
    ['Docker', 'AWS', 'Kubernetes'],
  ],
]
  .map(
    ([t, p, tech], i) =>
      '<article class="glass" data-frame="Card"><small>/0' +
      (i + 1) +
      '</small><h3>' +
      t +
      '</h3><p>' +
      p +
      '</p>' +
      tags(tech) +
      '</article>',
  )
  .join('');
const creds = [
  ['Google Cloud', 'Data Analytics Certificate', '#2462c2'],
  ['Oracle', 'Certified Data Science Professional', '#c33d2a'],
  ['Salesforce', 'Certified Agentforce Specialist', '#087cba'],
  ['Oracle', 'AI Vector Search Certified Professional'],
  ['Oracle', 'Cloud Infrastructure 2025 Certified Generative AI Professional'],
  ['Deloitte Australia · Forage', 'Data Analytics Job Simulation'],
  ['Infosys Springboard', 'Data Analysis with Python'],
  ['LinkedIn Learning', 'Generative AI'],
  ['Oracle', 'Certified Professional, Java SE 11 Developer'],
  ['Oracle', 'Database SQL Certified Specialist'],
  ['University of Michigan · Coursera', 'Introduction to Structured Query Language (SQL)'],
  ['Infosys Springboard', 'Young Python Professional'],
  ['NPTEL', 'Introduction to Internet of Things'],
];
const certPage = 'https://www.linkedin.com/in/sanhith30/details/certifications/';
$('#certs').innerHTML = creds
  .slice(0, 3)
  .map(
    ([issuer, t, color], i) =>
      '<a class="glass" data-frame="Certificate" href="' +
      [
        'https://www.credly.com/badges/fe645644-9926-4328-8cd0-c3556487b8cb',
        certPage,
        'https://trailhead.salesforce.com/en/credentials/verification/',
      ][i] +
      '" target="_blank" rel="noopener"><div aria-hidden="true" class="art" style="--c:' +
      color +
      '">' +
      issuer +
      '</div><small>' +
      issuer +
      '</small><h3>' +
      t +
      '</h3></a>',
  )
  .join('');
$('#allcerts').innerHTML = creds
  .slice(3)
  .map(([issuer, t]) => '<p>' + t + '<span>' + issuer + '</span></p>')
  .join('');
$('#showcerts').onclick = (e) => {
  const list = $('#allcerts');
  list.hidden = !list.hidden;
  e.target.setAttribute('aria-expanded', String(!list.hidden));
  e.target.textContent = list.hidden ? 'View all 13' : 'Show featured only';
};
let tick = [
  'Python',
  'PyTorch',
  'TensorFlow',
  'Scikit-learn',
  'Pandas',
  'SQL',
  'Redis',
  'Plotly',
  'FastAPI',
  'Docker',
]
  .map((v) => '<span>' + v + '</span>')
  .join('');
$('.ticker div').innerHTML = tick + tick;
const email = 'sanhithreddy5131@gmail.com';
$('#copy').onclick = async (e) => {
  const b = e.currentTarget;
  try {
    await navigator.clipboard.writeText(email);
    b.textContent = 'Email copied';
    setTimeout(() => (b.textContent = 'Copy my email'), 2400);
  } catch {
    b.textContent = email;
    const range = document.createRange();
    range.selectNodeContents(b);
    getSelection().removeAllRanges();
    getSelection().addRange(range);
  }
};
$('#note').onsubmit = (e) => {
  e.preventDefault();
  const val = (k) => e.target.elements[k].value.trim();
  if (!val('visitor')) {
    $('#status').textContent = 'Please enter your name.';
    return;
  }
  const who = val('visitor') + (val('company') ? ' from ' + val('company') : '');
  const body = 'Hi Sanhith,\n\nI’m ' + who + '.\n\n' + val('message') + '\n\n' + val('visitor');
  $('#status').textContent = 'Send the draft in your mail app. If it doesn’t open, use Copy my email.';
  location.href =
    'mailto:' +
    email +
    '?subject=' +
    encodeURIComponent('Hello from ' + who) +
    '&body=' +
    encodeURIComponent(body);
};
const localClock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
});
function clock() {
  const d = new Date();
  $('time').textContent = 'Chennai, ' + localClock.format(d) + ' IST';
  $('#year').textContent = d.getFullYear();
}
clock();
setInterval(clock, 1000);
if (!reduced) {
  setTimeout(
    () =>
      all('.stats dd').forEach((el) => {
        const start = performance.now(),
          limit = +el.dataset.value;
        function count(t) {
          let v = Math.min(1, Math.max(0, (t - start) / 950));
          el.textContent = Math.round(limit * (1 - (1 - v) ** 2)) + (el.dataset.end || '');
          if (v < 1) requestAnimationFrame(count);
        }
        requestAnimationFrame(count);
      }),
    4830,
  );
}
const menu = all('nav a').slice(1),
  sections = all('[data-nav]');
let scheduled = false;
function updateScroll() {
  let id = 'home';
  for (const section of sections)
    if (section.getBoundingClientRect().top < innerHeight * 0.42) id = section.dataset.nav;
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 8) id = 'contact';
  menu.forEach((a) => {
    const on = a.hash === '#' + id;
    a.classList.toggle('current', on);
    if (on) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
  $('.progress').style.transform =
    'scaleY(' + scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight) + ')';
  scheduled = false;
}
function markScroll() {
  if (!scheduled) {
    requestAnimationFrame(updateScroll);
    scheduled = true;
  }
}
addEventListener('scroll', markScroll, { passive: true });
addEventListener('resize', markScroll);
updateScroll();
const colors = [
  '#fd799c',
  '#ffd95d',
  '#79b0ff',
  '#7de2b1',
  '#fe995c',
  '#bda3ff',
  '#82e2e1',
  '#e6ea64',
  '#ee6470',
  '#ffaace',
];
const names = [
  'Python',
  'Features',
  'Data',
  'Metrics',
  'Tester',
  'Trainer',
  'Critic',
  'Deploy',
  'Model',
  'Vision',
];
const cursors = names.map((name, i) => {
  const el = document.createElement('div');
  el.className = 'cursor';
  el.style.color = colors[i];
  el.innerHTML =
    '<svg viewBox="0 0 20 20"><path d="M1 1 19 8 11 11 8 19Z"/></svg><b><span>' + name + '</span></b><i></i>';
  $('#pointers').append(el);
  return el;
});
let cursor = 0;
function draft(el) {
  const rect = el.getBoundingClientRect();
  if (reduced || rect.height === 0 || rect.bottom < 0) return;
  const i = cursor++ % cursors.length,
    delay = (i % 3) * 80;
  const frame = document.createElement('div');
  frame.setAttribute('aria-hidden', 'true');
  frame.className = 'frame';
  frame.dataset.key = el.dataset.frame;
  frame.dataset.size = Math.round(rect.width) + ' × ' + Math.round(rect.height);
  frame.style.setProperty('--delay', delay + 'ms');
  el.append(frame);
  const heading = el.querySelector('h2');
  if (heading) heading.classList.add('typing');
  setTimeout(() => {
    frame.remove();
    if (heading) heading.classList.remove('typing');
  }, 1900);
  if (innerWidth < 650 && i % 2) return;
  const a = cursors[i];
  a.getAnimations().forEach((anim) => anim.cancel());
  clearTimeout(a.labelTimer);
  const verb = heading ? 'typing' : ['laying out', 'adding frame', 'filling in', 'reviewing'][i % 4];
  a.querySelector('i').textContent = verb;
  const bound = (v, n = 120) => Math.max(18, Math.min(v, innerWidth - n));
  const x = bound(rect.left + 17),
    y = rect.top + 12,
    X = bound(rect.right - 30),
    Y = Math.min(rect.bottom - 10, innerHeight - 34);
  const destX = i % 2 ? innerWidth * (0.67 + i * 0.018) : innerWidth * (0.045 + i * 0.031),
    destY = ((((i * 29) % 74) + 14) * innerHeight) / 100;
  const key = (x, y, opacity, offset) => ({
    transform: 'translate(' + bound(x, 105) + 'px,' + y + 'px)',
    opacity,
    offset,
  });
  const anim = a.animate(
    [
      key(((i * 0.317) % 1) * innerWidth, innerHeight * (i % 3) * 0.4, 0, 0),
      key(x, y, 1, 0.08),
      key(X, Y, 1, 0.22),
      key(X - 12, Y - 7, 1, 0.33),
      key(destX, destY, 0.86, 0.57),
      key(destX + 17, destY - 30, 0.8, 0.88),
      key(destX - 5, destY - 49, 0, 1),
    ],
    { duration: 3900, delay, easing: 'linear' },
  );
  a.labelTimer = setTimeout(() => {
    if (anim.playState === 'running') a.querySelector('i').hidden = true;
  }, 1310);
  a.querySelector('i').hidden = false;
}
const entrances = new IntersectionObserver(
  (entries) =>
    entries.forEach(({ target: t, isIntersecting: on }) => {
      if (!on) return;
      entrances.unobserve(t);
      if (t.id === 'project-list') {
        for (const card of t.children) card.classList.add('enter');
      } else if (t.classList.contains('journey')) t.classList.add('active');
      else draft(t);
    }),
  { rootMargin: '0px 0px -9% 0px' },
);
const watchSections = () => all('[data-frame],.journey,#project-list').forEach((el) => entrances.observe(el));
if (scrollY > 4 || location.hash || reduced) watchSections();
else addEventListener('scroll', watchSections, { once: true, passive: true });
const orbit = $('.orbit'),
  cards = all('.projectcard'),
  play = $('#play');
let paused = reduced,
  hover = false,
  angle = 0,
  showOrbit = false,
  showGlobe = false;
const visibility = new IntersectionObserver((entries) =>
  entries.forEach(({ target, isIntersecting }) => {
    if (target === orbit) showOrbit = isIntersecting;
    else showGlobe = isIntersecting;
  }),
);
visibility.observe(orbit);
visibility.observe($('.globe'));
function drawWheel() {
  const w = orbit.clientWidth,
    h = orbit.clientHeight,
    cardWidth = cards[0].offsetWidth;
  const amplitude = Math.min(w * 0.365, (w - cardWidth * 0.75) / 2);
  cards.forEach((card, i) => {
    const a = angle + (i * Math.PI * 2) / cards.length;
    const depth = (Math.cos(a) + 1) / 2,
      scale = 0.49 + 0.51 * depth;
    const x = amplitude * Math.sin(a),
      y = h * 0.225 * (depth - 0.42);
    card.style.transform = 'translate(-50%,-50%) translate(' + x + 'px,' + y + 'px) scale(' + scale + ')';
    card.style.zIndex = Math.round(depth * 50) + 1;
    card.style.filter = 'brightness(' + (0.49 + 0.51 * depth) + ')';
    card.style.borderColor = 'rgba(255,140,125,' + (0.18 + 0.53 * depth) + ')';
  });
}
play.onclick = () => {
  paused = !paused;
  play.textContent = paused ? '▶' : 'Ⅱ';
  play.title = (paused ? 'Resume' : 'Pause') + ' project rotation';
  play.setAttribute('aria-label', play.title);
};
cards.forEach((a, i) => {
  a.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') hover = true;
  });
  a.addEventListener('pointerleave', () => (hover = false));
  a.addEventListener('focus', () => {
    if (a.matches(':focus-visible')) {
      angle = (-i * Math.PI * 2) / cards.length;
      drawWheel();
    }
  });
});
const cvs = $('.globe canvas'),
  ctx = cvs.getContext('2d'),
  total = 104;
const points = Array.from({ length: total }, (_, i) => {
  const y = 1 - (2 * i) / (total - 1),
    rad = Math.sqrt(1 - y * y),
    theta = i * 2.39996323;
  return { y, x: Math.cos(theta) * rad, z: Math.sin(theta) * rad, c: colors[i % colors.length] };
});
function sphere(t) {
  const theta = t * 0.00024,
    cos = Math.cos(theta),
    sin = Math.sin(theta);
  ctx.clearRect(0, 0, 760, 760);
  for (const p of points) {
    const x = p.x * cos - p.z * sin,
      z = p.x * sin + p.z * cos,
      f = 0.84 + 0.22 * z;
    ctx.save();
    ctx.translate(380 + 304 * x, 380 + p.y * 304);
    ctx.rotate(-0.29 + 0.5 * Math.sin(theta * 2 + p.x * 2));
    ctx.scale(f, f);
    ctx.globalAlpha = 0.7 + z * 0.28;
    ctx.fillStyle = p.c;
    ctx.shadowColor = p.c;
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.moveTo(-12, -17);
    ctx.lineTo(18, 4);
    ctx.lineTo(3, 5);
    ctx.lineTo(-5, 19);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}
let prev = 0;
function loop(t) {
  const dt = Math.min(55, t - prev);
  if (dt >= 30) {
    if (showOrbit && !paused && !hover && !$('.projectcard:focus-visible')) {
      angle -= dt * 0.00035;
      drawWheel();
    }
    if (showGlobe) sphere(t);
    prev = t;
  }
  requestAnimationFrame(loop);
}
addEventListener('resize', drawWheel);
drawWheel();
sphere(0);
if (!reduced) requestAnimationFrame(loop);
else $('footer svg').pauseAnimations();
