"use strict";
// PRACTICE 1: TYPE ALIASES & UNIONS
//
// Run it:   node src/practice/1-types-unions.ts
// Check it: npx tsc --noEmit
Object.defineProperty(exports, "__esModule", { value: true });
function priceOf(size) {
    switch (true) {
        case size === 'L':
            return 9;
        case size === 'M':
            return 7;
        case size === 'S':
            return 5;
        default:
            return size;
    }
}
// T2: Return the total price for a whole order of sizes.
// orderTotal(["S", "L", "L"]) -> 23
// HINT: reuse priceOf! map + reduce, or a loop
function orderTotal(sizes) {
    return sizes.reduce((total, size) => total + priceOf(size), 0);
}
function formatId(id) {
    return typeof id === 'number' ? `ID-${id}` : `ID-${id.toUpperCase()}`;
}
const shapes = [
    { kind: "square", side: 3 },
    { kind: "rect", width: 2, height: 5 },
    { kind: "circle", radius: 1 },
    { kind: "square", side: 1 },
];
// T4: Return the area of one shape.
//  circle -> 3.14 * radius * radius  (use 3.14, not Math.PI, so tests match)
//  square -> side * side
//  rect   -> width * height
// HINT: a switch on shape.kind, like your applyDiscount
function area(shape) {
    switch (true) {
        case shape.kind === "circle":
            return 3.14 * shape.radius * shape.radius;
        case shape.kind === 'rect':
            return shape.width * shape.height;
        case shape.kind === 'square':
            return shape.side * shape.side;
        default:
            return shape;
    }
}
// T5: Return the total area of all shapes.  totalArea(shapes) -> 23.14
function totalArea(list) {
    return list.reduce((total, current) => total + area(current), 0);
}
// T6: Return only the squares.  onlySquares(shapes).length -> 2
// Notice the return type is Square[], not Shape[].
// HINT: filter... then TypeScript may complain! If it does, try this form:
//   list.filter((s): s is Square => s.kind === "square")
//   (`s is Square` tells TS "if this returns true, s is a Square")
function onlySquares(list) {
    return list.filter((s) => s.kind === "square");
}
// Divide a by b. If b is 0, return a failure with error "Cannot divide by zero".
// Otherwise return a success with the value.
function safeDivide(a, b) {
    if (b === 0) {
        return {
            ok: false,
            error: "Cannot divide by zero"
        };
    }
    return {
        ok: true,
        value: a / b
    };
}
// Turn a Result into text:  success -> "Answer: 5"   failure -> "Error: Cannot divide by zero"
function describe(result) {
    if (result.ok) {
        return `Answer: ${result.value}`;
    }
    return `Error: ${result.error}`;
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
check("T1 priceOf S", priceOf("S"), 5);
check("T1 priceOf L", priceOf("L"), 9);
check("T2 orderTotal", orderTotal(["S", "L", "L"]), 23);
check("T2 orderTotal empty", orderTotal([]), 0);
check("T3 formatId number", formatId(7), "ID-7");
check("T3 formatId string", formatId("ab9"), "ID-AB9");
check("T4 area square", area({ kind: "square", side: 3 }), 9);
check("T4 area rect", area({ kind: "rect", width: 2, height: 5 }), 10);
check("T4 area circle", area({ kind: "circle", radius: 2 }), 12.56);
check("T5 totalArea", Number(totalArea(shapes).toFixed(2)), 23.14);
check("T6 onlySquares", onlySquares(shapes).map(s => s.side), [3, 1]);
check("T7 safeDivide ok", safeDivide(10, 2), { ok: true, value: 5 });
check("T7 safeDivide zero", safeDivide(1, 0), { ok: false, error: "Cannot divide by zero" });
check("T7 describe ok", describe(safeDivide(10, 2)), "Answer: 5");
check("T7 describe error", describe(safeDivide(1, 0)), "Error: Cannot divide by zero");
console.log(`\nScore: ${passed}/${totalTests}`);
//# sourceMappingURL=1-types-unions.js.map