// app.js

import { searchById, searchByName, filterByAge } from "./search.js";

// --- Test searchById ---
console.log(`Found student: ${JSON.stringify(searchById(1))}`);
console.log(`${searchById(99)}`); // Invalid ID

// --- Test searchByName ---
console.log(`Search result: ${JSON.stringify(searchByName("joLiVeT"))}`);
console.log(`${searchByName("unknown")}`);

// --- Test filterByAge ---
const filtered = filterByAge(21);
console.log(`Students aged 21 and above: ${JSON.stringify(filtered)}`);
