// ==========================================
// 1. FUNCIONES GENERALES (LOGIN)
// ==========================================

// Función para mostrar/ocultar contraseña
function togglePwd() {
  const input = document.getElementById("pwd");
  const icon = document.getElementById("eye-icon");

  if (input.type === "password") {
    input.type = "text";
    icon.className = "fa-regular fa-eye-slash";
  } else {
    input.type = "password";
    icon.className = "fa-regular fa-eye";
  }
}

// ==========================================
// 2. INICIALIZACIÓN DE EVENTOS EN EL DOM
// ==========================================
document.addEventListener("DOMContentLoaded", function() {
    
    // ── LÓGICA DE VALIDACIÓN DE ACCESO (LOGIN) ──
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {
            event.preventDefault(); // Detiene el envío real del formulario

            const user = document.getElementById("username").value;
            const pass = document.getElementById("pwd").value;
            const errorMsg = document.getElementById("error-msg");

            // Datos simulados
            const usuarioValido = "admin";
            const passValido = "123456";

            if (user === usuarioValido && pass === passValido) {
                // Redirección exitosa
                window.location.href = "dashboard.html";
            } else {
                // Mostrar mensaje de error
                errorMsg.style.display = "block";
            }
        });
    }

    // ── LÓGICA DEL PANEL RETRÁCTIL (DASHBOARD) ──
    const toggleBtn = document.getElementById("panelToggleBtn");
    const closeBtn = document.getElementById("panelCloseBtn");
    const panel = document.getElementById("right-panel");
    const icon = document.getElementById("panel-icon");

    // Solo se ejecuta si estamos en el Dashboard donde existe este botón
    if (toggleBtn && panel) {
        
        function togglePanel() {
            panel.classList.toggle("active");
            
            // Cambia el icono de barras a flecha al abrirse
            if (panel.classList.contains("active")) {
                icon.className = "fa-solid fa-chevron-right";
            } else {
                icon.className = "fa-solid fa-bars";
            }
        }

        // Asignamos los clics a los botones del panel
        toggleBtn.addEventListener("click", togglePanel);
        if (closeBtn) {
            closeBtn.addEventListener("click", togglePanel);
        }

       // ── AJUSTES DE PERSONALIZACIÓN DENTRO DEL PANEL ──

        // 1. Cambiar color de fondo
        const selectFondo = document.getElementById("selectFondo");
        const btnAplicarFondo = document.getElementById("btnAplicarFondo");

        if (btnAplicarFondo && selectFondo) {
            btnAplicarFondo.addEventListener("click", function() {
                const colorSeleccionado = selectFondo.value;
                document.body.style.backgroundColor = colorSeleccionado;
            });
        }

        // 2. Cambiar Imagen y Título haciendo clic en la Tarjeta
        const inputTitulo = document.getElementById("inputTitulo");
        const selectImagen = document.getElementById("selectImagen");
        const btnAplicarImagen = document.getElementById("btnAplicarImagen");
        const todasLasTarjetas = document.querySelectorAll("#dashboardGrid .dashboard-card");
        
        // Variable para guardar la tarjeta seleccionada activa (por defecto la primera)
        let tarjetaSeleccionada = todasLasTarjetas[0];

        if (todasLasTarjetas.length > 0) {
            // Estilo inicial a la primera tarjeta al cargar
            tarjetaSeleccionada.style.outline = "3px solid #cddc39";
            tarjetaSeleccionada.style.outlineOffset = "4px";
            // Cargamos el texto inicial de la primera tarjeta en el input
            inputTitulo.value = tarjetaSeleccionada.querySelector(".card-title").innerText;

            // Escuchar clics en las tarjetas
            todasLasTarjetas.forEach((tarjeta) => {
                tarjeta.addEventListener("click", function() {
                    // Limpiamos los bordes de todas
                    todasLasTarjetas.forEach(t => t.style.outline = "none");
                    
                    // Guardamos la nueva tarjeta seleccionada
                    tarjetaSeleccionada = tarjeta;
                    
                    // Le ponemos el borde de confirmación visual
                    tarjeta.style.outline = "3px solid #cddc39"; 
                    tarjeta.style.outlineOffset = "4px";

                    // Sincronizamos el input del panel con el título actual de la tarjeta
                    const textoActual = tarjeta.querySelector(".card-title").innerText;
                    inputTitulo.value = textoActual;
                });
            });
        }

        // Al presionar "Guardar Cambios", actualiza la foto y el texto de la tarjeta activa
        if (btnAplicarImagen && selectImagen && inputTitulo) {
            btnAplicarImagen.addEventListener("click", function() {
                if (tarjetaSeleccionada) {
                    // Actualiza la imagen interna
                    const imgInterna = tarjetaSeleccionada.querySelector(".dashboard-img");
                    imgInterna.src = selectImagen.value;

                    // Actualiza el texto del título interno
                    const tituloInterno = tarjetaSeleccionada.querySelector(".card-title");
                    tituloInterno.innerText = inputTitulo.value;
                }
            });
        }

        // 3. Cambiar la distribución o cantidad visible en el Grid
        const selectCantidad = document.getElementById("selectCantidadImagenes");
        const btnAplicarCantidad = document.getElementById("btnAplicarCantidad");
        const dashboardGrid = document.getElementById("dashboardGrid");

        if (btnAplicarCantidad && selectCantidad && dashboardGrid) {
            btnAplicarCantidad.addEventListener("click", function() {
                const cantidad = selectCantidad.value;
                dashboardGrid.classList.remove("show-1", "show-2", "show-3", "show-4");
                dashboardGrid.classList.add("show-" + cantidad);
            });
        
        }
    }
});