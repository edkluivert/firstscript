// PRACTICE 4: CASTING & CONVERTING
//
// Run it:   node src/practice/4-casting.ts
// Check it: npx tsc --noEmit

// ============================================================================
// LESSON: there are TWO different things people call "casting".
//
// 1) CONVERTING: actually changes the value when the code runs.
//      Number("42")      -> 42        (string to number)
//      Number("hello")   -> NaN       ("Not a Number": conversion failed!)
//      String(42)        -> "42"
//      parseInt("42px")  -> 42        (reads digits until it hits a non-digit)
//      Boolean(0)        -> false,  Boolean("hi") -> true
//      Number.isNaN(x)   -> true if x is NaN (how you detect a failed conversion)
//
// 2) TYPE ASSERTION with `as`: changes NOTHING when the code runs.
//    It only tells TypeScript "trust me, I know the type".
//      const data = JSON.parse('{"name":"Ama"}') as User;
//    If you're wrong, TypeScript can't save you. The bug shows up when the code runs.
//
//    ⚠️ This is the classic mistake:
//      const n = "5" as unknown as number;   // TS now THINKS n is a number...
//      n + 1                                 // ...but this gives "51", not 6!
//    Use `as` only when you know more than TypeScript does.
//    To change a value, CONVERT it instead.
//
// 3) The SAFE way to deal with unknown data: the `unknown` type + narrowing.
//      function f(x: unknown) {
//          if (typeof x === "number") { /* x is a number here */ }
//          if (Array.isArray(x))      { /* x is an array here */ }
//      }
// ============================================================================

// X1: Convert a string to a number. If it's not a valid number, return undefined.
// toNumber("42") -> 42,  toNumber("abc") -> undefined
function toNumber(text: string): number | undefined {
    const n = Number(text);

    if (text.trim() === "" || !Number.isFinite(n)) {
        return undefined;
    }

    return n;
}

// X2: Add up a list of strings, SKIPPING ones that aren't numbers.
// sumStrings(["1", "2", "x", "10"]) -> 13
// HINT: reuse toNumber!
function sumStrings(items: string[]): number {
    let total = 0;

    for (const item of items) {
        const n = toNumber(item);

        if (n !== undefined) {
            total += n;
        }
    }

    return total;
}

// X3: Turn every number into a string with a "#" in front.
// tagAll([1, 22]) -> ["#1", "#22"]
function tagAll(nums: number[]): string[] {
    return nums.map(r => `#${r.toString()}`);
}

// X4: Describe any value. The parameter is `unknown`, so you MUST narrow it first.
//  number  -> "number: 5"
//  string  -> "string: hi"
//  boolean -> "boolean: true"
//  array   -> "array of 3"   (HINT: Array.isArray, and check it BEFORE "object")
//  anything else -> "other"
function describeValue(value: unknown): string {
    if (typeof value === "number") {
        return `number: ${value}`;
    }

    if (typeof value === "string") {
        return `string: ${value}`;
    }

    if (typeof value === "boolean") {
        return `boolean: ${value}`;
    }

    if (Array.isArray(value)) {
        return `array of ${value.length}`;
    }

    return "other";
}

// X5: A good use of `as`: JSON.parse returns `any` (no type at all).
// Parse the JSON text and return it as a Product.
// parseProduct('{"name":"Pen","price":2}').price -> 2
type Product = { name: string; price: number };
function parseProduct(json: string): Product {
    return JSON.parse(json);
}

// X6: Another good use of `as`. Object.keys() always returns string[],
// even for a Record<Day, number>. You KNOW the keys are Days, so you can assert it.
// Return the day with the most hours.  busiestDay({ mon: 8, tue: 10, wed: 6 }) -> "tue"
// HINT: const days = Object.keys(hours) as Day[];
type Day = "mon" | "tue" | "wed";
function busiestDay(hours: Record<Day, number>): Day {
    const days = Object.keys(hours) as Day[];
    let busiest: Day = "mon";

    for (const day of days) {
        if (hours[day] > hours[busiest]) {
            busiest = day;
        }
    }

    return busiest;
}

// X7 (think about it, no test): Uncomment these 2 lines and run the file.
// Why does it print "51"? Write your answer as a comment.
// const sneaky = "5" as unknown as number;
// console.log(sneaky + 1);

// ------------------------- TESTS (don't edit) -------------------------
let passed = 0;
let totalTests = 0;
function check(label: string, actual: unknown, expected: unknown): void {
    totalTests++;
    const ok = JSON.stringify(actual) === JSON.stringify(expected);
    if (ok) passed++;
    console.log(`${ok ? "✅" : "❌"} ${label}` + (ok ? "" : `  got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`));
}

check("X1 toNumber 42", toNumber("42"), 42);
check("X1 toNumber 3.5", toNumber("3.5"), 3.5);
check("X1 toNumber abc", toNumber("abc"), undefined);
check("X2 sumStrings", sumStrings(["1", "2", "x", "10"]), 13);
check("X2 sumStrings none valid", sumStrings(["a", "b"]), 0);
check("X3 tagAll", tagAll([1, 22]), ["#1", "#22"]);
check("X4 number", describeValue(5), "number: 5");
check("X4 string", describeValue("hi"), "string: hi");
check("X4 boolean", describeValue(true), "boolean: true");
check("X4 array", describeValue([1, 2, 3]), "array of 3");
check("X4 other", describeValue({ a: 1 }), "other");
check("X5 parseProduct name", parseProduct('{"name":"Pen","price":2}').name, "Pen");
check("X5 parseProduct price", parseProduct('{"name":"Pen","price":2}').price, 2);
check("X6 busiestDay", busiestDay({ mon: 8, tue: 10, wed: 6 }), "tue");
check("X6 busiestDay wed", busiestDay({ mon: 1, tue: 2, wed: 9 }), "wed");

console.log(`\nScore: ${passed}/${totalTests}`);
