// PRACTICE 2 · FILE 4: UNIONS, NARROWING & CASTING
//
// Run it:   node src/practice2/4-unions-narrowing.ts
// Check it: npx tsc --noEmit
//
// ============================================================================
// NEW IDEA 1: "tagged" unions. Every shape has a `kind` field, and switching
// on it tells TypeScript exactly which shape you have:
//
//   type Shape =
//       | { kind: "circle"; radius: number }
//       | { kind: "rect"; width: number; height: number };
//
//   function area(s: Shape): number {
//       switch (s.kind) {                 // switch(VALUE), not switch(true) 😉
//           case "circle":
//               return Math.PI * s.radius ** 2;   // TS knows s is a circle here
//           case "rect":
//               return s.width * s.height;        // ...and a rect here
//       }
//   }
//
// NEW IDEA 2: a "type guard" is a function that checks an `unknown` value and
// tells TypeScript what it is:
//
//   function isString(x: unknown): x is string {
//       return typeof x === "string";
//   }
//   if (isString(value)) { value.toUpperCase(); }   // ✅ TS now knows it's a string
//
// It's useful with JSON.parse, which gives you `any`. Treat that result as
// `unknown` and CHECK it, instead of just trusting it with `as`.
// ============================================================================

// ############################################################################
// PART A: PREDICT THE OUTPUT
// ############################################################################

// A1: narrowing with typeof
function describe(x: string | number): number {
    return typeof x === "string" ? x.length : x * 2;
}
const a1 = [describe("hey"), describe(4)];
const A1_GUESS: unknown = "?";

// A2: arrays are "object" to typeof, so use Array.isArray
const a2 = [typeof [1, 2], Array.isArray([1, 2]), Array.isArray("12")];
const A2_GUESS: unknown = "?";

// A3: ⚠️ tricky! Number() on different strings
const a3 = [Number("42"), Number(""), Number("4 2")];
const A3_GUESS: unknown = "?";
// (Tip: JSON prints NaN as null.)

// A4: `as` doesn't change the value. It only changes what TS BELIEVES.
const raw: unknown = "123";
const a4 = typeof (raw as number);
const A4_GUESS: unknown = "?";

// A5: JSON round trip
const a5 = JSON.stringify(JSON.parse('{"a": 1, "b": [true]}'));
const A5_GUESS: unknown = "?";

// ############################################################################
// PART B: FIX THE BUG (each has exactly ONE bug)
// ############################################################################

type Shape =
    | { kind: "circle"; radius: number }
    | { kind: "square"; size: number }
    | { kind: "rect"; width: number; height: number };

// B1: Return the area of the shape.
function area(s: Shape): number {
    switch (s.kind) {
        case "circle":
            return Math.PI * s.radius ** 2;
        case "square":
            return s.size * 4;
        case "rect":
            return s.width * s.height;
    }
}

// B2: Turn typed text into an age. Return "invalid" if it's not a number.
// parseAge("30") -> 30,  parseAge("abc") -> "invalid",  parseAge("0") -> 0
function parseAge(input: string): number | "invalid" {
    const n = Number(input);
    if (!n) return "invalid";
    return n;
}
// (B2 hint: 0 is falsy. Look up Number.isNaN.)

// B3: Format a value for display:
//   numbers -> 2 decimal places ("3.50"), booleans -> "yes"/"no", strings -> as they are
function formatValue(v: string | number | boolean): string {
    if (typeof v === "string") return v;
    if (typeof v === "number") return String(v);
    return v ? "yes" : "no";
}

// B4: Total of ONLY the numbers in a mixed list.
// sumNumbers([1, "2", 3, true]) -> 4
function sumNumbers(items: unknown[]): number {
    let total = 0;
    for (const item of items) {
        total += item as number;
    }
    return total;
}
// (B4 hint: look at A4. `as` is a promise to TypeScript. Is it true here?)

// ############################################################################
// PART C: COMPLETE IT
// ############################################################################

// C1: Describe a payment. Use switch (p.kind).
//   card -> "Card ending 4242"     (last 4 digits of the number)
//   momo -> "MoMo 0244123456"
//   cash -> "Cash"
type Payment =
    | { kind: "card"; number: string }
    | { kind: "momo"; phone: string }
    | { kind: "cash" };
function describePayment(p: Payment): string {
    return ""; // TODO
}
// HINT for card: "1111222233334242".slice(-4) -> "4242"

