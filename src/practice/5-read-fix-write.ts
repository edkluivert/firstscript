// PRACTICE 5: READ IT, FIX IT, WRITE IT
//
// Run it:   node src/practice/5-read-fix-write.ts
// Check it: npx tsc --noEmit
//
// Same topics as before (arrays, Records, unions, classes, casting),
// practiced 3 different ways.

// ############################################################################
// PART A: PREDICT THE OUTPUT
// Read each snippet and write what you think the result is in the GUESS
// variable. DON'T run the code or console.log it first. Think it through.
// The tests show which guesses were right. A wrong guess teaches you more.
// ############################################################################

// A1
const nums = [3, 8, 12, 5];
const a1 = nums.filter(n => n > 5).map(n => n * 2);
const A1_GUESS: unknown = [16,24];

// A2: careful with ?? vs ||
const shelf: Record<string, number> = { pen: 0 };
const a2 = [shelf["pen"] ?? 10, shelf["pen"] || 10, shelf["cup"] ?? 10];
const A2_GUESS: unknown = [0,10,10];

// A3: converting vs not converting
const a3 = ["12" + 3, Number("12") + 3];
const A3_GUESS: unknown = ["123",15];

// A4: what does the second add() return?
class Box {
    items: string[] = [];
    add(x: string): number {
        this.items.push(x);
        return this.items.length;
    }
}
const box = new Box();
box.add("a");
const a4 = box.add("b");
const A4_GUESS: unknown = 2;

// A5: find returns the FIRST match
const words = ["hi", "hello", "hey", "howdy"];
const a5 = words.find(w => w.length > 2);
const A5_GUESS: unknown = "hello";

// A6: ⚠️ tricky! Does `copy` make a new array?
const list = [1, 2, 3];
const copy = list;
copy.push(4);
const a6 = list.length;
const A6_GUESS: unknown = 4;

// A7: ⚠️ tricky! What does typeof say for each value?
const values: unknown[] = [1, "a", [1, 2], null];
const a7 = values.map(v => typeof v);
const A7_GUESS: unknown = ['number','string','object','object'];

// ############################################################################
// PART B: FIX THE BUG
// Each function has ONE bug. The code compiles fine, because TypeScript can't
// catch these. Find the bug and fix it with the smallest change you can.
// ############################################################################

// B1: Should return scores of 50 OR MORE.
function passing(scores: number[]): number[] {
    return scores.filter(s => s >= 50).map(
        r => r
    );
}

// B2: Should count each letter.  countLetters("aab") -> { a: 2, b: 1 }
// (Hint: what does `!` promise TypeScript, and is that promise true here?)
function countLetters(word: string): Record<string, number> {
    const result: Record<string, number> = {};
    for (const ch of word) {
        result[ch] = (result[ch] ?? 0) + 1;
    }
    return result;
}

// B3: Should return a NEW array without the item. The original must NOT change.
function without(items: string[], item: string): string[] {
    const result = [...items];
    const i = result.indexOf(item);

    if (i !== -1) {
        result.splice(i, 1);
    }

    return result;
}

// B4: warmer() should raise the temperature by 1.
class Thermostat {
    temp: number = 20;
    warmer(): void {
        this.temp++;
    }
}

// B5: Should add up prices typed in by a user.  totalInput(["5", "10"]) -> 15
function totalInput(inputs: string[]): number {
    return inputs.reduce((total, s) => total + Number(s), 0);
}

// B6: 80+ is "A", 60+ is "B", 50+ is "C", otherwise "F".
type Grade = "A" | "B" | "C" | "F";
function gradeFor(score: number): Grade {
    if (score >= 80) return "A";
    if (score >= 60) return "B";
    if (score >= 50) return "C";
    return "F";
}

// ############################################################################
// PART C: WRITE IT (no hints this time!)
// A gradebook. Each student can have MANY scores, so store them as a
// Record<string, number[]> (name -> list of scores).
// Reuse gradeFor from B6 once you've fixed it.
// ############################################################################

