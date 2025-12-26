//Part A: Higher Order Functions - Data Transformation

// 1. Create a file named kgl_analytics.js . Create an array of at least 6 procurement record
// objects with this structure:
// {
// id: number,
// dealerName: string,
// produceType: string,
// tonnageInKgs: number,
// costInUgx: number,
// procurementDate: Date object

const procurementRecords = [
  {
    id: 1001,
    dealerName: "John",
    produceType: "Beans",
    tonnageInKgs: 1200,
    costInUgx: 1500000,
    procurementDate: new Date("2025-12-15")
  },
  {
    id: 1002,
    dealerName: "Alain",
    produceType: "Maize",
    tonnageInKgs: 2000,
    costInUgx: 3000000,
    procurementDate: new Date("2025-12-16")
  },
  {
    id: 1003,
    dealerName: "Marry",
    produceType: "G-nuts",
    tonnageInKgs: 800,
    costInUgx: 900000,
    procurementDate: new Date("2025-12-17")
  },
  {
    id: 1004,
    dealerName: "Daniel",
    produceType: "Cow peas",
    tonnageInKgs: 1400,
    costInUgx: 1800000,
    procurementDate: new Date("2025-12-18")
  },
  {
    id: 1005,
    dealerName: "Lubna",
    produceType: "Green Peas",
    tonnageInKgs: 1000,
    costInUgx: 1200000,
    procurementDate: new Date("2025-12-19")
  },
  {
    id: 1006,
    dealerName: "Frank",
    produceType: "Grain Maize",
    tonnageInKgs: 1600,
    costInUgx: 2400000,
    procurementDate: new Date("2025-12-20")
  }
];
// 2. Use the .map() method to create a new array where each record includes a new
// calculated property costPerKg (costInUgx ÷ tonnageInKgs). The new array should have
// objects with the original properties PLUS the new costPerKg property. (10 marks)


// Assuming procurementRecords array exists

const recordsWithCostPerKg = procurementRecords.map(record => {
  return {
    ...record, // copy all original properties
    costPerKg: record.costInUgx / record.tonnageInKgs // calculate cost per kg
  };
});

console.log(recordsWithCostPerKg);

// 3. Use the .filter() method to create a new array containing only procurement records
// where:
// tonnageInKgs >= 1000 (meeting the minimum requirement for individual dealers)
// Log the filtered array and its length (10 marks)

// Assuming procurementRecords array exists

const largeTonnageRecords = procurementRecords.filter(record => record.tonnageInKgs >= 1000);

console.log(largeTonnageRecords);
console.log("Number of records meeting minimum tonnage:", largeTonnageRecords.length);


// 4. Use the .reduce() method to calculate:
// The total tonnage procured across all records
// The total cost (sum of all costInUgx values)
// Log both totals with appropriate labels using template literals (10 marks)

// Assuming procurementRecords array exists

// Calculate total tonnage
const totalTonnage = procurementRecords.reduce((sum, record) => sum + record.tonnageInKgs, 0);

// Calculate total cost
const totalCost = procurementRecords.reduce((sum, record) => sum + record.costInUgx, 0);

// Log results with template literals
console.log(`Total tonnage procured: ${totalTonnage} Kgs`);
console.log(`Total cost of procurement: UGX ${totalCost}`);


//Part B: Sets for Unique Data Management (30 marks)

// 5. Create a function getUniqueDealers that:
// Takes an array of procurement records as a parameter
// Uses a Set to extract all unique dealer names
// Returns an array of unique dealer names (convert Set back to array)
// Call the function with your procurement data and log the result (15 marks)
// Function to get unique dealer names

function getUniqueDealers(records) {
  const dealerSet = new Set(records.map(record => record.dealerName));
  return Array.from(dealerSet); // convert Set back to array
}

// Call the function with procurementRecords
const uniqueDealers = getUniqueDealers(procurementRecords);

// Log the result
console.log("Unique dealers:", uniqueDealers);


// 6. Create a Set called authorizedRoles and add these values: 'Manager' , 'Director' .
// Write a function isAuthorizedForProcurement that:
// Takes a userRole parameter
//  Uses the .has() method to check if the role exists in the Set
// Returns a Boolean
// Test the function with different roles and log the results (15 marks)

// Create a Set of authorized roles
const authorizedRoles = new Set(["Manager", "Director"]);

// Function to check authorization
function isAuthorizedForProcurement(userRole) {
  return authorizedRoles.has(userRole);
}

// Test the function with different roles
console.log("Manager:", isAuthorizedForProcurement("Manager")); // true
console.log("Director:", isAuthorizedForProcurement("Director")); // true
console.log("Sales Agent:", isAuthorizedForProcurement("Sales Agent")); // false
console.log("Intern:", isAuthorizedForProcurement("Intern")); // false

//Part C: Maps for Price Management (30 marks)

// 7. Create a Map called kglPriceList and set the following key-value pairs:
// 'Beans' → 5500
// 'Grain Maize' → 4800
// 'Cow peas' → 6000
// 'G-nuts' → 7200
// 'Soybeans' → 5800


// Create a Map with produce prices
const kglPriceList = new Map();

kglPriceList.set("Beans", 5500);
kglPriceList.set("Grain Maize", 4800);
kglPriceList.set("Cow peas", 6000);
kglPriceList.set("G-nuts", 7200);
kglPriceList.set("Soybeans", 5800);

// Optional: log the Map to verify
console.log(kglPriceList);


// 8. Write a function calculateSaleTotal that:
// Takes two parameters: produceName (string) and tonnageInKgs (number)
// Uses the Map's .get() method to retrieve the price per kg for that produce
// If the produce doesn't exist in the Map, return "Price not found"
// Otherwise, return the total sale amount (price × tonnage)
// Test with multiple produce types (15 marks)


// Function to calculate total sale
function calculateSaleTotal(produceName, tonnageInKgs) {
  const pricePerKg = kglPriceList.get(produceName);

  if (pricePerKg === undefined) {
    return "Price not found";
  }

  return pricePerKg * tonnageInKgs;
}

// Test the function with multiple produce types
console.log(calculateSaleTotal("Beans", 100));       // 5500 * 100 = 550000
console.log(calculateSaleTotal("Cow peas", 50));     // 6000 * 50 = 300000
console.log(calculateSaleTotal("G-nuts", 200));      // 7200 * 200 = 1440000
console.log(calculateSaleTotal("Tomatoes", 100));    // "Price not found"


// 9. Write code that:
// Uses a loop to iterate over your kglPriceList Map
// For each entry, logs: "Produce: [name], Price per Kg: [price] UgX"
// Calculates and logs the highest price in the Map using the .reduce() method on the
// Map values (5 marks)


// Iterate over the Map using for...of
for (const [produce, price] of kglPriceList) {
  console.log(`Produce: ${produce}, Price per Kg: ${price} UgX`);
}

// Calculate the highest price using reduce on Map values
const highestPrice = Array.from(kglPriceList.values()).reduce((max, price) => {
  return price > max ? price : max;
}, 0);

console.log(`Highest price in the price list: ${highestPrice} UgX`);

