// Navegación móvil
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Cerrar menú al hacer click en un enlace
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Actualizar fecha actual
function actualizarFecha() {
    const fecha = new Date();
    const opciones = { 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    const fechaFormateada = fecha.toLocaleDateString('es-CO', opciones);
    document.getElementById('fecha-actual').textContent = 
        `DIA - ${fecha.getDate()}, MES - ${fecha.toLocaleDateString('es-CO', { month: 'long' }).toUpperCase()}, HORA - ${fecha.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit', hour12: true })}`;
}

actualizarFecha();

// Tabs de Nuestra Empresa
const empresaTabs = document.querySelectorAll('.empresa-tab');
const tabContents = document.querySelectorAll('.tab-content');

empresaTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const targetTab = tab.getAttribute('data-tab');
        
        // Remover active de todos los tabs y contenidos
        empresaTabs.forEach(t => t.classList.remove('active'));
        tabContents.forEach(tc => tc.classList.remove('active'));
        
        // Agregar active al tab y contenido seleccionado
        tab.classList.add('active');
        document.getElementById(targetTab).classList.add('active');
    });
});

// Función para mostrar tab desde enlaces externos
function mostrarTab(tabName) {
    empresaTabs.forEach(t => {
        if (t.getAttribute('data-tab') === tabName) {
            t.click();
        }
    });
}

// Actualizar precios de divisas
async function actualizarPrecios() {
    const loading = document.getElementById('loading');
    loading.style.display = 'block';
    
    // Simular consulta a API de precios promedio
    // En producción, aquí se haría una llamada real a una API
    try {
        // Simulamos una consulta con valores de ejemplo basados en promedios de Colombia
        // Estos valores deberían venir de una API real en producción
        const precios = await consultarPreciosPromedio();
        
        document.getElementById('peso-compra').textContent = `$ ${precios.peso.compra.toLocaleString('es-CO')}`;
        document.getElementById('peso-venta').textContent = `$ ${precios.peso.venta.toLocaleString('es-CO')}`;
        document.getElementById('dolar-compra').textContent = `$ ${precios.dolar.compra.toLocaleString('es-CO')}`;
        document.getElementById('dolar-venta').textContent = `$ ${precios.dolar.venta.toLocaleString('es-CO')}`;
        document.getElementById('euro-compra').textContent = `€ ${precios.euro.compra.toLocaleString('es-CO')}`;
        document.getElementById('euro-venta').textContent = `€ ${precios.euro.venta.toLocaleString('es-CO')}`;
        
        actualizarFecha();
        
        // Mostrar mensaje de éxito
        mostrarNotificacion('Precios actualizados correctamente', 'success');
    } catch (error) {
        console.error('Error al consultar precios:', error);
        mostrarNotificacion('Error al consultar precios. Por favor, intente nuevamente.', 'error');
        
        // Valores por defecto en caso de error
        document.getElementById('peso-compra').textContent = '$ 1';
        document.getElementById('peso-venta').textContent = '$ 1';
        document.getElementById('dolar-compra').textContent = '$ 3.800';
        document.getElementById('dolar-venta').textContent = '$ 3.850';
        document.getElementById('euro-compra').textContent = '€ 4.100';
        document.getElementById('euro-venta').textContent = '€ 4.200';
    } finally {
        loading.style.display = 'none';
    }
}

// Función para consultar precios promedio (simulada)
// En producción, esto debería consultar una API real de casas de cambio en Colombia
async function consultarPreciosPromedio() {
    // Simulamos un delay de red
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Valores de ejemplo basados en promedios típicos del mercado colombiano
    // Estos deberían venir de una API real como:
    // - API del Banco de la República
    // - API de DolarSi
    // - API de ExchangeRate
    // - O scraping de múltiples casas de cambio
    
    const precios = {
        peso: {
            compra: 1,
            venta: 1
        },
        dolar: {
            // Promedio típico en Colombia (rango: 3.700 - 3.900)
            compra: Math.floor(Math.random() * 200) + 3700,
            venta: Math.floor(Math.random() * 200) + 3850
        },
        euro: {
            // Promedio típico en Colombia (rango: 4.000 - 4.300)
            compra: Math.floor(Math.random() * 300) + 4000,
            venta: Math.floor(Math.random() * 300) + 4150
        }
    };
    
    return precios;
}

// Función para mostrar notificaciones
function mostrarNotificacion(mensaje, tipo = 'info') {
    // Crear elemento de notificación
    const notificacion = document.createElement('div');
    notificacion.className = `notificacion ${tipo}`;
    notificacion.textContent = mensaje;
    notificacion.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${tipo === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notificacion);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notificacion.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notificacion);
        }, 300);
    }, 3000);
}

// Agregar estilos de animación para notificaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Cargar precios al iniciar
document.addEventListener('DOMContentLoaded', () => {
    actualizarPrecios();
    
    // Formulario de contacto con Formspree
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const submitText = document.getElementById('submitText');
    const submitLoader = document.getElementById('submitLoader');
    const formMessage = document.getElementById('form-message');

    if (contactForm && submitBtn && submitText && submitLoader && formMessage) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Deshabilitar botón y mostrar loader
            submitBtn.disabled = true;
            submitText.style.display = 'none';
            submitLoader.style.display = 'inline';
            formMessage.style.display = 'none';
            
            try {
                const formData = new FormData(contactForm);
                
                // Enviar formulario a Formspree
                const response = await fetch('https://formspree.io/f/mwpwgodv', {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });
                
                if (response.ok) {
                    // Mostrar mensaje de éxito
                    mostrarMensajeFormulario('¡Mensaje enviado con éxito! Nos pondremos en contacto contigo pronto.', 'success');
                    contactForm.reset();
                    mostrarNotificacion('Mensaje enviado correctamente', 'success');
                } else {
                    const data = await response.json();
                    if (data.errors) {
                        mostrarMensajeFormulario('Error al enviar el formulario. Por favor, verifica los datos e intenta nuevamente.', 'error');
                    } else {
                        mostrarMensajeFormulario('Error al enviar el formulario. Por favor, intenta nuevamente.', 'error');
                    }
                }
            } catch (error) {
                console.error('Error:', error);
                mostrarMensajeFormulario('Error de conexión. Por favor, intenta nuevamente o contacta por WhatsApp.', 'error');
            } finally {
                // Rehabilitar botón
                submitBtn.disabled = false;
                submitText.style.display = 'inline';
                submitLoader.style.display = 'none';
            }
        });

        // Función para mostrar mensajes en el formulario
        function mostrarMensajeFormulario(mensaje, tipo) {
            formMessage.textContent = mensaje;
            formMessage.className = `form-message ${tipo}`;
            formMessage.style.display = 'block';
            
            // Auto-ocultar después de 5 segundos
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        }
    }
});

// Actualizar link activo en navegación al hacer scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
});

// Detectar si se viene de un enlace con hash
window.addEventListener('load', () => {
    const hash = window.location.hash;
    if (hash) {
        const target = document.querySelector(hash);
        if (target) {
            setTimeout(() => {
                target.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        }
        
        // Si el hash es para una sección de nuestra empresa, mostrar el tab correspondiente
        if (hash === '#nuestra-empresa') {
            const tabParam = new URLSearchParams(window.location.search).get('tab');
            if (tabParam) {
                mostrarTab(tabParam);
            }
        }
    }
});

