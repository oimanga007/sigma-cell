
const WHATSAPP_NUMBER = "5511951042831";

// ANO AUTOMÁTICO
document.querySelectorAll(".year").forEach((el) => {
  el.textContent = new Date().getFullYear();
});


// ANIMAÇÕES AO DESCER A PÁGINA
const revealTargets = document.querySelectorAll(
  ".hero-content, .hero-visual, .about-photo, .about-content, .section-heading, .service-card, .store-banner, .contact-info, .contact-form, .products-hero > *, .catalog-top, .filters, .product-card, .catalog-disclaimer"
);

revealTargets.forEach((element) => {
  element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  revealTargets.forEach((element) => {
    element.classList.add("visible");
  });
}


// MENU MOBILE COM ANIMAÇÃO
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuToggle && nav) {
  menuToggle.setAttribute("aria-expanded", "false");

  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "×" : "☰";
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}


// FORMULÁRIO DE CONTATO
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const phone = document.querySelector("#phone").value.trim();
    const message = document.querySelector("#message").value.trim();

    const text = `Olá! Meu nome é ${name}.
Telefone: ${phone}

Mensagem: ${message}`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  });
}


// FILTRO E PESQUISA DE PRODUTOS
const productGrid = document.querySelector("#product-grid");

if (productGrid) {
  let activeFilter = "todos";

  const searchInput = document.querySelector("#product-search");
  const filterButtons = document.querySelectorAll(".filter-btn");

  function filterProducts() {
    const search = searchInput
      ? searchInput.value.toLowerCase().trim()
      : "";

    productGrid.querySelectorAll(".product-card").forEach((card) => {
      const categoryMatches =
        activeFilter === "todos" ||
        card.dataset.category === activeFilter;

      const textMatches = card.dataset.name
        .toLowerCase()
        .includes(search);

      card.classList.toggle(
        "hidden",
        !(categoryMatches && textMatches)
      );
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;

      filterButtons.forEach((item) => {
        item.classList.remove("active");
      });

      button.classList.add("active");
      filterProducts();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", filterProducts);
  }
}


// CARRINHO DE COMPRAS
const cartOverlay = document.querySelector("#cart-overlay");

if (cartOverlay) {
  const cart = [];

  const cartItems = document.querySelector("#cart-items");
  const cartCount = document.querySelector("#cart-count");
  const cartTotal = document.querySelector("#cart-total");

  const cartOpen = document.querySelector("#cart-open");
  const cartClose = document.querySelector("#cart-close");
  const sendOrder = document.querySelector("#send-order");

  const formatPrice = (value) => {
    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  };


  // ATUALIZAR CARRINHO
  function renderCart() {
    cartCount.textContent = cart.reduce(
      (total, item) => total + item.quantity,
      0
    );

    if (cart.length === 0) {
      cartItems.innerHTML =
        '<p class="cart-empty">Seu carrinho está vazio.</p>';
    } else {
      cartItems.innerHTML = cart.map((item, index) => `
        <div class="cart-row">

          <div class="cart-row-info">
            <strong>${item.name}</strong>
            <small>${formatPrice(item.price)} cada</small>

            <div class="cart-quantity">
              <button
                type="button"
                data-minus="${index}"
                aria-label="Diminuir quantidade"
              >−</button>

              <span>${item.quantity}</span>

              <button
                type="button"
                data-plus="${index}"
                aria-label="Aumentar quantidade"
              >+</button>
            </div>
          </div>

          <div class="cart-row-actions">
            <strong>
              ${formatPrice(item.price * item.quantity)}
            </strong>

            <button
              class="cart-remove"
              type="button"
              data-remove="${index}"
            >
              Remover
            </button>
          </div>

        </div>
      `).join("");
    }

    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    cartTotal.textContent = formatPrice(total);
  }


  // ADICIONAR PRODUTO
  document.querySelectorAll(".add-cart").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.dataset.name;
      const price = Number(button.dataset.price);

      const existing = cart.find((item) => item.name === name);

      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({
          name,
          price,
          quantity: 1
        });
      }

      renderCart();

      const originalText = button.textContent;

      button.textContent = "Adicionado ✓";

      setTimeout(() => {
        button.textContent = originalText;
      }, 1000);
    });
  });


  // AUMENTAR, DIMINUIR OU REMOVER
  cartItems.addEventListener("click", (event) => {
    const plusButton = event.target.closest("[data-plus]");
    const minusButton = event.target.closest("[data-minus]");
    const removeButton = event.target.closest("[data-remove]");

    if (plusButton) {
      const index = Number(plusButton.dataset.plus);
      cart[index].quantity += 1;
    }

    else if (minusButton) {
      const index = Number(minusButton.dataset.minus);

      cart[index].quantity -= 1;

      if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
      }
    }

    else if (removeButton) {
      const index = Number(removeButton.dataset.remove);
      cart.splice(index, 1);
    }

    else {
      return;
    }

    renderCart();
  });


  // ABRIR CARRINHO
  if (cartOpen) {
    cartOpen.addEventListener("click", () => {
      cartOverlay.classList.add("open");
    });
  }


  // FECHAR CARRINHO
  if (cartClose) {
    cartClose.addEventListener("click", () => {
      cartOverlay.classList.remove("open");
    });
  }

  cartOverlay.addEventListener("click", (event) => {
    if (event.target === cartOverlay) {
      cartOverlay.classList.remove("open");
    }
  });


  // ENVIAR PEDIDO PELO WHATSAPP
  if (sendOrder) {
    sendOrder.addEventListener("click", () => {
      if (cart.length === 0) {
        alert("Adicione pelo menos um produto ao carrinho.");
        return;
      }

      const lines = cart.map((item) => {
        return `• ${item.name} — ${item.quantity}x — ${formatPrice(item.price * item.quantity)}`;
      });

      const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );

      const message = `Olá! Gostaria de consultar estes produtos:

${lines.join("\n")}

Total estimado: ${formatPrice(total)}

Poderiam confirmar a disponibilidade?`;

      window.open(
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
        "_blank"
      );
    });
  }

  renderCart();
}
