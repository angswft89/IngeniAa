<!DOCTYPE html>
<html lang="es">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Mis Proyectos | Ingenia</title>
  <link href="css/proyectos.css" rel="stylesheet">
</head>

<body>
  <header>
    INGENIA
    <img src="img/logo.png" alt="Logo Ingenia" class="logo-header">
  </header>
  <div class="container">
    <h1>Mis Proyectos</h1>
    <div id="menu-proyectos">
      <!-- Los proyectos se cargarán aquí con JS -->
    </div>
  </div>
  <button id="btnAgregar" class="btn-agregar" title="Agregar Proyecto">+</button>

  <!-- Modal para agregar/editar proyectos -->
  <div id="modal" class="modal">
    <div class="modal-content">
      <span id="cerrarModal" class="close">&times;</span>
      <h2 id="modalTitle" style="color:var(--kombu-green);font-weight:700;">Agregar Proyecto</h2>
      <form id="formProyecto" autocomplete="off">

        <label for="nombre">Nombre del Proyecto:</label>
        <input type="text" id="nombre" name="nombre" required maxlength="50">

        <label for="fechaInicio"> Fecha Inicio </label>
        <input type="date" id="fechaInicio" name="fechaInicio">

        <label for="fechaSugeridaFin">Fecha Sugerida Fin </label>
        <input type="date" id="fechaSugeridaFin" name="fechaSugeridaFin">

        <label for="descripcion">Descripción:</label>
        <textarea id="descripcion" name="descripcion" required maxlength="180"></textarea>

        <label for="lugar"> Lugar </label>
        <input type="text" placeholder="Departamento" name="lugar">

        <label for="estado"> Estado </label>
        <select name="estado">
          <option value="activo">Activo</option>
          <option value="inactivo">Inactivo</option>

        </select>
<input type="hidden" id="indiceProyecto">
        <br>
        <br>
        <!--<input type="hidden" id="indiceProyecto">-->
        <button type="submit" class="btn">Guardar</button>

      </form>
    </div>
  </div>

  <script src="js/proyectos.js"></script>
</body>

</html>