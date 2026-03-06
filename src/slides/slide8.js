export default `
<div class="slide slide8">

  <div class="bg-grid"></div>
  <div class="bg-circle circle-1"></div>

  <div class="slide-container">

    <!-- Header -->
    <div class="header-section">
      <div>
        <p class="subtitle">Tormenta de Riesgos</p>
        <h1 class="main-title">Fase 1: Identificación</h1>
      </div>
      <div style="text-align: right;">
        <p style="margin: 0; color: #ffd166; font-size: 1.5rem;">
          <i class="fas fa-search-location"></i>
        </p>
      </div>
    </div>

    <!-- Main Content -->
    <div class="content-area">

      <!-- Left Side -->
      <div class="bullets-container">

        <div class="bullet-item">
          <div class="bullet-icon"><i class="fas fa-user-edit"></i></div>
          <p class="bullet-text">
            Evaluación <span class="bullet-highlight">individual</span> de riesgos por cada componente arquitectónico.
          </p>
        </div>

        <div class="bullet-item">
          <div class="bullet-icon"><i class="fas fa-th"></i></div>
          <p class="bullet-text">
            Aplicar la <span class="bullet-highlight">matriz 3×3</span> preliminar para estimar impacto y probabilidad.
          </p>
        </div>

        <div class="bullet-item">
          <div class="bullet-icon"><i class="fas fa-file-contract"></i></div>
          <p class="bullet-text">
            Registrar <span class="bullet-highlight">evidencia y supuestos</span> que respaldan la identificación.
          </p>
        </div>

        <div class="bullet-item">
          <div class="bullet-icon"><i class="fas fa-layer-group"></i></div>
          <p class="bullet-text">
            Listar y agrupar riesgos similares para <span class="bullet-highlight">evitar duplicados</span>.
          </p>
        </div>

        <div class="bullet-item">
          <div class="bullet-icon"><i class="fas fa-sort-numeric-down"></i></div>
          <p class="bullet-text">
            Priorizar un <span class="bullet-highlight">Top-N inicial</span> (ej. los 5 más críticos) para discusión.
          </p>
        </div>

      </div>

      <!-- Right Side -->
      <div class="visual-container">

        <div class="step-container">

          <div class="step-item active">
            <div class="step-circle">1</div>
            <div class="step-content">
              <h3 class="step-title">Identificación</h3>
              <p class="step-desc">Brainstorming individual y mapeo inicial.</p>
            </div>
          </div>

          <div class="step-item inactive">
            <div class="step-circle">2</div>
            <div class="step-content">
              <h3 class="step-title">Consenso</h3>
              <p class="step-desc">Discusión grupal y calibración.</p>
            </div>
          </div>

          <div class="step-item inactive">
            <div class="step-circle">3</div>
            <div class="step-content">
              <h3 class="step-title">Mitigación</h3>
              <p class="step-desc">Definición de acciones correctivas.</p>
            </div>
          </div>

        </div>

      </div>

    </div>

    <!-- Footer -->
    <div class="footer">
      <div class="page-number">8</div>
    </div>

  </div>

</div>
`;