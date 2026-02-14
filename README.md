# Inventory Manager - Debugging Workshop

## Overview

This Inventory Manager program is designed to help a store track their inventory items. It allows users to view items, find specific products, calculate total inventory value, add new items, and summarize inventory data.

The program contains several bugs that need to be fixed. As you work through the debugging process, refer to this guide to understand what each function is supposed to do.

## Inventory Data Structure

Each inventory item has three properties:
- `name`: The name of the product (string)
- `quantity`: How many units are in stock (number)
- `price`: The unit price (number)

## Function Specifications

### `formatPrice(price)`

**Purpose:** Formats a number as a price with a dollar sign and two decimal places.

**Parameters:**
- `price`: A number representing the price

**Expected Outcome:**
- Returns a string like "$10.00" or "$125.50"

### `displayItems(items)`

**Purpose:** Displays all inventory items in a formatted list.

**Parameters:**
- `items`: An array of inventory items

**Expected Outcome:**
- Prints a list of all items with their name, quantity, and formatted price
- Example output:
  ```
  === INVENTORY ITEMS ===
  Laptop: 5 units at $1000.00 each
  Headphones: 10 units at $100.00 each
  Mouse: 8 units at $25.00 each
  Keyboard: 5 units at $50.00 each
  =====================
  ```

### `findItem(items, itemName)`

**Purpose:** Finds an item in the inventory by its name.

**Parameters:**
- `items`: An array of inventory items
- `itemName`: The name of the item to find

**Expected Outcome:**
- Returns the matching item object if found
- Should return a value (like null) if the item is not found

### `getInventoryValue(items)`

**Purpose:** Calculates the total value of all inventory items.

**Parameters:**
- `items`: An array of inventory items

**Expected Outcome:**
- Returns a number representing the total inventory value
- Should multiply each item's price by its quantity before adding to the total
- Example: For our sample data, should return 6200 (5×1000 + 10×100 + 8×25 + 5×50)

### `addItem(items, name, quantity, price)`

**Purpose:** Adds a new item to the inventory.

**Parameters:**
- `items`: An array of inventory items
- `name`: The name of the new item
- `quantity`: The quantity of the new item
- `price`: The price of the new item

**Expected Outcome:**
- Adds the new item to the inventory array
- Returns the updated array of items

### `displayExpensiveItems(items, threshold)`

**Purpose:** Displays all items with a price above the specified threshold.

**Parameters:**
- `items`: An array of inventory items
- `threshold`: The minimum price to include

**Expected Outcome:**
- Prints a list of items that are more expensive than the threshold
- Example output for threshold of $500:
  ```
  Items more expensive than $500.00:
  - Laptop: $1000.00
  ```

### `summarizeInventory(items)`

**Purpose:** Provides a summary of inventory statistics.

**Parameters:**
- `items`: An array of inventory items

**Expected Outcome:**
- Prints a summary including total item count, number of products, and average price
- Example output:
  ```
  Inventory Summary:
    Total Items: 28
    Total Products: 4
    Average Price: $293.75
  ```

### `getAveragePrice(items)`

**Purpose:** Calculates the average price of all items.

**Parameters:**
- `items`: An array of inventory items

**Expected Outcome:**
- Returns the average price as a formatted string
- Example: For our sample data, should return "$293.75"

### `runInventoryProgram()`

**Purpose:** Main function that runs the inventory program.

**Expected Outcome:**
- Executes all the other functions in sequence
- Displays information about the inventory
- Should run without errors when all bugs are fixed

## Debugging Challenge

Your task is to identify and fix the bugs in this program. Use VSCode's debugging tools to help you find and understand each issue.

When fixed, the program should run without errors and produce the expected outcomes described above.

Good luck!






