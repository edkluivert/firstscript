// PRACTICE 2 · FILE 6: BOSS LEVEL: A LITTLE SHOP
//
// Run it:   node src/practice2/6-boss-shop.ts
// Check it: npx tsc --noEmit
//
// Everything from files 1-5 in one class. This is how real code looks: some
// methods are already written (and 3 of them have a bug 🐛), some you write
// yourself (TODO). Do them in the order of the numbers.
//
// Tip: read the WHOLE class once before you change anything.

type Product = { id: string; name: string; price: number };
type OrderStatus = "pending" | "paid" | "cancelled";
type Order = {
    id: number;
    items: Record<string, number>; // product id -> how many
    total: number;
    status: OrderStatus;
};
// placeOrder() either works, or tells you why it didn't:
type OrderResult = { ok: true; order: Order } | { ok: false; reason: string };

class Shop {
    private products: Record<string, Product> = {};
    private stock: Record<string, number> = {};
    private orders: Order[] = [];
    private nextOrderId: number = 1;

    // 1 🐛 Add a product with some stock. If the product is ALREADY in the
    //   shop, its stock should go UP by qty (more boxes arrived).
    addProduct(p: Product, qty: number): void {
        this.products[p.id] = p;
        this.stock[p.id] = qty;
    }

    // (already correct)
    stockOf(id: string): number {
        return this.stock[id] ?? 0;
    }

    // (already correct)
    findOrder(id: number): Order | undefined {
        return this.orders.find(o => o.id === id);
    }

    // 2 TODO: Place an order.  items = { productId: quantity }
    //   Check these in order, and return { ok: false, reason } for the first problem:
    //     - no items at all            -> "Empty order"
    //     - a product id we don't sell -> "Unknown product: <id>"
    //     - not enough in stock        -> "Not enough <product NAME>"
    //   If everything is fine:
    //     - take the items out of stock
    //     - work out the total (price x quantity for each product)
    //     - save a new "pending" order (ids start at 1) and return { ok: true, order }
    //   ⚠️ If ANY check fails, the stock must not change at all. So do ALL the
    //      checks first, and only change the stock after that.
    placeOrder(items: Record<string, number>): OrderResult {
        return { ok: false, reason: "TODO" };
    }

    // 3 🐛 Pay for an order. Only a "pending" order can be paid.
    //   Returns true if it worked.
    pay(orderId: number): boolean {
        const order = this.findOrder(orderId);
        if (order === undefined) return false;
        order.status = "paid";
        return true;
    }

    // 4 TODO: Cancel an order. Only a "pending" order can be cancelled.
    //   Put its items BACK in stock. Returns true if it worked.
    cancel(orderId: number): boolean {
        return false; // TODO
    }

    // 5 🐛 Revenue = the money from PAID orders only.
    get revenue(): number {
        return this.orders
            .filter(o => o.status !== "cancelled")
            .reduce((t, o) => t + o.total, 0);
    }

    // 6 TODO: The NAME of the product with the most units sold in PAID orders.
    //   undefined if nothing has been paid yet.
    //   HINT: count units per product id in a Record (like wordCount in file 3),
    //   then find the biggest (like mostCommon), then look up its name.
    bestSeller(): string | undefined {
        return undefined; // TODO
    }

    // 7 TODO: One line per order, like this:  "#1 paid GHS 12.50"
    //   (total with 2 decimal places)
    report(): string[] {
        return []; // TODO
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
// attempt() runs code that might crash, so one crash doesn't stop all the tests.
function attempt(fn: () => unknown): unknown {
    try {
        return fn();
    } catch (e) {
        return `💥 crashed: ${(e as Error).message}`;
    }
}

const shop = new Shop();
shop.addProduct({ id: "rice", name: "Rice 5kg", price: 80 }, 10);
shop.addProduct({ id: "oil", name: "Cooking Oil", price: 35.5 }, 3);
shop.addProduct({ id: "salt", name: "Salt", price: 2.25 }, 20);

console.log("--- 1. addProduct ---");
check("stock of rice", shop.stockOf("rice"), 10);
shop.addProduct({ id: "rice", name: "Rice 5kg", price: 80 }, 5);
check("more rice arrived", shop.stockOf("rice"), 15);
check("unknown stock", shop.stockOf("sugar"), 0);

console.log("--- 2. placeOrder ---");
check("empty order", shop.placeOrder({}), { ok: false, reason: "Empty order" });
check("unknown product", shop.placeOrder({ sugar: 1 }), { ok: false, reason: "Unknown product: sugar" });
check("not enough", shop.placeOrder({ salt: 2, oil: 5 }), { ok: false, reason: "Not enough Cooking Oil" });
check("failed order didn't touch stock", shop.stockOf("salt"), 20);
const r1 = shop.placeOrder({ rice: 2, salt: 4 });
check("good order", r1, { ok: true, order: { id: 1, items: { rice: 2, salt: 4 }, total: 169, status: "pending" } });
check("rice went down", shop.stockOf("rice"), 13);
check("salt went down", shop.stockOf("salt"), 16);
const r2 = shop.placeOrder({ oil: 1 });
check("second order id", r2.ok ? r2.order.id : r2.reason, 2);
const r3 = shop.placeOrder({ salt: 10 });
check("third order id", r3.ok ? r3.order.id : r3.reason, 3);

console.log("--- 3. pay ---");
check("pay order 1", shop.pay(1), true);
check("pay order 1 twice", shop.pay(1), false);
check("pay missing order", shop.pay(99), false);

console.log("--- 4. cancel ---");
check("cancel order 2", shop.cancel(2), true);
check("oil is back", shop.stockOf("oil"), 3);
check("cancel paid order", shop.cancel(1), false);
check("cancel twice", shop.cancel(2), false);
check("pay cancelled order", shop.pay(2), false);
check("cancel missing order", shop.cancel(99), false);

console.log("--- 5. revenue ---");
check("revenue (only order 1 is paid)", shop.revenue, 169);
shop.pay(3);
check("revenue after paying order 3", shop.revenue, 191.5);

console.log("--- 6. bestSeller ---");
check("bestSeller", shop.bestSeller(), "Salt");
check("bestSeller in a new shop", new Shop().bestSeller(), undefined);

console.log("--- 7. report ---");
check("report", shop.report(), ["#1 paid GHS 169.00", "#2 cancelled GHS 35.50", "#3 paid GHS 22.50"]);

console.log(`\nScore: ${passed}/${totalTests}`);
