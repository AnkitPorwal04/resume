const DATA = {
  experience: [
    {
      role: 'Software Engineer',
      mode: 'Full-time',
      org: 'Ethara.ai (formerly Green Rider Technologies)',
      location: 'Gurugram, India',
      date: 'Dec 2024 – Present',
      points: [
        'Led a team building a reproducible, sandboxed evaluation platform for benchmarking frontier AI coding models on real GitHub issue resolution across 8+ programming languages.',
        'Built the quality-assurance framework for the benchmark — automatically validating solutions, detecting data contamination, and ensuring reliable, production-ready results.',
        'Designed evaluation pipelines and agentic coding workflows that execute, verify, and score model-generated solutions through automated testing and deterministic benchmarks.',
        'Architected AI workflows that transform large codebase changes into structured technical plans, enabling high-quality code generation and autonomous task execution.',
        'Developed and evaluated AI-powered developer tools — coding assistants, UI generation systems, and interactive inference workflows for enterprise LLM products.',
        'Designed prompts and curated datasets for training and evaluating multimodal foundation models across code generation, image synthesis, and tool-augmented AI tasks.',
      ],
      stack: ['LLM Evaluation', 'Agentic AI', 'Benchmark Engineering', 'QA Automation', 'Prompt & Data Curation'],
    },
  ],
  projects: [
    {
      name: 'Smart LLM Router',
      desc: 'Built a 7-signal classifier that uses request length, code patterns, and other heuristics to score query complexity and select a model tier. Implemented fallback to a stronger model and a dashboard for estimated cost, latency, and token usage.',
      tags: ['Python', 'FastAPI', 'React', 'TypeScript', 'Gemini API'],
      link: 'https://github.com/AnkitPorwal04/smart-llm-router',
    },
    {
      name: 'ImaginAI',
      desc: 'Full-stack AI image-generation platform integrating Stable Diffusion & Hugging Face for prompt-driven synthesis, with scalable APIs, auth, and async inference.',
      tags: ['React.js', 'Flask', 'Stable Diffusion', 'Hugging Face', 'Firebase'],
      link: 'https://github.com/AnkitPorwal04/ImaginAI',
    },
    {
      name: 'ContextIQ · Retrieval-Augmented AI Assistant',
      desc: 'Built a Streamlit assistant that indexes webpage content with Ollama embeddings and FAISS, then uses Groq to answer questions and show the retrieved passages.',
      tags: ['Python', 'LangChain', 'Ollama', 'FAISS', 'Groq', 'Streamlit'],
      link: 'https://github.com/AnkitPorwal04/RAG_Project',
    },
    {
      name: 'Self-Drive Guardian',
      desc: 'Real-time driver-monitoring system using computer vision to detect drowsiness, on a low-latency YOLO-based inference pipeline.',
      tags: ['Python', 'YOLO', 'OpenCV', 'TensorFlow'],
      link: 'https://github.com/AnkitPorwal04/drowsy_driver',
    },
  ],
  skills: [
    { group: 'Languages', items: ['Python', 'C++', 'Java', 'TypeScript'] },
    { group: 'AI & ML', items: ['LLMs', 'Agentic AI', 'LLM Evaluation', 'Benchmark Engineering', 'Machine Learning', 'Deep Learning', 'Computer Vision', 'NLP'] },
    { group: 'Frameworks', items: ['FastAPI', 'Flask', 'React.js', 'Next.js', 'LangChain', 'TensorFlow', 'PyTorch'] },
    { group: 'Tools', items: ['Git', 'Docker', 'Linux', 'AWS', 'Firebase'] },
  ],
  achievements: [
    { text: 'Co-authored “Optimizing Large Language Model Training: Techniques, Challenges, and Efficiency Improvements” in IJIRSET, 2025.', link: 'https://doi.org/10.15680/IJIRSET.2025.1403097', linkLabel: 'DOI: 10.15680/IJIRSET.2025.1403097' },
    { text: 'Published \u201CReal Reveal: Deepfake Video Detection using CNN and Feature Analysis\u201D in IJIRSET, 2025.' },
    { text: 'Passed Oracle’s 2024 OCI Generative AI Professional exam.' },
    { text: 'Machine Learning Specialization, DeepLearning.AI; Software Engineering Elite Certificate, NPTEL.' },
    { text: 'Solved 400+ problems on LeetCode.' },
  ],
  education: [
    { school: 'Parul University', detail: 'B.Tech — Computer Science & Engineering (AI)', score: '8.99 / 10 CGPA', date: '2021 – 2025' },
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
        <p class="org">${esc(e.org)} <span class="loc">· ${esc(e.location)}</span></p>
        <ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
        <div class="tags">${e.stack.map((s) => `<span class="tag">${esc(s)}</span>`).join('')}</div>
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

function renderSkills() {
  $('skills').innerHTML = DATA.skills
    .map(
      (g, i) => `
    <div class="skill-group" style="--d:${i * 70}ms">
      <span class="skill-label">${esc(g.group)}</span>
      <div class="tags">${g.items.map((s) => `<span class="tag lg">${esc(s)}</span>`).join('')}</div>
    </div>`
    )
    .join('');
}

function renderAchievements() {
  $('achievements').innerHTML = DATA.achievements
    .map((a) => `<div class="row-card"><div class="row-main"><p class="ach">${esc(a.text)}${a.link ? ` <a href="${esc(a.link)}" target="_blank" rel="noopener">${esc(a.linkLabel)}</a>` : ''}</p></div></div>`)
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

async function showSyncedDate() {
  try {
    const res = await fetch('./resume-meta.json', { cache: 'no-cache' });
    if (!res.ok) return;
    const { updatedAt } = await res.json();
    if (!updatedAt) return;
    const d = new Date(updatedAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
    $('synced').textContent = `PDF updated ${d}`;
    $('synced-sep').hidden = false;
  } catch {}
}

renderExperience();
renderProjects();
renderSkills();
renderAchievements();
renderEducation();
setupReveal();
setupScrollTop();
showSyncedDate();
$('year').textContent = new Date().getFullYear();