// C2: Read numbers from text separated by commas, and skip the bad ones.
// parseNumbers("1, 2, x, 3") -> [1, 2, 3]
// HINT: split(","), trim each piece, Number(), and skip NaN. Also skip "" (look at A3!)
function parseNumbers(text: string): number[] {
    return []; // TODO
}

// C3: Write a type guard: true only if x is an object with a string `name`
// and a number `price`.
// HINT: check in this order:
//   typeof x === "object" && x !== null      (because typeof null is "object"!)
//   then  "name" in x && typeof x.name === "string"
//   then  the same for price
type Product = { name: string; price: number };
function isProduct(x: unknown): x is Product {
    return false; // TODO
}

// C4: Parse a JSON array and keep ONLY the valid products. Use isProduct.
// If the JSON isn't an array at all, return [].
// parseProducts('[{"name":"Pen","price":2}, {"name":"Bad"}]') -> [{ name: "Pen", price: 2 }]
// HINT: const data: unknown = JSON.parse(json);  then Array.isArray(data)
function parseProducts(json: string): Product[] {
    return []; // TODO
}

// C5: A request can be loading, done (with data), or failed (with an error).
// Return a message:
//   loading -> "Loading..."
//   success -> "Got 3 items"     (number of items in data)
//   error   -> "Error: timeout"
type Request =
    | { status: "loading" }
    | { status: "success"; data: string[] }
    | { status: "error"; message: string };
function requestMessage(r: Request): string {
    return ""; // TODO
}

// ------------------------- TESTS (don't edit) -------------------------
let passed = 0;
let totalTests = 0;
function check(label: string, actual: unknown, expected: unknown): void {
    totalTests++;
    const ok = JSON.stringify(actual) === JSON.stringify(expected);
    if (ok) passed++;
    console.log(`${ok ? "✅" : "❌"} ${label}` + (ok ? "" : `  got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`));
}
// attempt() runs code that might crash, so one crash doesn't stop all the tests.
function attempt(fn: () => unknown): unknown {
    try {
        return fn();
    } catch (e) {
        return `💥 crashed: ${(e as Error).message}`;
    }
}

console.log("--- Part A: your guesses ---");
check("A1 typeof narrowing", A1_GUESS, a1);
check("A2 isArray", A2_GUESS, a2);
check("A3 Number()", A3_GUESS, a3);
check("A4 as doesn't convert", A4_GUESS, a4);
check("A5 JSON round trip", A5_GUESS, a5);

console.log("--- Part B: bug fixes ---");
check("B1 square", area({ kind: "square", size: 3 }), 9);
check("B1 rect", area({ kind: "rect", width: 2, height: 5 }), 10);
check("B2 parseAge 30", parseAge("30"), 30);
check("B2 parseAge abc", parseAge("abc"), "invalid");
check("B2 parseAge 0", parseAge("0"), 0);
check("B3 number", formatValue(3.5), "3.50");
check("B3 boolean", formatValue(false), "no");
check("B3 string", formatValue("hi"), "hi");
check("B4 sumNumbers", sumNumbers([1, "2", 3, true]), 4);

console.log("--- Part C: complete it ---");
check("C1 card", describePayment({ kind: "card", number: "1111222233334242" }), "Card ending 4242");
check("C1 momo", describePayment({ kind: "momo", phone: "0244123456" }), "MoMo 0244123456");
check("C1 cash", describePayment({ kind: "cash" }), "Cash");
check("C2 parseNumbers", parseNumbers("1, 2, x, 3"), [1, 2, 3]);
check("C2 empty pieces", parseNumbers("4,,5, "), [4, 5]);
check("C3 good product", isProduct({ name: "Pen", price: 2 }), true);
check("C3 missing price", isProduct({ name: "Pen" }), false);
check("C3 price is a string", isProduct({ name: "Pen", price: "2" }), false);
check("C3 null", isProduct(null), false);
check("C3 a string", isProduct("Pen"), false);
check("C4 parseProducts", attempt(() => parseProducts('[{"name":"Pen","price":2}, {"name":"Bad"}]')), [{ name: "Pen", price: 2 }]);
check("C4 not an array", attempt(() => parseProducts('{"name":"Pen","price":2}')), []);
check("C5 loading", requestMessage({ status: "loading" }), "Loading...");
check("C5 success", requestMessage({ status: "success", data: ["a", "b", "c"] }), "Got 3 items");
check("C5 error", requestMessage({ status: "error", message: "timeout" }), "Error: timeout");

console.log(`\nScore: ${passed}/${totalTests}`);
