(() => {
  const currency = (value) => `$${value.toFixed(2)}`;

  const rooms = [
    { id: 'auditorium', name: 'Auditorium Hall', capacity: 200, price: 5500 },
    { id: 'conference', name: 'Conference Room', capacity: 15, price: 3500 },
    { id: 'presentation', name: 'Presentation Room', capacity: 50, price: 700 },
    { id: 'large-meeting', name: 'Large Meeting Room', capacity: 10, price: 900 },
    { id: 'small-meeting', name: 'Small Meeting Room', capacity: 5, price: 1100 }
  ];

  const addons = [
    { id: 'speakers', name: 'Speakers', price: 35 },
    { id: 'microphones', name: 'Microphones', price: 45 },
    { id: 'whiteboards', name: 'Whiteboards', price: 80 },
    { id: 'projectors', name: 'Projectors', price: 200 },
    { id: 'signage', name: 'Signage', price: 80 }
  ];

  const meals = [
    { id: 'breakfast', name: 'Breakfast', price: 50 },
    { id: 'lunch', name: 'Lunch', price: 60 },
    { id: 'high-tea', name: 'High Tea', price: 25 },
    { id: 'dinner', name: 'Dinner', price: 70 }
  ];

  const state = {
    rooms: Object.fromEntries(rooms.map((r) => [r.id, 0])),
    addons: Object.fromEntries(addons.map((a) => [a.id, 0])),
    meals: Object.fromEntries(meals.map((m) => [m.id, 0])),
  };

  const roomList = document.getElementById('room-list');
  const addonList = document.getElementById('addon-list');
  const mealList = document.getElementById('meal-list');
  const summaryItems = document.getElementById('summary-items');
  const summaryTotal = document.getElementById('summary-total');
  const modal = document.getElementById('modal');
  const detailRows = document.getElementById('detail-rows');
  const detailTotal = document.getElementById('detail-total');
  const toast = document.getElementById('toast');
  let toastTimer;

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
  };

  const renderRooms = () => {
    if (!roomList) return;
    roomList.innerHTML = '';
    rooms.forEach((room) => {
      const card = document.createElement('article');
      card.className = 'card item-card';
      card.innerHTML = `
        <h3>${room.name}</h3>
        <p class="muted">Capacity ${room.capacity} • ${currency(room.price)} each</p>
        <div class="counter" data-type="rooms" data-id="${room.id}">
          <button aria-label="Decrease">-</button>
          <span>${state.rooms[room.id]}</span>
          <button aria-label="Increase">+</button>
        </div>
      `;
      roomList.appendChild(card);
    });
  };

  const renderAddons = () => {
    if (!addonList) return;
    addonList.innerHTML = '';
    addons.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'card item-card';
      card.innerHTML = `
        <h3>${item.name}</h3>
        <p class="muted">${currency(item.price)} each</p>
        <div class="counter" data-type="addons" data-id="${item.id}">
          <button aria-label="Decrease">-</button>
          <span>${state.addons[item.id]}</span>
          <button aria-label="Increase">+</button>
        </div>
      `;
      addonList.appendChild(card);
    });
  };

  const renderMeals = () => {
    if (!mealList) return;
    mealList.innerHTML = '';
    meals.forEach((meal) => {
      const card = document.createElement('article');
      card.className = 'card item-card';
      card.innerHTML = `
        <h3>${meal.name}</h3>
        <p class="muted">${currency(meal.price)} per person</p>
        <div class="input-row">
          <input type="number" min="0" value="${state.meals[meal.id]}" data-type="meals" data-id="${meal.id}">
          <span>people</span>
        </div>
      `;
      mealList.appendChild(card);
    });
  };

  const updateSummary = () => {
    const roomSubtotal = rooms.reduce((sum, r) => sum + state.rooms[r.id] * r.price, 0);
    const addonSubtotal = addons.reduce((sum, a) => sum + state.addons[a.id] * a.price, 0);
    const mealSubtotal = meals.reduce((sum, m) => sum + state.meals[m.id] * m.price, 0);
    const total = roomSubtotal + addonSubtotal + mealSubtotal;
    const count = Object.values(state.rooms).reduce((a, b) => a + b, 0)
      + Object.values(state.addons).reduce((a, b) => a + b, 0)
      + Object.values(state.meals).reduce((a, b) => a + b, 0);

    if (summaryItems) summaryItems.textContent = count;
    if (summaryTotal) summaryTotal.textContent = currency(total);
  };

  const adjustCounter = (type, id, delta) => {
    const bucket = state[type];
    if (!bucket || !(id in bucket)) return;
    bucket[id] = Math.max(0, bucket[id] + delta);
    renderAll();
    showToast('Selection updated');
  };

  const handleCounters = (event) => {
    const btn = event.target.closest('button');
    if (!btn) return;
    const counter = btn.closest('.counter');
    if (!counter) return;
    const { type, id } = counter.dataset;
    const delta = btn.textContent.trim() === '+' ? 1 : -1;
    adjustCounter(type, id, delta);
  };

  const handleMealInput = (event) => {
    const input = event.target;
    if (input.tagName !== 'INPUT') return;
    const { type, id } = input.dataset;
    const value = Math.max(0, Number(input.value) || 0);
    if (state[type] && id in state[type]) {
      state[type][id] = value;
      updateSummary();
      showToast('Selection updated');
    }
  };

  const openModal = () => {
    if (!modal) return;
    renderDetails();
    modal.classList.add('show');
  };

  const closeModal = () => modal?.classList.remove('show');

  const renderDetails = () => {
    if (!detailRows) return;
    detailRows.innerHTML = '';
    let total = 0;

    const appendRow = (label, unit, qty) => {
      const subtotal = unit * qty;
      if (qty === 0) return;
      total += subtotal;
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${label}</td><td>${currency(unit)}</td><td>${qty}</td><td>${currency(subtotal)}</td>`;
      detailRows.appendChild(tr);
    };

    rooms.forEach((r) => appendRow(r.name, r.price, state.rooms[r.id]));
    addons.forEach((a) => appendRow(a.name, a.price, state.addons[a.id]));
    meals.forEach((m) => appendRow(m.name, m.price, state.meals[m.id]));

    if (detailTotal) detailTotal.textContent = currency(total);
  };

  const renderAll = () => {
    renderRooms();
    renderAddons();
    renderMeals();
    updateSummary();
  };

  document.addEventListener('DOMContentLoaded', () => {
    renderAll();
    roomList?.addEventListener('click', handleCounters);
    addonList?.addEventListener('click', handleCounters);
    mealList?.addEventListener('input', handleMealInput);
    document.getElementById('show-details')?.addEventListener('click', openModal);
    document.getElementById('close-modal')?.addEventListener('click', closeModal);
    modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  });
})();
