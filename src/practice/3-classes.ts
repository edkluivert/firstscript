// PRACTICE 3: CLASSES
//
// Run it:   node src/practice/3-classes.ts
// Check it: npx tsc --noEmit

// ============================================================================
// LESSON: type vs class
//
//   type   = describes the SHAPE of data. It disappears when the code runs.
//   class  = a blueprint that MAKES objects, with data AND functions (methods).
//
//   class Dog {
//       name: string;              // a field (data)
//       private tricks: string[];  // private: only code INSIDE the class can use it
//       readonly id: number;       // readonly: can be set once, never changed
//
//       constructor(name: string, id: number) {   // runs when you do `new Dog(...)`
//           this.name = name;                     // `this` = the object being built
//           this.id = id;
//           this.tricks = [];
//       }
//
//       learn(trick: string): void {   // a method
//           this.tricks.push(trick);
//       }
//
//       trickCount(): number {
//           return this.tricks.length;
//       }
//   }
//
//   const rex = new Dog("Rex", 1);
//   rex.learn("sit");
//   rex.trickCount();   // 1
//   rex.tricks;         // ❌ error: tricks is private
//   rex.id = 5;         // ❌ error: id is readonly
//
// You saw classes in the Dart version of your cart. TS classes work almost the same.
//
// ⚠️ Write fields the long way, like above. The shortcut
//   `constructor(public name: string)` doesn't work when running .ts files
//   directly with `node`.
// ============================================================================

// C1: Fill in the methods of this Counter.
class Counter {
    count: number = 0;

    increment(): void {
      this.count++;
    }

    decrement(): void {
        if (this.count > 0) {
            this.count--;
        }
    }

    reset(): void {
        this.count = 0;
    }
}

// C2: A bank account. `balance` is private, so nobody can cheat by setting it directly.
// Every successful deposit/withdraw adds a line to `history`, e.g. "deposit 50" or "withdraw 20".
class BankAccount {
    readonly owner: string;
    private balance: number;
    history: string[];

    constructor(owner: string) {
        this.owner = owner;
        this.balance = 0;
        this.history = [];
    }

    // Add money. Reject amounts that are 0 or less (return false). Otherwise return true.
    deposit(amount: number): boolean {
        if (amount <= 0) {
            return false;
        }

        this.balance += amount;
        this.history.push(`deposit ${amount}`);
        return true;
    }

    // Take money out. Reject if amount <= 0 OR more than the balance (return false).
    withdraw(amount: number): boolean {
        if (amount <= 0 || amount > this.balance) {
            return false;
        }

        this.balance -= amount;
        this.history.push(`withdraw ${amount}`);
        return true;
    }

    getBalance(): number {
        return this.balance;
    }
}

// C3: A class that holds an ARRAY. Your book challenge, now as a class!
type Book = { title: string; author: string; year: number };

class Library {
    private books: Book[] = [];

    // Add a book.
    add(book: Book): void {
        this.books.push(book);
    }

    // How many books are there?
    count(): number {
        return this.books.length;
    }

    // Titles of all books by this author.
    titlesBy(author: string): string[] {
        return this.books
            .filter(f => f.author === author)
            .map(f => f.title);
    }

    // The oldest book, or undefined if the library is empty.
    oldest(): Book | undefined {
        if (this.books.length === 0) {
            return undefined;
        }

        return this.books.reduce((oldest, current) =>
            current.year < oldest.year ? current : oldest
        );
    }

    // Count books per author, as a Record.  { Tolkien: 2, Orwell: 1 }
    countByAuthor(): Record<string, number> {
        const result: Record<string, number> = {};

        for (const book of this.books) {
            result[book.author] = (result[book.author] ?? 0) + 1;
        }

        return result;
    }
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

console.log("--- Counter ---");
const c = new Counter();
c.increment(); c.increment(); c.increment();
check("C1 increment x3", c.count, 3);
c.decrement();
check("C1 decrement", c.count, 2);
c.reset();
check("C1 reset", c.count, 0);
c.decrement();
check("C1 never below 0", c.count, 0);

console.log("--- BankAccount ---");
const acc = new BankAccount("Ama");
check("C2 owner", acc.owner, "Ama");
check("C2 deposit 50", acc.deposit(50), true);
check("C2 deposit -5 rejected", acc.deposit(-5), false);
check("C2 withdraw 20", acc.withdraw(20), true);
check("C2 withdraw too much rejected", acc.withdraw(1000), false);
check("C2 balance", acc.getBalance(), 30);
check("C2 history", acc.history, ["deposit 50", "withdraw 20"]);

console.log("--- Library ---");
const lib = new Library();
check("C3 empty count", lib.count(), 0);
check("C3 empty oldest", lib.oldest(), undefined);
lib.add({ title: "The Hobbit", author: "Tolkien", year: 1937 });
lib.add({ title: "1984", author: "Orwell", year: 1949 });
lib.add({ title: "The Silmarillion", author: "Tolkien", year: 1977 });
check("C3 count", lib.count(), 3);
check("C3 titlesBy Tolkien", lib.titlesBy("Tolkien"), ["The Hobbit", "The Silmarillion"]);
check("C3 oldest", lib.oldest()?.title, "The Hobbit");
check("C3 countByAuthor", lib.countByAuthor(), { Tolkien: 2, Orwell: 1 });

console.log(`\nScore: ${passed}/${totalTests}`);
