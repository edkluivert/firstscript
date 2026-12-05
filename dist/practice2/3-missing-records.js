"use strict";
// PRACTICE 2 · FILE 3: MISSING VALUES & RECORDS (?, ?., ??, Record, Object.keys/entries)
//
// Run it:   node src/practice2/3-missing-records.ts
// Check it: npx tsc --noEmit
//
// New this time: looping over a Record.
//
//   const stock: Record<string, number> = { pen: 3, cup: 0 };
//   Object.keys(stock)     -> ["pen", "cup"]
//   Object.values(stock)   -> [3, 0]
//   Object.entries(stock)  -> [["pen", 3], ["cup", 0]]
//
//   for (const [item, count] of Object.entries(stock)) {
//       console.log(item, count);   // "pen" 3, then "cup" 0
//   }
Object.defineProperty(exports, "__esModule", { value: true });
const kofi = { name: "Kofi" };
// A1
const a1 = kofi.address?.city;
const A1_GUESS = "?";
// A2: ?? only replaces null/undefined.  || replaces ANY falsy value ("" 0 false).
const nickname = "";
const a2 = [nickname ?? "empty", nickname || "empty"];
const A2_GUESS = "?";
// A3: adding a key to a Record
const visits = { home: 1 };
visits["shop"] = (visits["shop"] ?? 0) + 1;
visits["home"] = (visits["home"] ?? 0) + 1;
const a3 = Object.entries(visits);
const A3_GUESS = "?";
// A4
const a4 = Object.values({ x: 4, y: 6 }).reduce((t, n) => t + n, 0);
const A4_GUESS = "?";
// A5: ⚠️ tricky! Operator order. Is it (x ?? 0) + 1, or x ?? (0 + 1)?
const counts = { a: 5 };
const a5 = counts["a"] ?? 0 + 1;
const A5_GUESS = "?";
// ############################################################################
// PART B: FIX THE BUG (each has exactly ONE bug)
// ############################################################################
// B1: Return the city, or "Unknown" if the user has no address.
// (Right now this CRASHES for users without an address. The ! lied!)
function cityOf(user) {
    return user.address.city;
}
// B2: Count how often each word appears.
// wordCount("hi yo hi") -> { hi: 2, yo: 1 }   (Hint: look at A5 again!)
function wordCount(text) {
    const result = {};
    for (const w of text.split(" ")) {
        result[w] = result[w] ?? 0 + 1;
    }
    return result;
}
// B3: Return a NEW record with the counts of both added together.
// The two inputs must NOT change.
// mergeStock({ pen: 1 }, { pen: 2, cup: 5 }) -> { pen: 3, cup: 5 }
function mergeStock(a, b) {
    const result = a;
    for (const [item, count] of Object.entries(b)) {
        result[item] = (result[item] ?? 0) + count;
    }
    return result;
}
// B4: Look up a discount code. Codes should work in ANY case:
// "save10", "SAVE10" and "Save10" all give 10. Unknown codes give 0.
const CODES = { SAVE10: 10, HALF: 50 };
function discountFor(code) {
    return CODES[code] ?? 0;
}
// B5: Return the user's age next year, or undefined if we don't know their age.
function ageNextYear(user) {
    if (!user.age)
        return undefined;
    return user.age + 1;
}
// (B5 hint: what about a baby whose age is 0?)
// ############################################################################
// PART C: COMPLETE IT
// ############################################################################
// C1: Swap keys and values.
// invert({ a: "x", b: "y" }) -> { x: "a", y: "b" }
function invert(r) {
    return {}; // TODO
}
// C2: Group words by their first letter.
// byFirstLetter(["apple", "bean", "avocado"]) -> { a: ["apple", "avocado"], b: ["bean"] }
// HINT: if the group doesn't exist yet, create an empty array first.
function byFirstLetter(words) {
    return {}; // TODO
}
// C3: Return the item that appears the MOST. If there's a tie, return the one
// that shows up first in the list. Empty array -> undefined.
// mostCommon(["a", "b", "b", "a", "c"]) -> "a"
// HINT: count first (like wordCount), then loop over the entries to find the biggest.
function mostCommon(items) {
    return undefined; // TODO
}
function withDefaults(s) {
    return { theme: "dark", fontSize: 0 }; // TODO
}
// C5: Return the names of everyone who lives in `city`.
// Users with no address don't live anywhere, so skip them.
function livesIn(users, city) {
    return []; // TODO
}
// ------------------------- TESTS (don't edit) -------------------------
let passed = 0;
let totalTests = 0;
function check(label, actual, expected) {
    totalTests++;
    const ok = JSON.stringify(actual) === JSON.stringify(expected);
    if (ok)
        passed++;
    console.log(`${ok ? "✅" : "❌"} ${label}` + (ok ? "" : `  got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`));
}
// attempt() runs code that might crash, so one crash doesn't stop all the tests.
function attempt(fn) {
    try {
        return fn();
    }
    catch (e) {
        return `💥 crashed: ${e.message}`;
    }
}
console.log("--- Part A: your guesses ---");
check("A1 ?. on missing", A1_GUESS, a1);
check("A2 ?? vs ||", A2_GUESS, a2);
check("A3 Record entries", A3_GUESS, a3);
check("A4 Object.values", A4_GUESS, a4);
check("A5 operator order", A5_GUESS, a5);
console.log("--- Part B: bug fixes ---");
check("B1 cityOf with address", attempt(() => cityOf({ name: "Ama", address: { city: "Accra" } })), "Accra");
check("B1 cityOf without address", attempt(() => cityOf({ name: "Kofi" })), "Unknown");
check("B2 wordCount", wordCount("hi yo hi"), { hi: 2, yo: 1 });
const shopA = { pen: 1 };
const shopB = { pen: 2, cup: 5 };
check("B3 mergeStock", mergeStock(shopA, shopB), { pen: 3, cup: 5 });
check("B3 first input unchanged", shopA, { pen: 1 });
check("B4 SAVE10", discountFor("SAVE10"), 10);
check("B4 save10", discountFor("save10"), 10);
check("B4 Half", discountFor("Half"), 50);
check("B4 unknown", discountFor("FREE"), 0);
check("B5 age 30", ageNextYear({ name: "A", age: 30 }), 31);
check("B5 baby age 0", ageNextYear({ name: "B", age: 0 }), 1);
check("B5 no age", ageNextYear({ name: "C" }), undefined);
console.log("--- Part C: complete it ---");
check("C1 invert", invert({ a: "x", b: "y" }), { x: "a", y: "b" });
check("C2 byFirstLetter", byFirstLetter(["apple", "bean", "avocado"]), { a: ["apple", "avocado"], b: ["bean"] });
check("C2 empty", byFirstLetter([]), {});
check("C3 mostCommon", mostCommon(["a", "b", "b", "a", "c"]), "a");
check("C3 clear winner", mostCommon(["x", "y", "y"]), "y");
check("C3 empty", mostCommon([]), undefined);
check("C4 only fontSize", withDefaults({ fontSize: 20 }), { theme: "light", fontSize: 20 });
check("C4 nothing given", withDefaults({}), { theme: "light", fontSize: 14 });
check("C4 dark", withDefaults({ theme: "dark" }), { theme: "dark", fontSize: 14 });
const people = [
    { name: "Ama", address: { city: "Accra" } },
    { name: "Kofi" },
    { name: "Esi", address: { city: "Kumasi" } },
    { name: "Yaw", address: { city: "Accra" } },
];
check("C5 livesIn Accra", livesIn(people, "Accra"), ["Ama", "Yaw"]);
check("C5 livesIn Tamale", livesIn(people, "Tamale"), []);
console.log(`\nScore: ${passed}/${totalTests}`);
//# sourceMappingURL=3-missing-records.js.map