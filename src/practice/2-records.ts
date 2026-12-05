// PRACTICE 2: RECORDS (dictionaries)
//
// Run it:   node src/practice/2-records.ts
// Check it: npx tsc --noEmit

// ============================================================================
// QUICK RECAP
//
//   const ages: Record<string, number> = { ama: 20, ben: 31 };
//                      ^ key type  ^ value type
//
//   ages["ama"]                 -> 20
//   ages["zed"]                 -> undefined (handle it with ?? or an if)
//   ages["cara"] = 25;          -> add or update
//   delete ages["ben"];         -> remove a key
//   "ama" in ages               -> true (does the key exist?)
//
//   Object.keys(ages)           -> ["ama", "ben"]
//   Object.values(ages)         -> [20, 31]
//   Object.entries(ages)        -> [["ama", 20], ["ben", 31]]
//
// WHEN TO USE WHICH:
//   Array  -> a LIST of things, in order        ["pen", "bag", "pen"]
//   Record -> LOOK UP a value by a name/key     { pen: 2, bag: 1 }
// ============================================================================

const phoneBook: Record<string, string> = {
    ama: "024-111",
    ben: "055-222",
};

// R1: Return the number for a name, or "Not found".
// lookup(phoneBook, "ama") -> "024-111"
function lookup(book: Record<string, string>, name: string): string {
    return book[name] ?? "Not found";
}

// R2: Add a contact. If the name already exists, DON'T overwrite it.
// Return true if added, false if it already existed.
// HINT: `name in book`
function addContact(book: Record<string, string>, name: string, phone: string): boolean {
    if (name in book) {
        return false;
    }

    book[name] = phone;
    return true;
}

// R3: Remove a contact. Return true if removed, false if it didn't exist.
function removeContact(book: Record<string, string>, name: string): boolean {

    if(name in book){
      delete book[name];
      return true
    }

    return false;
}

// R4: Turn a price Record into a list of lines (ARRAY from a RECORD).
// priceLines({ pen: 2, bag: 40 }) -> ["pen: $2.00", "bag: $40.00"]
// HINT: Object.entries(...).map(([name, price]) => ...)
function priceLines(prices: Record<string, number>): string[] {
    return Object.entries(prices).map(([name, price]) =>
        `${name}: $${price.toFixed(2)}`
    );
}

// R5: Build a Record from an array (RECORD from an ARRAY).
// Key = the person's name, value = their score.
// toScoreBook([{ name: "ama", score: 70 }, { name: "ben", score: 40 }])
//   -> { ama: 70, ben: 40 }
type Player = { name: string; score: number };
function toScoreBook(players: Player[]): Record<string, number> {
    const result: Record<string, number> = {};

    for (const player of players) {
        result[player.name] = player.score;
    }

    return result;
}

// R6: Group words by their first letter. The VALUES are arrays!
// groupByLetter(["apple", "ant", "bob"]) -> { a: ["apple", "ant"], b: ["bob"] }
// HINT: like countWords, but instead of +1 you push into an array:
//   if the key doesn't exist yet, create an empty array first
function groupByLetter(words: string[]): Record<string, string[]> {
    const result: Record<string, string[]> = {};

    for (const word of words) {
        const letter = word[0];

        if (letter === undefined) continue;

        if (!(letter in result)) {
            result[letter] = [];
        }

        const group = result[letter];

        if (group !== undefined) {
            group.push(word);
        }
    }

    return result;
}

// ============================================================================
// RECORD WITH UNION KEYS: now the keys can only be specific values,
// and TypeScript forces you to include ALL of them.
// ============================================================================
type Day = "mon" | "tue" | "wed";
const hoursWorked: Record<Day, number> = { mon: 8, tue: 10, wed: 6 };
// Try it: remove `wed: 6` above and run `npx tsc --noEmit`. What happens? Then put it back.

// R7: Return the total hours.  totalHours(hoursWorked) -> 24
function totalHours(hours: Record<Day, number>): number {
    return Object.values(hours)
        .reduce((prev, current) => prev + current, 0);
}

// R8 (boss level): Merge two stock Records by adding counts together.
// mergeStock({ pen: 2, bag: 1 }, { pen: 3, cup: 5 }) -> { pen: 5, bag: 1, cup: 5 }
// HINT: copy the first one, then loop over the second with Object.entries
//   const result: Record<string, number> = { ...a };  // `...` copies all keys
function mergeStock(
    a: Record<string, number>,
    b: Record<string, number>
): Record<string, number> {
    const result: Record<string, number> = { ...a };

    for (const [item, amount] of Object.entries(b)) {
        result[item] = (result[item] ?? 0) + amount;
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

check("R1 lookup ama", lookup(phoneBook, "ama"), "024-111");
check("R1 lookup missing", lookup(phoneBook, "zed"), "Not found");
const book: Record<string, string> = { ama: "024-111" };
check("R2 add new", addContact(book, "cara", "020-333"), true);
check("R2 add existing", addContact(book, "ama", "999"), false);
check("R2 not overwritten", book["ama"], "024-111");
check("R3 remove existing", removeContact(book, "cara"), true);
check("R3 remove missing", removeContact(book, "cara"), false);
check("R3 book after", book, { ama: "024-111" });
check("R4 priceLines", priceLines({ pen: 2, bag: 40 }), ["pen: $2.00", "bag: $40.00"]);
check("R5 toScoreBook", toScoreBook([{ name: "ama", score: 70 }, { name: "ben", score: 40 }]), { ama: 70, ben: 40 });
check("R6 groupByLetter", groupByLetter(["apple", "ant", "bob"]), { a: ["apple", "ant"], b: ["bob"] });
check("R6 groupByLetter empty", groupByLetter([]), {});
check("R7 totalHours", totalHours(hoursWorked), 24);
const original = { pen: 2, bag: 1 };
check("R8 mergeStock", mergeStock(original, { pen: 3, cup: 5 }), { pen: 5, bag: 1, cup: 5 });
check("R8 first Record unchanged", original, { pen: 2, bag: 1 });

console.log(`\nScore: ${passed}/${totalTests}`);
