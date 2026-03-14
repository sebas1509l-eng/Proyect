// DATOS ESTÁTICOS INICIALES
let CATALOGO = [
    { id: 1, nombre: "Hamburguesa UCV", precio: 5.00, img: "imagenes/hamburguesa.png" },
    { id: 2, nombre: "Empanada de Queso", precio: 1.00, img: "imagenes/empanada.png" },
    { id: 3, nombre: "Jugo Natural", precio: 2.00, img: "imagenes/jugo.png" }
];

let carrito = [];
let pedidoCaja = [];

// 1. MÓDULO DE INGRESO (AUTENTICACIÓN)
function login() {
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    if (user === "ClienteUCV" && pass === "Central_123") {
        mostrarInterfaz('client-module', "Sesión: Cliente");
        renderCatalog();
    } else if (user === "caja_01" && pass === "Cajero#123") {
        mostrarInterfaz('cashier-module', "Sesión: Cajero");
        renderCashierPOS();
    } else if (user === "adminRoot" && pass === "cafetinAdmin") {
        mostrarInterfaz('admin-module', "Sesión: Administrador");
        renderAdminList();
    } else {
        alert("Credenciales incorrectas");
    }
}

function mostrarInterfaz(id, titulo) {
    document.getElementById('login-section').style.display = 'none';
    document.getElementById('main-header').style.display = 'block';
    document.querySelectorAll('main').forEach(m => m.style.display = 'none');
    document.getElementById(id).style.display = 'block';
    document.getElementById('session-title').innerText = titulo;
}

function logout() { window.location.reload(); }

// 2. MÓDULO DE CLIENTELA (CATÁLOGO Y CARRITO)
function renderCatalog() {
    const container = document.getElementById('catalog');
    container.innerHTML = CATALOGO.map(p => `
        <div class="product-card">
            <img src="${p.img}" alt="${p.nombre}">
            <h4>${p.nombre}</h4>
            <p>$${p.precio.toFixed(2)}</p>
            <button onclick="agregarCarrito(${p.id})">Añadir a Carrito</button>
        </div>
    `).join('');
}

function agregarCarrito(id) {
    const prod = CATALOGO.find(p => p.id === id);
    if(prod) {
        carrito.push(prod);
        actualizarVistaCarrito();
    }
}

function actualizarVistaCarrito() {
    const tbody = document.querySelector('#cart-table tbody');
    tbody.innerHTML = carrito.map((item, index) => `
        <tr>
            <td>${item.nombre}</td>
            <td>$${item.precio.toFixed(2)}</td>
            <td><button onclick="eliminarDelCarrito(${index})">Quitar</button></td>
        </tr>
    `).join('');
    
    document.getElementById('cart-count').innerText = carrito.length;
    const total = carrito.reduce((sum, item) => sum + item.precio, 0);
    document.getElementById('cart-subtotal').innerText = total.toFixed(2);
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    actualizarVistaCarrito();
}

// 3. MÓDULO DE CAJA (PUNTO DE VENTA)
function renderCashierPOS() {
    const container = document.getElementById('cashier-catalog');
    container.innerHTML = CATALOGO.map(p => `
        <button class="pos-item-btn" onclick="agregarPedidoCaja(${p.id})">
            ${p.nombre} ($${p.precio.toFixed(2)})
        </button>
    `).join('');
}

function agregarPedidoCaja(id) {
    const prod = CATALOGO.find(p => p.id === id);
    pedidoCaja.push(prod);
    
    const list = document.getElementById('sale-list');
    list.innerHTML = pedidoCaja.map(p => `<li>${p.nombre} - $${p.precio.toFixed(2)}</li>`).join('');
    
    const total = pedidoCaja.reduce((sum, item) => sum + item.precio, 0);
    document.getElementById('sale-total').innerText = total.toFixed(2);
}

function emitirRecibo() {
    if (pedidoCaja.length === 0) {
        alert("El pedido está vacío.");
        return;
    }
    alert("Recibo Emitido ¡Gracias por su compra!");
    pedidoCaja = [];
    document.getElementById('sale-list').innerHTML = "";
    document.getElementById('sale-total').innerText = "0.00";
}

// 4. MÓDULO DE ADMINISTRACIÓN (GESTIÓN)
function renderAdminList() {
    const container = document.getElementById('admin-menu-list');
    container.innerHTML = CATALOGO.map((p, index) => `
        <div class="admin-item">
            <span>${p.nombre} ($${p.precio.toFixed(2)})</span>
            <button onclick="eliminarDelMenu(${index})">Eliminar</button>
        </div>
    `).join('');
}

function agregarProducto() {
    const nombre = document.getElementById('prod-name').value;
    const precio = parseFloat(document.getElementById('prod-price').value);
    const url = document.getElementById('prod-url').value;

    if (nombre && !isNaN(precio) && url) {
        const nuevo = { id: Date.now(), nombre, precio, img: url };
        CATALOGO.push(nuevo);
        alert(`Producto "${nombre}" agregado temporalmente al menú.`);
        document.getElementById('admin-form').reset();
        renderAdminList();
    } else {
        alert("Por favor, rellene todos los campos correctamente.");
    }
}

function eliminarDelMenu(index) {
    const nombre = CATALOGO[index].nombre;
    if(confirm(`¿Está seguro de eliminar "${nombre}" del menú?`)) {
        CATALOGO.splice(index, 1);
        renderAdminList();
    }
}