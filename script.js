const products = [
  { id: 1, name: "👟​ Tênis", price: 200, description: "Tênis esportivo" },
  { id: 2, name: "👕 Camisa", price: 100, description: "Camisa casual" },
  { id: 3, name: "🧢​ Boné", price: 50, description: "Boné ajustável" }
];

let cart = [];
let orders = [];
let user = { id: 1, name: "Usuário", email: "user@email.com" };

const response = document.getElementById("response");

function showResponse(data) {
  response.value = JSON.stringify(data, null, 2);
    console.log("📡 API Response:", data);
}


// GET 1 - listar produtos
function getProducts() {
  showResponse({ 
    method: "GET",
    route: "/products", 
    data: products });
}

// GET 2 - produto por ID
function getProductById(id) {
  history.pushState({}, "", ?id=${id});
  const query = { id };
  const product = products.find(p => p.id === id);

  showResponse({ 
    method: "GET",
    route: `/products?id=${id}`,
    query,
    data: product });
}


// POST 1 - adicionar ao carrinho
function addToCart(productId) {
  const body = {
    productId,
    quantity: 1
  };
  const product = products.find(p => p.id === productId);
  cart.push({ ...product, quantity:body.quantity });

  showResponse({
    method: "POST",
    route: "/cart",
    body,
    message: "Produto adicionado",
    cart
  });

  renderCart();
}

// POST 2 - finalizar pedido
function checkout() {
  const body = {
    items: cart
  };
  const order = { id: Date.now(), items: cart };
  orders.push(order);

  showResponse({
    method: "POST",
    route: "/orders",
    body,
    message: "Pedido criado",
    order
  });

  cart = [];
  renderCart();
}

// PUT 1 - atualizar quantidade
function updateQuantity(index) {
  const item = cart[index];

  const query = { id: item.id };
  const body = {
    quantity: item.quantity + 1
  };

  item.quantity = body.quantity;

  showResponse({
    method: "PUT",
    route: `/cart?id=${item.id}`,
    query,
    body,
    message: "Quantidade atualizada",
    cart
  });

  renderCart();
}

// PUT 2 - atualizar usuário
function updateUser() {
  const query = { id: user.id };
  const body = {
    name: "Gabriel",
    email: "gabriel@email.com"
  };

  user = { ...user, ...body };

  showResponse({
    method: "PUT",
    route: `/users?id=${user.id}`,
    query,
    body,
    message: "Usuário atualizado",
    user
  });
}

// DELETE 1 - remover do carrinho
function removeFromCart(index) {
  const item = cart[index];
  const query = { id: item.id };

  cart.splice(index, 1);

  showResponse({
    method: "DELETE",
    route: `/cart?id=${item.id}`,
    query,
    message: "Item removido",
    cart
  });

  renderCart();
}

// DELETE 2 - cancelar pedido
function cancelOrder() {
  const removed = orders.pop();

  // limpa o carrinho
  cart = [];

  showResponse({
    method: "DELETE",
    route: `/orders?id=${removed?.id}`,
    query: { id: removed?.id },
    message: "Pedido cancelado e carrinho limpo",
    removed,
    cart
  });

  renderCart();
}

function renderProducts() {
  const list = document.getElementById("productList");
  list.innerHTML = "";

  products.forEach(p => {
    list.innerHTML += `
      <div class="product">
        <span>${p.name} - R$ ${p.price}</span>
        <button onclick="addToCart(${p.id})">Adicionar</button>
        <button onclick="getProductById(${p.id})">Detalhes</button>
      </div>
    `;
  });
}

function renderCart() {
  const list = document.getElementById("cartList");
  list.innerHTML = "";

  cart.forEach((item, index) => {
    list.innerHTML += `
      <div class="cart-item">
        <span>${item.name} (x${item.quantity})</span>
        <button onclick="updateQuantity(${index})">+</button>
        <button onclick="removeFromCart(${index})">X</button>
      </div>
    `;
  });
}

// INIT
renderProducts();
getProducts();
