// PRACTICE 2 · FILE 2: ARRAYS (filter, map, find, some, every, reduce, sort, slice/splice)
//
// Run it:   node src/practice2/2-arrays.ts
// Check it: npx tsc --noEmit
//
// New this time: reduce() and sort(). Quick reminder:
//
//   [1, 2, 3].reduce((total, n) => total + n, 0)   -> 6
//                     ^ running result  ^ start value
//
//   [3, 1, 2].sort((a, b) => a - b)   -> [1, 2, 3]   (small to big)
//   [3, 1, 2].sort((a, b) => b - a)   -> [3, 2, 1]   (big to small)
//   ⚠️ sort() CHANGES the original array. Copy first with [...arr] if you
//      need to keep the original.

// ############################################################################
// PART A: PREDICT THE OUTPUT
// ############################################################################

// A1: ⚠️ tricky! sort() with NO compare function
const a1 = [5, 1, 10, 2].sort();
const A1_GUESS: unknown = "?";

// A2: indexOf when the item isn't there
const a2 = ["a", "b"].indexOf("z");
const A2_GUESS: unknown = "?";

// A3: some vs every
const evens = [2, 4, 5];
const a3 = [evens.some(n => n % 2 === 0), evens.every(n => n % 2 === 0)];
const A3_GUESS: unknown = "?";

// A4: slice makes a copy of a part, the original stays the same
const letters = ["a", "b", "c", "d"];
const part = letters.slice(1, 3);
const a4 = [part, letters.length];
const A4_GUESS: unknown = "?";

// A5: reduce
const a5 = ["a", "bb", "ccc"].reduce((total, w) => total + w.length, 0);
const A5_GUESS: unknown = "?";

// A6: find vs filter when nothing matches
const a6 = [[1, 2].find(n => n > 5), [1, 2].filter(n => n > 5)];
const A6_GUESS: unknown = "?";
// (Tip: JSON shows undefined inside an array as null, so the test may print null.)

// ############################################################################
// PART B: FIX THE BUG (each has exactly ONE bug)
// ############################################################################

// B1: Return the LAST item, or undefined if the array is empty.
// lastItem(["a", "b", "c"]) -> "c"
function lastItem(items: string[]): string | undefined {
    return items[items.length];
}

// B2: Return true if ANY price is over 100.
function hasExpensive(prices: number[]): boolean {
    return prices.every(p => p > 100);
}

// B3: Return a sorted COPY (small to big). The original must NOT change.
function sortedCopy(nums: number[]): number[] {
    return nums.sort((a, b) => a - b);
}

// B4: Remove EVERY copy of `item`, and return a new array.
// removeAll(["a", "a", "b"], "a") -> ["b"]
// (Hint: there's a method that keeps the items you want, so you don't need a loop.)
function removeAll(items: string[], item: string): string[] {
    const result = [...items];
    for (let i = 0; i < result.length; i++) {
        if (result[i] === item) {
            result.splice(i, 1);
        }
    }
    return result;
}

// B5: Total cost of a cart.  [{price: 2, qty: 3}, {price: 5, qty: 1}] -> 11
type Line = { price: number; qty: number };
function cartTotal(lines: Line[]): number {
    return lines.reduce((total, l) => total + l.price * l.qty);
}
// (B5 hint: if this doesn't compile, read the error. What's missing from reduce?)

// ############################################################################
// PART C: COMPLETE IT
// ############################################################################

// C1: Remove duplicates and keep the first-seen order.
// unique(["b", "a", "b", "c", "a"]) -> ["b", "a", "c"]
function unique(items: string[]): string[] {
    return []; // TODO
}

// C2: Return the names of the top `n` players, highest score first.
// Don't change the original array!
type Player = { name: string; score: number };
function topPlayers(players: Player[], n: number): string[] {
    return []; // TODO
}

// C3: Return the average, or 0 for an empty array.  average([2, 4, 9]) -> 5
// Try to use reduce this time!
function average(nums: number[]): number {
    return 0; // TODO
}

// C4: Split an array into groups of `size`.
// chunk([1, 2, 3, 4, 5], 2) -> [[1, 2], [3, 4], [5]]
// HINT: a loop where i goes up by `size` each time, plus slice(i, i + size)
function chunk(nums: number[], size: number): number[][] {
    return []; // TODO
}

// C5: Return the longest word. If there's a tie, keep the FIRST one.
// Return "" for an empty array.  Use reduce (no for loop)!
// longestWord(["hi", "hey", "yes"]) -> "hey"
function longestWord(words: string[]): string {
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
check("A1 sort() with no compare", A1_GUESS, a1);
check("A2 indexOf missing", A2_GUESS, a2);
check("A3 some/every", A3_GUESS, a3);
check("A4 slice", A4_GUESS, a4);
check("A5 reduce", A5_GUESS, a5);
check("A6 find vs filter", A6_GUESS, a6);

console.log("--- Part B: bug fixes ---");
check("B1 lastItem", lastItem(["a", "b", "c"]), "c");
check("B1 lastItem empty", lastItem([]), undefined);
check("B2 hasExpensive yes", hasExpensive([5, 150, 20]), true);
check("B2 hasExpensive no", hasExpensive([5, 20]), false);
const unsorted = [3, 1, 2];
check("B3 sortedCopy result", sortedCopy(unsorted), [1, 2, 3]);
check("B3 original unchanged", unsorted, [3, 1, 2]);
check("B4 removeAll side by side", removeAll(["a", "a", "b"], "a"), ["b"]);
check("B4 removeAll none", removeAll(["x"], "a"), ["x"]);
check("B5 cartTotal", attempt(() => cartTotal([{ price: 2, qty: 3 }, { price: 5, qty: 1 }])), 11);
check("B5 cartTotal empty", attempt(() => cartTotal([])), 0);

console.log("--- Part C: complete it ---");
check("C1 unique", unique(["b", "a", "b", "c", "a"]), ["b", "a", "c"]);
check("C1 unique empty", unique([]), []);
const players = [
    { name: "Ama", score: 40 },
    { name: "Ben", score: 90 },
    { name: "Kofi", score: 70 },
];
check("C2 top 2", topPlayers(players, 2), ["Ben", "Kofi"]);
check("C2 original order kept", players.map(p => p.name), ["Ama", "Ben", "Kofi"]);
check("C2 n bigger than list", topPlayers(players, 10), ["Ben", "Kofi", "Ama"]);
check("C3 average", average([2, 4, 9]), 5);
check("C3 average empty", average([]), 0);
check("C4 chunk by 2", chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
check("C4 chunk by 3", chunk([1, 2, 3], 3), [[1, 2, 3]]);
check("C4 chunk empty", chunk([], 2), []);
check("C5 longestWord", longestWord(["hi", "hey", "yes"]), "hey");
check("C5 longestWord empty", longestWord([]), "");

console.log(`\nScore: ${passed}/${totalTests}`);
