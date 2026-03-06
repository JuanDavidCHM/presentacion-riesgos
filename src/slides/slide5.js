export default `
<section class="slide slide5">

  <div class="bg-grid"></div>

  <div class="slide-container">

    <!-- HEADER -->
    <div class="header-section">
      <div>
        <p class="subtitle">Visualización y Priorización</p>
        <h1 class="main-title">Matriz de Riesgo 3x3</h1>
      </div>

      <div class="header-icon">
        <i class="fas fa-th"></i>
      </div>
    </div>

    <!-- CONTENT -->
    <div class="content-area">

      <!-- LEFT SIDE -->
      <div class="matrix-container">

        <!-- MATRIX WRAPPER RELATIVE -->
        <div class="matrix-wrapper">

          <!-- Y AXIS -->
          <div class="axis-label-y">
            <span>Impacto</span>
          </div>

          <!-- Y LEVELS -->
          <div class="level-y top">Alto (3)</div>
          <div class="level-y mid">Medio (2)</div>
          <div class="level-y low">Bajo (1)</div>

          <!-- X AXIS -->
          <div class="axis-label-x">
            <span>Probabilidad</span>
          </div>

          <!-- X LEVELS -->
          <div class="level-x left">Bajo (1)</div>
          <div class="level-x mid">Medio (2)</div>
          <div class="level-x right">Alto (3)</div>

          <!-- CELDAS -->
          <div class="matrix-cell bg-med">
            <span class="cell-score">3</span>
            <span class="cell-label">Medio</span>
          </div>

          <div class="matrix-cell bg-high">
            <span class="cell-score">6</span>
            <span class="cell-label">Alto</span>
          </div>

          <div class="matrix-cell bg-high">
            <span class="cell-score">9</span>
            <span class="cell-label">Crítico</span>
          </div>

          <div class="matrix-cell bg-low">
            <span class="cell-score">2</span>
            <span class="cell-label">Bajo</span>
          </div>

          <div class="matrix-cell bg-med">
            <span class="cell-score">4</span>
            <span class="cell-label">Medio</span>
          </div>

          <div class="matrix-cell bg-high">
            <span class="cell-score">6</span>
            <span class="cell-label">Alto</span>
          </div>

          <div class="matrix-cell bg-low">
            <span class="cell-score">1</span>
            <span class="cell-label">Bajo</span>
          </div>

          <div class="matrix-cell bg-low">
            <span class="cell-score">2</span>
            <span class="cell-label">Bajo</span>
          </div>

          <div class="matrix-cell bg-med">
            <span class="cell-score">3</span>
            <span class="cell-label">Medio</span>
          </div>

        </div> <!-- FIN MATRIX WRAPPER -->

      </div> <!-- FIN MATRIX CONTAINER -->

      <!-- RIGHT SIDE -->
      <div class="info-container">
        <div class="bullet-list">

          <div class="bullet-item">
            <i class="fas fa-circle bullet-icon"></i>
            <p class="bullet-text">
              El riesgo se calcula multiplicando 
              <span class="highlight">Impacto × Probabilidad</span>.
            </p>
          </div>

          <div class="bullet-item">
            <i class="fas fa-circle bullet-icon"></i>
            <p class="bullet-text">
              Los riesgos en 
              <span class="highlight text-red">Zona Roja (6-9)</span> 
              deben mitigarse prioritariamente.
            </p>
          </div>

          <div class="bullet-item">
            <i class="fas fa-circle bullet-icon"></i>
            <p class="bullet-text">
              La 
              <span class="highlight text-yellow">Zona Amarilla (3-4)</span> 
              requiere monitoreo constante.
            </p>
          </div>

          <div class="bullet-item">
            <i class="fas fa-circle bullet-icon"></i>
            <p class="bullet-text">
              La 
              <span class="highlight text-green">Zona Verde (1-2)</span> 
              representa riesgos aceptables.
            </p>
          </div>

          <div class="bullet-item">
            <i class="fas fa-circle bullet-icon"></i>
            <p class="bullet-text">
              Esta matriz facilita el 
              <span class="highlight">consenso entre arquitectos y stakeholders</span>.
            </p>
          </div>

        </div>

        <!-- LEGEND -->
        <div class="legend-box">
          <p class="legend-title">Leyenda de Prioridad</p>

          <div class="legend-items">

            <div class="legend-item">
              <div class="color-dot bg-low"></div>
              <span class="legend-text">Bajo (1-2)</span>
            </div>

            <div class="legend-item">
              <div class="color-dot bg-med"></div>
              <span class="legend-text">Medio (3-4)</span>
            </div>

            <div class="legend-item">
              <div class="color-dot bg-high"></div>
              <span class="legend-text">Alto (6-9)</span>
            </div>

          </div>
        </div>
      </div>
    </div> <!-- FIN CONTENT AREA -->

    <!-- FOOTER -->
    <div class="footer">
      <div class="page-number">5</div>
    </div>

  </div> <!-- FIN SLIDE CONTAINER -->

</section>
`