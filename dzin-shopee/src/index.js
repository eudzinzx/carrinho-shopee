const { createItem } = require("./service/item.js");
const cartService = require("./service/cart.js");

async function main() {

  console.log("🛍️ Bem-vindo ao carrinho da Shopee (simulado)\n");

  const item1 = await createItem("Camisa", 50, 2);
  const item2 = await createItem("Tênis", 200, 1);
  const item3 = await createItem("Boné", 30, 3);
 

  await cartService.addItem(item1);
  await cartService.addItem(item2);
  await cartService.addItem(item3);
 

  await cartService.displayCart();

  let total = await cartService.calculateTotal();
  console.log("\n💰 Total:", total);

  console.log("\n❌ Removendo 1 unidade de Camisa...");
  await cartService.deleteItem("Camisa");

  await cartService.displayCart();

  total = await cartService.calculateTotal();
  console.log("\n💰 Total atualizado:", total);

  console.log("\n🗑️ Removendo Tênis do carrinho...");
  await cartService.removeItem("Tênis");

  await cartService.displayCart();

  total = await cartService.calculateTotal();
  console.log("\n💰 Total final:", total);
}

main();