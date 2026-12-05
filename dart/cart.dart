// Your cart.ts translated to Dart, keeping the same logic and the same tests.
// Run it: dart run dart/cart.dart
//
// Compare side by side with src/cart.ts. Comments marked "TS:" show the
// TypeScript version of a line.

// TS: type Product = { id: number; name: string; price: number; };
// Dart uses a class instead of a type alias for object shapes.
class Product {
  final int id; // TS has one `number` type; Dart has int and double
  final String name;
  final double price;

  // A constructor. `required` means you must pass it by name.
  const Product({required this.id, required this.name, required this.price});
}

class CartItem {
  final Product product;
  int quantity; // not final: we change it when adding the same product again

  CartItem({required this.product, required this.quantity});
}

// TS: type Discount = "none" | "student" | "black-friday";
// Dart has no string-literal unions; an enum does the same job.
enum Discount { none, student, blackFriday }

// TS: let products: Product[] = [...]
// (here it's `final`, the Dart version of TS `const`)
final List<Product> products = [
  const Product(id: 1, name: "SmartPhone", price: 200),
  const Product(id: 20, name: "Bread", price: 50),
  const Product(id: 5, name: "Egg", price: 20),
  const Product(id: 9, name: "Carrots", price: 30),
];

// TS: let cartList: CartItem[] = [];
List<CartItem> cartList = [];

void addToCart(int id, int quantity) {
  if (quantity <= 0) {
    print("Quantity must be greater than zero");
    return;
  }

  // TS: products.find(e => e.id === id)
  // `Product?` means "a Product OR null", like TS `Product | undefined`
  final Product? product = products.where((e) => e.id == id).firstOrNull;

  if (product == null) {
    print("Product $id not found"); // TS: `Product ${id} not found`
    return;
  }

  final existing = cartList.where((f) => f.product.id == id).firstOrNull;

  if (existing != null) {
    existing.quantity += quantity;
  } else {
    cartList.add(CartItem(product: product, quantity: quantity)); // TS: push
  }
}

void removeFromCart(int id) {
  // TS: findIndex + splice
  final index = cartList.indexWhere((f) => f.product.id == id);

  if (index != -1) {
    cartList.removeAt(index);
  }
}

double cartTotal() {
  double total = 0;

  for (final e in cartList) { // TS: for (const e of cartList)
    total += e.quantity * e.product.price;
  }

  return total;
}

// TS took `number | string`. Dart has no unions, so this only takes a number,
// which is all we used anyway (see review point 4!).
String formatAmount(double value) {
  return "\$${value.toStringAsFixed(2)}"; // `$` must be escaped as `\$` in Dart strings
}

double applyDiscount(double total, Discount discount) {
  // A Dart 3 "switch expression". Like your TS switch, the compiler checks
  // that every enum value is handled, so no `default` is needed.
  return switch (discount) {
    Discount.none => total,
    Discount.student => total * 0.90,
    Discount.blackFriday => total > 20 ? total * 0.75 : total,
  };
}

// TS: function printReceipt(discount: Discount = "none")
// Dart puts default values inside [ ] (an optional parameter)
void printReceipt([Discount discount = Discount.none]) {
  if (cartList.isEmpty) {
    print("Cart is empty");
    return;
  }

  print("\n========== RECEIPT ==========");

  for (final e in cartList) {
    final subtotal = e.product.price * e.quantity;
    print("${e.product.name.padRight(12)} x${e.quantity} ${formatAmount(subtotal)}");
  }

  final total = cartTotal();
  final finalTotal = applyDiscount(total, discount);

  print("-----------------------------");
  print("SUBTOTAL:     ${formatAmount(total)}");

  if (finalTotal < total) {
    print("DISCOUNT:     -${formatAmount(total - finalTotal)}");
  }

  print("TOTAL:        ${formatAmount(finalTotal)}");
  print("=============================\n");
}

// Dart programs start in main(); TS just runs the file top to bottom.
void main() {
  print("TEST 1: Adding products");
  addToCart(1, 2);
  addToCart(20, 3);
  addToCart(5, 1);
  printReceipt();

  print("TEST 2: Adding an existing product");
  addToCart(20, 2);
  printReceipt();

  print("TEST 3: Invalid product");
  addToCart(999, 1);

  print("TEST 4: Invalid quantity");
  addToCart(1, -2);

  print("TEST 5: Removing a product");
  removeFromCart(5);
  printReceipt();

  print("TEST 6: Student discount");
  printReceipt(Discount.student);

  print("TEST 7: Black Friday discount");
  printReceipt(Discount.blackFriday);

  print("TEST 8: Black Friday under \$20");
  cartList = [];
  addToCart(5, 1);
  printReceipt(Discount.blackFriday);

  print("TEST 9: Empty cart");
  cartList = [];
  printReceipt();
}
