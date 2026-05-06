// ===============================
// ELIMCAFE APP
// ===============================

// ===============================
// ELEMENTOS
// ===============================

const pedidoForm = document.getElementById(
    "pedidoForm"
);

const ordersContainer = document.getElementById(
    "ordersContainer"
);

const totalPedidos = document.getElementById(
    "totalPedidos"
);

const totalBebidas = document.getElementById(
    "totalBebidas"
);

const totalComidas = document.getElementById(
    "totalComidas"
);

const totalGanancias = document.getElementById(
    "totalGanancias"
);

const filterButtons = document.querySelectorAll(
    ".filter-btn"
);

const menuButtons = document.querySelectorAll(
    ".menu-btn"
);

// ===============================
// SECCIONES
// ===============================

const pedidosSection = document.getElementById(
    "pedidosSection"
);

const bebidasSection = document.getElementById(
    "bebidasSection"
);

const comidasSection = document.getElementById(
    "comidasSection"
);

const estadisticasSection = document.getElementById(
    "estadisticasSection"
);

// ===============================
// ESTADISTICAS
// ===============================

const bebidasVendidasHoy = document.getElementById(
    "bebidasVendidasHoy"
);

const comidasVendidasHoy = document.getElementById(
    "comidasVendidasHoy"
);

const gananciasHoy = document.getElementById(
    "gananciasHoy"
);

const productoTop = document.getElementById(
    "productoTop"
);

const salesList = document.getElementById(
    "salesList"
);

const topProductsList = document.getElementById(
    "topProductsList"
);

// ===============================
// BOTONES AGREGAR
// ===============================

const addBebidaBtn = document.getElementById(
    "addBebidaBtn"
);

const addComidaBtn = document.getElementById(
    "addComidaBtn"
);

const bebidasGrid = document.getElementById(
    "bebidasGrid"
);

const comidasGrid = document.getElementById(
    "comidasGrid"
);

// ===============================
// PEDIDOS
// ===============================

let pedidos = [

    {
        id:1,
        cliente:"Martina",
        producto:"Caramel Latte",
        categoria:"Bebida",
        precio:4500,
        estado:"Pendiente"
    },

    {
        id:2,
        cliente:"Nicole",
        producto:"Cheesecake",
        categoria:"Comida",
        precio:5500,
        estado:"Preparando"
    }

];

// ===============================
// FORMATO MONEDA
// ===============================

function formatPrice(price){

    return new Intl.NumberFormat(

        "es-AR",

        {
            style:"currency",
            currency:"ARS",
            minimumFractionDigits:0
        }

    ).format(price);

}

// ===============================
// LOCAL STORAGE
// ===============================

function saveLocalStorage(){

    localStorage.setItem(
        "elimCafePedidos",
        JSON.stringify(pedidos)
    );

}

function loadLocalStorage(){

    const data = localStorage.getItem(
        "elimCafePedidos"
    );

    if(data){

        pedidos = JSON.parse(data);

    }

}

// ===============================
// CREAR CARD PEDIDO
// ===============================

function createOrderCard(pedido){

    const card = document.createElement("div");

    card.className = `
    
        order-card
        ${pedido.categoria === "Bebida" ? "bebida" : "comida"}
    
    `;

    let estadoClass = "";

    if(pedido.estado === "Pendiente"){
        estadoClass = "pendiente";
    }

    if(pedido.estado === "Preparando"){
        estadoClass = "preparando";
    }

    if(pedido.estado === "Entregado"){
        estadoClass = "entregado";
    }

    card.innerHTML = `
    
        <div class="order-top">

            <div>

                <h4>
                    ${pedido.producto}
                </h4>

                <span class="client-name">

                    Cliente: ${pedido.cliente}

                </span>

            </div>

            <span class="status ${estadoClass}">

                ${pedido.estado}

            </span>

        </div>

        <div class="order-body">

            <div class="order-info">

                <span>

                    ${
                        pedido.categoria === "Bebida"
                        ?
                        "🥤 Bebida"
                        :
                        "🍰 Comida"
                    }

                </span>

                <strong>

                    ${formatPrice(pedido.precio)}

                </strong>

            </div>

        </div>

        <div class="order-actions">

            <button
                class="action-btn prep"
                onclick="changeStatus(${pedido.id}, 'Preparando')"
            >
                Preparando
            </button>

            <button
                class="action-btn done"
                onclick="changeStatus(${pedido.id}, 'Entregado')"
            >
                Entregado
            </button>

            <button
                class="action-btn delete"
                onclick="deleteOrder(${pedido.id})"
            >
                Eliminar
            </button>

        </div>

    `;

    return card;

}

