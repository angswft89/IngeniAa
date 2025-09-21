document.addEventListener('DOMContentLoaded', () => {
const form = document.getElementById('form-login');
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault(); // Evita la recarga
        const formData = new FormData(form);

        try {
            const response = await fetch('../auth/login.php', {
                method: 'POST',
                body: formData
            });
            console.log("Peticion completada")
            const result = await response.json();
            console.log("el resultado de la consulta es" + result)
            if (result.usuario) {
                // Redirigir al dashboard o página principal
                
                    window.location.href = "avances.html";

            } else {
                
                console.log(result.error || 'Ops, parece que ha ocurrido un error');
            }
        } catch (error) {
            
           console.log('Ocurrió un error de conexión' + error);
        }
    });




    
}
);
/* function loginUser(event) {

//const btn = document.getElementById('btnLogin');
    //btn.addEventListener("click", login);

    

  /* event.preventDefault();
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
 
  // Aquí puedes agregar la lógica de autenticación real
  if (email === "usuario@correo.com" && password === "1234") {
    alert("¡Acceso concedido!");
    // Redirigir o mostrar otra pantalla
  } else {
    alert("Correo o contraseña incorrectos.");
  }
  return false; 
}

function signUp(event) {
  event.preventDefault();
  const nombre = document.getElementById('nombre').value;
  const user = document.getElementById('user').value;
  const password = document.getElementById('password').value;

  
 
  // Aquí puedes agregar la lógica de autenticación real
  if (nombre === "UsuarioNombre" && user === "Usuario" && password === "1234") {
    alert("¡Inscripcion concedida!");
    // Redirigir o mostrar otra pantalla
  } else {
    alert("Contraseña invalida");
  }
  return false;
} */ 