class Gradebook {
    private scores: Record<string, number[]> = {};

    // Add one score for a student. Creates the student if they're new.
    addScore(student: string, score: number): void {
        if (!(student in this.scores)) {
            this.scores[student] = [];
        }

        const studentScores = this.scores[student];

        if (studentScores !== undefined) {
            studentScores.push(score);
        }
    }

    // The student's average score, or undefined if the student doesn't exist.
    average(student: string): number | undefined {
        const studentScores = this.scores[student];

        if (studentScores === undefined) {
            return undefined;
        }

        const total = studentScores.reduce((sum, score) => sum + score, 0);

        return total / studentScores.length;
    }

    // The student's grade based on their average, or undefined if they don't exist.
    grade(student: string): Grade | undefined {
        const studentScores = this.scores[student];

        if (studentScores === undefined) {
            return undefined;
        }

        const total = studentScores.reduce((sum, score) => sum + score, 0);

        const average = total / studentScores.length;

        return gradeFor(average);
    }

    // Name of the student with the highest average, or undefined if there are none.
    topStudent(): string | undefined {
        const students = Object.keys(this.scores);

        if (students.length === 0) {
            return undefined;
        }

        let top = students[0]!;
        let highestAverage = this.average(top)!;

        for (const student of students) {
            const avg = this.average(student)!;

            if (avg > highestAverage) {
                highestAverage = avg;
                top = student;
            }
        }

        return top;
    }


    // One line per student: "Ama: 85.0 (A)". Average with 1 decimal place.
    report(): string[] {
        const students = Object.keys(this.scores);

        return students.map(student => {
            const avg = this.average(student)!;
            const grade = this.grade(student)!;

            return `${student}: ${avg.toFixed(1)} (${grade})`;
        });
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

console.log("--- Part A: your guesses ---");
check("A1 filter + map", A1_GUESS, a1);
check("A2 ?? vs ||", A2_GUESS, a2);
check("A3 converting", A3_GUESS, a3);
check("A4 class method", A4_GUESS, a4);
check("A5 find", A5_GUESS, a5);
check("A6 copy?", A6_GUESS, a6);
check("A7 typeof", A7_GUESS, a7);

console.log("--- Part B: bug fixes ---");
check("B1 passing", passing([49, 50, 51]), [50, 51]);
check("B2 countLetters", countLetters("aab"), { a: 2, b: 1 });
const original = ["x", "y", "z"];
check("B3 without result", without(original, "y"), ["x", "z"]);
check("B3 original unchanged", original, ["x", "y", "z"]);
const t = new Thermostat();
t.warmer(); t.warmer();
check("B4 warmer x2", t.temp, 22);
check("B5 totalInput", totalInput(["5", "10"]), 15);
check("B6 gradeFor 85", gradeFor(85), "A");
check("B6 gradeFor 65", gradeFor(65), "B");
check("B6 gradeFor 55", gradeFor(55), "C");
check("B6 gradeFor 10", gradeFor(10), "F");

console.log("--- Part C: Gradebook ---");
const gb = new Gradebook();
check("C empty topStudent", gb.topStudent(), undefined);
check("C empty report", gb.report(), []);
gb.addScore("Ama", 90);
gb.addScore("Ama", 80);
gb.addScore("Ben", 55);
gb.addScore("Ben", 60);
check("C average Ama", gb.average("Ama"), 85);
check("C average Ben", gb.average("Ben"), 57.5);
check("C average missing", gb.average("Zed"), undefined);
check("C grade Ama", gb.grade("Ama"), "A");
check("C grade Ben", gb.grade("Ben"), "C");
check("C grade missing", gb.grade("Zed"), undefined);
check("C topStudent", gb.topStudent(), "Ama");
check("C report", gb.report(), ["Ama: 85.0 (A)", "Ben: 57.5 (C)"]);

console.log(`\nScore: ${passed}/${totalTests}`);
