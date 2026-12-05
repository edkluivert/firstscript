// MISSING VALUES & DICTIONARIES
//
// Run it:   node src/missing.ts
// Check it: npx tsc --noEmit
//
// Real data is messy: fields are missing, lookups fail. TypeScript makes you
// deal with that. These lessons show the tools for it.

// ============================================================================
// LESSON 1: optional properties `?`, optional chaining `?.`, and `??`
//
//   type User = { name: string; nickname?: string };
//                                       ^ may be missing (undefined)
//
//   user.nickname ?? "none"   -> nickname if it exists, otherwise "none"
//                               (`??` = "use the left side, unless it's null/undefined")
//
//   user.address?.city        -> city if address exists, otherwise undefined
//                               (`?.` = "stop and give undefined if the left side is missing")
//                               You used this in the tests: findBook(...)?.title
// ============================================================================

type Address = { city: string; country: string };

type User = {
    name: string;
    nickname?: string;
    age?: number;
    address?: Address;
};

const users: User[] = [
    { name: "Kofi", nickname: "KK", age: 25, address: { city: "Accra", country: "Ghana" } },
    { name: "Lena", age: 31 },
    { name: "Musa", nickname: "Moose", address: { city: "Lagos", country: "Nigeria" } },
];

// M1: Return the nickname, or the real name if there's no nickname.
// displayName(users[0]!) -> "KK", displayName(users[1]!) -> "Lena"
// HINT: one line with ??
function displayName(user: User): string {
   return user.nickname ?? user.name;
}

// M2: Return the user's city, or "Unknown" if they have no address.
// HINT: combine ?. and ??
function cityOf(user: User): string {
    return user.address?.city ?? 'Unknown';
}

// M3: Return the age, or 0 if it's missing.
function ageOrZero(user: User): number {
    return user.age??0;
}

// M4: Return the names of users who HAVE an age.
// namesWithAge(users) -> ["Kofi", "Lena"]
// HINT: filter where age !== undefined, then map
function namesWithAge(list: User[]): string[] {
    return list.filter(f=> f.age !== undefined).map(
        m => m.name
    );
}

// ============================================================================
// LESSON 2: Record: a "dictionary" (look up a value by a key)
//
//   const prices: Record<string, number> = { apple: 2, bread: 5 };
//                        ^key    ^value
//   prices["apple"]        -> 2
//   prices["banana"] = 1;  -> adds a new key
//   prices["pizza"]        -> undefined (key doesn't exist!)
//
//   Because of "noUncheckedIndexedAccess" in your tsconfig, TypeScript treats
//   prices["x"] as `number | undefined`, so you must handle the missing case.
//   That's the ! you saw in `users[0]!`. It means "trust me, it's there".
// ============================================================================

const stock: Record<string, number> = { pen: 10, book: 0, bag: 4 };

// M5: Return how many of that item are in stock, or 0 if the item is unknown.
// stockOf(stock, "pen") -> 10, stockOf(stock, "lamp") -> 0
function stockOf(s: Record<string, number>, item: string): number {
    return s[item] ?? 0;
}

// M6: Add `amount` to an item's stock. If the item doesn't exist yet, create it.
// HINT: (s[item] ?? 0) + amount
function restock(s: Record<string, number>, item: string, amount: number): void {
   s[item] = (s[item] ?? 0) + amount;
}

// ============================================================================
// LESSON 3: looping over a dictionary
//
//   Object.keys(prices)     -> ["apple", "bread"]
//   Object.values(prices)   -> [2, 5]
//   Object.entries(prices)  -> [["apple", 2], ["bread", 5]]
//
//   for (const [key, value] of Object.entries(prices)) { ... }
//               ^ "destructuring": unpacks the pair into two variables
// ============================================================================

// M7: Return the names of items with 0 stock.  soldOut({pen: 10, book: 0}) -> ["book"]
function soldOut(s: Record<string, number>): string[] {
    return Object.keys(s).filter(item => s[item] === 0);
}

// M8: Return the total number of items across everything.
// totalStock({pen: 10, book: 0, bag: 4}) -> 14
function totalStock(s: Record<string, number>): number {
    return Object.values(s).reduce((total, amount) => total + amount, 0);
}

// M9 (boss level): Count how many times each word appears.
// countWords(["a", "b", "a"]) -> { a: 2, b: 1 }
// HINT: start with an empty Record<string, number>, then use the trick from M6
function countWords(words: string[]): Record<string, number> {
    const result: Record<string, number> = {};

    for (const word of words) {
        result[word] = (result[word] ?? 0) + 1;
    }

    return result;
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

const [kofi, lena, musa] = [users[0]!, users[1]!, users[2]!];

console.log("--- optional values ---");
check("M1 displayName Kofi", displayName(kofi), "KK");
check("M1 displayName Lena", displayName(lena), "Lena");
check("M2 cityOf Musa", cityOf(musa), "Lagos");
check("M2 cityOf Lena", cityOf(lena), "Unknown");
check("M3 ageOrZero Kofi", ageOrZero(kofi), 25);
check("M3 ageOrZero Musa", ageOrZero(musa), 0);
check("M4 namesWithAge", namesWithAge(users), ["Kofi", "Lena"]);

console.log("--- Record ---");
check("M5 stockOf pen", stockOf(stock, "pen"), 10);
check("M5 stockOf book (0 is NOT missing!)", stockOf(stock, "book"), 0);
check("M5 stockOf lamp", stockOf(stock, "lamp"), 0);
const s2: Record<string, number> = { pen: 1 };
restock(s2, "pen", 5);
restock(s2, "lamp", 2);
check("M6 restock existing + new", s2, { pen: 6, lamp: 2 });

console.log("--- looping over a Record ---");
check("M7 soldOut", soldOut(stock), ["book"]);
check("M8 totalStock", totalStock(stock), 14);
check("M9 countWords", countWords(["a", "b", "a"]), { a: 2, b: 1 });
check("M9 countWords empty", countWords([]), {});

console.log(`\nScore: ${passed}/${totalTests}`);
