// PRACTICE 2 · FILE 1: BASICS (functions, strings, if/else, loops, switch)
//
// Run it:   node src/practice2/1-basics.ts
// Check it: npx tsc --noEmit
//
// Every file in this folder has 3 parts:
//   PART A: PREDICT  -> read the code, write your guess. No running it first!
//   PART B: FIX      -> each function has ONE bug. Fix it with a small change.
//   PART C: COMPLETE -> replace the placeholder `return` with real code.
// Goal: every test at the bottom prints ✅

// ############################################################################
// PART A: PREDICT THE OUTPUT
// ############################################################################

// A1: % gives the remainder
const a1 = [7 % 3, 10 % 2, 3 % 5];
const A1_GUESS: unknown = "?";

// A2: adding numbers to a string
let a2 = "";
for (let i = 0; i < 3; i++) {
    a2 += i;
}
const A2_GUESS: unknown = "?";

// A3: the ternary operator  (condition ? ifTrue : ifFalse)
const temp = 18;
const a3 = temp > 25 ? "hot" : temp > 15 ? "warm" : "cold";
const A3_GUESS: unknown = "?";

// A4: ⚠️ tricky! `let` inside vs outside a block
let a4 = 1;
if (true) {
    let a4 = 50;
    a4++;
}
const A4_GUESS: unknown = "?";

// A5: string methods
const a5 = "  Hello World ".trim().toLowerCase().split(" ");
const A5_GUESS: unknown = "?";

// ############################################################################
// PART B: FIX THE BUG (each has exactly ONE bug)
// ############################################################################

// B1: 18 and older is an adult.  isAdult(18) -> true
function isAdult(age: number): boolean {
    return age > 18;
}

// B2: fullName("Ada", "Lovelace") -> "Ada Lovelace"
function fullName(first: string, last: string): string {
    return `${first}${last}`;
}

// B3: countdown(3) -> [3, 2, 1]
function countdown(n: number): number[] {
    const result: number[] = [];
    for (let i = n; i > 1; i--) {
        result.push(i);
    }
    return result;
}

// B4: "Sat" and "Sun" are "weekend", every other day is "weekday".
// (This is switch(value), the normal way to use switch. Something is missing...)
function dayType(day: string): string {
    let result = "";
    switch (day) {
        case "Sat":
        case "Sun":
            result = "weekend";
        default:
            result = "weekday";
    }
    return result;
}

// B5: Should return the price after a percent discount.
// discounted(200, 10) -> 180   (10% off 200)
function discounted(price: number, percent: number): number {
    return price - price * percent / 10;
}

// ############################################################################
// PART C: COMPLETE IT
// ############################################################################

// C1: Keep n between min and max.
// clamp(5, 0, 10) -> 5,  clamp(-3, 0, 10) -> 0,  clamp(99, 0, 10) -> 10
function clamp(n: number, min: number, max: number): number {
    return 0; // TODO
}

// C2: Count the vowels (a, e, i, o, u), upper or lower case.
// countVowels("Banana") -> 3,  countVowels("sky") -> 0
// HINT: loop with `for (const ch of word)`, and "aeiou".includes(...)
function countVowels(word: string): number {
    return 0; // TODO
}

// C3: FizzBuzz for ONE number:
//   divisible by 3 AND 5 -> "FizzBuzz",  by 3 -> "Fizz",  by 5 -> "Buzz",
//   otherwise the number as a string:  fizzBuzz(7) -> "7"
// HINT: the order of your if-checks matters!
function fizzBuzz(n: number): string {
    return ""; // TODO
}

// C4: Initials of a full name, in capitals.
// initials("ada lovelace") -> "AL",  initials("Kofi Annan Mensah") -> "KAM"
// HINT: .split(" ") gives you the words. word[0] is the first letter (it might
// be undefined, so remember ?? ""). Watch out for double spaces!
function initials(name: string): string {
    return ""; // TODO
}

// C5: Password strength. Return:
//   "weak"   if shorter than 8 characters
//   "strong" if 8+ characters AND it contains at least one digit (0-9)
//   "medium" otherwise
// passwordStrength("abc") -> "weak", passwordStrength("abcdefgh") -> "medium",
// passwordStrength("abcdefg1") -> "strong"
type Strength = "weak" | "medium" | "strong";
function passwordStrength(pw: string): Strength {
    return "weak"; // TODO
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
check("A1 remainder", A1_GUESS, a1);
check("A2 string + number", A2_GUESS, a2);
check("A3 ternary", A3_GUESS, a3);
check("A4 let in a block", A4_GUESS, a4);
check("A5 string methods", A5_GUESS, a5);

console.log("--- Part B: bug fixes ---");
check("B1 isAdult(18)", isAdult(18), true);
check("B1 isAdult(17)", isAdult(17), false);
check("B2 fullName", fullName("Ada", "Lovelace"), "Ada Lovelace");
check("B3 countdown(3)", countdown(3), [3, 2, 1]);
check("B3 countdown(0)", countdown(0), []);
check("B4 Sun", dayType("Sun"), "weekend");
check("B4 Mon", dayType("Mon"), "weekday");
check("B5 discounted(200, 10)", discounted(200, 10), 180);
check("B5 discounted(50, 50)", discounted(50, 50), 25);

console.log("--- Part C: complete it ---");
check("C1 clamp middle", clamp(5, 0, 10), 5);
check("C1 clamp low", clamp(-3, 0, 10), 0);
check("C1 clamp high", clamp(99, 0, 10), 10);
check("C2 Banana", countVowels("Banana"), 3);
check("C2 sky", countVowels("sky"), 0);
check("C2 AEIOU", countVowels("AEIOU"), 5);
check("C3 fizzBuzz 1..15", [1, 3, 5, 15, 30, 7].map(fizzBuzz), ["1", "Fizz", "Buzz", "FizzBuzz", "FizzBuzz", "7"]);
check("C4 ada lovelace", initials("ada lovelace"), "AL");
check("C4 three names", initials("Kofi Annan Mensah"), "KAM");
check("C4 double space", initials("Ama  Owusu"), "AO");
check("C5 weak", passwordStrength("abc"), "weak");
check("C5 medium", passwordStrength("abcdefgh"), "medium");
check("C5 strong", passwordStrength("abcdefg1"), "strong");
check("C5 7 chars with digit", passwordStrength("abc1234"), "weak");

console.log(`\nScore: ${passed}/${totalTests}`);
