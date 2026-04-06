async function loadContent() {
  const response = await fetch('/api/content');
  const payload = await response.json();

  if (!payload.success) {
    throw new Error('Unable to load landing content.');
  }

  return payload.data;
}

function renderNav(navItems) {
  const navLinks = document.getElementById('navLinks');
  const anchors = ['modules', 'modules', 'trust', 'steps', 'footer'];

  navLinks.innerHTML = navItems
    .map((item, index) => {
      const activeClass = index === 0 ? 'active' : '';
      return `<a class="${activeClass}" href="#${anchors[index]}">${item}</a>`;
    })
    .join('');
}

function renderHero(hero) {
  document.getElementById('heroChips').innerHTML = hero.chips
    .map((chip) => `<span class="chip">${chip}</span>`)
    .join('');

  document.getElementById('heroTitle').innerHTML = hero.title.replace(
    'Smart Agriculture',
    '<span class="accent">Smart Agriculture</span>'
  );
  document.getElementById('heroDescription').textContent = hero.description;
  document.getElementById('primaryCta').textContent = hero.primaryCta;
  document.getElementById('secondaryCta').textContent = hero.secondaryCta;
  document.getElementById('heroBannerLabel').textContent = hero.banner.label;
  document.getElementById('heroBannerCrop').textContent = hero.banner.crop;
  document.getElementById('heroBannerPrice').textContent = hero.banner.price;
  document.getElementById('heroBannerChange').textContent = hero.banner.change;
}

function renderModules(modules) {
  const featuredGrid = document.getElementById('moduleFeatureGrid');
  const miniGrid = document.getElementById('moduleMiniGrid');

  featuredGrid.innerHTML = modules
    .slice(0, 2)
    .map((module, index) => {
      const icon = index === 0 ? '◎' : '↗';
      const detail = module.highlight
        ? `<div class="module-tags">${module.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}</div>`
        : `<small>${module.linkText}</small>`;

      return `
        <article class="module-card ${module.highlight ? 'highlight' : ''}">
          <div class="module-meta">
            <span class="module-icon">${icon}</span>
          </div>
          <h3>${module.title}</h3>
          <p>${module.description}</p>
          ${detail}
        </article>
      `;
    })
    .join('');

  miniGrid.innerHTML = modules
    .slice(2)
    .map(
      (module, index) => `
        <article class="module-card">
          <div class="module-meta">
            <span class="module-icon">${index === 0 ? '☁' : index === 1 ? '▣' : '⇄'}</span>
          </div>
          <h3>${module.title}</h3>
          <p>${module.description}</p>
        </article>
      `
    )
    .join('');
}

function renderSteps(steps) {
  const stepsList = document.getElementById('stepsList');

  stepsList.innerHTML = steps
    .map(
      (step) => `
        <article class="step-card">
          <div class="step-number">${step.number}</div>
          <div>
            <h3>${step.title}</h3>
            <p>${step.description}</p>
          </div>
        </article>
      `
    )
    .join('');
}

function renderTrust(content) {
  document.getElementById('trustTitle').textContent = content.trustTitle;
  document.getElementById('trustQuote').textContent = content.trustQuote;
  document.getElementById('trustAuthorName').textContent = content.trustAuthor.name;
  document.getElementById('trustAuthorRole').textContent = content.trustAuthor.role;

  document.getElementById('trustStats').innerHTML = content.stats
    .map((item, index) => {
      const tileClass = index === 0 ? 'primary' : index === 1 ? 'soft' : index === 3 ? 'dark' : '';
      return `
        <article class="stat-tile ${tileClass}">
          <strong>${item.value}</strong>
          <span>${item.label}</span>
        </article>
      `;
    })
    .join('');
}

function renderFooter(footer) {
  document.getElementById('footerSummary').textContent = footer.summary;

  document.getElementById('platformLinks').innerHTML = footer.platformLinks
    .map((link) => `<li><a href="#modules">${link}</a></li>`)
    .join('');

  document.getElementById('supportLinks').innerHTML = footer.supportLinks
    .map((link) => `<li><a href="#trust">${link}</a></li>`)
    .join('');
}

function setStaticLabels() {
  document.getElementById('modulesTitle').textContent = 'Precision Farming Modules';
  document.getElementById('modulesDescription').textContent =
    'Engineered to give you total control over your agricultural lifecycle with cutting-edge AI and real-time data.';
  document.getElementById('stepsTitle').textContent = 'Getting Started is Simple';
  document.getElementById('stepsDescription').textContent =
    'We designed our platform to be accessible for everyone, regardless of technical expertise.';
}

async function bootstrap() {
  try {
    const content = await loadContent();

    document.getElementById('brandName').textContent = content.brand;
    renderNav(content.nav);
    renderHero(content.hero);
    setStaticLabels();
    renderModules(content.modules);
    renderSteps(content.steps);
    renderTrust(content);
    renderFooter(content.footer);
  } catch (error) {
    console.error(error);
    document.body.insertAdjacentHTML(
      'afterbegin',
      '<div style="padding:12px 16px;background:#ffefef;color:#7a1c1c;text-align:center;">Kisan Sahayak content failed to load.</div>'
    );
  }
}

bootstrap();
