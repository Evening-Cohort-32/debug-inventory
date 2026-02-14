// inventory.js - Simple inventory manager with various bugs

const inventory = [
  { name: "Laptop", quantity: 5, price: 1000 },
  { name: "Headphones", quantity: 10, price: 100 },
  { name: "Mouse", quantity: 8, price: 25 },
  { name: "Keyboard", quantity: 5, price: 50 },
]

const formatPrice = (price) => {
  return `$${price.toFixed(2)}`
}

const displayItems = (items) => {
  console.log("=== INVENTORY ITEMS ===")
  for (const inventoryObject of items) {
    console.log(
      `${inventoryObject.name}: ${
        inventoryObject.quantity
      } units at ${formatPrice(inventoryObject.price)} each`
    )
  }
  console.log("=====================")
}

const findItem = (items, itemName) => {
  for (const item of items) {
    if (item.name === itemName) {
      return item
    }
  }
}

const getInventoryValue = (items) => {
  let total = 0
  for (const item of items) {
    total += item.price
  }
  return total
}

const addItem = (items, name, quantity, price) => {
  items.push({
    name,
    quantity,
    price,
  })
  return items
}

const displayExpensiveItems = (items, threshold) => {
  console.log(`Items more expensive than ${formatPrice(threshold)}:`)

  for (const item of items) {
    if (item.price > threshold) {
      console.log(`- ${item.name}: ${formatPrice(item.cost)}`)
    }
  }
}

const summarizeInventory = (items) => {
  let totalItems = 0

  for (const item of items) {
    totalItems += item.quantity
  }

  console.log(`Inventory Summary:
    Total Items: ${totalItems}
    Total Products: {items.length}
    Average Price: ${getAveragePrice(items)}`)
}

const getAveragePrice = (items) => {
  let total = 0
  for (const item of items) {
    total += item.price
  }
  return formatPrice(total / items.length)
}

const runInventoryProgram = () => {
  console.log("Welcome to Inventory Manager!")

  displayItems(inventory)

  const laptop = findItem(inventory, "Laptop")
  console.log(`Found item: ${laptop.name} with ${laptop.quantity} units`)

  const monitor = findItem(inventory, "Monitor")
  console.log(`Found item: ${monitor.name}`)

  const totalValue = getInventoryValue(inventory)
  console.log(`Total inventory value: ${totalValue}`)

  addItem(inventory, "Monitor", 3)
  console.log("New item added: Monitor")

  displayExpensiveItems(inventory, 500)

  summarizeInventory(inventory)
}

runInventoryProgram()
