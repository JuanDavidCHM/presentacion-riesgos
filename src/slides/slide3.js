export default `
<div class="slide slide3">

  <!-- 🔥 Background Elements (IGUAL QUE SLIDE2) -->
  <div class="bg-circle-1"></div>
  <div class="bg-circle-2"></div>

  <div class="slide-container">

    <!-- Header -->
    <div class="header">
      <h1 class="slide-title">Definición de Riesgo Arquitectónico</h1>
      <span class="slide-number">03 / 13</span>
    </div>

    <!-- Main Content -->
    <div class="content-area">

      <!-- Definition Box -->
      <div class="definition-container">
        <div class="def-icon">
          <i class="fas fa-exclamation-triangle"></i>
        </div>
        <div class="def-text">
          <h2>¿Qué es el Riesgo Arquitectónico?</h2>
          <p>
            Es la posibilidad de que una decisión de diseño, o la falta de ella,
            degrade los objetivos del sistema, impidiendo que este cumpla con sus
            requisitos funcionales o atributos de calidad críticos.
          </p>
        </div>
      </div>

      <!-- Connector / Title -->
      <div class="attributes-title">
        <i class="fas fa-link"></i>
        Impacto en Atributos de Calidad (NFRs)
      </div>

      <!-- Cards Grid -->
      <div class="grid-container">

        <!-- Card 1 -->
        <div class="attr-card card-perf">
          <i class="fas fa-tachometer-alt tech-bg-icon"></i>
          <div class="icon-wrapper">
            <i class="fas fa-bolt"></i>
          </div>
          <h3>Rendimiento</h3>
          <p>
            Riesgo de latencia alta, cuellos de botella o tiempos de respuesta
            que exceden los SLAs definidos.
          </p>
        </div>

        <!-- Card 2 -->
        <div class="attr-card card-sec">
          <i class="fas fa-shield-alt tech-bg-icon"></i>
          <div class="icon-wrapper">
            <i class="fas fa-lock"></i>
          </div>
          <h3>Seguridad</h3>
          <p>
            Vulnerabilidades arquitectónicas que exponen datos sensibles o
            permiten accesos no autorizados.
          </p>
        </div>

        <!-- Card 3 -->
        <div class="attr-card card-avail">
          <i class="fas fa-server tech-bg-icon"></i>
          <div class="icon-wrapper">
            <i class="fas fa-network-wired"></i>
          </div>
          <h3>Disponibilidad</h3>
          <p>
            Puntos únicos de fallo (SPOF) que pueden tumbar el sistema y aumentar
            el tiempo de inactividad.
          </p>
        </div>

        <!-- Card 4 -->
        <div class="attr-card card-maint">
          <i class="fas fa-code tech-bg-icon"></i>
          <div class="icon-wrapper">
            <i class="fas fa-tools"></i>
          </div>
          <h3>Mantenibilidad</h3>
          <p>
            Acoplamiento excesivo que dificulta cambios futuros,
            generando deuda técnica insostenible.
          </p>
        </div>

      </div>
    </div>
  </div>

</div>
`;