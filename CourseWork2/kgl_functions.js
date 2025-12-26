//Part A: Function Implementation

// 1. Create a file named kgl_functions.js . Write a function named
// calculateProcurementCost that:
// Takes two parameters: tonnageInKg and pricePerKg
// Returns the total cost (tonnage × price)
//If either parameter is not a number or is less than 0, return the string "Invalid input" 

function calculateProcurementCost(tonnageInKg, pricePerKg) {
  // Check if inputs are numbers and not less than 0
  if (typeof tonnageInKg !== 'number' || typeof pricePerKg !== 'number' ||
      tonnageInKg < 0 || pricePerKg < 0) {
    return "Invalid input";
  }
 // Calculate and return total cost
  return tonnageInKg * pricePerKg;
}

//2. Write an arrow function named validateBuyerName that:
// Takes one parameter: buyerName
// Returns true if the name length is >= 2 and the name is not empty
// Returns false otherwise (10 marks)

const validateBuyerName = (buyerName) => {
  return typeof buyerName === "string" && buyerName.length >= 2;
};

// 3. Create a function named checkUserAuthorization that:
// Takes one parameter: role
// Uses a switch statement to check the role
// Returns "procurement_and_sales" for 'Manager'
// Returns "sales_only" for 'Sales Agent'
// Returns "view_aggregations" for 'Director'
// Returns "unauthorized" for any other role (10 marks)

function checkUserAuthorization(role) {
  switch (role) {
    case "Manager":
      return "procurement_and_sales";

    case "Sales Agent":
      return "sales_only";

    case "Director":
      return "view_aggregations";

    default:
      return "unauthorized";
  }
}

//Part B: Object Creation and Manipulation

// 4. Create a function createSalesRecord that takes four parameters ( produceName ,
// tonnage , buyerName , amountPaid ) and returns an object with the following structure:
// {
// id: // Generate a random number between 1000-9999
// produceName: // parameter value
// tonnageInKgs: // parameter value
// buyerName: // parameter value
// amountPaid: // parameter value
// saleDate: // current date using new Date()
// isCreditSale: false
// }


function createSalesRecord(produceName, tonnage, buyerName, amountPaid) {
  return {
    id: Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000,
    produceName: produceName,
    tonnageInKgs: tonnage,
    buyerName: buyerName,
    amountPaid: amountPaid,
    saleDate: new Date(),
    isCreditSale: false
  };
}

// 5. Create a sales record object by calling your function with test data. Then:
// Add a new property branch with value "Maganjo" using dot notation
// Modify the isCreditSale property to true
// Add a dueDate property using bracket notation
// Use Object.keys() to get all property names and log them (10 marks)


// Create a sales record using test data
const salesRecord = createSalesRecord("Maize", 2000, "Alice", 3000000);

// Add a new property using dot notation
salesRecord.branch = "Maganjo";

// Modify the isCreditSale property
salesRecord.isCreditSale = true;

// Add a new property using bracket notation
salesRecord["dueDate"] = new Date("2026-01-15");

// Get all property names and log them
const properties = Object.keys(salesRecord);
console.log(properties);


// 6. Write a for...in loop that iterates over your sales record object and logs each property
// name and value in the format: "Property: [name], Value: [value]" (10 marks)

for (let property in salesRecord) {
  console.log(`Property: ${property}, Value: ${salesRecord[property]}`);
}

//Part C: Loop Implementation and Data Processing (35
//marks)

//  7. Create an array of daily procurement tonnages for a week:
//  let weeklyTonnage = [1200, 1500, 980, 2000, 1100, 1800, 1300];
//  Write code using a traditional for loop that:
// Calculates the total tonnage for the week
//  Calculates the average daily tonnage
//  Logs both results (15 marks)

let weeklyTonnage = [1200, 1500, 980, 2000, 1100, 1800, 1300];

let totalTonnage = 0;

// Traditional for loop
for (let i = 0; i < weeklyTonnage.length; i++) {
  totalTonnage += weeklyTonnage[i];
}

// Calculate average daily tonnage
let averageDailyTonnage = totalTonnage / weeklyTonnage.length;

// Log results
console.log("Total weekly tonnage:", totalTonnage);
console.log("Average daily tonnage:", averageDailyTonnage);


// 8. Create an array of sales records (use your createSalesRecord function to create at least 5
// records with varying data). Write code using a for...of loop that:
// Counts how many credit sales exist ( isCreditSale === true )
// Uses the continue statement to skip non-credit sales
// Logs "Total credit sales: [count]"


// Create an array of sales records (at least 5)
const salesRecords = [
  createSalesRecord("Beans", 1200, "Debbie", 1500000),
  createSalesRecord("Maize", 2000, "Alain", 3000000),
  createSalesRecord("G-nuts", 800, "Eddy", 900000),
  createSalesRecord("Cow peas", 1400, "Daniel", 1800000),
  createSalesRecord("Green Peas", 1000, "Hana", 1200000)
];

// Modify some records to be credit sales
salesRecords[1].isCreditSale = true;
salesRecords[3].isCreditSale = true;

let creditSalesCount = 0;

// for...of loop
for (const sale of salesRecords) {
  // Skip non-credit sales
  if (sale.isCreditSale !== true) {
    continue;
  }

  creditSalesCount++;
}

// Log result
console.log(`Total credit sales: ${creditSalesCount}`);


//9. Simulate a stock check: Create an inventory array:
let inventory = [
{name: 'Beans', tonnage: 500},
{name: 'Maize', tonnage: 0},
{name: 'G-nuts', tonnage: 300}
];
//Use a for loop with a break statement to:

// Search for the first item with tonnage === 0
// When found, log "Manager Alert: [produce name] is out of stock" and exit the loop
// immediately

// for loop with break
for (let i = 0; i < inventory.length; i++) {
  if (inventory[i].tonnage === 0) {
    console.log(`Manager Alert: ${inventory[i].name} is out of stock`);
    break; // exit loop immediately
  }
}

