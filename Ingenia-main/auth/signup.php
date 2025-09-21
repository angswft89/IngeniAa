<?php
header("Content-Type: application/json");
require_once("../config/conexion.php");

if (
    !empty($_POST['usuario']) &&
    !empty($_POST['nombre']) &&
    !empty($_POST['apellido']) &&
    !empty($_POST['fechanacimiento']) &&
    !empty($_POST['fechaingreso']) &&
    !empty($_POST['telefono']) &&
    !empty($_POST['correo']) &&
    !empty($_POST['profesion']) &&
    !empty($_POST['contrasena'])
) {
    $usuario = $_POST['usuario'];
    $nombre = $_POST['nombre'];
    $apellido = $_POST['apellido'];
    $fechanacimiento = $_POST['fechanacimiento'];
    $fechaingreso = $_POST['fechaingreso'];
    $telefono = $_POST['telefono'];
    $correo = $_POST['correo'];
    $profesion = $_POST['profesion'];
    $contrasena = $_POST['contrasena'];

    $database = new Database();
    $db = $database->getConnection();

    // Verificamos si el usuario o correo ya existe
    $queryCheck = "SELECT ID_Usuario FROM usuarios WHERE Usuario = :usuario OR Correo = :correo";
    $stmtCheck = $db->prepare($queryCheck);
    $stmtCheck->bindParam(":usuario", $usuario);
    $stmtCheck->bindParam(":correo", $correo);
    $stmtCheck->execute();

    if ($stmtCheck->fetch(PDO::FETCH_ASSOC)) {
        echo json_encode(["error" => "El usuario o correo ya está registrado"]);
        exit;
    }

    // Insertamos el nuevo usuario
    $query = "INSERT INTO usuarios 
        (Usuario, Nombre, Apellido, FechaNacimiento, FechaIngreso, Telefono, Correo, ContrasenaHash, Profesion, Rol) 
        VALUES 
        (:usuario, :nombre, :apellido, :fechanacimiento, :fechaingreso, :telefono, :correo, :contrasena, :profesion, :rol)";
    $stmt = $db->prepare($query);

    // Hashear la contraseña de manera segura
    $contrasenaHash = password_hash($contrasena, PASSWORD_BCRYPT);
    $rol = "usuario"; // valor por defecto

    $stmt->bindParam(":usuario", $usuario);
    $stmt->bindParam(":nombre", $nombre);
    $stmt->bindParam(":apellido", $apellido);
    $stmt->bindParam(":fechanacimiento", $fechanacimiento);
    $stmt->bindParam(":fechaingreso", $fechaingreso);
    $stmt->bindParam(":telefono", $telefono);
    $stmt->bindParam(":correo", $correo);
    $stmt->bindParam(":profesion", $profesion);
    $stmt->bindParam(":contrasena", $contrasenaHash);
    $stmt->bindParam(":rol", $rol);

    if ($stmt->execute()) {
        echo json_encode([
            "mensaje" => "Usuario registrado exitosamente",
            "usuario" => [
                "usuario" => $usuario,
                "nombre" => $nombre,
                "apellido" => $apellido,
                "correo" => $correo,
                "telefono" => $telefono,
                "profesion" => $profesion,
                "rol" => $rol
            ]
        ]);
    } else {
        echo json_encode(["error" => "Error al registrar el usuario"]);
    }
} else {
    echo json_encode(["error" => "Todos los campos son requeridos"]);
}
?>
