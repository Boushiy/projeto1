// Seletores principais
const modal = document.getElementById("cart-modal");
const closeModalBtn = document.querySelector(".close-modal");
const cartItemsContainer = document.getElementById("cart-items");
const clearCartBtn = document.getElementById("clear-cart");
const abrirCarrinhoBtn = document.getElementById("abrir-carrinho");
const badgeCarrinho = document.getElementById("badge-carrinho");
const totalNavbar = document.getElementById("total-navbar");
const totalModal = document.getElementById("total-modal");
const confirmarCompraBtn = document.getElementById("confirmar-compra");

// Obter carrinho do localStorage
function getCart() {
  return JSON.parse(localStorage.getItem("carrinho")) || [];
}

// Salvar carrinho no localStorage
function saveCart(cart) {
  localStorage.setItem("carrinho", JSON.stringify(cart));
}

// Calcular total
function calcularTotal(cart) {
  return cart.reduce((acc, item) => {
    const precoLimpo = parseFloat(item.preco.replace(/[^\d,]/g, '').replace(',', '.')) || 0;
    return acc + precoLimpo;
  }, 0).toFixed(2);
}

// Atualizar badge e total na navbar
function updateBadge() {
  const cart = getCart();
  badgeCarrinho.textContent = cart.length;
  totalNavbar.textContent = `R$ ${calcularTotal(cart).replace('.', ',')}`;
}

// Atualizar modal com itens do carrinho
function updateCartDisplay() {
  const cart = getCart();
  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = "<p>Seu carrinho está vazio.</p>";
    totalModal.textContent = "Total: R$ 0,00";
    return;
  }

  cart.forEach((item, index) => {
    const el = document.createElement("div");
    el.classList.add("cart-item");
    el.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: start; gap: 10px;">
        <div>
          <p><strong>${item.nome}</strong></p>
          <p>${item.preco}</p>
        </div>
        <button class="remove-item" data-index="${index}" style="background: transparent; border: none; color: #c00; font-size: 20px; cursor: pointer;">×</button>
      </div>
      <hr />
    `;
    cartItemsContainer.appendChild(el);
  });

  totalModal.textContent = `Total: R$ ${calcularTotal(cart).replace('.', ',')}`;

  // Botões de remover item
  document.querySelectorAll(".remove-item").forEach(btn => {
    btn.addEventListener("click", () => {
      const index = btn.getAttribute("data-index");
      const cart = getCart();
      cart.splice(index, 1);
      saveCart(cart);
      updateCartDisplay();
      updateBadge();
    });
  });
}

// Adicionar item ao carrinho (sem alert)
function addToCart(item) {
  const cart = getCart();
  cart.push(item);
  saveCart(cart);
  updateBadge();
}

// Abrir modal
function openModal() {
  updateCartDisplay();
  modal.classList.add("active");
}

// Fechar modal
function closeModal() {
  modal.classList.remove("active");
}

// Eventos
closeModalBtn.addEventListener("click", closeModal);
window.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
abrirCarrinhoBtn.addEventListener("click", openModal);

clearCartBtn.addEventListener("click", () => {
  localStorage.removeItem("carrinho");
  updateBadge();
  updateCartDisplay();
});

// Botões de compra
document.querySelectorAll(".btn-buy").forEach(btn => {
  btn.addEventListener("click", () => {
    const figure = btn.closest("figure");
    if (!figure) return;

    const nome = figure.querySelector("figcaption")?.innerText || "Produto";
    const preco = figure.querySelector("p:nth-of-type(1)")?.innerText || "R$ 0,00";
    const img = figure.querySelector("img")?.getAttribute("src") || "";

    const item = { nome, preco, img };
    addToCart(item);
  });
});

// Evento Confirmar Compra
if (confirmarCompraBtn) {
  confirmarCompraBtn.addEventListener("click", () => {
    const cart = getCart();
    if (cart.length === 0) {
      alert("Seu carrinho está vazio.");
      return;
    }

    alert("Compra confirmada! Obrigado pela preferência.");
    localStorage.removeItem("carrinho");
    updateCartDisplay();
    updateBadge();
    closeModal();
  });
}

// Inicialização
updateBadge();
