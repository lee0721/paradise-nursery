(() => {
  const CART_KEY = 'pn-cart';
  const body = document.body;

  const plants = [
    {
      id: 'monstera',
      name: 'Monstera Deliciosa',
      price: 42,
      category: 'Tropical',
      light: 'Bright indirect',
      img: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'snake',
      name: 'Snake Plant',
      price: 28,
      category: 'Low Light',
      light: 'Low to medium',
      img: 'https://via.placeholder.com/600x400.png?text=Snake+Plant'
    },
    {
      id: 'zz',
      name: 'ZZ Plant',
      price: 32,
      category: 'Low Light',
      light: 'Low to bright',
      img: 'https://via.placeholder.com/600x400.png?text=ZZ+Plant'
    },
    {
      id: 'fiddle',
      name: 'Fiddle Leaf Fig',
      price: 58,
      category: 'Statement',
      light: 'Bright indirect',
      img: 'https://via.placeholder.com/600x400.png?text=Fiddle+Leaf+Fig'
    },
    {
      id: 'pilea',
      name: 'Pilea Peperomioides',
      price: 24,
      category: 'Tabletop',
      light: 'Medium light',
      img: 'https://via.placeholder.com/600x400.png?text=Pilea'
    },
    {
      id: 'pearls',
      name: 'String of Pearls',
      price: 26,
      category: 'Hanging',
      light: 'Bright direct to indirect',
      img: 'https://via.placeholder.com/600x400.png?text=String+of+Pearls'
    }
  ];

  const formatMoney = (value) => `$${value.toFixed(2)}`;

  const loadCart = () => {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || {};
    } catch (err) {
      return {};
    }
  };

  const saveCart = (cart) => localStorage.setItem(CART_KEY, JSON.stringify(cart));

  const totalCount = (cart) => Object.values(cart || {}).reduce((sum, qty) => sum + qty, 0);

  const updateCartBadge = () => {
    const cart = loadCart();
    const count = totalCount(cart);
    const badge = document.querySelector('.cart-count');
    if (badge) badge.textContent = count;
  };

  const addToCart = (plantId, qty = 1) => {
    const cart = loadCart();
    cart[plantId] = (cart[plantId] || 0) + qty;
    saveCart(cart);
    updateCartBadge();
  };

  const setCart = (cart) => {
    saveCart(cart);
    updateCartBadge();
  };

  const renderProductsPage = () => {
    const container = document.getElementById('product-grid');
    if (!container) return;

    const grouped = plants.reduce((acc, plant) => {
      acc[plant.category] = acc[plant.category] || [];
      acc[plant.category].push(plant);
      return acc;
    }, {});

    container.innerHTML = '';

    Object.entries(grouped).forEach(([category, items]) => {
      const section = document.createElement('section');
      section.className = 'category-block';

      const header = document.createElement('div');
      header.className = 'category-header';
      header.innerHTML = `<h2>${category}</h2><span class="tag">${items.length} plants</span>`;

      const grid = document.createElement('div');
      grid.className = 'product-grid';

      items.forEach((plant) => {
        grid.appendChild(createProductCard(plant));
      });

      section.appendChild(header);
      section.appendChild(grid);
      container.appendChild(section);
    });
  };

  const createProductCard = (plant) => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <img class="product-thumb" src="${plant.img}" alt="${plant.name}" loading="lazy">
      <div class="product-body">
        <div class="product-meta">
          <h3>${plant.name}</h3>
          <span class="price">${formatMoney(plant.price)}</span>
        </div>
        <div class="product-meta">
          <span class="tag">${plant.category}</span>
          <span class="tag">${plant.light}</span>
        </div>
        <button class="button primary add-btn" data-id="${plant.id}">Add to Cart</button>
      </div>
    `;
    return card;
  };

  const renderCartPage = () => {
    const container = document.getElementById('cart-items');
    if (!container) return;

    const summaryCount = document.getElementById('summary-count');
    const summaryTotal = document.getElementById('summary-total');
    const cart = loadCart();
    const entries = Object.entries(cart);

    if (!entries.length) {
      container.innerHTML = `
        <div class="empty-state">
          <p>Your cart is empty. Add some plants to brighten your space.</p>
          <a class="button primary" href="products.html">Browse plants</a>
        </div>`;
      if (summaryCount) summaryCount.textContent = '0';
      if (summaryTotal) summaryTotal.textContent = '$0.00';
      return;
    }

    container.innerHTML = '';
    let totalItems = 0;
    let totalCost = 0;

    entries.forEach(([id, qty]) => {
      const plant = plants.find((p) => p.id === id);
      if (!plant) return;
      const lineTotal = plant.price * qty;
      totalItems += qty;
      totalCost += lineTotal;

      const card = document.createElement('article');
      card.className = 'cart-card';
      card.innerHTML = `
        <img class="cart-thumb" src="${plant.img}" alt="${plant.name}">
        <div class="cart-info">
          <h3>${plant.name}</h3>
          <p>${formatMoney(plant.price)} each</p>
          <div class="quantity-controls" data-id="${plant.id}">
            <button class="qty-btn" data-action="decrease" aria-label="Decrease quantity">-</button>
            <span aria-live="polite">${qty}</span>
            <button class="qty-btn" data-action="increase" aria-label="Increase quantity">+</button>
            <button class="delete-btn" data-action="delete" aria-label="Remove ${plant.name}">Delete</button>
          </div>
        </div>
        <div class="cart-line-total">${formatMoney(lineTotal)}</div>
      `;
      container.appendChild(card);
    });

    if (summaryCount) summaryCount.textContent = totalItems;
    if (summaryTotal) summaryTotal.textContent = formatMoney(totalCost);
  };

  const attachProductEvents = () => {
    const container = document.getElementById('product-grid');
    if (!container) return;
    container.addEventListener('click', (event) => {
      const button = event.target.closest('.add-btn');
      if (!button) return;
      const id = button.dataset.id;
      addToCart(id, 1);
      button.textContent = 'Added!';
      setTimeout(() => {
        button.textContent = 'Add to Cart';
      }, 800);
    });
  };

  const attachCartEvents = () => {
    const container = document.getElementById('cart-items');
    if (!container) return;

    container.addEventListener('click', (event) => {
      const control = event.target.closest('button');
      if (!control) return;
      const action = control.dataset.action;
      const wrapper = control.closest('.quantity-controls');
      const id = wrapper?.dataset.id;
      if (!id || !action) return;

      const cart = loadCart();
      if (!(id in cart)) return;

      if (action === 'increase') cart[id] += 1;
      if (action === 'decrease') cart[id] = Math.max(0, cart[id] - 1);
      if (action === 'delete') delete cart[id];
      if (cart[id] === 0) delete cart[id];

      setCart(cart);
      renderCartPage();
    });

    const checkoutBtn = document.getElementById('checkout-btn');
    checkoutBtn?.addEventListener('click', () => {
      alert('Checkout complete! Your plants are on the way.');
      setCart({});
      renderCartPage();
    });
  };

  const init = () => {
    updateCartBadge();
    const page = body.dataset.page;
    if (page === 'products') {
      renderProductsPage();
      attachProductEvents();
    }
    if (page === 'cart') {
      renderCartPage();
      attachCartEvents();
    }
  };

  document.addEventListener('DOMContentLoaded', init);
})();
