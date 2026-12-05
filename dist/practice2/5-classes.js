"use strict";
// PRACTICE 2 · FILE 5: CLASSES (fields, private, readonly, methods, getters)
//
// Run it:   node src/practice2/5-classes.ts
// Check it: npx tsc --noEmit
//
// ============================================================================
// NEW IDEA: a getter. It's a method you read like a field (no brackets).
//
//   class Rect {
//       width: number = 2;
//       height: number = 3;
//       get area(): number {
//           return this.width * this.height;
//       }
//   }
//   const r = new Rect();
//   r.area;      // 6   <- no () !
//   r.width = 10;
//   r.area;      // 30  <- it's worked out again every time you read it
//
// Dart has the same thing: `int get area => width * height;`
//
// ⚠️ Like before, write fields the long way. No `constructor(public x)`.
// ============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
// ############################################################################
// PART A: PREDICT THE OUTPUT
// ############################################################################
// A1: each object has its OWN fields
class Counter {
    count = 0;
    inc() {
        this.count++;
    }
}
const c1 = new Counter();
const c2 = new Counter();
c1.inc();
c1.inc();
c2.inc();
const a1 = [c1.count, c2.count];
const A1_GUESS = "?";
// A2: getters are worked out again on every read
class Temp {
    celsius = 0;
    get fahrenheit() {
        return this.celsius * 9 / 5 + 32;
    }
}
const t = new Temp();
const before = t.fahrenheit;
t.celsius = 100;
const a2 = [before, t.fahrenheit];
const A2_GUESS = "?";
// A3: ⚠️ tricky! readonly stops you from REPLACING the array...
// but can you still push into it?
class Post {
    tags = [];
}
const post = new Post();
post.tags.push("ts");
post.tags.push("fun");
const a3 = post.tags.length;
const A3_GUESS = "?";
// A4: two variables, ONE object
const c3 = new Counter();
const c4 = c3;
c4.inc();
const a4 = c3.count;
const A4_GUESS = "?";
// ############################################################################
// PART B: FIX THE BUG (each class has exactly ONE bug)
// ############################################################################
// B1: withdraw() should work if there's ENOUGH money (taking out all of it is
// fine), and return true. If there isn't enough, change nothing and return false.
class BankAccount {
    balance = 0;
    deposit(amount) {
        this.balance += amount;
    }
    withdraw(amount) {
        if (amount >= this.balance)
            return false;
        this.balance -= amount;
        return true;
    }
}
// B2: A stack: last in, first out (like a pile of plates).
// push 1, push 2, pop -> 2
class Stack {
    items = [];
    push(n) {
        this.items.push(n);
    }
    pop() {
        return this.items.shift();
    }
    get size() {
        return this.items.length;
    }
}
// B3: has() should be true if the item is in the inventory.
class Inventory {
    items = [];
    add(item) {
        this.items.push(item);
    }
    has(item) {
        return this.items.indexOf(item) > 0;
    }
}
// B4: The `average` getter should be the average of all ratings (0 if none).
class Ratings {
    scores = [];
    rate(score) {
        this.scores.push(score);
    }
    get average() {
        if (this.scores.length === 0)
            return 0;
        const total = this.scores.reduce((t, s) => t + s, 0);
        return total / this.scores.length - 1;
    }
}
class TodoList {
    todos = [];
    add(title) {
        return 0; // TODO
    }
    complete(id) {
        return false; // TODO
    }
    remaining() {
        return []; // TODO
    }
    get doneCount() {
        return 0; // TODO
    }
}
// C2: A parking lot with a fixed number of spaces.
//   constructor(spaces)  -> how many cars fit (store it in a readonly field)
//   park(plate)    -> true if parked. False if the lot is full OR that plate is already parked.
//   leave(plate)   -> true if the car was there and has now left, otherwise false
//   get free       -> number of free spaces (a getter)
// Write the WHOLE class yourself this time, fields and constructor included.
class ParkingLot {
    // TODO: fields
    constructor(spaces) {
        // TODO
    }
    park(plate) {
        return false; // TODO
    }
    leave(plate) {
        return false; // TODO
    }
    get free() {
        return 0; // TODO
    }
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
check("A1 own fields", A1_GUESS, a1);
check("A2 getter", A2_GUESS, a2);
check("A3 readonly array", A3_GUESS, a3);
check("A4 same object", A4_GUESS, a4);
console.log("--- Part B: bug fixes ---");
const acc = new BankAccount();
acc.deposit(50);
check("B1 withdraw too much", acc.withdraw(80), false);
check("B1 balance unchanged", acc.balance, 50);
check("B1 withdraw everything", acc.withdraw(50), true);
check("B1 balance now 0", acc.balance, 0);
const stack = new Stack();
stack.push(1);
stack.push(2);
stack.push(3);
check("B2 pop gives last", stack.pop(), 3);
check("B2 pop again", stack.pop(), 2);
check("B2 size", stack.size, 1);
const inv = new Inventory();
inv.add("pen");
inv.add("cup");
check("B3 has first item", inv.has("pen"), true);
check("B3 has second item", inv.has("cup"), true);
check("B3 missing", inv.has("lamp"), false);
const ratings = new Ratings();
check("B4 no ratings", ratings.average, 0);
ratings.rate(4);
ratings.rate(5);
check("B4 average", ratings.average, 4.5);
console.log("--- Part C: complete it ---");
const todos = new TodoList();
check("C1 first id", todos.add("Buy rice"), 1);
check("C1 second id", todos.add("Learn TS"), 2);
todos.add("Call mum");
check("C1 complete 2", todos.complete(2), true);
check("C1 complete missing", todos.complete(99), false);
check("C1 remaining", todos.remaining(), ["Buy rice", "Call mum"]);
check("C1 doneCount", todos.doneCount, 1);
const lot = new ParkingLot(2);
check("C2 empty lot", lot.free, 2);
check("C2 park A", lot.park("GR-1"), true);
check("C2 same plate again", lot.park("GR-1"), false);
check("C2 park B", lot.park("AS-2"), true);
check("C2 full", lot.park("WR-3"), false);
check("C2 free when full", lot.free, 0);
check("C2 leave", lot.leave("GR-1"), true);
check("C2 leave again", lot.leave("GR-1"), false);
check("C2 free after leaving", lot.free, 1);
console.log(`\nScore: ${passed}/${totalTests}`);
//# sourceMappingURL=5-classes.js.map