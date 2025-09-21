<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>INGENIA - Acceso</title>
  <link rel="stylesheet" href="CSS/login.css">
</head>
<body class="login-bg">

  <div class="container">
    <div class="logo">
      <img src="img/logo.png" alt="Logo INGENIA">
    </div>

    <!-- <form class="login-card" onsubmit="return loginUser(event)" id="form-login"> -->
      <form class="login-card" id="form-login">
      <h2>Acceso</h2>
      <label for="user">Usuario</label>
      <input type="text" id="user" name="usuario" required>
      <label for="password">Contraseña</label>
      <input type="password" id="password" name= "contrasena" required>
      <button type="submit" class="btn">Entrar</button>
    </form>
  </div> 

  <script src="js/inscribirse.js"></script>
</body>
</html>
