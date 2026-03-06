// src/slides/slide2.js
export default `
<section class="slide slide2">
  <div class="bg-circle-1"></div>
  <div class="bg-circle-2"></div>

  <div class="slide-container">

    <!-- Header -->
    <div class="header">
      <div>
        <p class="subtitle">Contexto</p>
        <h1 class="main-title">Introducción</h1>
      </div>
      <span class="slide-number">02</span>
    </div>

    <!-- Content -->
    <div class="content-area">

      <!-- Left -->
      <div class="text-column">

        <div class="key-point green">
          <h3>
            <span class="icon-box"><i class="fas fa-random"></i></span>
            Incertidumbre Arquitectónica
          </h3>
          <p>Las decisiones arquitectónicas se toman con información incompleta, generando incertidumbre que puede comprometer el éxito del proyecto.</p>
        </div>

        <div class="key-point blue">
          <h3>
            <span class="icon-box"><i class="fas fa-exclamation-triangle"></i></span>
            Gestión Proactiva del Riesgo
          </h3>
          <p>Los riesgos deben identificarse, analizarse y mitigarse antes de convertirse en fallos costosos o retrasos críticos.</p>
        </div>

        <div class="key-point orange">
          <h3>
            <span class="icon-box"><i class="fas fa-network-wired"></i></span>
            Complejidad Sistémica
          </h3>
          <p>En sistemas complejos y distribuidos, la interdependencia aumenta la probabilidad de fallos en cascada.</p>
        </div>

        <div class="key-point yellow">
          <h3>
            <span class="icon-box"><i class="fas fa-chart-line"></i></span>
            Coste del Error
          </h3>
          <p>Los problemas detectados tarde pueden ser hasta <strong>10x más costosos</strong> que si se corrigen en etapas tempranas.</p>
        </div>

      </div>

      <!-- Right -->
      <div class="visual-column">
        <div class="visual-card">
          <div class="large-icon">
            <i class="fas fa-balance-scale"></i>
          </div>
          <h4>Impacto Económico</h4>
          <p>
            El análisis temprano equilibra la balanza entre costo, tiempo y calidad del sistema.
          </p>

          <div class="mini-chart">
            <div class="bar b1"></div>
            <div class="bar b2"></div>
            <div class="bar b3"></div>
            <div class="bar b4"></div>
          </div>
          <span class="chart-label">Diseño → Dev → Test → Prod</span>
        </div>
      </div>

    </div>

    <!-- Footer -->
    <div class="footer">
      <span>Análisis del Riesgo Arquitectónico</span>
      <span class="page-number">2</span>
    </div>

  </div>
</section>
`