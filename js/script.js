let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartCount() {
    const count = document.getElementById('cart-count');

    if(count) {
        count.innerText = cart.length;
    }
}

updateCartCount();

function addToCart(name, price) {

    cart.push({
        name,
        price
    });

    localStorage.setItem('cart', JSON.stringify(cart));

    updateCartCount();

    alert('Produto adicionado ao carrinho!');
}

function loadCart() {

    const cartItems = document.getElementById('cart-items');
    const totalEl = document.getElementById('total');

    if(!cartItems) return;

    cartItems.innerHTML = '';

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <span>${item.name}</span><br>
                    <strong>R$ ${item.price.toFixed(2)}</strong>
                </div>

                <button onclick="removeItem(${index})" class="remove-btn">
                    Remover
                </button>
            </div>
        `;
    });

    totalEl.innerHTML = `Total: R$ ${total.toFixed(2)}`;
}

function removeItem(index) {

    cart.splice(index, 1);

    localStorage.setItem('cart', JSON.stringify(cart));

    updateCartCount();

    loadCart();
}

function finishOrder() {

    let message = '🐾 *Novo Pedido - PetVida*%0A%0A';

    let total = 0;

    cart.forEach(item => {
        message += `• ${item.name} - R$ ${item.price.toFixed(2)}%0A`;

        total += item.price;
    });

    message += `%0A💰 *Total:* R$ ${total.toFixed(2)}`;

    const phone = '5591999999999';

    window.open(`https://wa.me/${phone}?text=${message}`);
}

loadCart();

function scheduleWhatsApp() {

    const pet = document.getElementById('pet').value;
    const service = document.getElementById('service').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;

    if(!pet || !date || !time) {
        alert('Preencha todos os campos!');
        return;
    }

    const message =
`🐾 *Agendamento PetVida*%0A%0A
🐶 Pet: ${pet}%0A
✂️ Serviço: ${service}%0A
📅 Data: ${date}%0A
⏰ Horário: ${time}`;

    const phone = '5591999999999';

    window.open(`https://wa.me/${phone}?text=${message}`);
}