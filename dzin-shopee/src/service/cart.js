const cart = [];

async function addItem(item) {
  cart.push(item);
}

async function removeItem(name) {
  const index = cart.findIndex(item => item.name === name);

  if (index !== -1) {
    cart.splice(index, 1);
  }
}

async function deleteItem(name) {
  const item = cart.find(i => i.name === name);

  if (item) {
    if (item.quantity > 1) {
      item.quantity -= 1;
    } else {
      await removeItem(name);
    }
  }
}

async function calculateTotal() {
  return cart.reduce((total, item) => total + item.subtotal(), 0);
}

async function displayCart() {
  console.log("\n🛒 Carrinho:");
  cart.forEach((item, index) => {
    console.log(`${index + 1}. ${item.name} - R$ ${item.price} x ${item.quantity} = R$ ${item.subtotal()}`);
  });
}

module.exports = {
  addItem,
  removeItem,
  deleteItem,
  calculateTotal,
  displayCart
};