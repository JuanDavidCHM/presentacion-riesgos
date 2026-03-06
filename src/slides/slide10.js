export default `
<div class="slide slide10">

  <div class="bg-grid"></div>
  <div class="bg-circle circle-1"></div>

  <div class="slide-container">

    <!-- Header -->
    <div class="header-section">
      <div>
        <p class="subtitle">Gestión del Riesgo</p>
        <h1 class="main-title">Fase 3: Mitigación</h1>
      </div>

      <div style="text-align: right;">
        <p style="margin: 0; color: #ffd166; font-size: 1.5rem;">
          <i class="fas fa-tools"></i>
        </p>
      </div>
    </div>

    <!-- Main Content -->
    <div class="content-area">

      <!-- Left Side -->
      <div class="bullets-container">

        <div class="bullet-item">
          <div class="bullet-icon">
            <i class="fas fa-sitemap"></i>
          </div>

          <p class="bullet-text">
            Estrategias principales:
            <span class="bullet-highlight">
              Evitar, Mitigar, Transferir o Aceptar
            </span>
            según severidad.
          </p>
        </div>

        <div class="bullet-item">
          <div class="bullet-icon">
            <i class="fas fa-arrow-trend-down"></i>
          </div>

          <p class="bullet-text">
            Reducir
            <span class="bullet-highlight">probabilidad</span>
            mediante patrones de diseño, refactorización y pruebas exhaustivas.
          </p>
        </div>

        <div class="bullet-item">
          <div class="bullet-icon">
            <i class="fas fa-shield-virus"></i>
          </div>

          <p class="bullet-text">
            Reducir
            <span class="bullet-highlight">impacto</span>
            implementando redundancia, límites (circuit breakers) y aislamiento.
          </p>
        </div>

        <div class="bullet-item">
          <div class="bullet-icon">
            <i class="fas fa-suitcase-medical"></i>
          </div>

          <p class="bullet-text">
            Planes de contingencia y
            <span class="bullet-highlight">runbooks</span>
            operativos claros para incidentes.
          </p>
        </div>

        <div class="bullet-item">
          <div class="bullet-icon">
            <i class="fas fa-magnifying-glass-chart"></i>
          </div>

          <p class="bullet-text">
            <span class="bullet-highlight">Seguimiento</span>
            continuo para verificar efectividad de las medidas.
          </p>
        </div>

      </div>

      <!-- Right Side -->
      <div class="visual-container">

        <div class="phase-label">Activa</div>

        <!-- Stepper -->
        <div class="stepper-container">
          <div class="step-circle step-inactive">1</div>
          <div class="step-line active-line"></div>
          <div class="step-circle step-inactive">2</div>
          <div class="step-line active-line"></div>
          <div class="step-circle step-active">3</div>
        </div>

        <p style="color: #cbd5e1; font-size: 0.9rem; margin-bottom: 20px; text-align: center;">
          Proceso de Análisis de Riesgo
        </p>

        <h3
          style="
            color: #ffffff;
            font-size: 1.1rem;
            margin-bottom: 5px;
            align-self: flex-start;
            border-bottom: 1px solid #ffd166;
            padding-bottom: 5px;
          "
        >
          Ejemplos de Mitigación
        </h3>

        <table class="strategy-table">

          <thead>
            <tr>
              <th>Estrategia</th>
              <th>Ejemplo</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Evitar</td>
              <td>Eliminar componente inestable</td>
            </tr>

            <tr>
              <td>Mitigar</td>
              <td>Añadir caché (Redis)</td>
            </tr>

            <tr>
              <td>Transferir</td>
              <td>Usar servicio gestionado (AWS)</td>
            </tr>

            <tr>
              <td>Aceptar</td>
              <td>Documentar deuda (Bajo Riesgo)</td>
            </tr>
          </tbody>

        </table>

      </div>

    </div>

    <!-- Footer -->
    <div class="footer">
      <div class="page-number">10</div>
    </div>

  </div>

</div>
`;