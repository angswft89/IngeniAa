let chart;

function crearGrafica(porcentajeAvance, porcentajeNoTrabajado, porcentajeRestante) {
  const ctx = document.getElementById("grafico").getContext("2d");

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: 'pie',
    data: {
      labels: ['Avance (%)', 'No trabajados (%)', 'Faltante (%)'],
      datasets: [{
        data: [porcentajeAvance, porcentajeNoTrabajado, porcentajeRestante],
        backgroundColor: ['#889063', '#CFBB99', '#4C3D19']  // moss-green, tan, cafe-noir
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: 'bottom' }
      }
    }
  });
}

function calcularAvance() {
  const total = parseFloat(document.getElementById("diasTotales").value);
  const completados = parseFloat(document.getElementById("diasCompletados").value);
  const noTrabajados = parseFloat(document.getElementById("diasNoTrabajados").value);

  if (isNaN(total) || isNaN(completados) || isNaN(noTrabajados) || total <= 0 || completados < 0 || noTrabajados < 0) {
    alert("Por favor, ingresa valores válidos.");
    return;
  }

  if (completados + noTrabajados > total) {
    alert("La suma de días completados y no trabajados no puede superar los días totales.");
    return;
  }

  const restantes = total - completados - noTrabajados;

  const porcentajeAvance = (completados / total) * 100;
  const porcentajeNoTrabajado = (noTrabajados / total) * 100;
  const porcentajeRestante = (restantes / total) * 100;

  document.getElementById("mensajeAvance").textContent = 
    `Avance actual: ${porcentajeAvance.toFixed(2)}% | No trabajados: ${porcentajeNoTrabajado.toFixed(2)}% | Faltante: ${porcentajeRestante.toFixed(2)}%`;

  crearGrafica(
    porcentajeAvance.toFixed(2),
    porcentajeNoTrabajado.toFixed(2),
    porcentajeRestante.toFixed(2)
  );
}

window.onload = function () {
  crearGrafica(50, 10, 40); // Valores iniciales
};
