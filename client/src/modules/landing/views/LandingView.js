/**
 * LandingView.js
 * ---------------
 * Parte del módulo Landing, renderiza diseño espectacular y captura
 * eventos para navegar al login.
 */

import { BaseView } from '../../../core/BaseView.js'
import { LandingViewModel } from '../viewmodels/LandingViewModel.js'
import { LandingModel } from '../models/LandingModel.js'

// Importar CSS dinámicamente usando el bundler Vite
import '../styles/landing.css'

export class LandingView extends BaseView {
  constructor(options = {}) {
    const model = new LandingModel()
    const viewModel = options.viewModel || new LandingViewModel({ model })
    super({ ...options, viewModel })
  }

  render() {
    return `
      <div class="landing-page">
        <div class="landing-bg-glow"></div>
        
        <header class="landing-header">
          <div class="landing-header__logo">Nexus</div>
          <button class="btn-glass btn-login" id="btn-login-nav">Entrar</button>
        </header>

        <main class="landing-hero" id="hero-section">
          <h1 class="landing-hero__title" id="hero-title">Cargando...</h1>
          <p class="landing-hero__subtitle" id="hero-subtitle"></p>
          <button class="btn-glass btn-cta" id="btn-cta">Comienza Ahora</button>
        </main>

        <section class="landing-features" id="features-section">
          <!-- Las features se renderizan dinámicamente -->
        </section>
      </div>
    `
  }

  _bindViewModel() {
    this._subscribe('title', title => {
      const el = this.$('#hero-title')
      if (el) el.textContent = title
    })

    this._subscribe('subtitle', subtitle => {
      const el = this.$('#hero-subtitle')
      if (el) el.textContent = subtitle
    })

    this._subscribe('features', features => {
      const el = this.$('#features-section')
      if (el && features && features.length > 0) {
        // Asignamos iconos arbitrarios para el wow effect
        const icons = ['⚡', '🔒', '🚀']
        el.innerHTML = features.map((f, i) => `
          <div class="feature-card">
            <div class="feature-card__icon">${icons[i % icons.length]}</div>
            <h3 class="feature-card__title">${f.title}</h3>
            <p class="feature-card__desc">${f.desc}</p>
          </div>
        `).join('')
      }
    })

    this._subscribe('isAnimated', isAnimated => {
      if (isAnimated) {
        const hero = this.$('#hero-section')
        const features = this.$('#features-section')
        if (hero) hero.classList.add('landing-hero--visible')
        if (features) features.classList.add('landing-features--visible')
      }
    })
  }

  _bindEvents() {
    this._addEvent('#btn-login-nav', 'click', () => {
      this._viewModel.goToLogin()
    })

    this._addEvent('#btn-cta', 'click', () => {
      this._viewModel.goToLogin()
    })
  }
}
