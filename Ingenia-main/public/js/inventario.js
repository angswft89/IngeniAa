function buscarElemento() {
  const input = document.getElementById('buscador');
  const filtro = input.value.toLowerCase();
  const tabla = document.getElementById('tabla-inventario');
  const filas = tabla.getElementsByTagName('tr');

  // Recorre todas las filas excepto la cabecera
  for (let i = 1; i < filas.length; i++) {
    const celdas = filas[i].getElementsByTagName('td');
    let encontrado = false;

    for (let j = 0; j < celdas.length; j++) {
      if (celdas[j] && celdas[j].innerText.toLowerCase().includes(filtro)) {
        encontrado = true;
        break;
      }
    }
    filas[i].style.display = encontrado ? '' : 'none';
  }
}

function agregarFila() {
  const tabla = document.getElementById('tabla-inventario').getElementsByTagName('tbody')[0];
  const nuevaFila = tabla.insertRow();
  for (let i = 0; i < 4; i++) {
    let celda = nuevaFila.insertCell();
    celda.contentEditable = "true";
    celda.innerText = "";
  }
}

function eliminarFila() {
  const tabla = document.getElementById('tabla-inventario').getElementsByTagName('tbody')[0];
  if (tabla.rows.length > 0) {
    tabla.deleteRow(tabla.rows.length - 1);
  }
}

function Actualizarpagina() {
  location.reload();
}