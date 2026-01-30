document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('correoInstitucional').value;
    const password = document.getElementById('password').value;
    const message = document.getElementById('LoginMessage');

    try {
        const response = await fetch('http://localhost:3000/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (data.success) {
            // Redirección dinámica basada en el campo 'rol' de tu BD
            if (data.rol === "maestro") {
                window.location.href = "../maestro/maestros.html";
            } else if (data.rol === "alumno") {
                window.location.href = "../alumno/alumno.html";
            } else if (data.rol === "admin") {
                window.location.href = "../admin/admin.html";
            }
        } else {
            message.textContent = "Usuario o contraseña incorrectos";
            message.style.color = "red";
        }
    } catch (error) {
        console.error("Error:", error);
        message.textContent = "No se pudo conectar con el servidor";
    }
});