import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../services/api';
import { landingFallback } from '../data/content';

export default function LandingPage() {
  const [content, setContent] = useState(landingFallback);

  useEffect(() => {
    let active = true;

    apiRequest('/api/content')
      .then((payload) => {
        if (active && payload?.data) {
          setContent(payload.data);
        }
      })
      .catch(() => {
        if (active) setContent(landingFallback);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      <header className="topbar">
        <div className="container nav">
          <a className="brand" href="#home" aria-label="Kisan Sahayak home">
            <span id="brandName">{content.brand}</span>
          </a>

          <nav className="nav-links" id="navLinks" aria-label="Primary">
            {content.nav.map((item, index) => {
              const anchors = ['modules', 'modules', 'trust', 'steps', 'footer'];
              return (
                <a key={item} className={index === 0 ? 'active' : ''} href={`#${anchors[index]}`}>
                  {item}
                </a>
              );
            })}
          </nav>

          <Link className="login-btn" to="/auth">Login</Link>
        </div>
      </header>

      <main id="home">
        <section className="hero section-pad">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="hero-chips" id="heroChips">
                {content.hero.chips.map((chip) => (
                  <span className="chip" key={chip}>{chip}</span>
                ))}
              </div>
              <h1 id="heroTitle">
                Empowering Farmers with <span className="accent">Smart Agriculture</span> Technology
              </h1>
              <p className="hero-text" id="heroDescription">{content.hero.description}</p>
              <div className="hero-actions">
                <Link className="btn btn-primary" to="/auth" id="primaryCta">{content.hero.primaryCta}</Link>
                <a className="btn btn-secondary" href="#footer" id="secondaryCta">{content.hero.secondaryCta}</a>
              </div>
            </div>

            <div className="hero-visual" aria-label="Farmer technology preview">
              <div className="hero-visual-frame">
                <div className="hero-visual-scene">
                  <div className="sun"></div>
                  <div className="field field-back"></div>
                  <div className="field field-front"></div>
                  <div className="farmer-shadow"></div>
                  <div className="phone"></div>
                </div>
                <div className="hero-banner" id="heroBanner">
                  <span id="heroBannerLabel">{content.hero.banner.label}</span>
                  <strong>
                    <span id="heroBannerCrop">{content.hero.banner.crop}</span>: <span id="heroBannerPrice">{content.hero.banner.price}</span>
                  </strong>
                  <em id="heroBannerChange">{content.hero.banner.change}</em>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad section-soft" id="modules">
          <div className="container">
            <div className="section-heading center">
              <h2 id="modulesTitle">{content.modulesTitle}</h2>
              <p id="modulesDescription">{content.modulesDescription}</p>
            </div>

            <div className="module-feature-grid" id="moduleFeatureGrid">
              {content.modules.slice(0, 2).map((module, index) => (
                <article className={`module-card ${module.highlight ? 'highlight' : ''}`} key={module.title}>
                  <div className="module-meta"><span className="module-icon">{index === 0 ? '◎' : '↗'}</span></div>
                  <h3>{module.title}</h3>
                  <p>{module.description}</p>
                  {module.highlight ? (
                    <div className="module-tags">{module.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                  ) : (
                    <small>{module.linkText}</small>
                  )}
                </article>
              ))}
            </div>

            <div className="module-mini-grid" id="moduleMiniGrid">
              {content.modules.slice(2).map((module, index) => (
                <article className="module-card" key={module.title}>
                  <div className="module-meta">
                    <span className="module-icon">{index === 0 ? '☁' : index === 1 ? '▣' : '⇄'}</span>
                  </div>
                  <h3>{module.title}</h3>
                  <p>{module.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad section-alt" id="steps">
          <div className="container steps-grid">
            <div className="steps-copy">
              <h2 id="stepsTitle">{content.stepsTitle}</h2>
              <p id="stepsDescription">{content.stepsDescription}</p>
              <div className="steps-list" id="stepsList">
                {content.steps.map((step) => (
                  <article className="step-card" key={step.number}>
                    <div className="step-number">{step.number}</div>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="steps-visual">
              <div className="steps-visual-frame">
                <div className="seedlings"></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad" id="trust">
          <div className="container trust-grid">
            <div className="trust-copy">
              <h2 id="trustTitle">{content.trustTitle}</h2>
              <p id="trustQuote">{content.trustQuote}</p>

              <div className="quote-card">
                <div className="avatar">RK</div>
                <div>
                  <strong id="trustAuthorName">{content.trustAuthor.name}</strong>
                  <span id="trustAuthorRole">{content.trustAuthor.role}</span>
                </div>
              </div>
            </div>

            <div className="trust-stats" id="trustStats">
              {content.stats.map((item, index) => (
                <article className={`stat-tile ${index === 0 ? 'primary' : index === 1 ? 'soft' : index === 3 ? 'dark' : ''}`} key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer" id="footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <strong id="footerBrand">{content.brand}</strong>
            <p id="footerSummary">{content.footer.summary}</p>
            <div className="footer-icons" aria-label="social links">
              <span>◎</span>
              <span>◉</span>
            </div>
          </div>

          <div>
            <h3>Platform</h3>
            <ul id="platformLinks">
              {content.footer.platformLinks.map((link) => <li key={link}><a href="#modules">{link}</a></li>)}
            </ul>
          </div>

          <div>
            <h3>Support</h3>
            <ul id="supportLinks">
              {content.footer.supportLinks.map((link) => <li key={link}><a href="#trust">{link}</a></li>)}
            </ul>
          </div>

          <div>
            <h3>Get the App</h3>
            <div className="store-badges">
              <a href="#home" className="store-badge">Get it on<br /><strong>Google Play</strong></a>
              <a href="#home" className="store-badge dark">Download on the<br /><strong>App Store</strong></a>
            </div>
          </div>
        </div>

        <div className="container footer-bottom">
          <small>© 2024 Kisan Sahayak. Cultivating digital precision.</small>
          <div className="languages">English (India) <span>हिन्दी</span></div>
        </div>
      </footer>
    </div>
  );
}
