const form = document.getElementById('formPresupuesto');
const resultado = document.getElementById('resultado');
const tablaResultados = document.getElementById('tablaResultados');
const totalFinal = document.getElementById('totalFinal');

// Precios base actualizados a 2025 (USD/m²)
const preciosBase = {
    economico: 550,
    estandar: 680,
    premium: 850
};

// Factores de ajuste
const factores = {
    terreno: {
        plano: 1.0,
        ligera_pendiente: 1.05,
        pendiente_significativa: 1.15,
        rocoso: 1.2
    },
    acceso: {
        excelente: 1.0,
        bueno: 1.02,
        regular: 1.05,
        dificil: 1.1
    },
    topografia: {
        no: 1.0,
        si: 1.03
    }
};

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries());

    // Convertir checkboxes a arrays
    data.servicios = fd.getAll('servicios');
    data.extras = fd.getAll('extras');

    const area = parseFloat(data.area);
    const estilo = data.estilo;
    const terreno = data.terreno;
    const acceso = data.acceso;
    const topografia = data.topografia;
    const contingencia = parseFloat(data.contingencia) || 0;

    // Cálculo base
    let costoBase = area * preciosBase[estilo];

    // Aplicar factores
    costoBase *= factores.terreno[terreno];
    costoBase *= factores.acceso[acceso];
    costoBase *= factores.topografia[topografia];

    // Costos adicionales
    const costos = {
        'Construcción base': costoBase,
        'Servicios básicos': data.servicios.length * area * 25,
        'Permisos y licencias': data.extras.includes('permisos') ? 500 : 0,
        'Gestión de residuos': data.extras.includes('residuos') ? area * 5 : 0,
        'Seguro de construcción': data.extras.includes('seguro') ? costoBase * 0.015 : 0,
        'Topografía': topografia === 'si' ? 300 : 0
    };

    const subtotal = Object.values(costos).reduce((a, b) => a + b, 0);
    const total = subtotal * (1 + contingencia / 100);

    // Mostrar en tabla
    tablaResultados.innerHTML = '';
    for (let [concepto, valor] of Object.entries(costos)) {
        if (valor === 0) continue;
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${concepto}</td><td>$${valor.toLocaleString('en-US', {minimumFractionDigits: 2})}</td>`;
        tablaResultados.appendChild(tr);
    }
    tablaResultados.innerHTML += `<tr><td>Contingencia (${contingencia}%)</td><td>$${(subtotal * contingencia / 100).toLocaleString('en-US', {minimumFractionDigits: 2})}</td></tr>`;

    totalFinal.textContent = `$${total.toLocaleString('en-US', {minimumFractionDigits: 2})}`;
    resultado.style.display = 'block';
});