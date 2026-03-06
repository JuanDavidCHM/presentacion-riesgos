// slide4.js
export default `
<div class="slide slide4">

  <!-- 🔥 Background Elements -->
  <div class="bg-element-1"></div>
  <div class="bg-element-2"></div>

  <div class="slide-container">

    <!-- Header -->
    <div class="header">
      <h1 class="slide-title">Componentes del Riesgo</h1>
      <span class="slide-number">04 / 13</span>
    </div>

    <!-- Main Content -->
    <div class="content-area">

      <!-- Formula Hero Section -->
      <div class="formula-container">

        <!-- Result -->
        <div class="formula-term term-risk">
          <div class="term-box">RIESGO</div>
          <div class="term-label">Magnitud</div>
        </div>

        <div class="operator">=</div>

        <!-- Impact -->
        <div class="formula-term term-impact">
          <div class="term-box">IMPACTO</div>
          <div class="term-label">Severidad</div>
          <div class="connector-line"></div>
        </div>

        <div class="operator">×</div>

        <!-- Probability -->
        <div class="formula-term term-prob">
          <div class="term-box">PROBABILIDAD</div>
          <div class="term-label">Frecuencia</div>
          <div class="connector-line"></div>
        </div>

      </div>

      <!-- Detailed Explanations -->
      <div class="explanations-grid">

        <!-- Impact Card -->
        <div class="explanation-card card-impact">
          <div class="card-icon text-orange-500">
            <i class="fas fa-chart-line"></i>
          </div>
          <div class="text-content">
            <h3>Impacto (Severidad)</h3>
            <p>
              Mide el daño potencial sobre el negocio, los usuarios o la operación si el riesgo se materializa.
              ¿Cuánto costará? ¿Cuántos usuarios afectará?
            </p>
          </div>
        </div>

        <!-- Probability Card -->
        <div class="explanation-card card-prob">
          <div class="card-icon text-blue-500">
            <i class="fas fa-dice"></i>
          </div>
          <div class="text-content">
            <h3>Probabilidad (Ocurrencia)</h3>
            <p>
              Evalúa la posibilidad de que el defecto arquitectónico latente se active dadas las condiciones actuales
              del sistema y su entorno.
            </p>
          </div>
        </div>

      </div>

      <!-- Scale & Consensus -->
      <div class="scale-section">
        <div class="scale-info">
          <div class="text-lg text-white font-bold">
            <i class="fas fa-ruler-horizontal mr-2 text-gray-400"></i> Escala de Medición:
          </div>
          <div class="scale-badges">
            <div class="badge badge-1">1: BAJO</div>
            <div class="badge badge-2">2: MEDIO</div>
            <div class="badge badge-3">3: ALTO</div>
          </div>
        </div>
        <div class="scale-note">
          <p>
            <i class="fas fa-users mr-1"></i> <strong>Nota:</strong> Es vital que el equipo acuerde criterios consistentes para cada nivel.
          </p>
        </div>
      </div>

    </div>
  </div>

</div>
`;