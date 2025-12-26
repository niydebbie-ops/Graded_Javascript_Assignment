//Part A: Variable Declaration and Type Checking (20 marks)
//1. Create a file named kgl_validation.js . Declare the following variables using appropriate
//keywords ( let or const ):
//companyName with the value "Karibu Groceries LTD"
//minimumTonnage with the value 1000
//isOperational with the value true
//managerName (declare but do not assign a value)
//closedBranches with the value null

const companyName = "Karibu Groceries LTD";
let minimumTonnage = 1000;
let isOperational = true;
let managerName;
const closedBranches = null;

//2. Use the typeof operator to check and log the data type of each variable. 

console.log("The data type of the companyName variable is:",typeof companyName);
console.log("The data type of the minimumTonnage variable is:",typeof minimumTonnage);
console.log("The data type of the isOperational variable is:",typeof isOperational);
console.log("The data type of the managerName variable is:",typeof managerName);
console.log("The data type of the closedBranches variable is:",typeof closedBranches);


//3. Write comments (single-line and multiline) explaining why you chose let or const for
//each variable. 

//Use const because the company name can not be changed,it's constant
//Use let because the minimum tonnage can be changed anytime by the company's management

/**
 * Used let because the value of the isOperational can change from true to false at any given time.
 * Used let for the ManagerName variable because is not assigned any value, which means any value can be given/asssigned,so it's not constant.
 * Used let for the closeBranches because the current value is null, and the number of closed branches can change in the future.
 */


//Part B: String Manipulation and Validation
// 4. Declare a variable dealerNameInput with the value " james BOND " (note the extra
// spaces and inconsistent capitalization).

let dealerNameInput = " james BOND ";


// 5. Write code that:
// Removes the leading and trailing whitespace
let cleanedName = dealerNameInput.trim();
// Converts the cleaned name to lowercase
cleanedName = cleanedName.toLowerCase();
// Converts the cleaned name to proper title case (first letter of each word capitalized)
const toTitleCase = (str) => {
    return str.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
};
// Stores the result in a new variable cleanDealerName
let cleanDealerName = toTitleCase(cleanedName);
// Logs the result using a template literal: "Cleaned Dealer Name: [name]" (10 marks)
console.log(`Cleaned Dealer Name: ${cleanDealerName}`);
// 6. Write a validation check using comparison operators to verify that cleanDealerName :
// Has a length of not less than 2 characters Is not empty
// Log "Valid dealer name" or "Invalid dealer name" based on the result (10 marks)
if(cleanDealerName.length >=2 && cleanDealerName !== "") {
    console.log("Dealer name is valid");
} else{
    console.log("Invalid dealer name")
} //check validation



//Part C: Conditional Logic and Business Rules

//7. Create variables for a procurement record:

let userRole = 'Sales Agent';
let procurementTonnage = 1500;
let produceType = 'Beans';
let costInUgx = '50000';

//8. Implement the following KGL business rules using if...else if...else statements:
//Rule 1: No sales agent is allowed to record any produce entry. If userRole is 'Sales
//Agent', log an error message and do NOT proceed with the other checks. (10 marks)

if (userRole === 'Sales Agent') {
  console.log('Error: Sales Agents are not allowed to record produce entries.');
} else {
  console.log('Access granted. Proceed with procurement checks.');
}

//Rule 2: For individual dealers, tonnage must be not less than 1000kg. Check if
//procurementTonnage >= 1000 . 
if (userRole === 'Sales Agent') {
  console.log('Error: Sales Agents are not allowed to record produce entries.');
} else if (procurementTonnage < 1000) {
  console.log('Error: Individual dealer procurement must be at least 1000kg.');
} else {
  console.log('Procurement record is valid. Proceed.');
}

//Rule 3: The cost must be not leif (userRole === 'Sales Agent') {
//type, then check if it's >= 10000. (10 marks)

let costNumber = Number(costInUgx);
if (userRole === 'Sales Agent') {
  console.log('Error: Sales Agents are not allowed to record produce entries.');
} else if (procurementTonnage < 1000) {
  console.log('Error: Individual dealer procurement must be at least 1000kg.');
} else if (costNumber < 10000) {
  console.log('Error: Cost must be at least 5 digits (>= 10000 UGX).');
} else {
  console.log('Procurement record is valid. Proceed.');
}

//9. Use the logical AND ( && ) operator to create a single Boolean expression that checks if
//BOTH tonnage and cost conditions are met, and log "Procurement record valid" or
//"Procurement record invalid".

let isProcurementValid =
  procurementTonnage >= 1000 && Number(costInUgx) >= 10000;

if (isProcurementValid) {
  console.log("Procurement record valid");
} else {
  console.log("Procurement record invalid");
}

//Part D: Arrays and Produce Management(25marks)
//  10. Create an array named kglProduce containing the five types of produce: ['Beans',
// 'Grain Maize', 'Cow peas', 'G-nuts', 'Soybeans'] . (5 marks)

const kglProduce = ['Beans', 'Grain Maize', 'Cow peas', 'G-nuts', 'Soybeans'];

console.log(kglProduce);

// 11. Write code that:
// Adds a new produce type "Green Peas" to the end of the array
// Removes the first item from the array (simulate oldest stock being sold)
// Checks if "G-nuts" exists in the array using an/ Original array appropriate array method
// Logs the final array and its length (15 marks)

//Add "Green Peas" to the end of the array
kglProduce.push('Green Peas');

// Remove the first item (oldest stock sold)
kglProduce.shift();


// Check if "G-nuts" exists in the array
const hasGNuts = kglProduce.includes('G-nuts');

// Log the final array and its length
console.log('Final produce array:', kglProduce);
console.log('Array length:', kglProduce.length);
console.log('Contains G-nuts:', hasGNuts);

// 12. Create a second array branch2Produce with values ['Maize', 'Beans'] . Use the
// .concat() method to merge kglProduce and branch2Produce into a new array called
// allProduce . (5 marks)


 let kglProduce1 = ['Beans', 'Grain Maize', 'Cow peas', 'G-nuts', 'Soybeans'];

let branch2Produce =['Maize','Beans'];


let allProduce = kglProduce1.concat(branch2Produce);
console.log(allProduce);