// ===============================
// RENDER PEDIDOS
// ===============================

function renderOrders(filter = "Todos"){

    ordersContainer.innerHTML = "";

    let pedidosFiltrados = pedidos;

    if(filter !== "Todos"){

        pedidosFiltrados = pedidos.filter(

            pedido => pedido.categoria === filter

        );

    }

    if(pedidosFiltrados.length === 0){

        ordersContainer.innerHTML = `
        
            <div class="empty-orders">

                <h3>
                    No hay pedidos
                </h3>

                <p>
                    Agrega nuevos pedidos
                </p>

            </div>

        `;

        return;

    }

    pedidosFiltrados.forEach(pedido => {

        const card = createOrderCard(pedido);

        ordersContainer.appendChild(card);

    });

}

// ===============================
// UPDATE STATS
// ===============================

function updateStats(){

    totalPedidos.textContent = pedidos.length;

    const bebidas = pedidos.filter(

        pedido => pedido.categoria === "Bebida"

    );

    const comidas = pedidos.filter(

        pedido => pedido.categoria === "Comida"

    );

    totalBebidas.textContent = bebidas.length;

    totalComidas.textContent = comidas.length;

    const ganancias = pedidos.reduce(

        (total, pedido) => total + pedido.precio,

        0

    );

    totalGanancias.textContent = formatPrice(
        ganancias
    );

}

// ===============================
// UPDATE ESTADISTICAS
// ===============================

function updateAdvancedStats(){

    const bebidas = pedidos.filter(

        pedido => pedido.categoria === "Bebida"

    );

    const comidas = pedidos.filter(

        pedido => pedido.categoria === "Comida"

    );

    bebidasVendidasHoy.textContent =
        bebidas.length;

    comidasVendidasHoy.textContent =
        comidas.length;

    const total = pedidos.reduce(

        (acc, pedido) => acc + pedido.precio,

        0

    );

    gananciasHoy.textContent =
        formatPrice(total);

    // PRODUCTO TOP

    const productos = {};

    pedidos.forEach(pedido => {

        if(productos[pedido.producto]){

            productos[pedido.producto]++;

        }else{

            productos[pedido.producto] = 1;

        }

    });

    let topProducto = "Sin ventas";

    let max = 0;

    for(let producto in productos){

        if(productos[producto] > max){

            max = productos[producto];

            topProducto = producto;

        }

    }

    productoTop.textContent = topProducto;

    // SALES LIST

    salesList.innerHTML = "";

    pedidos.slice(0, 6).forEach(pedido => {

        const item = document.createElement("div");

        item.className = "sale-item";

        item.innerHTML = `
        
            <div>

                <h4>
                    ${pedido.producto}
                </h4>

                <p>
                    ${pedido.cliente}
                </p>

            </div>

            <strong>
                ${formatPrice(pedido.precio)}
            </strong>
        
        `;

        salesList.appendChild(item);

    });

    // PRODUCTOS TOP

    topProductsList.innerHTML = "";

    const sortedProducts = Object.entries(
        productos
    ).sort((a,b) => b[1] - a[1]);

    sortedProducts.forEach(producto => {

        const item = document.createElement("div");

        item.className = "product-item";

        item.innerHTML = `
        
            <div>

                <h4>
                    ${producto[0]}
                </h4>

                <p>
                    Veces vendido
                </p>

            </div>

            <strong>
                ${producto[1]}x
            </strong>
        
        `;

        topProductsList.appendChild(item);

    });

}

// ===============================
// AGREGAR PEDIDO
// ===============================

pedidoForm.addEventListener("submit", function(e){

    e.preventDefault();

    const cliente = document.getElementById(
        "cliente"
    ).value;

    const producto = document.getElementById(
        "producto"
    ).value;

    const categoria = document.getElementById(
        "categoria"
    ).value;

    const precio = document.getElementById(
        "precio"
    ).value;

    const estado = document.getElementById(
        "estado"
    ).value;

    const nuevoPedido = {

        id:Date.now(),

        cliente:cliente,

        producto:producto,

        categoria:categoria,

        precio:Number(precio),

        estado:estado

    };

    pedidos.unshift(nuevoPedido);

    saveLocalStorage();

    renderOrders();

    updateStats();

    updateAdvancedStats();

    pedidoForm.reset();

    showNotification(
        "Pedido agregado ☕"
    );

});

// ===============================
// AGREGAR BEBIDA
// ===============================

