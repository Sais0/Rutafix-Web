document.addEventListener('DOMContentLoaded', () => {

    // 0. SISTEMA DE TOASTS
    const toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    document.body.appendChild(toastContainer);

    window.mostrarToast = function(mensaje) {
        const toast = document.createElement('div');
        toast.className = 'toast success';
        toast.innerHTML = `<span>✅</span> ${mensaje}`;
        toastContainer.appendChild(toast);
        setTimeout(() => toast.classList.add('show'), 10);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    };

    // 1. EL OJITO DE LA CONTRASEÑA
    const togglePasswordBtns = document.querySelectorAll('.toggle-password');
    togglePasswordBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const input = this.previousElementSibling;
            if (input.type === 'password') {
                input.type = 'text';
                this.textContent = '🙈';
            } else {
                input.type = 'password';
                this.textContent = '👁️';
            }
        });
    });

    // 2. FILTRO DE TIENDA
    const filtroSelect = document.getElementById('filtro');
    const productos = document.querySelectorAll('.producto-item');
    if (filtroSelect && productos.length > 0) {
        filtroSelect.addEventListener('change', function() {
            const cat = this.value;
            productos.forEach(p => {
                p.style.display = (cat === 'todos' || p.getAttribute('data-categoria') === cat) ? 'block' : 'none';
            });
        });
    }

    // 3. PESTAÑAS (TABS) DEL PERFIL
    const tabLinks = document.querySelectorAll('.tab-link');
    const tabContents = document.querySelectorAll('.tab-content');
    tabLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            tabLinks.forEach(l => {
                l.classList.remove('text-orange', 'font-bold');
                l.style.color = "var(--text-dark)";
            });
            tabContents.forEach(c => c.classList.remove('active'));
            this.classList.add('text-orange', 'font-bold');
            document.getElementById(this.getAttribute('data-target')).classList.add('active');
        });
    });

    // 4. MENÚ MÓVIL
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');
    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', () => navMenu.classList.toggle('nav-visible'));
    }

    // 5. MODALES Y TOASTS
    const loginModal = document.getElementById('login-modal');
    const openModal = () => { if(loginModal) loginModal.classList.remove('hidden'); };
    const closeModal = () => { if(loginModal) loginModal.classList.add('hidden'); };

    document.querySelectorAll('.login-trigger, #open-login-btn').forEach(t => {
        t.addEventListener('click', (e) => {
            if (t.tagName === 'A' || t.tagName === 'BUTTON') e.preventDefault();
            openModal();
        });
    });

    // Redirección Login
    document.querySelectorAll('form[id^="formulario-login"]').forEach(f => {
        f.addEventListener('submit', (e) => {
            e.preventDefault(); 
            window.location.href = window.location.pathname.includes('/pages/') ? 'perfil.html' : 'pages/perfil.html';
        });
    });

    // Modal Vehículo
    const btnVehiculo = document.getElementById('btn-abrir-vehiculo');
    const modVehiculo = document.getElementById('modal-agregar-vehiculo');
    const formVehiculo = document.getElementById('form-vehiculo');
    if (btnVehiculo && modVehiculo) btnVehiculo.addEventListener('click', () => modVehiculo.classList.remove('hidden'));
    if (formVehiculo) formVehiculo.addEventListener('submit', (e) => {
        e.preventDefault();
        modVehiculo.classList.add('hidden');
        mostrarToast('Vehículo agregado a tu garaje exitosamente');
        formVehiculo.reset();
    });

    // Modal Tema
    const btnTema = document.getElementById('btn-abrir-tema');
    const modTema = document.getElementById('modal-nuevo-tema');
    const formTema = document.getElementById('form-tema');
    if (btnTema && modTema) btnTema.addEventListener('click', () => modTema.classList.remove('hidden'));
    if (formTema) formTema.addEventListener('submit', (e) => {
        e.preventDefault();
        modTema.classList.add('hidden');
        mostrarToast('¡Tu tema ha sido publicado en el foro!');
        formTema.reset();
    });

    // Asistencia Radar
    const btnGrua = document.getElementById('btn-solicitar-grua');
    const btnMecanico = document.getElementById('btn-solicitar-mecanico');
    const modBuscando = document.getElementById('modal-buscando');
    const modEncontrado = document.getElementById('modal-encontrado');
    const buscarAsistencia = () => {
        if (modBuscando && modEncontrado) {
            modBuscando.classList.remove('hidden');
            setTimeout(() => {
                modBuscando.classList.add('hidden');
                modEncontrado.classList.remove('hidden');
            }, 3000);
        }
    };
    if (btnGrua) btnGrua.addEventListener('click', buscarAsistencia);
    if (btnMecanico) btnMecanico.addEventListener('click', buscarAsistencia);

    // Pago Checkout
    const btnCompra = document.getElementById('btn-confirmar-compra');
    const modPago = document.getElementById('modal-pago-exitoso');
    if (btnCompra && modPago) btnCompra.addEventListener('click', () => modPago.classList.remove('hidden'));

    // Cerrar Modales
    document.querySelectorAll('.close-modal-gen, #close-modal-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const m = e.target.closest('.modal-overlay');
            if (m) m.classList.add('hidden');
            else closeModal();
        });
    });
});