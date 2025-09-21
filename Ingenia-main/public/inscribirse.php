<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>INGENIA - Acceso</title>
  <link rel="stylesheet" href="CSS/inscribirse.css">
</head>
<body class="login-bg">

  <div class="container">
    <div class="logo">
      <img src="img/logo.png" alt="Logo INGENIA">
    </div>

    <form class="login-card" id="form-sign-up">
      <h2>Registro</h2>
    

      <label for="usuario">Usuario</label>
      <input type="text" id="usuario" name= "usuario" required>

      <label for= "nombre"> Nombre </label>
      <input type="text" id="nombre" name="nombre" required>

      <label for="apellido"> Apellido</label>
      <input type="text" id="apellido" name= "apellido" required>

      <label for="fechanacimiento"> FechaNacimiento</label>
      <input type="date" id="fechanacimiento" name= "fechanacimiento" required>

      <label for="fechaingreso"> FechaIngreso</label>
      <input type="date" id="fechaingreso" name= "fechaingreso" required>

      <label for="telefono"> Telefono</label>
      <input type="number" id="telefono" name= "telefono" required>

        <label for="correo">Correo electrónico</label>
      <input type="email" id="correo" name="correo" required>

          <label for="profesion"> Profesion</label>
      <input type="text" id="profeison" name= "profesion" required>

      <label for="password">Contraseña</label>
      <input type="password" id="password" name= "contrasena" required>

      <button type="submit" class="btn">Entrar</button>
    </form>
  </div>

  <script src="js/signup.js"></script>
</body>
</html>
