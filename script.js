fetch('https://shop.idc.md/api/v1/shop/main')
  .then(res => res.json())
  .then(data => {

    const hits = data.data.find(item => item.title === "Хиты продаж");
    const container = document.getElementById('cards-list');

    if (!hits || !hits.data) return;

    hits.data.forEach(product => {

      let badgeHTML = '';
      if (product.tags?.length) {
        const tag = product.tags[0];
        badgeHTML = `<div class="badge">${tag.label}</div>`;
      }

      let bonusHTML = '';
      if (product.bonus_gb || product.bonus) {
        const gb = product.bonus_gb || product.bonus;
        bonusHTML = `<div class="bonus">Бонус ${gb} ГБ</div>`;
      }

      const credit = product.credit_text
        ? `<div class="credit">${product.credit_text}</div>`
        : "";

      let statusHTML = '';
      if (product.stock_status === "LOW_STOCK") {
        statusHTML = `<div class="status status-low">● Мало</div>`;
      } else {
        statusHTML = `<div class="status">✔ В наличии</div>`;
      }

      const card = document.createElement('div');
      card.className = 'card';

      card.innerHTML = `
        <div class="card-image">
          ${badgeHTML}
          <img src="${product.preview_image}" alt="${product.name}">
        </div>

        <div class="card-content">
          ${statusHTML}
          
          <div class="category">${product.category_name || ""}</div>
          <div class="title">${product.name}</div>
          
          ${bonusHTML}
          ${credit}
          
          <div class="card-bottom">
            <div class="price"><strong>${product.price}</strong> RUP</div>
            <button class="cart-btn">🛒</button>
          </div>
        </div>
      `;

      container.appendChild(card);
    });

  })
  .catch(err => console.error(err));