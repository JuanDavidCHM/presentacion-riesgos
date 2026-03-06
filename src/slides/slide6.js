// slide6.js
export default `
<div class="slide slide6">

  <!-- Background Grid -->
  <div class="bg-grid"></div>

  <div class="slide-container">

    <!-- Header -->
    <div class="header-section">
      <div>
        <p class="subtitle">Caso de Base de Datos Crítica</p>
        <h1 class="main-title">Ejemplo de Cálculo</h1>
      </div>
      <div style="text-align: right;">
        <p style="margin: 0; color: #00b4d8; font-size: 1.5rem;">
          <i class="fas fa-calculator"></i>
        </p>
      </div>
    </div>

    <!-- Content -->
    <div class="content-area">

      <!-- Left Column: Data Points -->
      <div class="left-column">

        <!-- Contexto -->
        <div class="context-box">
          <div class="icon"><i class="fas fa-database"></i></div>
          <div class="text">
            <span class="title">Caso: Bases de Datos Transaccional</span>
            <p class="description">
              Evaluación de riesgo de una BD PostgreSQL que maneja transacciones core, configurada en clúster de alta disponibilidad.
            </p>
          </div>
        </div>

        <!-- Impacto -->
        <div class="risk-box risk-impact">
        <div class="icon"><i class="fas fa-exclamation-triangle"></i></div>
        <div class="content">
            <span class="title">Impacto</span>
            <span class="level">ALTO</span>
            <p class="description">Pérdida financiera inmediata y daño reputacional grave.</p>
        </div>
        <div class="level-number">3</div>
        </div>

        <!-- Probabilidad -->
        <div class="risk-box risk-probability">
        <div class="icon"><i class="fas fa-shield-alt"></i></div>
        <div class="content">
            <span class="title">Probabilidad</span>
            <span class="level">BAJO</span>
            <p class="description">Clúster activo-pasivo con conmutación automática.</p>
        </div>
        <div class="level-number">1</div>
        </div>

        <!-- Riesgo Total -->
        <div class="risk-total">
        <span>Riesgo Total:</span>
        <span class="risk-operation">3 × 1 = 3</span>
        <span class="risk-level">MEDIO</span>
        </div>

        <!-- Conclusión -->
        <div class="risk-box risk-conclusion">
        <div class="icon"><i class="fas fa-eye"></i></div>
        <div class="content">
            <span class="title">Conclusión</span>
            <span class="level">MEDIO</span>
            <p class="description">
            Riesgo controlado, requiere <strong>monitoreo continuo</strong> de la replicación.
            </p>
        </div>
        <div class="level-number">3</div>
        </div>

      </div>

      <!-- Right Column: Visual Diagram -->
      <div class="right-column">
        <div class="diagram-card">
          <div style="position: absolute; top: 15px; left: 20px; font-weight: 700; color: #94a3b8; text-transform: uppercase; font-size: 0.8rem;">
            Arquitectura de Referencia
          </div>

          <!-- Level 1: App Server -->
          <div class="arch-level">
            <div class="node-box">
              <i class="fas fa-laptop-code node-icon"></i>
              <span class="node-label">Application Server</span>
              <span class="node-sub">Tráfico Transaccional</span>
            </div>
          </div>

          <div class="connector-line"></div>

          <!-- Level 2: Load Balancer -->
          <div class="arch-level">
            <div class="node-box lb">
              <i class="fas fa-network-wired node-icon"></i>
              <span class="node-label" style="color: #ffd166;">Load Balancer</span>
            </div>
          </div>

          <!-- Branching Lines -->
          <div class="branch-connector">
            <div class="branch-left"></div>
            <div class="branch-right"></div>
          </div>

          <!-- Level 3: DB Cluster -->
          <div class="db-cluster">
            <div class="cluster-label">Failover Automático</div>
            <div class="sync-arrow">
              <i class="fas fa-sync-alt fa-spin" style="animation-duration: 3s;"></i>
            </div>
            <div class="node-box">
              <i class="fas fa-database node-icon"></i>
              <span class="node-label">Primary Node</span>
              <span class="node-sub" style="color:#4caf50;">● Activo (R/W)</span>
            </div>
            <div class="node-box replica">
              <i class="fas fa-database node-icon"></i>
              <span class="node-label">Replica Node</span>
              <span class="node-sub">● Pasivo (Read-only)</span>
            </div>
          </div>

        </div>
      </div>

    </div>

    <!-- Footer -->
    <div class="footer">
      <div class="page-number">6</div>
    </div>

  </div>

</div>
`;