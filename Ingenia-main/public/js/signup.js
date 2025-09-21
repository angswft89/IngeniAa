document.addEventListener('DOMContentLoaded', () => {
const form = document.getElementById('form-sign-up');
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault(); // Evita la recarga
        const formData = new FormData(form);

        try {
            const response = await fetch('../auth/signup.php', {
                method: 'POST',
                body: formData
            });

            const result = await response.json();

            if (result.usuario) {
                // Redirigir al dashboard o página principal
                
                    window.location.href = "avances.html";

            } else {
                
                console.log(result.error || 'Ops, parece que ha ocurrido un error');
            }
        } catch (error) {
            
           console.log('Ocurrió un error de conexión');
        }
    });




    
}
);