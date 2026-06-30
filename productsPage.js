let marketCatalog = [];
let activeCart = [];
let activeTotal = 0;

async function productPageinit() {
      const apiURL = './productsList.json';
      try {
            const response = await fetch(apiURL);
            if (!response.ok) {
                  throw new Error(`HTTP error: ${response.status}`);
            }
            marketCatalog = await response.json();
            renderMarket(marketCatalog);
      } catch (error) {
            document.getElementById('storefront-container').innerHTML = `<p style="color:red;">Error: ${error.message}</p>`;
      }
}

function renderMarket(data) {
      const container = document.getElementById('storefront-container');
      container.innerHTML = '';

      data.forEach(item => {
            const card = document.createElement('div');
            card.className = 'market-card';
            const itemName=item.name.split(' ')
            const itemFirst=itemName[0]
            const itemLast=itemName[1]
            card.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="market-image">
            <div class="market-info">
                <span class="market-name">
                    <span class="itemFirst" style="font-family: Melodrama,sans-serif; font-size:65px">${itemFirst}</span><br>
                    
                    <span class="itemLast" style="
                    font-family: Tangerine, cursive; 
                    text-align: right; 
                    width: 100%; 
                    display: inline-block; 
                    position: relative; 
                    top: -20px;
                    font-size: 60px;
">
    ${itemLast}
</span>
                </span>
                <span class="market-detail">${item.detail}</span>
                <span class="market-price">₹${item.price}</span>
                <button class="market-btn" onclick="addToPayload('${item.id}')">Buy</button>
            </div>
        `;
            container.appendChild(card);
      });
}

function addToPayload(id) {
      const item = marketCatalog.find(p => p.id === id);
      if (!item) return;

      activeCart.push(item);
      activeTotal += item.price;
      refreshCartUI();
}

function refreshCartUI() {
      const list = document.getElementById('cart-items');
      const totalNode = document.getElementById('cart-total');

      list.innerHTML = '';

      activeCart.forEach(item => {
            const row = document.createElement('div');
            row.className = 'cart-row';
            row.innerHTML = `<span>${item.name}</span><span>₹${item.price}</span>`;
            list.appendChild(row);
      });

      totalNode.innerText = `Total: ₹${activeTotal}`;
}

function checkoutOrder() {
      if (activeCart.length === 0) return;

      const nameNode = document.getElementById('checkout-name');
      const emailNode = document.getElementById('checkout-email');

      if (nameNode.value.trim() === '' || emailNode.value.trim() === '') return;

      const existingData = localStorage.getItem('OrderCheckout');
      let archive = existingData ? JSON.parse(existingData) : [];

      const orderRecord = {
            date: new Date().toLocaleString(),
            user: nameNode.value.trim(),
            total: activeTotal,
            items: activeCart.map(i => i.name).join(', ')
      };

      archive.push(orderRecord);
      localStorage.setItem('OrderCheckout', JSON.stringify(archive));

      activeCart = [];
      activeTotal = 0;
      nameNode.value = '';
      emailNode.value = '';

      refreshCartUI();
      loadArchives();
}

function loadArchives() {
      const historyList = document.getElementById('past-orders-list');
      historyList.innerHTML = '';

      const savedData = localStorage.getItem('OrderCheckout');
      if (!savedData) return;

      const archive = JSON.parse(savedData);

      archive.forEach(order => {
            const block = document.createElement('div');
            block.className = 'history-card';
            block.innerHTML = `
            <div class="history-date">${order.date} | Agent: ${order.user}</div>
            <div class="history-items">${order.items}</div>
            <div class="history-total">₹${order.total}</div>
        `;
            historyList.appendChild(block);
      });
}
function purgeArchives() {
      localStorage.removeItem('OrderCheckout');
      const historyList = document.getElementById('past-orders-list');
      historyList.innerHTML = '<p style="color: rgba(255,255,255,0.5); font-family: \'Work Sans\', sans-serif;">Archives cleared.</p>';
}

document.addEventListener("DOMContentLoaded", () => {
      productPageinit();
      loadArchives();
});