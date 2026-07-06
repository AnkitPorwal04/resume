const DATA = {
  experience: [
    {
      role: 'Data Analysis Intern',
      mode: 'Virtual',
      org: 'Main Flow Services and Technologies',
      date: 'Sep 2023 – Oct 2023',
      points: [
        'Completed four weekly data-analysis tasks on time, earning a Letter of Recommendation.',
        'Worked across cleaning, visualization and modeling of real datasets.',
      ],
      stack: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'Scikit-Learn'],
      link: 'https://github.com/AnkitPorwal04/data_analysis_intern',
    },
    {
      role: 'Web Developer Intern',
      mode: 'Virtual',
      org: "Let's Grow More",
      date: 'Aug 2023',
      points: [
        'Front-end intern building responsive UIs from provided tasks.',
        'Received a Letter of Recommendation on completion.',
      ],
      stack: ['HTML', 'CSS', 'JavaScript', 'ReactJS'],
      link: 'https://github.com/AnkitPorwal04/LGMVIP',
    },
    {
      role: 'Java Development Intern',
      mode: 'Virtual',
      org: 'Oasis Infobyte',
      date: 'Apr 2023',
      points: [
        'Delivered multiple Java tasks strengthening core programming and OOP.',
        'Applied Java to small application-development problems.',
      ],
      stack: ['Java', 'OOP'],
      link: 'https://github.com/AnkitPorwal04/OIBGRIP',
    },
  ],
  projects: [
    { name: 'ImaginAI', desc: 'Prompt-driven image-generation platform with async inference and managed auth.', tags: ['AI', 'Image Gen'], link: 'https://github.com/AnkitPorwal04/ImaginAI' },
    { name: 'Crypto Sprint', desc: 'Live crypto-exchange & coin-data explorer with market charts.', tags: ['React', 'API'], link: 'https://cryptosprint.vercel.app/' },
    { name: 'Chat Monger', desc: 'Real-time online chatting web application.', tags: ['Web', 'Realtime'], link: 'https://chatmonger.vercel.app/' },
  ],
  education: [
    { school: 'Parul University', detail: 'B.Tech — Computer Science (AI)', score: '8.93 / 10 CGPA', date: '2021 – Present' },
    { school: "A'S Steward Morris School", detail: 'XII (CBSE) 85.6%  ·  X (CBSE) 88.8%', score: 'CBSE', date: '2013 – 2020' },
  ],
  certs: [
    { name: 'Software Engineering — Elite Certificate', by: 'NPTEL', extra: 'Score 66%' },
    { name: 'Machine Learning Specialization (3 courses)', by: 'DeepLearning.AI · Coursera', extra: '' },
  ],
  skills: [
    { name: 'Python', level: 90 },
    { name: 'Data Science / ML', level: 78 },
    { name: 'JavaScript', level: 82 },
    { name: 'ReactJS', level: 80 },
    { name: 'HTML / CSS', level: 88 },
    { name: 'Java', level: 72 },
    { name: 'Communication', level: 85 },
    { name: 'Leadership', level: 80 },
  ],
};

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function renderExperience() {
  $('experience').innerHTML = DATA.experience
    .map(
      (e) => `
    <article class="tl-item">
      <span class="tl-dot"></span>
      <div class="tl-card">
        <div class="tl-head">
          <h3>${esc(e.role)} <span class="mode">${esc(e.mode)}</span></h3>
          <span class="date mono">${esc(e.date)}</span>
        </div>
        <p class="org">${esc(e.org)}</p>
        <ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
        <div class="tags">${e.stack.map((s) => `<span class="tag">${esc(s)}</span>`).join('')}</div>
        <a class="link" href="${e.link}" target="_blank" rel="noopener">View work →</a>
      </div>
    </article>`
    )
    .join('');
}

function renderProjects() {
  $('projects').innerHTML = DATA.projects
    .map(
      (p) => `
    <a class="proj" href="${p.link}" target="_blank" rel="noopener">
      <div class="proj-top">
        <h3>${esc(p.name)}</h3>
        <span class="arrow">↗</span>
      </div>
      <p>${esc(p.desc)}</p>
      <div class="tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
    </a>`
    )
    .join('');
}

function renderEducation() {
  $('education').innerHTML = DATA.education
    .map(
      (e) => `
    <div class="row-card">
      <div class="row-main">
        <h3>${esc(e.school)}</h3>
        <p>${esc(e.detail)}</p>
      </div>
      <div class="row-side">
        <span class="score">${esc(e.score)}</span>
        <span class="date mono">${esc(e.date)}</span>
      </div>
    </div>`
    )
    .join('');
}

function renderCerts() {
  $('certs').innerHTML = DATA.certs
    .map(
      (c) => `
    <div class="row-card">
      <div class="row-main">
        <h3>${esc(c.name)}</h3>
        <p>${esc(c.by)}</p>
      </div>
      ${c.extra ? `<span class="score">${esc(c.extra)}</span>` : ''}
    </div>`
    )
    .join('');
}

function renderSkills() {
  $('skills').innerHTML = DATA.skills
    .map(
      (s, i) => `
    <div class="skill" style="--d:${i * 60}ms">
      <div class="skill-head"><span>${esc(s.name)}</span><span class="mono pct">${s.level}%</span></div>
      <div class="skill-bar"><span data-level="${s.level}"></span></div>
    </div>`
    )
    .join('');
}

function animateSkills() {
  const bars = document.querySelectorAll('.skill-bar > span');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.style.width = e.target.dataset.level + '%';
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });
  bars.forEach((b) => io.observe(b));
}

function setupReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
}

function setupScrollTop() {
  const btn = $('scrollTop');
  btn.addEventListener('click', (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  const onScroll = () => btn.classList.toggle('show', window.scrollY > 400);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

renderExperience();
renderProjects();
renderEducation();
renderCerts();
renderSkills();
setupReveal();
animateSkills();
setupScrollTop();
$('year').textContent = new Date().getFullYear();
