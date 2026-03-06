export default `
<div class="slide slide11">

  <div class="bg-grid"></div>
  <div class="decor-circle"></div>

  <div class="slide-container">

    <!-- Header -->
    <div class="header-section">

      <div>
        <p class="subtitle">Gestión Continua</p>
        <h1 class="main-title">Dirección del Riesgo y Monitoreo</h1>
      </div>

      <div style="text-align: right;">
        <p style="margin: 0; color: #00b4d8; font-size: 1.5rem;">
          <i class="fas fa-chart-line"></i>
        </p>
      </div>

    </div>

    <!-- Content -->
    <div class="content-area">

      <!-- Left Column -->
      <div class="left-column">

        <div class="bullet-item">
          <div class="bullet-icon">
            <i class="fas fa-arrows-alt-v"></i>
          </div>

          <p class="bullet-text">
            El riesgo arquitectónico no es estático; puede
            <span class="bullet-highlight">aumentar (↑)</span>,
            <span class="bullet-highlight">disminuir (↓)</span>
            o mantenerse estable.
          </p>
        </div>

        <div class="bullet-item">
          <div class="bullet-icon">
            <i class="fas fa-tachometer-alt"></i>
          </div>

          <p class="bullet-text">
            Monitoreo mediante
            <span class="bullet-highlight">indicadores clave</span>:
            defectos en producción, MTTR, alertas de saturación.
          </p>
        </div>

        <div class="bullet-item">
          <div class="bullet-icon">
            <i class="fas fa-desktop"></i>
          </div>

          <p class="bullet-text">
            Uso de
            <span class="bullet-highlight">tableros visuales</span>
            (radiadores de información) para mantener al equipo alineado.
          </p>
        </div>

        <div class="bullet-item">
          <div class="bullet-icon">
            <i class="fas fa-sync-alt"></i>
          </div>

          <p class="bullet-text">
            Revisiones periódicas obligatorias (por sprint o release)
            y
            <span class="bullet-highlight">planes de remediación</span>.
          </p>
        </div>

        <div class="bullet-item">
          <div class="bullet-icon">
            <i class="fas fa-bell"></i>
          </div>

          <p class="bullet-text">
            <span class="bullet-highlight">Disparadores</span>
            de re-evaluación automática tras cambios arquitectónicos significativos.
          </p>
        </div>

      </div>

      <!-- Right Column -->
      <div class="right-column">

        <div class="monitor-card">

          <div class="monitor-header">
            <span class="monitor-title">
              <i class="fas fa-clipboard-list" style="margin-right:10px; color:#00b4d8;"></i>
              Tablero de Riesgos
            </span>

            <span style="font-size: 0.8rem; color: #64748b;">
              Estado Actual: Sprint 24
            </span>
          </div>

          <table class="risk-table">

            <thead>
              <tr>
                <th>Componente</th>
                <th style="text-align: center;">Previo</th>
                <th style="text-align: center;">Dir.</th>
                <th style="text-align: center;">Actual</th>
              </tr>
            </thead>

            <tbody>

              <tr>
                <td>
                  <div style="display:flex; align-items:center; gap:10px;">
                    <i class="fas fa-search" style="color: #64748b;"></i>
                    Motor Búsqueda
                  </div>
                </td>

                <td style="text-align: center;">
                  <span class="badge badge-yellow">Medio</span>
                </td>

                <td style="text-align: center;">
                  <div class="trend-icon trend-up">
                    <i class="fas fa-arrow-up"></i>
                  </div>
                </td>

                <td style="text-align: center;">
                  <span class="badge badge-red">Alto</span>
                </td>
              </tr>

              <tr>
                <td>
                  <div style="display:flex; align-items:center; gap:10px;">
                    <i class="fas fa-credit-card" style="color: #64748b;"></i>
                    Pasarela Pagos
                  </div>
                </td>

                <td style="text-align: center;">
                  <span class="badge badge-red">Alto</span>
                </td>

                <td style="text-align: center;">
                  <div class="trend-icon trend-down">
                    <i class="fas fa-arrow-down"></i>
                  </div>
                </td>

                <td style="text-align: center;">
                  <span class="badge badge-yellow">Medio</span>
                </td>
              </tr>

              <tr>
                <td>
                  <div style="display:flex; align-items:center; gap:10px;">
                    <i class="fas fa-user-lock" style="color: #64748b;"></i>
                    Auth Service
                  </div>
                </td>

                <td style="text-align: center;">
                  <span class="badge badge-green">Bajo</span>
                </td>

                <td style="text-align: center;">
                  <div class="trend-icon trend-stable">
                    <i class="fas fa-minus"></i>
                  </div>
                </td>

                <td style="text-align: center;">
                  <span class="badge badge-green">Bajo</span>
                </td>
              </tr>

            </tbody>

          </table>

          <div style="margin-top: 15px; font-size: 0.8rem; color: #64748b; display: flex; gap: 20px; justify-content: center;">
            <span><i class="fas fa-arrow-up" style="color: #ef233c;"></i> Empeora</span>
            <span><i class="fas fa-arrow-down" style="color: #06d6a0;"></i> Mejora</span>
            <span><i class="fas fa-minus" style="color: #ffd166;"></i> Estable</span>
          </div>

        </div>

      </div>

    </div>

    <!-- Footer -->
    <div class="footer">
      <div class="page-number">11</div>
    </div>

  </div>

</div>
`;