addBebidaBtn.addEventListener("click", () => {

    const nombre = prompt(
        "Nombre de la bebida"
    );

    if(!nombre) return;

    const precio = prompt(
        "Precio de la bebida"
    );

    if(!precio) return;

    const card = document.createElement("div");

    card.className = "category-card";

    card.innerHTML = `
    
        <h4>
            🥤 ${nombre}
        </h4>

        <span>
            ${formatPrice(precio)}
        </span>
    
    `;

    bebidasGrid.appendChild(card);

    showNotification(
        "Bebida agregada"
    );

});

// ===============================
// AGREGAR COMIDA
// ===============================

addComidaBtn.addEventListener("click", () => {

    const nombre = prompt(
        "Nombre de la comida"
    );

    if(!nombre) return;

    const precio = prompt(
        "Precio de la comida"
    );

    if(!precio) return;

    const card = document.createElement("div");

    card.className = "category-card";

    card.innerHTML = `
    
        <h4>
            🍰 ${nombre}
        </h4>

        <span>
            ${formatPrice(precio)}
        </span>
    
    `;

    comidasGrid.appendChild(card);

    showNotification(
        "Comida agregada"
    );

});

// ===============================
// CAMBIAR ESTADO
// ===============================

function changeStatus(id, nuevoEstado){

    pedidos = pedidos.map(pedido => {

        if(pedido.id === id){

            return {

                ...pedido,

                estado:nuevoEstado

            };

        }

        return pedido;

    });

    saveLocalStorage();

    renderOrders(getCurrentFilter());

    updateStats();

    updateAdvancedStats();

    showNotification(
        "Estado actualizado"
    );

}

// ===============================
// ELIMINAR
// ===============================

function deleteOrder(id){

    const confirmar = confirm(
        "¿Eliminar pedido?"
    );

    if(!confirmar) return;

    pedidos = pedidos.filter(

        pedido => pedido.id !== id

    );

    saveLocalStorage();

    renderOrders(getCurrentFilter());

    updateStats();

    updateAdvancedStats();

    showNotification(
        "Pedido eliminado"
    );

}

// ===============================
// FILTROS
// ===============================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        const filter = button.dataset.filter;

        renderOrders(filter);

    });

});

// ===============================
// FILTRO ACTUAL
// ===============================

function getCurrentFilter(){

    const activeButton = document.querySelector(
        ".filter-btn.active"
    );

    return activeButton.dataset.filter;

}

// ===============================
// MENU LATERAL
// ===============================

menuButtons.forEach((button, index) => {

    button.addEventListener("click", () => {

        menuButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        pedidosSection.classList.remove(
            "active-section"
        );

        bebidasSection.classList.remove(
            "active-section"
        );

        comidasSection.classList.remove(
            "active-section"
        );

        estadisticasSection.classList.remove(
            "active-section"
        );

        if(index === 0){

            pedidosSection.classList.add(
                "active-section"
            );

        }

        if(index === 1){

            bebidasSection.classList.add(
                "active-section"
            );

        }

        if(index === 2){

            comidasSection.classList.add(
                "active-section"
            );

        }

        if(index === 3){

            estadisticasSection.classList.add(
                "active-section"
            );

        }

    });

});

// ===============================
// NOTIFICACIONES
// ===============================

function showNotification(message){

    const notification = document.createElement(
        "div"
    );

    notification.className =
        "custom-notification";

    notification.innerHTML = `
    
        <span>☕</span>

        ${message}
    
    `;

    document.body.appendChild(notification);

    setTimeout(() => {

        notification.classList.add("show");

    },100);

    setTimeout(() => {

        notification.classList.remove("show");

        setTimeout(() => {

            notification.remove();

        },400);

    },2500);

}

// ===============================
// ESTILOS NOTIFICACION
// ===============================

const style = document.createElement("style");

style.innerHTML = `

.custom-notification{

    position:fixed;

    top:30px;
    right:30px;

    background:linear-gradient(
        135deg,
        #5c3b2e,
        #111111
    );

    color:white;

    padding:18px 25px;

    border-radius:18px;

    font-family:'Poppins',sans-serif;

    font-weight:500;

    display:flex;

    align-items:center;

    gap:10px;

    box-shadow:0 15px 30px rgba(0,0,0,0.2);

    z-index:99999;

    transform:translateX(120%);

    opacity:0;

    transition:0.4s ease;

}

.custom-notification.show{

    transform:translateX(0);

    opacity:1;

}

.custom-notification span{

    font-size:20px;

}

`;

document.head.appendChild(style);

// ===============================
// INIT APP
// ===============================

function initApp(){

    loadLocalStorage();

    renderOrders();

    updateStats();

    updateAdvancedStats();

}

// ===============================
// START
// ===============================

initApp();