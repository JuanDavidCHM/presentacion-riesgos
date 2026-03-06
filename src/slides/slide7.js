// slide7.js
export default `
<div class="slide slide7">

  <!-- Background Grid -->
  <div class="bg-grid"></div>

  <div class="slide-container">

    <!-- Header -->
    <div class="header-section">
      <div>
        <p class="subtitle">Técnica de Evaluación</p>
        <h1 class="main-title">Tormenta de Riesgos</h1>
      </div>
      <div style="text-align: right;">
        <p style="margin: 0; color: #ffd166; font-size: 1.8rem;">
          <i class="fas fa-users-cog"></i>
        </p>
      </div>
    </div>

    <!-- Content -->
    <div class="content-area">

      <!-- Left Column -->
      <div class="text-section">

        <div class="bullet-item">
          <div class="bullet-icon"><i class="fas fa-comments"></i></div>
          <p class="bullet-text">
            Técnica <span class="highlight">colaborativa</span> visual para identificar riesgos arquitectónicos rápidamente.
          </p>
        </div>

        <div class="bullet-item">
          <div class="bullet-icon"><i class="fas fa-user-slash"></i></div>
          <p class="bullet-text">
            Reduce drásticamente el <span class="highlight">sesgo individual</span> y la "visión de túnel" del arquitecto.
          </p>
        </div>

        <div class="bullet-item">
          <div class="bullet-icon"><i class="fas fa-layer-group"></i></div>
          <p class="bullet-text">
            Integra <span class="highlight">múltiples perspectivas</span> técnicas y de negocio simultáneamente.
          </p>
        </div>

        <div class="bullet-item">
          <div class="bullet-icon"><i class="fas fa-list-ol"></i></div>
          <p class="bullet-text">
            Genera una lista de riesgos <span class="highlight">priorizada y consensuada</span> por todo el equipo.
          </p>
        </div>

        <div class="bullet-item">
          <div class="bullet-icon"><i class="fas fa-lightbulb"></i></div>
          <p class="bullet-text">
            Basado en metodologías ágiles y principios de <span class="highlight">Design Thinking</span>.
          </p>
        </div>

      </div>

      <!-- Right Column -->
      <div class="visual-section">
        <div class="diagram-container">

          <div class="pulse-ring"></div>

          <!-- Roles -->
          <div class="role-avatar role-dev">
            <i class="fas fa-code"></i>
            DEV
          </div>

          <div class="role-avatar role-ops">
            <i class="fas fa-server"></i>
            OPS
          </div>

          <div class="role-avatar role-qa">
            <i class="fas fa-vial"></i>
            QA
          </div>

          <div class="role-avatar role-arch">
            <i class="fas fa-drafting-compass"></i>
            ARCH
          </div>

          <!-- Connectors -->
          <div class="connector conn-dev"></div>
          <div class="connector conn-qa"></div>
          <div class="connector conn-ops"></div>
          <div class="connector conn-arch"></div>

          <!-- Central Whiteboard -->
          <div class="whiteboard">

            <div class="wb-title">Arquitectura</div>

            <div class="wb-diagram">

              <div class="wb-box"></div>
              <div class="wb-line"></div>
              <div class="wb-box"></div>
              <div class="wb-line"></div>
              <div class="wb-box"></div>

            </div>

            <!-- Sticky Notes -->
            <div class="sticky-note note-1">
              <i class="fas fa-exclamation"></i>
            </div>

            <div class="sticky-note note-2">
              <i class="fas fa-question"></i>
            </div>

            <div class="sticky-note note-3">
              <i class="fas fa-times"></i>
            </div>

          </div>

        </div>

        <div style="position:absolute; bottom:-30px; color:#94a3b8; font-size:0.9rem;">
          Dinámica: Identificación visual de puntos de fallo
        </div>

      </div>

    </div>

    <!-- Footer -->
    <div class="footer">
      <div class="page-number">7</div>
    </div>

  </div>

</div>
`;