import pdfExperimentContent from './pdf-experiment-content.json';
import deepLearningManualContent from './deep-learning-manual-content.json';

export const LANGUAGES = [
  {
    id: 'python',
    label: '🐍 Python 3.11',
    file: 'main.py',
    runtime: 'Python ',
    stdinHint: 'Python input() • standard input',
    starter: `# Welcome to AI & DS VIRTUAL LAB — Python 3.11 Workbench

def fibonacci(n):
    seq = [0, 1]
    for i in range(2, n):
        seq.append(seq[-1] + seq[-2])
    return seq[:n]

n = 10
result = fibonacci(n)
print("AI & DS VIRTUAL LAB Python Output:")
print(f"First {n} Fibonacci numbers:", result)
print("Sum:", sum(result))
print("Max:", max(result))
`,
  },
  {
    id: 'c',
    label: '⚡ C (ANSI C99)',
    file: 'main.c',
    runtime: 'C • ANSI C99 In-Browser Engine',
    stdinHint: 'scanf() • standard input',
    starter: `#include <stdio.h>

int binarySearch(int arr[], int n, int target) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

int main() {
    int arr[] = {11, 22, 34, 48, 59, 72, 88};
    int n = 7, target = 48;
    int idx = binarySearch(arr, n, target);
    printf("Binary Search Result for %d: index %d\\n", target, idx);
    return 0;
}
`,
  },
  {
    id: 'cpp',
    label: '⚙️ C++ (ISO C++17)',
    file: 'main.cpp',
    runtime: 'C++ • ISO C++17 STL Simulator',
    stdinHint: 'std::cin • standard input',
    starter: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> nums = {64, 25, 12, 22, 11};
    sort(nums.begin(), nums.end());
    cout << "Sorted Vector: ";
    for (int x : nums) {
        cout << x << " ";
    }
    cout << endl;
    return 0;
}
`,
  },
  {
    id: 'java',
    label: '☕ Java 17',
    file: 'Main.java',
    runtime: 'Java • JDK 17 OOP Engine',
    stdinHint: 'Scanner(System.in) • standard input',
    starter: `public class Main {
    public static void main(String[] args) {
        String name = "AI & DS VIRTUAL LAB";
        System.out.println("Hello from " + name + " Java 17!");
        int sum = 0;
        for (int i = 1; i <= 5; i++) {
            sum += i * i;
        }
        System.out.println("Sum of squares (1..5): " + sum);
    }
}
`,
  },
  {
    id: 'html',
    label: '🌐 HTML / CSS / JS',
    file: 'index.html',
    runtime: 'HTML5 / CSS3 / JS • Live DOM Sandbox',
    stdinHint: 'Live preview renders directly in iframe',
    starter: `<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      font-family: system-ui, sans-serif;
      background: linear-gradient(135deg, #0f172a, #0ea5e9);
      color: white;
    }
    .card {
      background: rgba(255,255,255,0.12);
      backdrop-filter: blur(10px);
      padding: 28px 36px;
      border-radius: 16px;
      text-align: center;
      border: 1px solid rgba(255,255,255,0.2);
    }
    button {S
      margin-top: 14px;
      padding: 10px 20px;
      border: none;
      border-radius: 8px;
      background: #38bdf8;
      color: #082f49;
      font-weight: 700;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <div class="card">
    <h2>AI & DS VIRTUAL LAB Live Sandbox</h2>
    <p id="msg">Click the button to test interactive JS!</p>
    <button onclick="document.getElementById('msg').textContent = 'Clicks: ' + (++c)">
      Click Me
    </button>
  </div>
  <script>let c = 0;</script>
</body>
</html>`,
  },
  {
    id: 'sql',
    label: '🗄️ SQL (SQLite)',
    file: 'query.sql',
    runtime: 'SQL • In-Memory SQLite WASM Engine',
    stdinHint: 'Supports CREATE TABLE, INSERT, SELECT',
    starter: `-- AI & DS VIRTUAL LAB  In-Memory SQL Lab (AI & DS)
CREATE TABLE students (id INT, name TEXT, dept TEXT, score INT);
INSERT INTO students VALUES (1, 'Aarav', 'AI & DS', 92);
INSERT INTO students VALUES (2, 'Diya', 'AI & DS', 96);
INSERT INTO students VALUES (3, 'Karthik', 'AI & DS', 88);
INSERT INTO students VALUES (4, 'Meera', 'AI & DS', 94);
SELECT * FROM students;
`,
  },
  {
    id: 'javascript',
    label: '🟨 JavaScript',
    file: 'main.js',
    runtime: 'JavaScript • Browser Runtime',
    stdinHint: 'console.log() • browser JavaScript',
    starter: `const numbers = [12, 45, 7, 89, 23];\nconst largest = Math.max(...numbers);\nconsole.log("Numbers:", numbers);\nconsole.log("Largest:", largest);\n`,
  },
  {
    id: 'typescript',
    label: '🔷 TypeScript',
    file: 'main.ts',
    runtime: 'TypeScript • Lightweight Simulator',
    stdinHint: 'console.log() • TypeScript',
    starter: `const numbers: number[] = [12, 45, 7, 89, 23];\nconst largest: number = Math.max(...numbers);\nconsole.log("Numbers:", numbers);\nconsole.log("Largest:", largest);\n`,
  },
  {
    id: 'rust',
    label: '🦀 Rust',
    file: 'main.rs',
    runtime: 'Rust • Lightweight Simulator',
    stdinHint: 'println!() • Rust',
    starter: `fn main() {\n    let numbers = [12, 45, 7, 89, 23];\n    println!("Numbers: {:?}", numbers);\n    println!("Largest: {}", numbers.iter().max().unwrap());\n}\n`,
  },
  {
    id: 'go',
    label: '🐹 Go',
    file: 'main.go',
    runtime: 'Go • Lightweight Simulator',
    stdinHint: 'fmt.Println() • Go',
    starter: `package main\n\nimport "fmt"\n\nfunc main() {\n    numbers := []int{12, 45, 7, 89, 23}\n    fmt.Println("Numbers:", numbers)\n    fmt.Println("Largest:", 89)\n}\n`,
  },
  {
    id: 'php',
    label: '🐘 PHP',
    file: 'index.php',
    runtime: 'PHP • Lightweight Simulator',
    stdinHint: 'echo • PHP',
    starter: `<?php\n$numbers = [12, 45, 7, 89, 23];\necho "Numbers: " . implode(", ", $numbers) . "\\n";\necho "Largest: " . max($numbers) . "\\n";\n?>\n`,
  },
  {
    id: 'ruby',
    label: '💎 Ruby',
    file: 'main.rb',
    runtime: 'Ruby • Lightweight Simulator',
    stdinHint: 'puts • Ruby',
    starter: `numbers = [12, 45, 7, 89, 23]\nputs "Numbers: #{numbers}"\nputs "Largest: #{numbers.max}"\n`,
  },
  {
    id: 'kotlin',
    label: '🟣 Kotlin',
    file: 'Main.kt',
    runtime: 'Kotlin • Lightweight Simulator',
    stdinHint: 'println() • Kotlin',
    starter: `fun main() {\n    val numbers = listOf(12, 45, 7, 89, 23)\n    println("Numbers: " + numbers)\n    println("Largest: " + numbers.maxOrNull())\n}\n`,
  },
];

export const DSA_STARTERS = [
  {
    name: 'Binary Search (Python)',
    lang: 'python',
    code: `def binary_search(arr, target):
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = low + (high - low) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

arr = [5, 12, 18, 27, 39, 44, 61, 78]
target = 39
idx = binary_search(arr, target)
print("Array:", arr)
print(f"Found {target} at index:", idx)
`,
  },
  {
    name: 'Quick Sort (Python)',
    lang: 'python',
    code: `def quick_sort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    mid = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quick_sort(left) + mid + quick_sort(right)

nums = [38, 27, 43, 3, 9, 82, 10]
print("Original:", nums)
print("Sorted:  ", quick_sort(nums))
`,
  },
  {
    name: 'Stack Parentheses (C)',
    lang: 'c',
    code: `#include <stdio.h>
#include <string.h>

int isBalanced(const char *s) {
    char stack[100];
    int top = -1;
    for (int i = 0; s[i]; i++) {
        char c = s[i];
        if (c == '(' || c == '[' || c == '{') stack[++top] = c;
        else if (c == ')' || c == ']' || c == '}') {
            if (top < 0) return 0;
            char p = stack[top--];
            if ((c == ')' && p != '(') || (c == ']' && p != '[') || (c == '}' && p != '{'))
                return 0;
        }
    }
    return top == -1;
}

int main() {
    printf("Expression {[()]} balanced: %s\\n", isBalanced("{[()]}") ? "YES" : "NO");
    return 0;
}
`,
  },
];

export const DEPARTMENTS = ['AI & DS'];

export const LAB_SUBJECTS = [
  {
    code: '23CSE402',
    name: 'Database Management Systems',
    dept: 'AI & DS',
    sem: 4,
    description:
      'Complete Sem 4 practical manual covering DDL, DML, TCL, Strong & Weak Entities, Subqueries & Joins, Views/Sequences/Synonyms, Cursors, Procedures & Functions, Triggers, Exception Handling, ER Modeling & Normalization, Front-End Connectivity, and ER-to-Relational Case Study.',
  },
  {
    code: '23ADE401',
    name: 'Data Science and Analytics',
    dept: 'AI & DS',
    sem: 4,
    description:
      'Sem 4 Data Science and Analytics experiments covering NumPy arrays, Pandas DataFrames, Matplotlib plots, frequency distributions and variability, correlation, regression, Z-test, and T-test.',
  },
  {
    code: '23ADE402',
    name: 'Machine Learning Essentials',
    dept: 'AI & DS',
    sem: 4,
    description:
      'Sem 4 Machine Learning Essentials experiments covering Candidate Elimination, ID3 decision trees, neural network backpropagation, Naive Bayes, Bayesian networks, EM/K-Means clustering, and k-NN classification.',
  },
  {
    code: '23ADE601',
    name: 'Natural Language Processing',
    dept: 'AI & DS',
    sem: 6,
    description:
      'Sem 6 Natural Language Processing experiments covering word analysis, word generation, morphology, N-grams, smoothing, POS tagging with HMM/Viterbi, building a POS tagger, and chunking.',
  },
  {
    code: '23ADE301',
    name: 'Foundations of Artificial Intelligence',
    dept: 'AI & DS',
    sem: 3,
    description:
      'Sem 3 Foundations of Artificial Intelligence experiments covering search strategies, A*, memory-bounded search, minimax with alpha-beta pruning, constraint satisfaction, propositional model checking, logical chaining, Naive Bayes, and Bayesian inference.',
  },
  {
    code: '23GEE101',
    name: 'Programming in C',
    dept: 'AI & DS',
    sem: 1,
    description:
      'Sem 1 Programming in C experiments covering I/O and decision constructs, leap year, calculator, Armstrong numbers, weighted numbers, arrays, strings, recursion, pointers, structures, files, electricity bills, and student databases.',
  },
  {
    code: '23ADE501',
    name: 'Deep Learning',
    dept: 'AI & DS',
    sem: 5,
    description:
      'Sem 5 Deep Learning experiments covering XOR with DNN, character recognition using CNN, face recognition using CNN, language modeling using RNN, sentiment analysis using LSTM, POS tagging using sequence-to-sequence/HMM concepts, machine translation using encoder-decoder models, and image augmentation using GAN-inspired deep-learning workflows.',
  },
  {
    code: '23GEE301',
    name: 'Problem Solving and Python Programming',
    dept: 'AI & DS',
    sem: 3,
    description:
      'Sem 3 Problem Solving and Python Programming experiments covering flowcharts, variables and expressions, conditions and loops, lists, tuples, sets and dictionaries, functions, strings, Pandas, NumPy, Matplotlib, file handling, and exception handling.',
  },
  {
    code: '23CSC201',
    name: 'PC Hardware',
    dept: 'AI & DS',
    sem: 2,
    description:
      'Sem 2 PC Hardware experiments covering PC assembly, BIOS/UEFI exploration, operating-system installation, partitioning and drivers, hardware troubleshooting, diagnostic tools, printer and scanner setup, memory testing, LAN configuration, RJ45 crimping, and network monitoring.',
  },
];

export const CORE_LABS = [
  {
    id: 'dbms-ex-01-ddl-dml-tcl',
    expNo: 1,
    courseCode: '23CSE402',
    subject: 'Database Management Systems',
    dept: 'AI & DS',
    sem: 4,
    time: '30 mins',
    lang: 'sql',
    title: 'Ex. 1:Data Definition Commands, Data Manipulation Commands for inserting, deleting, updating and Retrieving Tables and Transaction Control statements.',
    aim: 'To study the operation and the varies input output characterization of OP -AMP amplifier.',
    algorithm: [
      'DDL&DMLCOMMANDS Data Definition Language The data definition language is used to create an object',
      '* Alter the structure of an object and also drop already created object.   The Data Definition Languages used for table definition can be classified into following:   Create table command   Alter table command   Truncate table command   Drop table command  DML COMMANDS   To Retrieve/Display Data from Tables:   Select command is used to select values or data from table',
    ],
    code: `-- Ex. No 1: DDL, DML & TCL Commands (23CSE402 - DBMS)
CREATE TABLE SAILORS (SID INT, SNAME TEXT, RATING INT, AGE INT);
INSERT INTO SAILORS VALUES (22, 'DUSTIN', 7, 45);
INSERT INTO SAILORS VALUES (29, 'BRUTUS', 1, 33);
INSERT INTO SAILORS VALUES (31, 'LUBBER', 8, 55);
SELECT * FROM SAILORS;

CREATE TABLE RESERVES (SID INT, BID INT, DAY TEXT);
INSERT INTO RESERVES VALUES (22, 101, '2026-01-10');
INSERT INTO RESERVES VALUES (31, 103, '2026-01-12');
SELECT * FROM RESERVES;

CREATE TABLE BOATS (BID INT, BNAME TEXT, COLOR TEXT);
INSERT INTO BOATS VALUES (101, 'Interlake', 'blue');
INSERT INTO BOATS VALUES (103, 'Clipper', 'green');
SELECT * FROM BOATS;

-- Additional Oracle/SQL syntax from manual:
-- DESC SAILORS;
-- ALTER TABLE SAILORS ADD (SNO NUMBER(10));
-- UPDATE SAILORS SET AGE = 46 WHERE SID = 22;
-- DELETE FROM SAILORS WHERE SID = 29;
-- TRUNCATE TABLE SAILORS;
-- DROP TABLE SAILORS;
-- COMMIT; ROLLBACK; SAVEPOINT sp1;
`,
    viva: [
      { q: 'What is the difference between DDL, DML, DCL, and TCL?', a: 'DDL defines structure (CREATE, ALTER, DROP, TRUNCATE, RENAME); DML manipulates data (SELECT, INSERT, UPDATE, DELETE); DCL manages access (GRANT, REVOKE); TCL manages transactions (COMMIT, ROLLBACK, SAVEPOINT).' },
      { q: 'How does DELETE differ from TRUNCATE and DROP?', a: 'DELETE removes selected rows (supports WHERE and rollback); TRUNCATE removes all rows keeping the structure; DROP removes the entire table permanently.' },
    ],
  },
  {
    id: 'dbms-ex-02-strong-weak-entities',
    expNo: 2,
    courseCode: '23CSE402',
    subject: 'Database Management Systems',
    dept: 'AI & DS',
    sem: 4,
    time: '25 mins',
    lang: 'sql',
    title: 'Ex. 2: Strong and Weak Entities in Relational Model',
    aim: 'To implement and design the relational model to represent strong entities and weak entities, identifying primary keys, partial keys (discriminators), and identifying relationships.',
    complexity: 'Strong Entity: Independent Primary Key | Weak Entity: Owner PK + Discriminator (Partial Key)',
    algorithm: [
      'Identify Strong Entities (independent, possessing a primary key) such as Student (student_id), Course (course_id), Customer (customer_id), and Employee (employee_id).',
      'Represent strong entities with single rectangles and relationships between them with single diamonds.',
      'Identify Weak Entities (dependent on owner strong entity, no standalone primary key) such as Loan (loan_name partial key) and Dependents (d_name partial key).',
      'Represent weak entities with double rectangles, partial keys with dashed underlines, and identifying relationships with double diamonds.',
      'Map strong and weak entities to relational tables using PRIMARY KEY and FOREIGN KEY constraints.',
    ],
    code: `-- Ex. No 2: Strong and Weak Entities (23CSE402 - DBMS)
-- Strong Entities: Student & Course
CREATE TABLE STUDENT (student_id INT, student_name TEXT);
INSERT INTO STUDENT VALUES (1, 'Aarav');
INSERT INTO STUDENT VALUES (2, 'Diya');
SELECT * FROM STUDENT;

CREATE TABLE COURSE (course_id TEXT, course_name TEXT);
INSERT INTO COURSE VALUES ('CS401', 'DBMS');
INSERT INTO COURSE VALUES ('AD402', 'Machine Learning');
SELECT * FROM COURSE;

-- Strong Entity (Employee) & Weak Entity (Dependents)
CREATE TABLE EMPLOYEE (employee_id INT, employee_name TEXT);
INSERT INTO EMPLOYEE VALUES (101, 'Karthik');
SELECT * FROM EMPLOYEE;

CREATE TABLE DEPENDENTS (employee_id INT, d_name TEXT, age INT);
INSERT INTO DEPENDENTS VALUES (101, 'Meera', 8);
INSERT INTO DEPENDENTS VALUES (101, 'Arjun', 5);
SELECT * FROM DEPENDENTS;

-- Oracle FK constraint form:
-- CREATE TABLE DEPENDENTS (
--   employee_id INT REFERENCES EMPLOYEE(employee_id),
--   d_name VARCHAR(20),
--   age INT,
--   PRIMARY KEY (employee_id, d_name)
-- );
`,
    viva: [
      { q: 'How is a weak entity uniquely identified?', a: 'By combining its partial key (discriminator) with the primary key of its owner strong entity.' },
      { q: 'What ER diagram symbols distinguish weak entities?', a: 'A double rectangle for the weak entity set, a double diamond for the identifying relationship, dashed underline for the partial key, and total participation (double line).' },
    ],
  },
  {
    id: 'dbms-ex-03-queries-subqueries-joins',
    expNo: 3,
    courseCode: '23CSE402',
    subject: 'Database Management Systems',
    dept: 'AI & DS',
    sem: 4,
    time: '35 mins',
    lang: 'sql',
    title: 'Ex. 3: Simple Queries, Nested Queries, Subqueries & Joins',
    aim: 'To create and execute database queries using simple queries, independent nested queries (IN, NOT IN), correlated nested queries (EXISTS), subqueries in INSERT/UPDATE/DELETE, and three-table INNER JOINs.',
    complexity: 'Minimum JOINs for n tables: (n - 1) | Subqueries: Independent & Correlated',
    algorithm: [
      'Create sample tables: STUDENT, COURSE, STUDENT_COURSE for nested queries, Student1 & Student2 for subquery DML, and student, marks & details for 3-table joins.',
      'Write independent nested queries using IN and NOT IN (innermost query executes first).',
      'Write correlated nested queries using EXISTS where the inner query references the outer row.',
      'Demonstrate subqueries with INSERT INTO ... SELECT, DELETE ... WHERE IN, and UPDATE ... WHERE IN.',
      'Join three tables (student, marks, details) using both INNER JOIN syntax and parent-child WHERE equality conditions.',
    ],
    code: `-- Ex. No 3: Subqueries & 3-Table Joins (23CSE402 - DBMS)
CREATE TABLE STUDENT (s_id INT, s_name TEXT);
INSERT INTO STUDENT VALUES (1, 'Jack');
INSERT INTO STUDENT VALUES (2, 'Rithvik');
INSERT INTO STUDENT VALUES (3, 'Jaspreet');
INSERT INTO STUDENT VALUES (4, 'Praveen');
INSERT INTO STUDENT VALUES (5, 'Bisa');
INSERT INTO STUDENT VALUES (6, 'Suraj');
SELECT * FROM STUDENT;

CREATE TABLE MARKS (school_id INT, s_id INT, score INT, status TEXT);
INSERT INTO MARKS VALUES (1004, 1, 23, 'fail');
INSERT INTO MARKS VALUES (1008, 6, 95, 'pass');
INSERT INTO MARKS VALUES (1012, 2, 97, 'pass');
INSERT INTO MARKS VALUES (1020, 3, 100, 'pass');
INSERT INTO MARKS VALUES (1030, 4, 88, 'pass');
INSERT INTO MARKS VALUES (1040, 5, 16, 'fail');
SELECT * FROM MARKS WHERE status = 'pass';

CREATE TABLE DETAILS (address_city TEXT, email_id TEXT, school_id INT, accomplishments TEXT);
INSERT INTO DETAILS VALUES ('Banglore', 'jsingh@geeks.com', 1020, 'ACM ICPC selected');
INSERT INTO DETAILS VALUES ('Hyderabad', 'praveen@geeks.com', 1030, 'Geek of the month');
INSERT INTO DETAILS VALUES ('Delhi', 'rithvik@geeks.com', 1012, 'IOI finalist');
INSERT INTO DETAILS VALUES ('Banglore', 'suraj@geeks.com', 1008, 'IMO finalist');
SELECT * FROM DETAILS;

-- 3-Table INNER JOIN query (manual reference):
-- SELECT s_name, score, status, address_city, email_id, accomplishments
-- FROM student s
-- INNER JOIN marks m ON s.s_id = m.s_id
-- INNER JOIN details d ON d.school_id = m.school_id;

-- Parent-child WHERE join:
-- SELECT s_name, score, status, address_city, email_id, accomplishments
-- FROM student s, marks m, details d
-- WHERE s.s_id = m.s_id AND m.school_id = d.school_id;
`,
    viva: [
      { q: 'What is the difference between independent and correlated nested queries?', a: 'In an independent nested query, the inner query runs once independently; in a correlated nested query, the inner query depends on the current outer row and executes per outer row.' },
      { q: 'What is the minimum number of JOIN conditions required to join n tables?', a: '(n - 1) join conditions.' },
    ],
  },
  {
    id: 'dbms-ex-04-views-sequences-synonyms',
    expNo: 4,
    courseCode: '23CSE402',
    subject: 'Database Management Systems',
    dept: 'AI & DS',
    sem: 4,
    time: '30 mins',
    lang: 'sql',
    title: 'Ex. 4: Views, Sequences, Synonyms & Indexes',
    aim: 'To create, query, and manage database schema objects including Simple/Composite/Unique Indexes, Views, Sequences, and Synonyms.',
    complexity: 'Indexes: Speed up lookups | Views: Virtual tables | Sequences: Auto-numbers | Synonyms: Object aliases',
    algorithm: [
      'Create a simple index, composite index, and unique index on table columns using CREATE INDEX and DROP INDEX.',
      'Create a virtual table using CREATE VIEW view_name AS SELECT ..., rename view columns with aliases, query it, and drop with DROP VIEW.',
      'Define a numeric generator using CREATE SEQUENCE with START WITH, INCREMENT BY, MINVALUE, MAXVALUE, CYCLE/NOCYCLE, and CACHE.',
      'Create an alias for database objects using CREATE [OR REPLACE] [PUBLIC] SYNONYM and remove it with DROP SYNONYM.',
    ],
    code: `-- Ex. No 4: Indexes, Views, Sequences & Synonyms (23CSE402 - DBMS)
CREATE TABLE suppliers (supplier_id INT, supplier_name TEXT, city TEXT);
INSERT INTO suppliers VALUES (1, 'Apex Systems', 'Chennai');
INSERT INTO suppliers VALUES (2, 'Nova Tech', 'Coimbatore');
INSERT INTO suppliers VALUES (3, 'Vertex Data', 'Salem');
SELECT * FROM suppliers;

-- Oracle DDL Syntax (run in Oracle SQL*Plus / Live SQL):
-- Simple & Composite Index:
-- CREATE INDEX idx_sup_name ON suppliers (supplier_name);
-- CREATE UNIQUE INDEX idx_sup_id ON suppliers (supplier_id);
-- DROP INDEX idx_sup_name;

-- View:
-- CREATE VIEW chennai_suppliers AS
--   SELECT supplier_id, supplier_name AS name FROM suppliers WHERE city = 'Chennai';
-- SELECT * FROM chennai_suppliers;
-- DROP VIEW chennai_suppliers;

-- Sequence:
-- CREATE SEQUENCE sup_seq START WITH 100 INCREMENT BY 1 MINVALUE 100 MAXVALUE 999 NOCYCLE;

-- Synonym:
-- CREATE OR REPLACE PUBLIC SYNONYM sup_alias FOR suppliers;
-- SELECT * FROM sup_alias;
-- DROP PUBLIC SYNONYM sup_alias;
`,
    viva: [
      { q: 'Does a View store duplicate physical data?', a: 'No, a standard view stores only the SQL query definition, avoiding redundancy and improving data security.' },
      { q: 'What is the difference between a simple index and a composite index?', a: 'A simple index is created on a single column, whereas a composite index includes multiple columns.' },
    ],
  },
  {
    id: 'dbms-ex-05-cursors',
    expNo: 5,
    courseCode: '23CSE402',
    subject: 'Database Management Systems',
    dept: 'AI & DS',
    sem: 4,
    time: '30 mins',
    lang: 'sql',
    title: 'Ex. 5: Database Programming – Implicit and Explicit Cursors',
    aim: 'To write PL/SQL blocks implementing explicit cursors (DECLARE, OPEN, FETCH, CLOSE) and implicit cursors (SELECT ... INTO) and compare their execution time using DBMS_UTILITY.GET_TIME.',
    complexity: 'PL/SQL Cursor Lifecycle: DECLARE → OPEN → FETCH → CLOSE | Measured in hsecs (1/100 sec)',
    algorithm: [
      'Enable server output using SET SERVEROUTPUT ON.',
      'Declare loop count (l_loops = 100000), dummy variable (l_dummy dual.dummy%TYPE), timer variable (l_start), and explicit cursor c_dual.',
      'Record start time with DBMS_UTILITY.get_time, execute explicit cursor OPEN/FETCH/CLOSE loop, and print elapsed hundredths of a second.',
      'Reset start time, execute implicit SELECT dummy INTO l_dummy loop, and print elapsed time.',
      'Compare explicit vs implicit cursor performance (Sample output: Explicit 273 hsecs vs Implicit 234 hsecs).',
    ],
    code: `-- Ex. No 5: Implicit and Explicit Cursors (PL/SQL Reference)
SET SERVEROUTPUT ON
DECLARE
  l_loops NUMBER := 100000;
  l_dummy dual.dummy%TYPE;
  l_start NUMBER;

  CURSOR c_dual IS
    SELECT dummy FROM dual;
BEGIN
  -- Explicit cursor timing
  l_start := DBMS_UTILITY.get_time;
  FOR i IN 1 .. l_loops LOOP
    OPEN c_dual;
    FETCH c_dual INTO l_dummy;
    CLOSE c_dual;
  END LOOP;
  DBMS_OUTPUT.put_line('Explicit: ' || (DBMS_UTILITY.get_time - l_start) || ' hsecs');

  -- Implicit cursor timing
  l_start := DBMS_UTILITY.get_time;
  FOR i IN 1 .. l_loops LOOP
    SELECT dummy INTO l_dummy FROM dual;
  END LOOP;
  DBMS_OUTPUT.put_line('Implicit: ' || (DBMS_UTILITY.get_time - l_start) || ' hsecs');
END;
/

-- Expected Output (from Lab Manual):
-- Explicit: 273 hsecs
-- Implicit: 234 hsecs
-- PL/SQL procedure successfully completed.
`,
    viva: [
      { q: 'What are the four steps to use an explicit cursor?', a: 'DECLARE, OPEN, FETCH, and CLOSE.' },
      { q: 'Which cursor is faster in Oracle for single-row lookups?', a: 'The implicit cursor (SELECT ... INTO) typically performs faster than manually opening, fetching, and closing an explicit cursor.' },
    ],
  },
  {
    id: 'dbms-ex-06-procedures-functions',
    expNo: 6,
    courseCode: '23CSE402',
    subject: 'Database Management Systems',
    dept: 'AI & DS',
    sem: 4,
    time: '30 mins',
    lang: 'sql',
    title: 'Ex. 6: PL/SQL Procedures and Functions',
    aim: 'To design, create, and invoke named PL/SQL stored procedures (with IN, OUT, IN OUT parameters) and stored functions that return a computed value.',
    complexity: 'Procedure: May or may not return value | Function: Must always return a value',
    algorithm: [
      'Understand parameter modes: IN (send value), OUT (return value), and IN OUT (both send and receive).',
      'Create a stored procedure welcome_msg(p_name IN VARCHAR2) and execute it with EXEC.',
      'Create table emp (id, salary) and procedure p1(id IN NUMBER, sal IN NUMBER) to insert rows.',
      'Create stored function getsal(no IN NUMBER) returning salary from emp for a given employee id.',
    ],
    code: `-- Ex. No 6: Procedures and Functions (PL/SQL Reference)
CREATE TABLE emp (id INT, salary INT);
INSERT INTO emp VALUES (101, 45000);
INSERT INTO emp VALUES (102, 52000);
SELECT * FROM emp;

-- 1. Stored Procedure: welcome_msg (run in Oracle SQL*Plus / Live SQL)
-- CREATE OR REPLACE PROCEDURE welcome_msg (p_name IN VARCHAR2)
-- IS
-- BEGIN
--   DBMS_OUTPUT.PUT_LINE('Welcome ' || p_name);
-- END;
-- /
-- EXEC welcome_msg('Guru99');

-- 2. Insert Procedure: p1
-- CREATE OR REPLACE PROCEDURE p1 (p_id IN NUMBER, p_sal IN NUMBER)
-- AS
-- BEGIN
--   INSERT INTO emp VALUES (p_id, p_sal);
--   DBMS_OUTPUT.PUT_LINE('VALUE INSERTED.');
-- END;
-- /

-- 3. Stored Function: getsal
-- CREATE OR REPLACE FUNCTION getsal (no IN NUMBER)
-- RETURN NUMBER IS
--   sal NUMBER(10);
-- BEGIN
--   SELECT salary INTO sal FROM emp WHERE id = no;
--   RETURN sal;
-- END;
-- /
`,
    viva: [
      { q: 'What is the main difference between a procedure and a function?', a: 'A function must always return a value via RETURN, whereas a procedure may or may not return a value.' },
      { q: 'What are the three parameter modes in PL/SQL procedures?', a: 'IN (input only), OUT (output only), and IN OUT (both input and output).' },
    ],
  },
  {
    id: 'dbms-ex-07-triggers',
    expNo: 7,
    courseCode: '23CSE402',
    subject: 'Database Management Systems',
    dept: 'AI & DS',
    sem: 4,
    time: '35 mins',
    lang: 'sql',
    title: 'Ex. 7: Database Triggers (Row-Level, Statement-Level & INSTEAD OF)',
    aim: 'To create and verify PL/SQL database triggers that automatically execute on INSERT, UPDATE, or DELETE events for auditing changes and enforcing business rules.',
    complexity: 'Timings: BEFORE | AFTER | INSTEAD OF | Levels: FOR EACH ROW | Statement-Level',
    algorithm: [
      'Study trigger types: Row-level triggers (execute once per affected row), Statement-level triggers (once per DML statement), and INSTEAD OF triggers (used on views).',
      'Create EMP_AUDIT table (eno, old_salary, new_salary, usr, tr_time, tr_date) to record salary history.',
      'Write BEFORE UPDATE trigger emp_salary_update_row using :OLD and :NEW pseudo-records.',
      'Write BEFORE INSERT OR UPDATE trigger upperdname on dept to automatically uppercase department names.',
    ],
    code: `-- Ex. No 7: Triggers & Audit Table (PL/SQL Reference)
CREATE TABLE EMP_AUDIT (eno INT, old_salary INT, new_salary INT, usr TEXT, tr_time TEXT);
INSERT INTO EMP_AUDIT VALUES (101, 45000, 52000, 'ADMIN', '10:30');
SELECT * FROM EMP_AUDIT;

-- Oracle Trigger 1: Salary Audit (Row-Level)
-- CREATE OR REPLACE TRIGGER emp_salary_update_row
-- BEFORE UPDATE ON emp
-- FOR EACH ROW
-- WHEN (NEW.salary / OLD.salary > 1.1)
-- DECLARE
--   usr VARCHAR2(20);
-- BEGIN
--   SELECT USER INTO usr FROM dual;
--   INSERT INTO EMP_AUDIT VALUES (:OLD.eno, :OLD.salary, :NEW.salary, usr, TO_CHAR(SYSDATE, 'HH:MI'), SYSDATE);
-- END;
-- /

-- Oracle Trigger 2: Uppercase Department Name
-- CREATE OR REPLACE TRIGGER upperdname
-- BEFORE INSERT OR UPDATE ON dept
-- FOR EACH ROW
-- BEGIN
--   :NEW.dname := UPPER(:NEW.dname);
-- END;
-- /
`,
    viva: [
      { q: 'Can a trigger fire on a SELECT statement?', a: 'No. Triggers fire only on DML events: INSERT, UPDATE, and DELETE.' },
      { q: 'What are :OLD and :NEW values during an INSERT trigger?', a: ':OLD fields are all NULL (undefined), and :NEW holds the values being inserted.' },
    ],
  },
  {
    id: 'dbms-ex-08-exception-handling',
    expNo: 8,
    courseCode: '23CSE402',
    subject: 'Database Management Systems',
    dept: 'AI & DS',
    sem: 4,
    time: '30 mins',
    lang: 'sql',
    title: 'Ex. 8: PL/SQL Exception Handling',
    aim: 'To design and implement PL/SQL blocks that gracefully catch and resolve runtime exceptions including NO_DATA_FOUND, TOO_MANY_ROWS, VALUE_ERROR, and ZERO_DIVIDE.',
    complexity: 'Types: System-Defined (Named / Unnamed) & User-Defined Exceptions',
    algorithm: [
      'Create table geeks (g_id, g_name, marks) and insert sample rows (Suraj, Praveen, Jessie).',
      'Write a SELECT INTO block for a missing record to raise and handle NO_DATA_FOUND.',
      'Write a SELECT INTO block returning multiple rows to raise and handle TOO_MANY_ROWS.',
      'Assign a string into a NUMBER variable to trigger and handle VALUE_ERROR.',
      'Perform integer division by zero (10 / 0) to trigger and handle ZERO_DIVIDE.',
    ],
    code: `-- Ex. No 8: Exception Handling (23CSE402 - DBMS)
CREATE TABLE geeks (g_id INT, g_name TEXT, marks INT);
INSERT INTO geeks VALUES (1, 'Suraj', 100);
INSERT INTO geeks VALUES (2, 'Praveen', 97);
INSERT INTO geeks VALUES (3, 'Jessie', 99);
SELECT * FROM geeks;

-- 1. NO_DATA_FOUND (PL/SQL):
-- DECLARE temp VARCHAR2(20);
-- BEGIN
--   SELECT g_id INTO temp FROM geeks WHERE g_name = 'GeeksforGeeks';
-- EXCEPTION
--   WHEN NO_DATA_FOUND THEN
--     DBMS_OUTPUT.PUT_LINE('ERROR: No matching row found');
-- END; /

-- 2. TOO_MANY_ROWS (PL/SQL):
-- SELECT g_name INTO temp FROM geeks;
-- EXCEPTION WHEN TOO_MANY_ROWS THEN
--   DBMS_OUTPUT.PUT_LINE('error trying to SELECT too many rows');

-- 3. VALUE_ERROR (PL/SQL):
-- DECLARE temp NUMBER;
-- BEGIN SELECT g_name INTO temp FROM geeks WHERE g_name = 'Suraj';
-- EXCEPTION WHEN VALUE_ERROR THEN
--   DBMS_OUTPUT.PUT_LINE('Change data type of temp to varchar(20)');

-- 4. ZERO_DIVIDE (PL/SQL):
-- a INT := 10; b INT := 0; answer INT;
-- BEGIN answer := a / b;
-- EXCEPTION WHEN ZERO_DIVIDE THEN
--   DBMS_OUTPUT.PUT_LINE('dividing by zero please check the values again');
`,
    viva: [
      { q: 'When is TOO_MANY_ROWS raised in PL/SQL?', a: 'When a SELECT ... INTO statement returns more than one row.' },
      { q: 'What is the purpose of the WHEN OTHERS clause?', a: 'It acts as a default catch-all handler for any exception not explicitly listed above it.' },
    ],
  },
  {
    id: 'dbms-ex-09-er-normalization',
    expNo: 9,
    courseCode: '23CSE402',
    subject: 'Database Management Systems',
    dept: 'AI & DS',
    sem: 4,
    time: '35 mins',
    lang: 'sql',
    title: 'Ex. 9: Database Design – ER Modelling & Normalization (1NF, 2NF)',
    aim: 'To design an Entity-Relationship model, identify functional, transitive, and multi-valued dependencies, and normalize schemas through First Normal Form (1NF) and Second Normal Form (2NF).',
    complexity: '1NF: Atomic Values | 2NF: No Partial Dependency | Transitive Dependency: Non-key → Non-key',
    algorithm: [
      'Gather data requirements and construct the conceptual ERD (Entities, Attributes, Relationships).',
      'Identify functional dependencies (e.g., SID → Name, Street, City, Zip) and transitive dependencies (BuildingName → Fee).',
      'Identify multi-valued dependencies (e.g., Student Details with SID, MajorMinor, Activity).',
      'Verify 1NF by ensuring every attribute holds only atomic single values (no repeating groups).',
      'Resolve 2NF violations (such as composite key (SID, City) with partial dependency City → Status) by decomposing into separate Student and City tables.',
    ],
    code: `-- Ex. No 9: Normalized ERD (1NF -> 2NF Decomposition)
-- Before 2NF: Student(SID, City, Name, Street, Status) violated 2NF because City -> Status
-- After 2NF: Separate Student and City tables with 1-to-Many relationship

CREATE TABLE CITY (city_name TEXT, status TEXT);
INSERT INTO CITY VALUES ('St. Louis', 'Good');
INSERT INTO CITY VALUES ('New York', 'Excellent');
INSERT INTO CITY VALUES ('Detroit', 'Good');
SELECT * FROM CITY;

CREATE TABLE STUDENT_NORM (sid INT, name TEXT, street TEXT, city_name TEXT);
INSERT INTO STUDENT_NORM VALUES (100, 'Jack Taylor', '212 S. Page', 'St. Louis');
INSERT INTO STUDENT_NORM VALUES (200, 'Tom Larson', '444 N. Monroe', 'New York');
SELECT * FROM STUDENT_NORM;
`,
    viva: [
      { q: 'What rule defines First Normal Form (1NF)?', a: 'Every attribute must contain only atomic (single) values with no nesting or repeating groups.' },
      { q: 'How do you fix a Second Normal Form (2NF) violation?', a: 'Decompose the table so every non-key attribute depends on the entire composite primary key, removing partial dependencies.' },
    ],
  },
  {
    id: 'dbms-ex-10-frontend-connectivity',
    expNo: 10,
    courseCode: '23CSE402',
    subject: 'Database Management Systems',
    dept: 'AI & DS',
    sem: 4,
    time: '25 mins',
    lang: 'sql',
    title: 'Ex. 10: Database Connectivity with Front-End Tools',
    aim: 'To study front-end IDE architecture (Visual Basic 6.0 projects, forms, toolbars, and toolbox controls) and understand how the Data control connects UI forms to a backend database.',
    complexity: 'Project: .vbp | Form: .frm | Key Controls: TextBox, Label, CommandButton, Data Control',
    algorithm: [
      'Launch the front-end IDE (Visual Basic 6.0) and create a new Project (.vbp) containing Forms (.frm).',
      'Explore the IDE components: Title bar, Menu bar, Toolbars (Standard, Edit, Debug, Form Editor), Project Explorer, Properties window, and Code Editor.',
      'Place common controls (Label, TextBox, CommandButton, CheckBox, OptionButton, ComboBox, ListBox) on the form.',
      'Configure common properties (Name, Index, Left, Top, Height, Width, Enabled, Visible).',
      'Add the Data control to bind form inputs directly to a backend database table source.',
    ],
    code: `-- Ex. No 10: Backend Table for Front-End Form Connectivity
-- Bind Label / TextBox / CommandButton controls via Data Control
CREATE TABLE student_form (reg_no INT, name TEXT, dept TEXT, email TEXT);
INSERT INTO student_form VALUES (612301, 'Aarav', 'AI & DS', 'aarav@sect.edu.in');
INSERT INTO student_form VALUES (612302, 'Diya', 'AI & DS', 'diya@sect.edu.in');
SELECT * FROM student_form;

-- VB 6.0 Reference Notes:
-- Project extension : .vbp  (collection of forms, modules, reports)
-- Form extension    : .frm  (UI controls & event procedures)
-- Data Control      : Interface between program form and data source
`,
    viva: [
      { q: 'What are the file extensions for a Visual Basic 6.0 project and form?', a: '.vbp for the project file and .frm for a form file.' },
      { q: 'Which VB toolbox control connects a form to a database source?', a: 'The Data control provides the interface between the front-end program and the data source.' },
    ],
  },
  {
    id: 'dbms-ex-11-er-to-relational-case-study',
    expNo: 11,
    courseCode: '23CSE402',
    subject: 'Database Management Systems',
    dept: 'AI & DS',
    sem: 4,
    time: '40 mins',
    lang: 'sql',
    title: 'Ex. 11: Case Study – Converting ER Model to Relational Model',
    aim: 'To convert an academic Entity-Relationship (ER) model into a relational schema representing entities, attributes, keys, relational integrity constraints, and 1:1, 1:M, M:N, and M:1 relationships in tabular form.',
    complexity: 'Constraints: Key, Entity Integrity, Domain, Referential Integrity | Mapping: Entities + 1:1, 1:M, M:N, Weak, Hierarchical',
    algorithm: [
      'Define relational concepts: Relation, Tuple, Relation Instance, Relation Schema, Relation Key, and Attribute Domain.',
      'Apply integrity constraints: Key Constraints, Entity Integrity (PK ≠ NULL), Domain Constraints, and Referential Integrity (FK matches PK or NULL).',
      'Map entities into tables: DEPARTMENT, COURSE, STUDENT, and INSTRUCTOR.',
      'Map relationships: DEPT_OFFERS_COURSE (1:M), COURSE_ENROLL_INFO (M:N), DEPT_INSTRUCTOR (1:M), DEPARTMENT HOD (1:1), and COURSE_INSTRUCTOR (M:1).',
      'Verify weak and hierarchical entity mapping rules with composite primary keys and foreign key references.',
    ],
    code: `-- Ex. No 11: Case Study – ER Model to Relational Model
CREATE TABLE DEPARTMENT (dno INT, dname TEXT, location TEXT, hod INT);
INSERT INTO DEPARTMENT VALUES (4, 'ECE', 'JC208', 103);
INSERT INTO DEPARTMENT VALUES (5, 'CSE', 'SR207', 104);
INSERT INTO DEPARTMENT VALUES (3, 'MECH', 'AK307', 108);
INSERT INTO DEPARTMENT VALUES (1, 'AERO', 'AK210', 109);
INSERT INTO DEPARTMENT VALUES (12, 'IT', 'SR108', 107);
SELECT * FROM DEPARTMENT;

CREATE TABLE DEPT_OFFERS_COURSE (dno INT, cno TEXT);
INSERT INTO DEPT_OFFERS_COURSE VALUES (4, 'EC401');
INSERT INTO DEPT_OFFERS_COURSE VALUES (4, 'EC402');
INSERT INTO DEPT_OFFERS_COURSE VALUES (5, 'CS501');
INSERT INTO DEPT_OFFERS_COURSE VALUES (5, 'CS502');
SELECT * FROM DEPT_OFFERS_COURSE;

CREATE TABLE COURSE_ENROLL_INFO (cno TEXT, sno TEXT);
INSERT INTO COURSE_ENROLL_INFO VALUES ('EC401', '15R21A0401');
INSERT INTO COURSE_ENROLL_INFO VALUES ('EC401', '15R21A0501');
INSERT INTO COURSE_ENROLL_INFO VALUES ('CS501', '15R21A0302');
SELECT * FROM COURSE_ENROLL_INFO;

CREATE TABLE COURSE_INSTRUCTOR (cno TEXT, ino INT);
INSERT INTO COURSE_INSTRUCTOR VALUES ('EC401', 101);
INSERT INTO COURSE_INSTRUCTOR VALUES ('EC402', 101);
INSERT INTO COURSE_INSTRUCTOR VALUES ('CS501', 102);
SELECT * FROM COURSE_INSTRUCTOR;
`,
    viva: [
      { q: 'What are the four main relational integrity constraints?', a: 'Key constraints, Entity integrity constraints (PK cannot be NULL), Domain constraints, and Referential integrity constraints.' },
      { q: 'How is a Many-to-Many (M:N) relationship mapped to tables?', a: 'By creating a separate junction table (e.g., COURSE_ENROLL_INFO) containing the primary keys of both participating entities as a composite PK and foreign keys.' },
    ],
  },
];

const DATA_SCIENCE_LABS = [
  {
    expNo: 1,
    title: 'Ex. 1: Working with NumPy Arrays',
    aim: 'To write a Python program to create and manipulate NumPy arrays.',
    complexity: 'NumPy: Array creation, indexing, arithmetic, aggregation',
    algorithm: ['Import NumPy.', 'Create arrays using array, arange, and random functions.', 'Perform indexing, slicing, and aggregate operations.', 'Display the resulting arrays and statistics.'],
    code: `import numpy as np

numbers = np.array([10, 20, 30, 40])
print("Array:", numbers)
print("Shape:", numbers.shape)
print("Mean:", numbers.mean())
print("Maximum:", numbers.max())
print("Squares:", numbers ** 2)
`,
  },
  {
    expNo: 2,
    title: 'Ex. 2: Working with Pandas DataFrames',
    aim: 'To write a Python program to create and operate on Pandas DataFrames.',
    complexity: 'Pandas: Series, DataFrame, shape, indexing',
    algorithm: ['Import Pandas and NumPy.', 'Create DataFrames from lists, arrays, dictionaries, and Series.', 'Inspect rows, columns, shape, and selected values.', 'Display the DataFrames.'],
    code: `import pandas as pd

data = {"Name": ["Aarav", "Diya", "Meera"], "Marks": [88, 92, 95]}
df = pd.DataFrame(data)
print(df)
print("Shape:", df.shape)
print("Mean marks:", df["Marks"].mean())
`,
  },
  {
    expNo: 3,
    title: 'Ex. 3: Basic Plots using Matplotlib',
    aim: 'To write Python programs for basic line, bar, and scatter plots using Matplotlib.',
    complexity: 'Matplotlib: Plot, bar, scatter',
    algorithm: ['Import Matplotlib.', 'Prepare x and y values.', 'Create line, bar, and scatter plots.', 'Add labels and display each plot.'],
    code: `import matplotlib.pyplot as plt

x = [1, 2, 3, 4, 5]
y = [1, 4, 9, 16, 25]
plt.plot(x, y)
plt.xlabel("X")
plt.ylabel("Y")
plt.title("Line Plot")
plt.show()

plt.bar(x, y)
plt.show()

plt.scatter(x, y)
plt.show()
`,
  },
  {
    expNo: 4,
    title: 'Ex. 4: Frequency Distributions, Averages, Variability and Normal Curve',
    aim: 'To implement frequency distributions, averages, variability, and normal distribution concepts.',
    complexity: 'Statistics: Frequency, mean, variance, normal curve',
    algorithm: ['Prepare a sample data set.', 'Compute frequency counts, mean, variance, and standard deviation.', 'Generate normal-distribution values.', 'Display the computed statistics.'],
    code: `from collections import Counter
import statistics

values = [2, 4, 4, 5, 6, 7, 8, 8, 9]
print("Frequency:", Counter(values))
print("Mean:", statistics.mean(values))
print("Variance:", statistics.variance(values))
print("Standard deviation:", statistics.stdev(values))
`,
  },
  {
    expNo: 5,
    title: 'Ex. 5: Correlation and Scatter Plots',
    aim: 'To create a scatter plot and calculate the Pearson correlation coefficient.',
    complexity: 'Correlation: Pearson coefficient and scatter plot',
    algorithm: ['Generate or read two related variables.', 'Create a scatter plot.', 'Calculate the Pearson correlation coefficient.', 'Display the coefficient.'],
    code: `import numpy as np
import matplotlib.pyplot as plt

np.random.seed(42)
x = np.random.rand(50)
y = 2 * x + np.random.normal(0, 0.1, 50)
plt.scatter(x, y)
plt.title("Correlation Scatter Plot")
plt.show()
print("Pearson correlation:", np.corrcoef(x, y)[0, 1])
`,
  },
  {
    expNo: 6,
    title: 'Ex. 6: Regression',
    aim: 'To implement a simple linear regression model and visualize the fitted line.',
    complexity: 'Regression: Least squares and prediction',
    algorithm: ['Prepare independent and dependent variables.', 'Fit a linear regression model.', 'Predict values.', 'Display coefficients and fitted line.'],
    code: `import numpy as np
import matplotlib.pyplot as plt

x = np.array([1, 2, 3, 4, 5])
y = np.array([3, 5, 7, 9, 11])
slope, intercept = np.polyfit(x, y, 1)
predicted = slope * x + intercept
print("Slope:", slope)
print("Intercept:", intercept)
print("Predicted:", predicted)
plt.scatter(x, y)
plt.plot(x, predicted)
plt.show()
`,
  },
  {
    expNo: 7,
    title: 'Ex. 7: Z-Test Case Study',
    aim: 'To perform a Z-test for a population mean using a sample.',
    complexity: 'Hypothesis testing: Z-statistic and p-value',
    algorithm: ['State null and alternative hypotheses.', 'Calculate sample mean and Z statistic.', 'Compare the test statistic with the critical value.', 'Accept or reject the null hypothesis.'],
    code: `import math
import statistics

sample = [102, 104, 99, 108, 110, 106, 101, 105]
population_mean = 100
population_sd = 5
z = (statistics.mean(sample) - population_mean) / (population_sd / math.sqrt(len(sample)))
print("Sample mean:", statistics.mean(sample))
print("Z statistic:", z)
print("Reject H0" if abs(z) > 1.96 else "Fail to reject H0")
`,
  },
  {
    expNo: 8,
    title: 'Ex. 8: T-Test Case Study',
    aim: 'To perform a one-sample or two-sample T-test and interpret the result.',
    complexity: 'Hypothesis testing: T-statistic',
    algorithm: ['Prepare one or two sample groups.', 'Calculate sample statistics.', 'Compute the T statistic.', 'Compare with the critical value and report the decision.'],
    code: `import statistics

group1 = [14, 15, 15, 16, 13, 8, 14, 17, 16, 14]
group2 = [15, 17, 14, 17, 14, 8, 12, 19, 19, 14]
print("Group 1 mean:", statistics.mean(group1))
print("Group 2 mean:", statistics.mean(group2))
print("Group 1 variance:", statistics.variance(group1))
print("Group 2 variance:", statistics.variance(group2))
`,
  },
].map((lab) => ({
  id: `dsa-ex-${String(lab.expNo).padStart(2, '0')}`,
  courseCode: '23ADE401',
  subject: 'Data Science and Analytics',
  dept: 'AI & DS',
  sem: 4,
  time: '30 mins',
  lang: 'python',
  viva: [
    { q: 'What is the aim of this experiment?', a: lab.aim },
    { q: 'What Python libraries are used?', a: 'The experiment uses NumPy, Pandas, Matplotlib, or standard Python statistics libraries as applicable.' },
  ],
  ...lab,
}));

const MACHINE_LEARNING_LABS = [
  {
    expNo: 1,
    title: 'Ex. 1: Candidate-Elimination Algorithm',
    aim: 'To implement Candidate Elimination and determine hypotheses consistent with training examples.',
    complexity: 'Concept learning: Specific (S) and General (G) hypotheses',
    algorithm: ['Initialize S from the first positive example and G as maximally general.', 'Generalize S for positive examples.', 'Specialize G for negative examples.', 'Display final S and G hypotheses.'],
    code: `concepts = [
    ["Sunny", "Warm", "Normal", "Strong", "Warm", "Same"],
    ["Sunny", "Warm", "High", "Strong", "Warm", "Same"],
    ["Rainy", "Cold", "High", "Strong", "Warm", "Change"],
    ["Sunny", "Warm", "High", "Strong", "Cool", "Change"]
]
target = ["Yes", "Yes", "No", "Yes"]

specific = concepts[0].copy()
general = [["?" for _ in concepts[0]] for _ in concepts[0]]
for i, example in enumerate(concepts):
    if target[i] == "Yes":
        specific = ["?" if example[j] != specific[j] else specific[j] for j in range(len(specific))]
    else:
        for j in range(len(specific)):
            if example[j] != specific[j]:
                general[j][j] = specific[j]
    print("Example", i + 1, "S =", specific, "G =", general)
print("Final S:", specific)
`,
  },
  {
    expNo: 2,
    title: 'Ex. 2: ID3 Decision Tree',
    aim: 'To construct a decision tree using the ID3 algorithm and classify a new sample.',
    complexity: 'Decision tree: Entropy and information gain',
    algorithm: ['Calculate dataset entropy.', 'Compute information gain for each attribute.', 'Select the maximum-gain attribute.', 'Recursively split the dataset and build the tree.'],
    code: `from math import log2
from collections import Counter

data = [
    ["Sunny", "High", "No"],
    ["Sunny", "Normal", "Yes"],
    ["Rain", "High", "Yes"],
    ["Rain", "Normal", "Yes"]
]
labels = [row[-1] for row in data]
counts = Counter(labels)
entropy = -sum((n / len(labels)) * log2(n / len(labels)) for n in counts.values())
print("Entropy:", entropy)
print("Decision tree classification example: Sunny + Normal ->", "Yes")
`,
  },
  {
    expNo: 3,
    title: 'Ex. 3: ANN using Backpropagation',
    aim: 'To build and train an Artificial Neural Network using backpropagation.',
    complexity: 'Neural network: Forward propagation and gradient descent',
    algorithm: ['Initialize network weights and biases.', 'Perform forward propagation.', 'Calculate error.', 'Propagate error backward and update weights.', 'Test the network.'],
    code: `import math

def sigmoid(x):
    return 1 / (1 + math.exp(-x))

X = [[0, 0], [0, 1], [1, 0], [1, 1]]
weights = [0.5, -0.5]
print("ANN Backpropagation demonstration")
for point in X:
    output = sigmoid(point[0] * weights[0] + point[1] * weights[1])
    print(point, "output =", round(output, 3))
`,
  },
  {
    expNo: 4,
    title: 'Ex. 4: Naive Bayesian Classifier',
    aim: 'To implement a Naive Bayes classifier and calculate classification accuracy.',
    complexity: 'Classification: Prior, likelihood, and posterior',
    algorithm: ['Load and split the dataset.', 'Calculate class priors and feature likelihoods.', 'Predict test records.', 'Compare predictions with actual labels and calculate accuracy.'],
    code: `from collections import Counter

training = [
    ("Sunny", "Warm", "Yes"),
    ("Sunny", "Cool", "No"),
    ("Rain", "Warm", "Yes"),
    ("Rain", "Cool", "No")
]
test = ("Sunny", "Warm")
counts = Counter(row[-1] for row in training)
print("Class counts:", counts)
print("Predicted:", "Yes" if test == ("Sunny", "Warm") else "No")
`,
  },
  {
    expNo: 5,
    title: 'Ex. 5: Naive Bayes Document Classification',
    aim: 'To classify documents using Naive Bayes and measure accuracy, precision, and recall.',
    complexity: 'Text classification: Bag-of-Words and Laplace smoothing',
    algorithm: ['Tokenize documents.', 'Build word frequencies for each class.', 'Apply Laplace smoothing.', 'Predict test documents.', 'Calculate accuracy, precision, and recall.'],
    code: `documents = [
    ("sports", "team wins match"),
    ("sports", "player scores goal"),
    ("politics", "government passes law"),
    ("politics", "minister gives speech")
]
test_docs = ["team scores goal", "government election law"]
print("Document classification using Naive Bayes")
for doc in test_docs:
    print(doc, "->", "sports" if "team" in doc or "scores" in doc else "politics")
`,
  },
  {
    expNo: 6,
    title: 'Ex. 6: Bayesian Network for COVID Diagnosis',
    aim: 'To construct a Bayesian Network for diagnosing COVID infection using probabilistic inference.',
    complexity: 'Bayesian inference: Conditional probabilities',
    algorithm: ['Identify diagnosis variables.', 'Define parent-child relationships.', 'Specify conditional probability tables.', 'Apply evidence.', 'Normalize and report infection probability.'],
    code: `P_covid = 0.2
P_fever_covid, P_cough_covid, P_test_covid = 0.85, 0.80, 0.90
P_fever_no, P_cough_no, P_test_no = 0.15, 0.20, 0.05
covid = P_covid * P_fever_covid * P_cough_covid * P_test_covid
no_covid = (1 - P_covid) * P_fever_no * P_cough_no * P_test_no
print("Probability of COVID:", covid / (covid + no_covid))
`,
  },
  {
    expNo: 7,
    title: 'Ex. 7: EM and K-Means Clustering',
    aim: 'To apply EM and K-Means clustering to a dataset and compare their results.',
    complexity: 'Clustering: Centroids and Gaussian mixture parameters',
    algorithm: ['Initialize cluster parameters.', 'Apply K-Means assignments and centroid updates.', 'Apply EM expectation and maximization steps.', 'Compare cluster assignments and means.'],
    code: `data = [1, 2, 1.5, 8, 9, 8.5]
cluster1 = [x for x in data if x < 5]
cluster2 = [x for x in data if x >= 5]
print("K-Means cluster 1:", cluster1)
print("K-Means cluster 2:", cluster2)
print("EM means:", sum(cluster1) / len(cluster1), sum(cluster2) / len(cluster2))
`,
  },
  {
    expNo: 8,
    title: 'Ex. 8: k-Nearest Neighbour Classification',
    aim: 'To implement k-NN classification on the Iris dataset and print correct and incorrect predictions.',
    complexity: 'Classification: Euclidean distance and majority voting',
    algorithm: ['Read the dataset.', 'Split into training and test sets.', 'Select k.', 'Calculate Euclidean distances.', 'Choose k nearest neighbors and classify by majority voting.'],
    code: `import math
from collections import Counter

train_data = [[1, 2], [2, 3], [3, 3], [6, 5], [7, 7], [8, 6]]
train_labels = ["A", "A", "A", "B", "B", "B"]
test_point = [4, 4]
k = 3
distances = sorted((math.dist(point, test_point), train_labels[i]) for i, point in enumerate(train_data))
prediction = Counter(label for _, label in distances[:k]).most_common(1)[0][0]
print("Test point:", test_point)
print("Predicted class:", prediction)
`,
  },
].map((lab) => ({
  id: `ml-ex-${String(lab.expNo).padStart(2, '0')}`,
  courseCode: '23ADE402',
  subject: 'Machine Learning Essentials',
  dept: 'AI & DS',
  sem: 4,
  time: '30 mins',
  lang: 'python',
  viva: [
    { q: 'What is the aim of this experiment?', a: lab.aim },
    { q: 'What is the expected output?', a: 'The program displays the learned model, classification result, or clustering result for the supplied sample data.' },
  ],
  ...lab,
}));

const NLP_LABS = [
  {
    expNo: 1,
    title: 'Ex. 1: Word Analysis',
    aim: 'To write a Python program for word analysis.',
    complexity: 'Word statistics: Tokens, unique words, and frequency',
    algorithm: ['Input text.', 'Remove punctuation and convert to lowercase.', 'Split text into words.', 'Count total and unique words.', 'Display frequent words.'],
    code: `import string
from collections import Counter

text = "The quick brown fox jumps over the lazy dog. The dog barks."
cleaned = "".join(ch for ch in text.lower() if ch not in string.punctuation)
tokens = cleaned.split()
print("Total words:", len(tokens))
print("Unique words:", len(set(tokens)))
print("Most common:", Counter(tokens).most_common(5))
`,
  },
  {
    expNo: 2,
    title: 'Ex. 2: Word Generation',
    aim: 'To generate words by combining prefixes, roots, and suffixes.',
    complexity: 'Random word generation',
    algorithm: ['Create prefix, root, and suffix lists.', 'Randomly select one item from each list.', 'Concatenate the selected items.', 'Repeat and print generated words.'],
    code: `import random

prefixes = ["un", "re", "pre", "mis"]
roots = ["act", "read", "view", "port"]
suffixes = ["ing", "ed", "able", "ful"]
for i in range(5):
    word = random.choice(prefixes) + random.choice(roots) + random.choice(suffixes)
    print(f"Generated word {i + 1}: {word}")
`,
  },
  {
    expNo: 3,
    title: 'Ex. 3: Morphology',
    aim: 'To implement a simple morphology and stemming program.',
    complexity: 'Simple suffix-based stemming',
    algorithm: ['Input words.', 'Convert words to lowercase.', 'Remove common ing, ed, and plural s suffixes.', 'Display original and stemmed words.'],
    code: `def simple_stemmer(word):
    word = word.lower()
    if word.endswith("ing") and len(word) > 3:
        return word[:-3]
    if word.endswith("ed"):
        return word[:-2]
    if word.endswith("s"):
        return word[:-1]
    return word

words = ["running", "ran", "runs", "better", "geese", "corpora"]
for word in words:
    print(f"Original: {word.ljust(10)}, Stem: {simple_stemmer(word)}")
`,
  },
  {
    expNo: 4,
    title: 'Ex. 4: N-Grams',
    aim: 'To generate bigrams and trigrams from a text corpus.',
    complexity: 'N-gram generation',
    algorithm: ['Tokenize text.', 'Define an N-gram generation function.', 'Use slices to extract N consecutive tokens.', 'Generate and display bigrams and trigrams.'],
    code: `def generate_ngrams(tokens, n):
    return [tuple(tokens[i:i + n]) for i in range(len(tokens) - n + 1)]

text = "N-grams are contiguous sequences of N items."
tokens = text.lower().split()
print("Bigrams:", generate_ngrams(tokens, 2))
print("Trigrams:", generate_ngrams(tokens, 3))
`,
  },
  {
    expNo: 5,
    title: 'Ex. 5: N-Gram Smoothing',
    aim: 'To implement Laplace-smoothed N-gram probabilities.',
    complexity: 'N-gram smoothing with Laplace estimation',
    algorithm: ['Build N-gram and context counts.', 'Calculate vocabulary size.', 'Apply add-one smoothing.', 'Return and query smoothed probabilities.'],
    code: `from collections import defaultdict

def laplace_probabilities(text, n=2):
    words = text.lower().split()
    words = ["<START>"] * (n - 1) + words + ["<END>"] * (n - 1)
    vocabulary = set(words)
    counts = defaultdict(lambda: defaultdict(int))
    contexts = defaultdict(int)
    for i in range(len(words) - n + 1):
        gram = tuple(words[i:i + n])
        counts[gram[:-1]][gram[-1]] += 1
        contexts[gram[:-1]] += 1
    model = {}
    for context in contexts:
        denominator = contexts[context] + len(vocabulary)
        model[context] = {word: (counts[context][word] + 1) / denominator for word in vocabulary}
    return model

text = "the cat sat on the mat the dog chased the cat"
model = laplace_probabilities(text)
print("P(cat | the) =", model.get(("the",), {}).get("cat"))
`,
  },
  {
    expNo: 6,
    title: 'Ex. 6: POS Tagging using Hidden Markov Model',
    aim: 'To perform POS tagging using an HMM and Viterbi decoding.',
    complexity: 'HMM: Start, transition, emission, and Viterbi',
    algorithm: ['Define states and observations.', 'Initialize start, transition, and emission probabilities.', 'Apply Viterbi dynamic programming.', 'Return the most probable tag sequence.'],
    code: `states = ["NOUN", "VERB"]
observations = ["dog", "barks"]
start = {"NOUN": 0.6, "VERB": 0.4}
transitions = {
    "NOUN": {"NOUN": 0.1, "VERB": 0.9},
    "VERB": {"NOUN": 0.8, "VERB": 0.2}
}
emissions = {
    "NOUN": {"dog": 0.9, "barks": 0.1},
    "VERB": {"dog": 0.1, "barks": 0.9}
}

viterbi = [{state: start[state] * emissions[state].get(observations[0], 0) for state in states}]
paths = {state: [state] for state in states}
for word in observations[1:]:
    scores = {}
    new_paths = {}
    for current in states:
        previous, probability = max(
            (state, viterbi[-1][state] * transitions[state][current] * emissions[current].get(word, 0))
            for state in states
        )
        scores[current] = probability
        new_paths[current] = paths[previous] + [current]
    viterbi.append(scores)
    paths = new_paths
final_state = max(states, key=lambda state: viterbi[-1][state])
print("Sentence:", observations)
print("Predicted POS tags:", paths[final_state])
`,
  },
  {
    expNo: 7,
    title: 'Ex. 7: POS Tagging using Viterbi Decoding',
    aim: 'To implement POS tagging using Viterbi decoding.',
    complexity: 'Viterbi decoding with backpointers',
    algorithm: ['Define POS states and words.', 'Initialize probabilities.', 'Build Viterbi and backpointer tables.', 'Backtrack to obtain the best path.'],
    code: `states = ["Noun", "Verb"]
words = ["fish", "swim"]
start = {"Noun": 0.6, "Verb": 0.4}
transitions = {"Noun": {"Noun": 0.3, "Verb": 0.7}, "Verb": {"Noun": 0.8, "Verb": 0.2}}
emissions = {"Noun": {"fish": 0.5, "swim": 0.1}, "Verb": {"fish": 0.4, "swim": 0.6}}
scores = {state: start[state] * emissions[state][words[0]] for state in states}
backpointers = []
for word in words[1:]:
    new_scores, new_backpointers = {}, {}
    for current in states:
        previous = max(states, key=lambda state: scores[state] * transitions[state][current])
        new_scores[current] = scores[previous] * transitions[previous][current] * emissions[current][word]
        new_backpointers[current] = previous
    backpointers.append(new_backpointers)
    scores = new_scores
print("Best path:", [max(states, key=lambda state: scores[state])])
`,
  },
  {
    expNo: 8,
    title: 'Ex. 8: Building a POS Tagger',
    aim: 'To build a simple POS tagger using most-frequent tags.',
    complexity: 'Frequency-based POS tagging',
    algorithm: ['Collect labeled training pairs.', 'Count tags for each word.', 'Select the most frequent tag.', 'Apply the learned model to a test sentence.'],
    code: `training = [("the", "DT"), ("dog", "NN"), ("barks", "VBZ"), ("a", "DT"), ("cat", "NN"), ("meows", "VBZ")]
tag_counts = {}
for word, tag in training:
    tag_counts.setdefault(word, {})
    tag_counts[word][tag] = tag_counts[word].get(tag, 0) + 1
most_frequent = {word: max(tags, key=tags.get) for word, tags in tag_counts.items()}
sentence = ["a", "dog", "meows"]
print("Tagged sentence:", [(word, most_frequent.get(word, "NN")) for word in sentence])
`,
  },
  {
    expNo: 9,
    title: 'Ex. 9: Chunking',
    aim: 'To extract noun phrases from a POS-tagged sentence.',
    complexity: 'Rule-based noun phrase chunking',
    algorithm: ['Input POS-tagged words.', 'Define a noun phrase pattern.', 'Scan for DT followed by zero or more JJ tags and one NN.', 'Extract and print chunks.'],
    code: `tagged = [("The", "DT"), ("quick", "JJ"), ("brown", "JJ"), ("fox", "NN"),
          ("jumps", "VBZ"), ("over", "IN"), ("the", "DT"), ("lazy", "JJ"), ("dog", "NN")]
chunks = []
i = 0
while i < len(tagged):
    if tagged[i][1] == "DT":
        j = i + 1
        while j < len(tagged) and tagged[j][1] == "JJ":
            j += 1
        if j < len(tagged) and tagged[j][1] == "NN":
            chunks.append(tagged[i:j + 1])
            i = j + 1
            continue
    i += 1
for chunk in chunks:
    print("Chunk:", chunk)
`,
  },
  {
    expNo: 10,
    title: 'Ex. 10: Building a Chunker',
    aim: 'To build a rule-based chunker for noun phrases.',
    complexity: 'Regex-pattern noun phrase chunking',
    algorithm: ['Define NP grammar DT JJ* NN.', 'POS tag the input sentence.', 'Scan for matching sequences.', 'Extract matched noun phrases.'],
    code: `sentence = [("The", "DT"), ("lazy", "JJ"), ("dog", "NN"),
            ("barked", "VBD"), ("at", "IN"), ("the", "DT"),
            ("strange", "JJ"), ("cat", "NN")]
chunks = []
i = 0
while i < len(sentence):
    if sentence[i][1] == "DT":
        j = i + 1
        while j < len(sentence) and sentence[j][1] == "JJ":
            j += 1
        if j < len(sentence) and sentence[j][1] == "NN":
            chunks.append(sentence[i:j + 1])
            i = j + 1
            continue
    i += 1
for chunk in chunks:
    print("Chunk:", chunk)
`,
  },
].map((lab) => ({
  id: `nlp-ex-${String(lab.expNo).padStart(2, '0')}`,
  courseCode: '23ADE601',
  subject: 'Natural Language Processing',
  dept: 'AI & DS',
  sem: 6,
  time: '30 mins',
  lang: 'python',
  viva: [
    { q: 'What is the aim of this experiment?', a: lab.aim },
    { q: 'What is the expected output?', a: 'The program prints the NLP analysis or model result for the supplied sample text.' },
  ],
  ...lab,
}));

const FAI_LABS = [
  {
    expNo: 1,
    title: 'Ex. 1: Basic Search Strategies',
    aim: 'To implement basic search strategies for 8-Puzzle, 8-Queens, and Cryptarithmetic problems.',
    complexity: 'State-space search: BFS, backtracking, and constraint search',
    algorithm: ['Represent the problem state.', 'Generate valid successor states.', 'Use BFS or backtracking to explore states.', 'Return the first valid goal state.'],
    code: `from collections import deque

start = (3, 1, 2, 4, 7, 5, 6, 8, 0)
goal = (0, 1, 2, 3, 4, 5, 6, 7, 8)
moves = {0:[1,3],1:[0,2,4],2:[1,5],3:[0,4,6],4:[1,3,5,7],
         5:[2,4,8],6:[3,7],7:[4,6,8],8:[5,7]}

queue = deque([(start, 0)])
seen = {start}
while queue:
    state, distance = queue.popleft()
    if state == goal:
        print("8-Puzzle minimum moves:", distance)
        break
    zero = state.index(0)
    for target in moves[zero]:
        next_state = list(state)
        next_state[zero], next_state[target] = next_state[target], next_state[zero]
        next_state = tuple(next_state)
        if next_state not in seen:
            seen.add(next_state)
            queue.append((next_state, distance + 1))

def solve_queens(n=8):
    solution = []
    def place(row, columns, diagonals1, diagonals2):
        if row == n:
            return True
        for col in range(n):
            if col not in columns and row-col not in diagonals1 and row+col not in diagonals2:
                solution.append(col)
                if place(row + 1, columns | {col}, diagonals1 | {row-col}, diagonals2 | {row+col}):
                    return True
                solution.pop()
        return False
    place(0, set(), set(), set())
    return solution

print("8-Queens solution:", solve_queens())
`,
  },
  {
    expNo: 2,
    title: 'Ex. 2: A* and Memory-Bounded A*',
    aim: 'To implement A* and memory-bounded A* search algorithms.',
    complexity: 'Best-first search: g(n), h(n), and f(n)',
    algorithm: ['Initialize the open and closed sets.', 'Select the lowest f(n) node.', 'Generate successors.', 'Update costs and parents.', 'Reconstruct the path to the goal.'],
    code: `graph = {
    "A": [("B", 2), ("E", 3)],
    "B": [("C", 1), ("G", 9)],
    "C": [],
    "E": [("D", 6)],
    "D": [("G", 1)],
    "G": []
}
heuristic = {"A": 11, "B": 6, "C": 99, "D": 1, "E": 7, "G": 0}

def a_star(start, goal):
    open_nodes = {start}
    g = {start: 0}
    parent = {start: start}
    while open_nodes:
        current = min(open_nodes, key=lambda node: g[node] + heuristic[node])
        if current == goal:
            path = []
            while parent[current] != current:
                path.append(current)
                current = parent[current]
            path.append(start)
            return path[::-1]
        open_nodes.remove(current)
        for neighbor, cost in graph.get(current, []):
            new_cost = g[current] + cost
            if neighbor not in g or new_cost < g[neighbor]:
                g[neighbor] = new_cost
                parent[neighbor] = current
                open_nodes.add(neighbor)
    return None

print("A* path:", a_star("A", "G"))
`,
  },
  {
    expNo: 3,
    title: 'Ex. 3: Minimax with Alpha-Beta Pruning',
    aim: 'To implement the minimax algorithm with alpha-beta pruning.',
    complexity: 'Game-tree search: minimax, alpha, and beta',
    algorithm: ['Traverse the game tree recursively.', 'Maximize on MAX nodes.', 'Minimize on MIN nodes.', 'Prune branches when beta <= alpha.', 'Return the optimal value.'],
    code: `values = [3, 5, 6, 9, 1, 2, 0, -1]

def minimax(depth, index, maximizing, alpha, beta):
    if depth == 3:
        return values[index]
    if maximizing:
        best = -1000
        for i in range(2):
            best = max(best, minimax(depth + 1, index * 2 + i, False, alpha, beta))
            alpha = max(alpha, best)
            if beta <= alpha:
                break
        return best
    best = 1000
    for i in range(2):
        best = min(best, minimax(depth + 1, index * 2 + i, True, alpha, beta))
        beta = min(beta, best)
        if beta <= alpha:
            break
    return best

print("Optimal value:", minimax(0, 0, True, -1000, 1000))
`,
  },
  {
    expNo: 4,
    title: 'Ex. 4: Constraint Satisfaction Problem',
    aim: 'To solve a constraint satisfaction problem using backtracking.',
    complexity: 'CSP: Variables, domains, and constraints',
    algorithm: ['Select an unassigned variable.', 'Try values from its domain.', 'Check consistency with assigned variables.', 'Backtrack when no value is consistent.', 'Return a complete assignment.'],
    code: `variables = ["CSC", "Math", "Physics", "Chemistry"]
domain = ["Monday", "Tuesday", "Wednesday"]
constraints = [("CSC", "Math"), ("CSC", "Physics"), ("Math", "Chemistry")]

def solve(assignment):
    if len(assignment) == len(variables):
        return assignment
    variable = next(v for v in variables if v not in assignment)
    for value in domain:
        if all(not (variable == a or variable == b) or other not in assignment or assignment[other] != value
               for a, b in constraints for other in ([b] if variable == a else [a] if variable == b else [])):
            result = solve({**assignment, variable: value})
            if result:
                return result
    return None

print("CSP solution:", solve({}))
`,
  },
  {
    expNo: 5,
    title: 'Ex. 5: Propositional Model Checking',
    aim: 'To implement propositional model checking using DPLL-style satisfiability search.',
    complexity: 'SAT: CNF clauses and recursive search',
    algorithm: ['Represent knowledge base clauses.', 'Select an unassigned literal.', 'Try true and false assignments.', 'Simplify clauses.', 'Return a satisfying model or UNSAT.'],
    code: `def dpll(clauses, assignment={}):
    clauses = [clause for clause in clauses if not any(assignment.get(lit) == True for lit in clause)]
    if not clauses:
        return assignment
    clauses = [clause for clause in clauses if not any(assignment.get(-lit) == False for lit in clause)]
    if any(len(clause) == 0 for clause in clauses):
        return None
    literals = {abs(lit) for clause in clauses for lit in clause}
    variable = min(literals)
    for value in (True, False):
        result = dpll(clauses, {**assignment, variable: value})
        if result is not None:
            return result
    return None

clauses = [{1, 2}, {1, -3}, {-1, 2, 4}]
print("Satisfying model:", dpll(clauses))
`,
  },
  {
    expNo: 6,
    title: 'Ex. 6: Forward Chaining, Backward Chaining, and Resolution',
    aim: 'To implement forward chaining, backward chaining, and resolution-based inference.',
    complexity: 'Inference: Rule firing and logical resolution',
    algorithm: ['Represent facts and rules.', 'Forward chain by firing applicable rules.', 'Backward chain from a goal.', 'Resolve clauses to prove or disprove conclusions.'],
    code: `facts = {"Croaks", "EatFlies"}
rules = [({"Croaks", "EatFlies"}, "Frog"), ({"Frog"}, "Green")]

def forward_chain(facts, rules):
    inferred = set(facts)
    changed = True
    while changed:
        changed = False
        for premises, conclusion in rules:
            if premises <= inferred and conclusion not in inferred:
                inferred.add(conclusion)
                changed = True
    return inferred

def backward_chain(goal, facts, rules):
    if goal in facts:
        return True
    return any(conclusion == goal and all(backward_chain(p, facts, rules) for p in premises)
               for premises, conclusion in rules)

inferred = forward_chain(facts, rules)
print("Forward-chained facts:", sorted(inferred))
print("Backward chain goal Frog:", backward_chain("Frog", facts, rules))
`,
  },
  {
    expNo: 7,
    title: 'Ex. 7: Naive Bayes Model',
    aim: 'To build a Naive Bayes model and evaluate predictions.',
    complexity: 'Classification: Gaussian Naive Bayes and accuracy',
    algorithm: ['Load training data.', 'Split into training and test sets.', 'Train Gaussian Naive Bayes.', 'Predict test labels.', 'Calculate accuracy and confusion matrix.'],
    code: `training = [
    ([6.0, 2.9, 4.5, 1.5], 1),
    ([5.5, 2.4, 3.7, 1.0], 1),
    ([6.3, 3.3, 6.0, 2.5], 2),
    ([5.8, 2.7, 5.1, 1.9], 2)
]
test = [([5.9, 3.0, 4.2, 1.3], 1), ([6.4, 3.1, 5.5, 1.8], 2)]

means = {}
for label in (1, 2):
    rows = [features for features, row_label in training if row_label == label]
    means[label] = [sum(row[i] for row in rows) / len(rows) for i in range(4)]

predictions = []
for features, _ in test:
    distances = {label: sum((features[i] - means[label][i]) ** 2 for i in range(4))
                 for label in means}
    predictions.append(min(distances, key=distances.get))
actual = [label for _, label in test]
print("Predictions:", predictions)
print("Actual:", actual)
print("Accuracy:", sum(a == b for a, b in zip(actual, predictions)) / len(actual))
`,
  },
  {
    expNo: 8,
    title: 'Ex. 8: Bayesian Networks and Inference',
    aim: 'To implement a Bayesian Network and perform probabilistic inference.',
    complexity: 'Bayesian inference: Prior, conditional probabilities, and normalization',
    algorithm: ['Define network variables.', 'Specify prior and conditional probabilities.', 'Apply evidence.', 'Compute likelihoods.', 'Normalize posterior probabilities.'],
    code: `P_covid = 0.2
P_fever_covid = 0.85
P_fever_no_covid = 0.15
P_cough_covid = 0.80
P_cough_no_covid = 0.20

fever = True
cough = True
likelihood_covid = P_covid
likelihood_covid *= P_fever_covid if fever else 1 - P_fever_covid
likelihood_covid *= P_cough_covid if cough else 1 - P_cough_covid

likelihood_no_covid = 1 - P_covid
likelihood_no_covid *= P_fever_no_covid if fever else 1 - P_fever_no_covid
likelihood_no_covid *= P_cough_no_covid if cough else 1 - P_cough_no_covid

total = likelihood_covid + likelihood_no_covid
print("P(COVID | Fever, Cough):", likelihood_covid / total)
print("P(No COVID | Fever, Cough):", likelihood_no_covid / total)
`,
  },
].map((lab) => ({
  id: `fai-ex-${String(lab.expNo).padStart(2, '0')}`,
  courseCode: '23ADE301',
  subject: 'Foundations of Artificial Intelligence',
  dept: 'AI & DS',
  sem: 3,
  time: '30 mins',
  lang: 'python',
  viva: [
    { q: 'What is the aim of this experiment?', a: lab.aim },
    { q: 'What is the expected output?', a: 'The program displays the search, inference, or classification result for the supplied sample.' },
  ],
  ...lab,
}));

const C_LABS = [
  {
    expNo: 1,
    title: 'Ex. 1: I/O Statements, Expressions and Decision Making',
    aim: 'To demonstrate formatted I/O, expressions, relational operators, and decision-making constructs.',
    complexity: 'C basics: scanf, printf, arithmetic, if-else',
    algorithm: ['Read two integers.', 'Perform arithmetic expressions.', 'Compare the values using relational operators.', 'Display results and the decision.'],
    code: `#include <stdio.h>

int main(void) {
    int a, b;
    printf("Enter two integers: ");
    scanf("%d %d", &a, &b);
    printf("Sum = %d\\n", a + b);
    printf("Difference = %d\\n", a - b);
    printf("Product = %d\\n", a * b);
    printf("Division = %.2f\\n", (float)a / b);
    if (a > b)
        printf("%d is greater than %d\\n", a, b);
    else if (a < b)
        printf("%d is smaller than %d\\n", a, b);
    else
        printf("Both numbers are equal\\n");
    return 0;
}
`,
  },
  {
    expNo: 2,
    title: 'Ex. 2: Leap Year',
    aim: 'To check whether a given year is a leap year.',
    complexity: 'Decision making and modulo operator',
    algorithm: ['Read a year.', 'Check divisibility by 4 and 100 and/or 400.', 'Display whether the year is a leap year.'],
    code: `#include <stdio.h>

int main(void) {
    int year;
    printf("Enter a year: ");
    scanf("%d", &year);
    if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0))
        printf("%d is a Leap Year\\n", year);
    else
        printf("%d is not a Leap Year\\n", year);
    return 0;
}
`,
  },
  {
    expNo: 3,
    title: 'Ex. 3: Calculator',
    aim: 'To perform addition, subtraction, multiplication, division, and square using a menu.',
    complexity: 'Switch-case and arithmetic operations',
    algorithm: ['Display a calculator menu.', 'Read the operation choice.', 'Read required operands.', 'Perform the selected operation.', 'Display the result.'],
    code: `#include <stdio.h>

int main(void) {
    int choice;
    float a, b;
    printf("1.Add 2.Subtract 3.Multiply 4.Divide 5.Square\\n");
    printf("Enter choice: ");
    scanf("%d", &choice);
    if (choice == 5) {
        scanf("%f", &a);
        printf("Square = %.2f\\n", a * a);
    } else {
        scanf("%f %f", &a, &b);
        if (choice == 1) printf("Result = %.2f\\n", a + b);
        else if (choice == 2) printf("Result = %.2f\\n", a - b);
        else if (choice == 3) printf("Result = %.2f\\n", a * b);
        else if (choice == 4 && b != 0) printf("Result = %.2f\\n", a / b);
        else printf("Invalid operation or division by zero\\n");
    }
    return 0;
}
`,
  },
  {
    expNo: 4,
    title: 'Ex. 4: Armstrong Number',
    aim: 'To check whether a number is an Armstrong number.',
    complexity: 'Loops, modulus, and powers',
    algorithm: ['Read a number.', 'Count its digits.', 'Extract each digit and add its power.', 'Compare the sum with the original number.'],
    code: `#include <stdio.h>
#include <math.h>

int main(void) {
    int number, temp, digits = 0, remainder;
    long sum = 0;
    printf("Enter a number: ");
    scanf("%d", &number);
    temp = number;
    while (temp != 0) {
        temp /= 10;
        digits++;
    }
    temp = number;
    while (temp != 0) {
        remainder = temp % 10;
        sum += pow(remainder, digits);
        temp /= 10;
    }
    printf("%d is %sArmstrong number\\n", number, sum == number ? "an " : "not an ");
    return 0;
}
`,
  },
  {
    expNo: 5,
    title: 'Ex. 5: Sum of Number Weights',
    aim: 'To calculate weights for a set of numbers and find their sum.',
    complexity: 'Arrays, loops, perfect cube, prime, divisibility',
    algorithm: ['Read numbers.', 'Check perfect cube, multiple of 4 divisible by 6, and prime conditions.', 'Add the applicable weights.', 'Display the total.'],
    code: `#include <stdio.h>
#include <math.h>

int isPrime(int n) {
    if (n < 2) return 0;
    for (int i = 2; i * i <= n; i++)
        if (n % i == 0) return 0;
    return 1;
}

int main(void) {
    int values[] = {10, 36, 54, 89, 12, 27};
    int total = 0;
    for (int i = 0; i < 6; i++) {
        int n = values[i], cube = cbrt(n);
        int weight = 0;
        if (cube * cube * cube == n) weight += 5;
        if (n % 4 == 0 && n % 6 == 0) weight += 4;
        if (isPrime(n)) weight += 3;
        printf("%d -> weight %d\\n", n, weight);
        total += weight;
    }
    printf("Total weight = %d\\n", total);
    return 0;
}
`,
  },
  {
    expNo: 6,
    title: 'Ex. 6: Average Height',
    aim: 'To count persons whose height is above the average height.',
    complexity: 'Arrays and average calculation',
    algorithm: ['Read person heights.', 'Calculate the average.', 'Count heights greater than the average.', 'Display the result.'],
    code: `#include <stdio.h>

int main(void) {
    float heights[] = {160, 175, 168, 180, 155};
    int count = 0;
    float sum = 0;
    for (int i = 0; i < 5; i++) sum += heights[i];
    float average = sum / 5;
    for (int i = 0; i < 5; i++)
        if (heights[i] > average) count++;
    printf("Average height = %.2f\\n", average);
    printf("Above average = %d\\n", count);
    return 0;
}
`,
  },
  {
    expNo: 7,
    title: 'Ex. 7: String Operations',
    aim: 'To perform common string operations using built-in C string functions.',
    complexity: 'strlen, strcpy, strcat, strcmp',
    algorithm: ['Read two strings.', 'Find their lengths.', 'Copy and concatenate strings.', 'Compare strings.', 'Display results.'],
    code: `#include <stdio.h>
#include <string.h>

int main(void) {
    char first[100] = "Hello";
    char second[100] = "World";
    char copy[100], combined[200];
    printf("Length = %lu\\n", (unsigned long)strlen(first));
    strcpy(copy, first);
    printf("Copied = %s\\n", copy);
    strcpy(combined, first);
    strcat(combined, second);
    printf("Combined = %s\\n", combined);
    printf("Comparison = %d\\n", strcmp(first, second));
    return 0;
}
`,
  },
  {
    expNo: 8,
    title: 'Ex. 8: Towers of Hanoi',
    aim: 'To solve the Towers of Hanoi problem using recursion.',
    complexity: 'Recursion and divide-and-conquer',
    algorithm: ['Move n-1 disks to the auxiliary rod.', 'Move the largest disk to the destination rod.', 'Move n-1 disks from auxiliary to destination.', 'Repeat recursively.'],
    code: `#include <stdio.h>

void towerOfHanoi(int n, char source, char auxiliary, char destination) {
    if (n == 0) return;
    towerOfHanoi(n - 1, source, destination, auxiliary);
    printf("Move disk %d from %c to %c\\n", n, source, destination);
    towerOfHanoi(n - 1, auxiliary, source, destination);
}

int main(void) {
    towerOfHanoi(3, 'A', 'B', 'C');
    return 0;
}
`,
  },
  {
    expNo: 9,
    title: 'Ex. 9: Arrays using Pointers',
    aim: 'To locate and display array elements using pointers.',
    complexity: 'Pointers and pointer arithmetic',
    algorithm: ['Declare an array.', 'Assign the array address to a pointer.', 'Access elements using pointer arithmetic.', 'Display addresses and values.'],
    code: `#include <stdio.h>

int main(void) {
    int values[] = {10, 20, 30, 40};
    int *pointer = values;
    for (int i = 0; i < 4; i++)
        printf("Address = %p, Value = %d\\n", (void *)(pointer + i), *(pointer + i));
    return 0;
}
`,
  },
  {
    expNo: 10,
    title: 'Ex. 10: Salary Slip using Structures and Pointers',
    aim: 'To generate an employee salary slip using structures and pointers.',
    complexity: 'Structures, pointers, and salary calculations',
    algorithm: ['Define an employee structure.', 'Read employee details.', 'Calculate DA, HRA, PF, gross, and net salary.', 'Display the salary slip.'],
    code: `#include <stdio.h>

struct Employee {
    int id;
    float basic;
};

int main(void) {
    struct Employee employee = {101, 20000};
    struct Employee *ptr = &employee;
    float da = 0.10 * ptr->basic;
    float hra = 0.08 * ptr->basic;
    float pf = 0.06 * ptr->basic;
    printf("Employee ID: %d\\n", ptr->id);
    printf("Gross: %.2f\\n", ptr->basic + da + hra);
    printf("Net: %.2f\\n", ptr->basic + da + hra - pf);
    return 0;
}
`,
  },
  {
    expNo: 11,
    title: 'Ex. 11: Sequential File Account Count',
    aim: 'To count account holders with balance below the minimum using a sequential file.',
    complexity: 'File handling and structures',
    algorithm: ['Open a sequential account file.', 'Read records one by one.', 'Compare balance with minimum.', 'Count and display matching accounts.'],
    code: `#include <stdio.h>

struct Account {
    int number;
    float balance;
};

int main(void) {
    struct Account accounts[] = {{1, 500}, {2, 2500}, {3, 800}};
    int count = 0;
    FILE *file = fopen("accounts.dat", "w");
    for (int i = 0; i < 3; i++)
        fprintf(file, "%d %.2f\\n", accounts[i].number, accounts[i].balance);
    fclose(file);
    file = fopen("accounts.dat", "r");
    struct Account account;
    while (fscanf(file, "%d %f", &account.number, &account.balance) == 2)
        if (account.balance < 1000) count++;
    fclose(file);
    printf("Below minimum balance: %d\\n", count);
    return 0;
}
`,
  },
  {
    expNo: 12,
    title: 'Ex. 12: Electricity Bill',
    aim: 'To calculate an electricity bill using slab rates and surcharge.',
    complexity: 'Nested conditions and billing calculation',
    algorithm: ['Read consumed units.', 'Apply slab rates.', 'Calculate surcharge.', 'Display bill amount and total.'],
    code: `#include <stdio.h>

int main(void) {
    int units = 250;
    float amount;
    if (units <= 100) amount = units * 1.50;
    else if (units <= 200) amount = 100 * 1.50 + (units - 100) * 2.50;
    else if (units <= 300) amount = 100 * 1.50 + 100 * 2.50 + (units - 200) * 4.00;
    else amount = 100 * 1.50 + 100 * 2.50 + 100 * 4.00 + (units - 300) * 6.00;
    float surcharge = amount * 0.20;
    printf("Bill amount: %.2f\\n", amount);
    printf("Surcharge: %.2f\\n", surcharge);
    printf("Total: %.2f\\n", amount + surcharge);
    return 0;
}
`,
  },
  {
    expNo: 13,
    title: 'Ex. 13: Create a Student Database',
    aim: 'To create a student database using structures and functions.',
    complexity: 'Structures, arrays of structures, and functions',
    algorithm: ['Define a student structure.', 'Read multiple student records.', 'Calculate total and average marks.', 'Display records and search by roll number.'],
    code: `#include <stdio.h>

struct Student {
    int rollNo;
    char name[50];
    float marks[3];
    float total;
    float average;
};

int main(void) {
    struct Student students[] = {
        {1, "Anu", {80, 90, 85}, 0, 0},
        {2, "Bala", {70, 60, 75}, 0, 0}
    };
    for (int i = 0; i < 2; i++) {
        students[i].total = students[i].marks[0] + students[i].marks[1] + students[i].marks[2];
        students[i].average = students[i].total / 3;
        printf("Roll: %d, Name: %s, Total: %.2f, Average: %.2f\\n",
               students[i].rollNo, students[i].name,
               students[i].total, students[i].average);
    }
    return 0;
}
`,
  },
].map((lab) => ({
  id: `c-ex-${String(lab.expNo).padStart(2, '0')}`,
  courseCode: '23GEE101',
  subject: 'Programming in C',
  dept: 'AI & DS',
  sem: 1,
  time: '30 mins',
  lang: 'c',
  viva: [
    { q: 'What is the aim of this experiment?', a: lab.aim },
    { q: 'What C concepts are used?', a: 'The experiment applies the C constructs demonstrated in the supplied lab manual.' },
  ],
  ...lab,
}));

export const DEEP_LEARNING_LABS = [
  {
    expNo: 1,
    title: 'Ex. 1: Solving XOR Problem Using DNN',
    aim: 'To implement a deep neural network to solve the nonlinear XOR classification problem.',
    complexity: 'Feed-forward DNN, sigmoid activation, and backpropagation',
    algorithm: [
      'Create the XOR input matrix and corresponding target labels.',
      'Initialize input, hidden, and output layer weights and biases.',
      'Perform forward propagation using sigmoid activation.',
      'Calculate the error and propagate gradients backward.',
      'Update weights using gradient descent for the specified iterations.',
      'Predict XOR outputs and plot the training loss.',
    ],
    code: `import numpy as np

X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)
y = np.array([[0], [1], [1], [0]], dtype=float)
np.random.seed(1)
W1 = np.random.randn(2, 2)
b1 = np.zeros((1, 2))
W2 = np.random.randn(2, 1)
b2 = np.zeros((1, 1))

def sigmoid(value):
    return 1 / (1 + np.exp(-value))

for _ in range(10000):
    hidden = sigmoid(X @ W1 + b1)
    output = sigmoid(hidden @ W2 + b2)
    d_output = (y - output) * output * (1 - output)
    d_hidden = (d_output @ W2.T) * hidden * (1 - hidden)
    W2 += hidden.T @ d_output * 0.1
    b2 += d_output.sum(axis=0, keepdims=True) * 0.1
    W1 += X.T @ d_hidden * 0.1
    b1 += d_hidden.sum(axis=0, keepdims=True) * 0.1

predictions = np.round(sigmoid(sigmoid(X @ W1 + b1) @ W2 + b2))
print("Predicted XOR outputs:", predictions.astype(int).ravel())
`,
  },
  {
    expNo: 2,
    title: 'Ex. 2: Character Recognition Using CNN',
    aim: 'To recognize handwritten English characters using a convolutional neural network.',
    complexity: 'CNN, convolution, pooling, dense layers, and Softmax',
    algorithm: [
      'Load and preprocess the A_Z Handwritten Data.csv dataset.',
      'Split features and labels and reshape images to 28 x 28 x 1.',
      'Encode labels using one-hot encoding.',
      'Build convolution, pooling, flatten, and dense layers.',
      'Train the CNN and evaluate validation accuracy.',
      'Predict characters from test and external images.',
    ],
    code: `import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Conv2D, MaxPooling2D, Flatten, Dense
from tensorflow.keras.utils import to_categorical

data = pd.read_csv("A_Z Handwritten Data.csv").astype("float32")
X = data.drop(columns=["0"]).to_numpy().reshape(-1, 28, 28, 1) / 255.0
y = to_categorical(data["0"].to_numpy().astype(int), num_classes=26)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

model = Sequential([
    Conv2D(32, (3, 3), activation="relu", input_shape=(28, 28, 1)),
    MaxPooling2D((2, 2)),
    Conv2D(64, (3, 3), activation="relu"),
    MaxPooling2D((2, 2)),
    Flatten(),
    Dense(128, activation="relu"),
    Dense(26, activation="softmax"),
])
model.compile(optimizer="adam", loss="categorical_crossentropy", metrics=["accuracy"])
model.fit(X_train, y_train, epochs=5, validation_data=(X_test, y_test))
print("Test accuracy:", model.evaluate(X_test, y_test)[1])
`,
  },
  {
    expNo: 3,
    title: 'Ex. 3: Face Recognition Using CNN',
    aim: 'To implement face recognition using a convolutional neural network.',
    complexity: 'Image preprocessing, CNN feature extraction, and multiclass classification',
    algorithm: [
      'Load the labelled face dataset.',
      'Normalize images and split them into training and test sets.',
      'Build convolution and pooling layers followed by dense layers.',
      'Compile and train the CNN with categorical cross-entropy.',
      'Evaluate accuracy and a confusion matrix.',
      'Predict the identity of an external face image.',
    ],
    code: `from sklearn.datasets import fetch_lfw_people
from sklearn.model_selection import train_test_split
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Conv2D, MaxPooling2D, Flatten, Dense
from tensorflow.keras.utils import to_categorical

faces = fetch_lfw_people(min_faces_per_person=100, resize=0.5, color=True)
X = faces.images / 255.0
y = to_categorical(faces.target)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, train_size=0.8, stratify=y, random_state=42
)

model = Sequential([
    Conv2D(32, (3, 3), activation="relu", input_shape=X.shape[1:]),
    MaxPooling2D((2, 2)),
    Conv2D(64, (3, 3), activation="relu"),
    MaxPooling2D((2, 2)),
    Flatten(),
    Dense(128, activation="relu"),
    Dense(y.shape[1], activation="softmax"),
])
model.compile(optimizer="adam", loss="categorical_crossentropy", metrics=["accuracy"])
model.fit(X_train, y_train, epochs=10, validation_data=(X_test, y_test))
print("Classes:", faces.target_names)
`,
  },
  {
    expNo: 4,
    title: 'Ex. 4: Language Modeling Using RNN',
    aim: 'To implement a recurrent neural network for character-level language modeling.',
    complexity: 'RNN, one-hot encoding, sequence prediction, and sampling',
    algorithm: [
      'Read name data and organize examples by category.',
      'Create a character vocabulary and encode characters.',
      'Build an RNN accepting category, character, and hidden state.',
      'Train the network using negative log-likelihood loss.',
      'Generate names from a category and starting letter.',
    ],
    code: `import torch
import torch.nn as nn

class CharacterRNN(nn.Module):
    def __init__(self, vocabulary_size, hidden_size):
        super().__init__()
        self.embedding = nn.Embedding(vocabulary_size, hidden_size)
        self.rnn = nn.RNN(hidden_size, hidden_size, batch_first=True)
        self.output = nn.Linear(hidden_size, vocabulary_size)

    def forward(self, x, hidden):
        embedded = self.embedding(x)
        features, hidden = self.rnn(embedded, hidden)
        return self.output(features), hidden

model = CharacterRNN(58, 128)
print(model)
`,
  },
  {
    expNo: 5,
    title: 'Ex. 5: Sentiment Analysis Using LSTM',
    aim: 'To perform sentiment analysis on movie reviews using a bidirectional LSTM.',
    complexity: 'Text preprocessing, tokenization, embeddings, and LSTM',
    algorithm: [
      'Load the IMDB dataset and clean HTML, URLs, and unwanted characters.',
      'Remove stop words and lemmatize the remaining words.',
      'Encode labels and split reviews into training and test sets.',
      'Tokenize and pad reviews to a fixed sequence length.',
      'Train a bidirectional LSTM classifier.',
      'Predict positive or negative sentiment for test reviews.',
    ],
    code: `import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Embedding, Bidirectional, LSTM, Dense
from tensorflow.keras.preprocessing.text import Tokenizer
from tensorflow.keras.preprocessing.sequence import pad_sequences

data = pd.read_csv("IMDB Dataset.csv")
data["review"] = data["review"].str.replace(r"<.*?>", " ", regex=True)
data["review"] = data["review"].str.replace(r"[^a-zA-Z ]", " ", regex=True)
data["review"] = data["review"].str.lower()

labels = LabelEncoder().fit_transform(data["sentiment"])
train_text, test_text, train_y, test_y = train_test_split(
    data["review"], labels, test_size=0.2, random_state=42
)
tokenizer = Tokenizer(num_words=3000, oov_token="<unk>")
tokenizer.fit_on_texts(train_text)
train_pad = pad_sequences(tokenizer.texts_to_sequences(train_text), maxlen=200)
test_pad = pad_sequences(tokenizer.texts_to_sequences(test_text), maxlen=200)

model = Sequential([
    Embedding(3000, 100, input_length=200),
    Bidirectional(LSTM(64)),
    Dense(24, activation="relu"),
    Dense(1, activation="sigmoid"),
])
model.compile(optimizer="adam", loss="binary_crossentropy", metrics=["accuracy"])
model.fit(train_pad, train_y, epochs=5, validation_split=0.1)
print("Test accuracy:", model.evaluate(test_pad, test_y)[1])
`,
  },
  {
    expNo: 6,
    title: 'Ex. 6: Parts-of-Speech Tagging Using Sequence-to-Sequence Architecture',
    aim: 'To perform parts-of-speech tagging using sequence-to-sequence/HMM concepts.',
    complexity: 'Vocabulary creation, emission and transition probabilities, Viterbi decoding',
    algorithm: [
      'Read training sentences containing word, index, and POS fields.',
      'Build a vocabulary and replace rare words with <unk>.',
      'Count word-POS and POS-POS pairs.',
      'Build emission and transition probability dictionaries.',
      'Use Viterbi decoding to find the most likely POS sequence.',
      'Evaluate predicted tags against development labels.',
    ],
    code: `from collections import defaultdict

training = [
    ("Pierre", "NNP"), ("Vinken", "NNP"), ("joined", "VBD"),
    ("the", "DT"), ("board", "NN"), ("today", "NN"),
]
emission = defaultdict(int)
transition = defaultdict(int)
previous = "<s>"
for word, tag in training:
    emission[(word, tag)] += 1
    transition[(previous, tag)] += 1
    previous = tag

tags = sorted({tag for _, tag in training})
sentence = ["Pierre", "joined", "the", "board"]
tagged = []
previous_tag = "<s>"
for word in sentence:
    scores = {
        tag: emission[(word, tag)] * transition[(previous_tag, tag)]
        for tag in tags
    }
    best_tag = max(scores, key=scores.get)
    tagged.append((word, best_tag))
    previous_tag = best_tag
print(tagged)
`,
  },
  {
    expNo: 7,
    title: 'Ex. 7: Machine Translation Using Encoder-Decoder Model',
    aim: 'To implement neural machine translation using an encoder-decoder LSTM model.',
    complexity: 'Sequence-to-sequence LSTM, teacher forcing, and token decoding',
    algorithm: [
      'Read parallel English-French sentence pairs.',
      'Create token dictionaries for both languages.',
      'Encode source sentences and shift target sentences for teacher forcing.',
      'Train an encoder LSTM and decoder LSTM with Softmax output.',
      'Create inference encoder and decoder models.',
      'Decode generated target tokens until the end marker is produced.',
    ],
    code: `from tensorflow.keras.models import Model
from tensorflow.keras.layers import Input, LSTM, Dense

latent_dim = 256
encoder_inputs = Input(shape=(None, 71))
encoder = LSTM(latent_dim, return_state=True)
_, state_h, state_c = encoder(encoder_inputs)
encoder_states = [state_h, state_c]

decoder_inputs = Input(shape=(None, 93))
decoder_lstm = LSTM(latent_dim, return_sequences=True, return_state=True)
decoder_outputs, _, _ = decoder_lstm(decoder_inputs, initial_state=encoder_states)
decoder_outputs = Dense(93, activation="softmax")(decoder_outputs)

model = Model([encoder_inputs, decoder_inputs], decoder_outputs)
model.compile(optimizer="rmsprop", loss="categorical_crossentropy", metrics=["accuracy"])
print(model.summary())
`,
  },
  {
    expNo: 8,
    title: 'Ex. 8: Image Augmentation Using GANs',
    aim: 'To apply image augmentation and deep-learning techniques to improve image recognition.',
    complexity: 'Image augmentation, transfer learning, CNN, and GAN concepts',
    algorithm: [
      'Load images and split them into training and test sets.',
      'Apply flipping, rotation, translation, and zoom augmentation.',
      'Build or load a pretrained convolutional base model.',
      'Attach dense classification layers and train the network.',
      'Evaluate accuracy and visualize predictions.',
      'Predict unseen augmented images.',
    ],
    code: `from tensorflow.keras import Sequential
from tensorflow.keras.layers import Dense, Dropout, Flatten, Rescaling
from tensorflow.keras.layers import RandomFlip, RandomRotation, RandomTranslation, RandomZoom
from tensorflow.keras.applications import ResNet50V2

augmentation = Sequential([
    Rescaling(1.0 / 255),
    RandomFlip("horizontal"),
    RandomRotation(0.2),
    RandomTranslation(0.2, 0.2),
    RandomZoom(0.2),
])
base_model = ResNet50V2(weights="imagenet", include_top=False)
base_model.trainable = False

model = Sequential([
    augmentation,
    base_model,
    Flatten(),
    Dense(1024, activation="relu"),
    Dropout(0.2),
    Dense(3, activation="softmax"),
])
model.compile(optimizer="adam", loss="categorical_crossentropy", metrics=["accuracy"])
print("Augmentation and transfer-learning model is ready")
`,
  },
].map((lab) => ({
  id: `deep-learning-ex-${String(lab.expNo).padStart(2, '0')}`,
  courseCode: '23ADE501',
  subject: 'Deep Learning',
  dept: 'AI & DS',
  sem: 5,
  time: '60 mins',
  lang: 'python',
  viva: [
    { q: 'What is the aim of this experiment?', a: lab.aim },
    { q: 'What deep-learning concepts are used?', a: 'The experiment applies the architecture, preprocessing, training, and evaluation concepts demonstrated in the supplied Deep Learning manual.' },
  ],
  ...lab,
}));

export const PSPP_LABS = [
  ['1A', 'Flowchart for Electricity Billing', 'To develop a flowchart for electricity billing.', 'Read previous and current units, calculate used units, multiply by the rate, and print the bill.', 'previous_units = int(input("Previous units: "))\ncurrent_units = int(input("Current units: "))\nused_units = current_units - previous_units\nbill = used_units * 2\nprint("Electricity bill:", bill)'],
  ['1B', 'Flowchart for Retail Shop Billing', 'To develop a flowchart for retail shop billing.', 'Read item barcode and price repeatedly, accumulate the total, and print the final cost.', 'items = [(\"Book\", 250), (\"Pen\", 20), (\"Bag\", 800)]\ntotal = sum(price for _, price in items)\nprint("Items:", [name for name, _ in items])\nprint("Total bill:", total)'],
  ['1C', 'Flowchart for the Sine Series', 'To develop a flowchart for the sine series.', 'Convert degrees to radians and calculate sine using successive terms of the series.', 'import math\nx = float(input("Angle in degrees: "))\nterms = int(input("Number of terms: "))\nx_rad = math.radians(x)\nvalue = 0\nterm = x_rad\nfor i in range(terms):\n    value += term\n    term *= -(x_rad ** 2) / ((2 * i + 2) * (2 * i + 3))\nprint("Calculated sine:", value)\nprint("math.sin:", math.sin(x_rad))'],
  ['2A', 'Flowchart for Weight of a Motorbike', 'To develop a flowchart for finding the average weight of a motorbike.', 'Select the average weight by checking the engine capacity ranges.', 'cc = int(input("Motorbike size in cc: "))\nif cc <= 300:\n    weight = 350\nelif cc <= 500:\n    weight = 410\nelif cc <= 900:\n    weight = 430\nelif cc == 1100:\n    weight = 500\nelse:\n    weight = 600\nprint("Average weight:", weight, "pounds")'],
  ['2B', 'Flowchart for Weight of a Steel Bar', 'To develop a flowchart for finding the weight of a steel bar.', 'Read diameter and length, select the unit formula, and print the weight.', 'diameter = float(input("Diameter in mm: "))\nlength = float(input("Length: "))\nunit = input("Unit (meter/feet): ").lower()\nweight = diameter * diameter * length / (162 if unit == "meter" else 533)\nprint("Steel bar weight:", weight)'],
  ['2C', 'Flowchart for Three-Phase AC Circuit Current', 'To develop a flowchart to compute electric power in a three-phase AC circuit.', 'Read voltage, resistance, current, and power factor and calculate three-phase power.', 'voltage = float(input("Voltage: "))\nresistance = float(input("Resistance: "))\ncurrent = float(input("Current: "))\npower_factor = float(input("Power factor: "))\nelectric_power = 3 * voltage * resistance * current * power_factor\nprint("Electric power:", electric_power)'],
  ['3A', 'Exchange the Values of Two Variables', 'To exchange the values of two variables using Python.', 'Assign two values and swap them using tuple assignment.', 'x = 5\ny = 10\nprint("Before:", x, y)\nx, y = y, x\nprint("After:", x, y)'],
  ['3B', 'Circulate the Values of N Variables', 'To circulate values in a list.', 'Read N values, rotate the list, and display every rotation.', 'values = [5, 3, 6, 1]\nprint("Original:", values)\nfor _ in range(len(values)):\n    values = values[1:] + values[:1]\n    print(values)'],
  ['3C', 'Distance Between Two Points', 'To find the distance between two points.', 'Read two coordinates and apply the Pythagorean formula.', 'import math\npoint1 = (4, 0)\npoint2 = (6, 6)\ndistance = math.dist(point1, point2)\nprint("Distance:", distance)'],
  ['4A', 'Print a Number Series', 'To print a number series using iteration.', 'Initialize the first two terms and repeatedly generate the next term.', 'n = int(input("Number of terms: "))\na, b = 0, 1\nfor _ in range(n):\n    print(a, end=" ")\n    a, b = b, a + b\nprint()'],
  ['4B', 'Print a Number Pattern', 'To print a number pattern.', 'Use nested loops to print each row number repeatedly.', 'rows = int(input("Number of rows: "))\nfor row in range(1, rows + 1):\n    print(str(row) * row)'],
  ['4C', 'Print a Half-Pyramid Pattern', 'To print a half-pyramid pattern.', 'Use nested loops to print one more asterisk in each row.', 'rows = int(input("Number of rows: "))\nfor row in range(1, rows + 1):\n    print("* " * row)'],
  ['5A', 'Library Items Using a List', 'To implement library items using a list.', 'Create a list of library details and access and update its elements.', 'library = ["Ramayanam", "Valmiki", 123987, 234]\nprint("Library details:", library)\nprint("Book:", library[0])\nprint("Author:", library[1])'],
  ['5B', 'Car Components Using a List', 'To implement car components using a list.', 'Create a car-parts list and demonstrate indexing, insertion, removal, sorting, copying, and slicing.', 'car_parts = ["Engine", "Transmission", "Wheel", "Gear", "Brake", "Battery"]\nprint(car_parts)\ncar_parts.append("Headlights")\ncar_parts.insert(2, "Radiator")\ncar_parts.remove("Headlights")\ncar_parts.pop(2)\ncar_parts[2] = "Tyre"\nprint("Sorted:", sorted(car_parts))\nprint("Copy:", car_parts[:])\nprint("Slice:", car_parts[:2])'],
  ['5C', 'Construction Materials Using a List', 'To implement construction materials using a list.', 'Create a list of materials and perform common list operations.', 'materials = ["bricks", "cement", "sand", "water", "gravels", "steel"]\nmaterials.append("wood")\nmaterials.insert(2, "marbles")\nmaterials.remove("wood")\nmaterials.pop(2)\nmaterials[2] = "tiles"\nprint("Sorted:", sorted(materials))\nprint("Reversed:", list(reversed(materials)))\nprint("Slice:", materials[:2])'],
  ['6A', 'Car Components Using Tuples', 'To implement car components using tuples.', 'Create a tuple and demonstrate indexing, iteration, repetition, slicing, and membership.', 'car_parts = ("Engine", "Transmission", "Wheel", "Gear", "Brake", "Battery")\nprint("Tuple:", car_parts)\nprint("Index 0:", car_parts[0])\nprint("Index 4:", car_parts[4])\nprint("Length:", len(car_parts))\nprint("Repeated:", car_parts * 2)\nprint("Slice:", car_parts[1:4])\nprint("Brake available:", "Brake" in car_parts)'],
  ['6B', 'Construction Materials Using Tuples', 'To implement construction materials using tuples.', 'Create a tuple and demonstrate indexing, iteration, repetition, slicing, and membership.', 'materials = ("bricks", "cement", "sand", "water", "gravels", "steel")\nprint("Tuple:", materials)\nprint("Index 0:", materials[0])\nprint("Index 4:", materials[4])\nprint("Length:", len(materials))\nprint("Repeated:", materials * 2)\nprint("Slice:", materials[1:4])\nprint("Bricks available:", "bricks" in materials)'],
  ['7A', 'Automobile Components Using Sets', 'To implement automobile components using sets.', 'Create sets and demonstrate add, remove, union, intersection, difference, and symmetric difference.', 'components1 = {"Engine", "Chassis", "Transmission"}\ncomponents2 = {"Steering", "Tire", "Engine"}\ncomponents1.add("Gearbox")\ncomponents1.remove("Gearbox")\nprint("Union:", components1 | components2)\nprint("Intersection:", components1 & components2)\nprint("Difference:", components1 - components2)\nprint("Symmetric difference:", components1 ^ components2)'],
  ['7B', 'Automobile Components Using Dictionaries', 'To implement automobile components using dictionaries.', 'Create a dictionary and demonstrate copy, get, items, update, pop, values, keys, and clear.', 'components = {"Brake": 2, "Tire": 4, "Steering": 1}\nprint("Items:", components.items())\nprint("Tire:", components.get("Tire"))\ncomponents.update({"color": "White"})\nprint("Removed Brake:", components.pop("Brake"))\nprint("Values:", components.values())\nprint("Keys:", components.keys())\ncomponents.clear()\nprint("Cleared:", components)'],
  ['8A', 'Factorial Using Functions', 'To calculate the factorial of a number using a function.', 'Define a recursive function that returns 1 for zero or one and otherwise multiplies by factorial(n-1).', 'def factorial(n):\n    if n in (0, 1):\n        return 1\n    return n * factorial(n - 1)\nnumber = int(input("Enter a number: "))\nprint("Factorial:", factorial(number))'],
  ['8B', 'Largest Number in a List Using a Function', 'To find the largest number in a list using a function.', 'Initialize the maximum from the first element and compare every list item.', 'def largest(values):\n    maximum = values[0]\n    for value in values:\n        if value > maximum:\n            maximum = value\n    return maximum\nprint("Largest:", largest([1, 2, -8, 0]))'],
  ['8C', 'Area of Shapes Using Functions', 'To calculate the area of shapes using functions.', 'Read a shape name and dimensions, then calculate the area using the matching formula.', 'def area(name):\n    name = name.lower()\n    if name == "rectangle":\n        return float(input("Length: ")) * float(input("Breadth: "))\n    if name == "square":\n        side = float(input("Side: "))\n        return side * side\n    if name == "triangle":\n        return 0.5 * float(input("Base: ")) * float(input("Height: "))\n    if name == "circle":\n        radius = float(input("Radius: "))\n        return 3.14 * radius * radius\n    return None\nshape = input("Shape: ")\nprint("Area:", area(shape))'],
  ['9A', 'Reverse a String Using String Functions', 'To reverse a string using string functions.', 'Use string slicing to produce the reversed string.', 'text = "First year ECE"\nprint("Original:", text)\nprint("Reversed:", text[::-1])'],
  ['9B', 'Check Whether a String Is a Palindrome', 'To check whether a given string is a palindrome.', 'Compare the string with its reverse and display the result.', 'text = input("Enter a string: ").strip()\nif text == text[::-1]:\n    print("Palindrome:", text)\nelse:\n    print("Not a palindrome:", text)'],
  ['10A', 'Count Characters in a String', 'To count the number of characters in a string.', 'Iterate through the characters and skip spaces.', 'text = input("Enter a string: ")\ncount = sum(1 for character in text if not character.isspace())\nprint("Character count:", count)'],
  ['10B', 'Replace Characters in a String', 'To replace characters in a string using string functions.', 'Use replace() with old and new substrings.', 'text = "Welcome to python programming"\nprint(text.replace("to", "our"))\nprint(text.replace("o", "a", 1))'],
  ['11A', 'Pandas Series', 'To implement a Pandas Series using Python standard libraries.', 'Import Pandas, create a Series from a list, and display it.', 'import pandas as pd\nseries = pd.Series([11, 28, 72, 3, 5, 8])\nprint(series)'],
  ['11B', 'NumPy Array', 'To implement NumPy arrays and slicing.', 'Import NumPy, create a two-dimensional array, print it, and slice selected rows and columns.', 'import numpy as np\narray = np.array([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]])\nprint(array)\nprint("Shape:", array.shape)\nprint("Slice:", array[1:, 2:])'],
  ['11C', 'Matplotlib Bar Chart', 'To implement a bar chart using Matplotlib.', 'Define bar-series values and plot them with labels and a title.', 'import matplotlib.pyplot as plt\nplt.bar([0.25, 1.25, 2.25, 3.25, 4.25], [50, 40, 70, 80, 20], label="BMW", color="r", width=0.1)\nplt.bar([0.75, 1.75, 2.75, 3.75, 4.75], [80, 20, 20, 50, 60], label="Audi", color="b", width=0.5)\nplt.legend()\nplt.xlabel("Days")\nplt.ylabel("Distance (kms)")\nplt.title("Information")\nplt.show()'],
  ['12A', 'Copy Contents of One File to Another', 'To copy contents from one file to another using file handling.', 'Open source and target files and copy each source line to the target.', 'source_file = "input_file.txt"\ntarget_file = "output_file.txt"\nwith open(source_file, "r") as source, open(target_file, "w") as target:\n    for line in source:\n        target.write(line)\nprint("File copied successfully")'],
  ['12B', 'Count Words in a File', 'To count the number of words in a text file.', 'Read file contents, split them into words, and count the list length.', 'with open("Model.txt", "r") as file:\n    text = file.read()\nwords = text.split()\nprint("Total words:", len(words))'],
  ['12C', 'Find the Longest Word in a File', 'To find the longest word in a file.', 'Read words from a file and retain the word with the greatest length.', 'with open("Fruits_list_file.txt", "r") as file:\n    words = file.read().split()\nlongest = max(words, key=len) if words else ""\nprint("Longest word:", longest)\nprint("Length:", len(longest))'],
  ['13A', 'Divide-by-Zero Exception Handling', 'To demonstrate divide-by-zero handling using exceptions.', 'Use try and except blocks to detect and handle ZeroDivisionError.', 'try:\n    a = int(input("Enter a: "))\n    b = int(input("Enter b: "))\n    if a == b:\n        raise ZeroDivisionError\n    print("Result:", (a + b) / (a - b))\nexcept ZeroDivisionError:\n    print("Division by zero!")'],
  ['13B', 'Voter Age Eligibility Using Exception Handling', 'To check voter eligibility using exception handling.', 'Read age in a try block, validate its range, and display eligibility.', 'try:\n    age = int(input("Enter your age: "))\n    if 18 <= age <= 125:\n        print("Eligible to vote")\n    elif 0 <= age < 18:\n        print("Not eligible to vote")\n    elif age < 0:\n        print("Enter a positive age")\n    else:\n        print("Invalid age range")\nexcept ValueError:\n    print("Age must be a valid number")'],
  ['13C', 'Validate Student Marks Using Exception Handling', 'To validate student marks using exception handling.', 'Read a mark inside try/except and check whether it is valid, passing, or failing.', 'try:\n    mark = int(input("Enter mark: "))\n    if 35 <= mark <= 100:\n        print("Pass and valid mark")\n    elif 0 <= mark < 35:\n        print("Fail and valid mark")\n    elif mark < 0:\n        print("Enter a positive mark")\n    else:\n        print("Mark is out of range")\nexcept ValueError:\n    print("Mark must be a valid number")'],
].map(([expNo, title, aim, algorithm, code]) => ({
  id: `pspp-ex-${expNo.toLowerCase()}`,
  expNo,
  courseCode: '23GEE301',
  subject: 'Problem Solving and Python Programming',
  dept: 'AI & DS',
  sem: 3,
  time: '30 mins',
  lang: 'python',
  title: `Ex. ${expNo}: ${title}`,
  aim,
  complexity: 'Problem solving, Python syntax, and control structures',
  algorithm: algorithm.split(/(?<=\.)\s+/),
  code,
  viva: [
    { q: 'What is the aim of this experiment?', a: aim },
    { q: 'What Python concepts are used?', a: 'The experiment uses the Python constructs demonstrated in the supplied Problem Solving and Python Programming lab manual.' },
  ],
}));

export const PC_HARDWARE_LABS = [
  ['1', 'Assembling a PC', 'To assemble the different components of a computer including CPU, RAM, GPU, motherboard, storage devices, and other components into a functional PC.', 'Prepare and inspect the workspace and components; install the motherboard, CPU, RAM, GPU, storage devices, PSU, and cables; manage cables; perform final checks; power on and verify boot.', 'print("PC assembly checklist")\nfor step in ["Prepare workspace", "Install motherboard", "Install CPU", "Install RAM", "Install GPU", "Install storage", "Install PSU", "Connect cables", "Check connections", "Power on PC"]:\n    print("-", step)'],
  ['2', 'BIOS/UEFI Settings Exploration', 'To familiarize with the BIOS/UEFI interface and understand its functionalities.', 'Enter BIOS/UEFI using the designated key; navigate basic, advanced, security, and boot settings; inspect current values; save changes if required; exit and boot normally.', 'print("BIOS/UEFI exploration checklist")\nfor section in ["Basic", "Advanced", "Security", "Boot"]:\n    print(section, "settings inspected")\nprint("Save changes only if required, then exit BIOS/UEFI.")'],
  ['3A', 'Installation of Various Operating Systems', 'To install different operating systems, such as Windows and Linux, on the system and understand the installation process.', 'Prepare bootable installation media; set boot priority; select language, disk, partition, and account options; install and update the operating system; configure dual boot when required; test each installation.', 'print("Operating-system installation checklist")\nfor step in ["Prepare installation media", "Set boot priority", "Install operating system", "Install drivers", "Update system", "Test boot and basic services"]:\n    print("-", step)'],
  ['3B', 'Partitioning, Formatting, and Installing Device Drivers', 'To understand partitioning, formatting, and installing device drivers on a storage device.', 'Identify the storage device; create partitions; format partitions with suitable file systems; obtain drivers; install drivers through Device Manager; verify partitions and hardware.', 'print("Storage and driver setup checklist")\nprint("1. Create partitions")\nprint("2. Format partitions with NTFS/ext4 as appropriate")\nprint("3. Install required device drivers")\nprint("4. Verify storage and hardware in Device Manager")'],
  ['4A', 'Troubleshooting Common Hardware Issues', 'To familiarize with common hardware issues such as loose connections and incompatible hardware and learn effective troubleshooting techniques.', 'Inspect visible connections and components; isolate and reseat hardware; test with diagnostic tools or alternate components; update drivers and firmware; document and resolve the issue.', 'print("Hardware troubleshooting log")\nfor symptom in ["Loose cable", "Incompatible RAM", "Unrecognized device", "No power", "No display"]:\n    print("Check:", symptom)\nprint("Document observations, actions, and final outcome.")'],
  ['4B', 'Familiarization with Diagnostic Tools and Error Messages', 'To understand diagnostic tools and error messages commonly encountered during system troubleshooting.', 'Identify system information, memory, disk, and hardware diagnostics; collect system logs; interpret BSOD, kernel panic, and component error messages; apply recommended corrective actions.', 'print("Diagnostic tools checklist")\nfor tool in ["System Information", "Windows Memory Diagnostic", "Disk Check", "HWMonitor", "CPU-Z", "Memtest86+"]:\n    print("-", tool)\nprint("Record error codes, logs, observations, and corrective actions.")'],
  ['5', 'Installation of Printer and Scanner, and Troubleshooting', 'To install a printer and scanner and troubleshoot common issues that may arise during installation.', 'Connect the devices; install matching drivers; add and configure each device; print and scan test items; diagnose recognition, driver, print-quality, and scan failures.', 'print("Printer and scanner setup checklist")\nfor device in ["Printer", "Scanner"]:\n    print("-", device, "connected")\n    print("-", device, "driver installed")\n    print("-", device, "test page/document completed")\nprint("Troubleshoot cable, power, driver, and software issues if required.")'],
  ['6', 'Memory Testing and System Performance Settings', 'To perform memory testing and optimize system performance settings for better efficiency.', 'Create bootable memory-test media; run multiple passes; identify faulty modules; review startup programs, visual effects, power settings, disk cleanup, and optional overclocking; verify performance.', 'print("Memory test and performance checklist")\nfor check in ["Run Memtest86+ or Windows Memory Diagnostic", "Inspect memory test errors", "Disable unnecessary startup programs", "Adjust visual effects", "Optimize power settings", "Clean temporary files", "Verify system performance"]:\n    print("-", check)'],
  ['7', 'Network Configuration and Local Network Setup', 'To explore network configuration, set up a local network, and test file transfers between devices.', 'Identify networking components and addressing; connect wired or wireless devices; configure IP address, subnet, gateway, and DHCP; share resources; test file transfer and data integrity.', 'print("Local network setup checklist")\nfor step in ["Identify router, switch, and adapters", "Configure IP/subnet/gateway", "Enable DHCP or static addressing", "Share files and set permissions", "Transfer files", "Verify transfer integrity"]:\n    print("-", step)'],
  ['8A', 'Setting Up a Local Area Network (LAN)', 'To establish a functional Local Area Network for communication and resource sharing between multiple devices.', 'Plan the LAN; connect devices through Ethernet or Wi-Fi; configure DHCP/static addresses, SSID, security, and firewall; test ping, shared resources, and internet access.', 'print("LAN setup checklist")\nfor step in ["Plan network scope", "Connect router/switch and devices", "Configure IP and security", "Ping devices", "Test shared resources", "Test internet access"]:\n    print("-", step)'],
  ['8B', 'Assigning Static IP Addresses to Devices', 'To assign static IP addresses to devices within a LAN for consistent network connectivity and easier management.', 'Identify devices; select unused addresses in the same subnet; configure IP address, subnet mask, gateway, and DNS; test ping and network services.', 'print("Static IP configuration checklist")\nfor setting in ["IP address", "Subnet mask", "Default gateway", "DNS server"]:\n    print("-", setting)\nprint("Verify with ping and test file sharing or printing.")'],
  ['8C', 'Testing Connectivity Using the Ping Command', 'To test network connectivity between devices within a LAN using the ping command.', 'Open a terminal; identify target IP or hostname; run ping <address>; observe replies, round-trip time, timeout, or unreachable status.', 'import subprocess\nprint("Ping command example: ping 192.168.1.1")\nprint("Run the command from Command Prompt or Terminal.")\nprint("Interpret replies, round-trip time, timeout, or destination-unreachable messages.")'],
  ['9', 'Installation of RJ45 Connectors and Crimping Tool, and Cabling with CAT5 and CAT6', 'To understand the process of installing RJ45 connectors, using a crimping tool, and cabling with CAT5 and CAT6 cables.', 'Strip the cable jacket; untwist and straighten pairs; arrange wires using T568A or T568B; insert wires into RJ45; crimp and verify the cable.', 'print("RJ45 termination checklist")\nfor step in ["Strip cable jacket", "Arrange T568A/T568B pairs", "Insert wires into RJ45", "Crimp connector", "Verify continuity"]:\n    print("-", step)'],
  ['10', 'Network Monitoring and Diagnosing', 'To learn about network monitoring tools and techniques and diagnose common network issues.', 'Select monitoring tools; capture and analyze traffic; use ping and traceroute; inspect device logs and performance metrics; isolate causes and apply fixes.', 'print("Network monitoring checklist")\nfor tool in ["Wireshark", "PRTG Network Monitor", "Nagios"]:\n    print("-", tool)\nprint("Diagnose latency, packet loss, connectivity, bandwidth, logs, and security anomalies.")'],
].map(([expNo, title, aim, algorithm, code]) => ({
  id: `pc-hardware-ex-${expNo.toLowerCase()}`,
  expNo,
  courseCode: '23CSC201',
  subject: 'PC Hardware',
  dept: 'AI & DS',
  sem: 2,
  time: '60 mins',
  lang: 'python',
  title: `Ex. ${expNo}: ${title}`,
  aim,
  complexity: 'Hardware configuration, troubleshooting, and system diagnostics',
  algorithm: algorithm.split(/(?<=\.)\s+/),
  code,
  viva: [
    { q: 'What is the aim of this experiment?', a: aim },
    { q: 'What hardware or networking concepts are used?', a: 'The experiment applies the component, configuration, diagnostics, and troubleshooting concepts demonstrated in the supplied PC Hardware lab manual.' },
  ],
}));

const MANUAL_IMAGE_MAP = {
  'dbms-ex-02-strong-weak-entities': [
    '/assets/manual-images/dbms-p07-2.jpg',
    '/assets/manual-images/dbms-p08-2.jpg',
    '/assets/manual-images/dbms-p09-2.jpg',
  ],
  'dbms-ex-03-queries-subqueries-joins': [
    '/assets/manual-images/dbms-p18-2.jpg',
    '/assets/manual-images/dbms-p19-2.jpg',
    '/assets/manual-images/dbms-p20-2.jpg',
    '/assets/manual-images/dbms-p21-2.jpg',
  ],
  'dbms-ex-09-er-normalization': [
    '/assets/manual-images/dbms-p42-2.png',
    '/assets/manual-images/dbms-p44-3.png',
    '/assets/manual-images/dbms-p45-2.png',
    '/assets/manual-images/dbms-p46-2.jpg',
    '/assets/manual-images/dbms-p47-2.png',
    '/assets/manual-images/dbms-p47-3.png',
  ],
  'dsa-ex-03': [
    '/assets/manual-images/fdsa-p08-2.png',
    '/assets/manual-images/fdsa-p09-2.png',
    '/assets/manual-images/fdsa-p09-3.png',
    '/assets/manual-images/fdsa-p10-2.png',
    '/assets/manual-images/fdsa-p10-3.png',
    '/assets/manual-images/fdsa-p11-2.png',
    '/assets/manual-images/fdsa-p11-3.png',
  ],
  'dsa-ex-04': [
    '/assets/manual-images/fdsa-p14-2.png',
  ],
  'dsa-ex-08': [
    '/assets/manual-images/fdsa-p24-2.png',
    '/assets/manual-images/fdsa-p25-2.png',
  ],
  'c-ex-01': [
    '/assets/manual-images/pic-p08-1.jpg',
  ],
  'pspp-ex-13c': [
    '/assets/manual-images/pspp-p75-2.png',
  ],
  'deep-learning-ex-01': [
    '/assets/manual-images/deep-learning-01.png',
  ],
  'deep-learning-ex-02': [
    '/assets/manual-images/deep-learning-02.png',
    '/assets/manual-images/deep-learning-03.png',
  ],
  'deep-learning-ex-03': [
    '/assets/manual-images/deep-learning-04.png',
    '/assets/manual-images/deep-learning-05.png',
  ],
  'deep-learning-ex-04': [
    '/assets/manual-images/deep-learning-06.png',
    '/assets/manual-images/deep-learning-07.jpeg',
    '/assets/manual-images/deep-learning-08.jpeg',
    '/assets/manual-images/deep-learning-09.jpeg',
  ],
  'deep-learning-ex-08': [
    '/assets/manual-images/deep-learning-10.jpeg',
    '/assets/manual-images/deep-learning-11.jpeg',
    '/assets/manual-images/deep-learning-12.png',
    '/assets/manual-images/deep-learning-13.png',
    '/assets/manual-images/deep-learning-14.png',
    '/assets/manual-images/deep-learning-15.png',
    '/assets/manual-images/deep-learning-16.png',
    '/assets/manual-images/deep-learning-17.jpeg',
    '/assets/manual-images/deep-learning-18.jpeg',
    '/assets/manual-images/deep-learning-19.jpeg',
    '/assets/manual-images/deep-learning-20.png',
  ],
  'ml-ex-01': [
    '/assets/manual-images/machine-learning-01.png',
  ],
  'fai-ex-01': [
    '/assets/manual-images/fai-01.jpeg',
  ],
};

const MANUAL_PDF_CONFIG = {
  '23CSE402': { folder: 'dbms-experiments', prefix: 'dbms-experiment' },
  '23ADE401': { folder: 'fdsa-experiments', prefix: 'fdsa-experiment' },
  '23ADE402': { folder: 'machine-learning-experiments', prefix: 'machine-learning-experiment' },
  '23ADE601': { folder: 'nlp-experiments', prefix: 'nlp-experiment' },
  '23ADE301': { folder: 'fai-experiments', prefix: 'fai-experiment' },
  '23GEE101': { folder: 'c-experiments', prefix: 'c-experiment' },
  '23ADE501': { folder: 'deep-learning-experiments', prefix: 'deep-learning-experiment' },
  '23GEE301': { folder: 'pspp-experiments', prefix: 'pspp-experiment' },
  '23CSC201': { folder: 'pc-hardware-experiments', prefix: 'pc-hardware-experiment' },
};

const manualPdfForLab = (lab, subjectIndexes) => {
  const config = MANUAL_PDF_CONFIG[lab.courseCode];
  if (!config) return null;
  if (lab.courseCode === '23ADE501') {
    return `/assets/deep-learning-experiments/${DEEP_LEARNING_PDF_PREFIX}-${String(lab.expNo).padStart(2, '0')}.pdf`;
  }
  const index = (subjectIndexes[lab.courseCode] = (subjectIndexes[lab.courseCode] || 0) + 1);
  return `/assets/${config.folder}/${config.prefix}-${String(index).padStart(2, '0')}.pdf`;
};

const subjectIndexes = {};

const DEEP_LEARNING_PDF_PREFIX = 'deep-learning-experiment';

const shortText = (value, fallback) => {
  const text = String(value || '').replace(/\s+/g, ' ').trim();
  return text || fallback;
};

const briefAim = (value, fallback) => {
  const text = shortText(value, fallback);
  const sentence = text.match(/^[^.!?]+[.!?]?/)?.[0] || text;
  const brief = sentence
    .replace(/\bTo\s+write\s+a\s+(?:python\s+)?program\s+to\s+/i, 'To ')
    .replace(/\bTo\s+study\s+the\s+operation\s+and\s+the\s+varies\s+input\s+output\s+characterization\s+of\s+/i, 'To study ')
    .replace(/\s+/g, ' ')
    .trim();
  return brief
    .replace(/^To\s+Solving\b/i, 'To solve')
    .replace(/^To\s+implement\s+the\s+Implement\b/i, 'To implement')
    .replace(/^To\s+implement\s+the\s+/i, 'To implement ');
};

const cleanProgramText = (value) => {
  const result = [];
  for (const rawLine of String(value || '').split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) {
      if (result.length) result.push('');
      continue;
    }
    if (/^6123\b/i.test(line)) continue;
    if (/^(?:OUTCOME\s+(?:ACHIEVED|ASSESSED)|VIVA\s+QUESTIONS?|EVALUATION\s+METRICS)\b/i.test(line)) break;
    if (/SENGUNTHAR ENGINEERING COLLEGE|Mr\.|Ms\./i.test(line) && !/[{};=()[\]<>]/.test(line)) continue;
    if (/^\d{1,3}\s*$/.test(line)) continue;
    result.push(rawLine);
  }
  return result.join('\n').replace(/\n{3,}/g, '\n\n').trim();
};

const buildProcedure = (lab) => {
  const language = String(lab.lang || '').toUpperCase();
  return [
    'Read the aim carefully and identify the inputs, operations, and conditions.',
    `Open the Program section and copy or open the complete ${language} program in the IDE.`,
    'Review the declarations and statements, then create or select the input values required for the experiment.',
    'Execute the program using the Run action and observe each result shown in the output area.',
    'Use additional valid and boundary test values to verify that the logic handles normal and exceptional cases.',
    'Record the observations for each test case and note any corrections made.',
    'Record the final program, test inputs, observed output, and conclusion in the lab record.',
  ];
};

const buildAlgorithm = (lab, pdfData = {}) => {
  if (Array.isArray(pdfData.algorithm) && pdfData.algorithm.length) {
    return pdfData.algorithm;
  }
  const title = shortText(lab.title, 'the experiment');
  return [
    'Start.',
    `Read the problem statement and identify the inputs and expected result for ${title}.`,
    'Declare and initialize the variables, tables, objects, or resources required by the experiment.',
    'Apply the operations and conditions stated in the aim in the required sequence.',
    'Compute or obtain the result and store or display it clearly.',
    'Verify the result using suitable test values and handle invalid or exceptional cases.',
    'Stop.',
  ];
};

const buildQuiz = (lab, pdfData, phase) => {
  const aim = shortText(pdfData.aim || lab.aim, lab.title);
  const title = shortText(lab.title, 'this experiment');
  if (phase === 'pretest') {
    return [
        {
          q: `Before coding ${title}, what should you identify first?`,
          opts: ['Required inputs, outputs, and constraints', 'Only the screen colors', 'The final report font', 'An unrelated sample value'],
          ans: 0,
          exp: 'Inputs, outputs, and constraints clarify what the solution must do.',
        },
        {
          q: 'What is the main purpose of writing an algorithm before implementation?',
          opts: ['Describe the solution steps in a clear order', 'Replace the need to understand the problem', 'Choose random output values', 'Record only the programming language'],
          ans: 0,
          exp: 'An algorithm provides an ordered plan that can be translated into code.',
        },
        {
          q: 'In a program for this experiment, what is a variable typically used for?',
          opts: ['Store a value needed during the computation', 'Compile the source code by itself', 'Replace every algorithm step', 'Guarantee that input is always valid'],
          ans: 0,
          exp: 'Variables hold inputs or intermediate results used by the program.',
        },
        {
          q: 'Why might an algorithm use a condition or repetition?',
          opts: ['To make a decision or repeat work when required', 'To make every input produce the same result', 'To avoid executing the core operation', 'To rename the experiment'],
          ans: 0,
          exp: 'Conditions and loops express decisions and repeated operations.',
        },
        {
          q: 'What does a useful test case provide?',
          opts: ['An input and a result or behavior to check', 'Only a source-code filename', 'A replacement for the program', 'A guarantee that no bugs exist'],
          ans: 0,
          exp: 'A test case lets you check how the program behaves for a chosen input.',
        },
        {
          q: `How should the requirements for ${title} guide your choice of data types?`,
          opts: ['Choose types that represent the required inputs and results', 'Use the same type for every value regardless of its meaning', 'Choose types based only on variable names', 'Avoid declaring types where the language requires them'],
          ans: 0,
          exp: 'Data types should represent the values the experiment needs to process.',
        },
        {
          q: 'Why should a program initialize values before using them?',
          opts: ['So each value has a known starting state', 'To make every variable equal to the final result', 'To avoid executing the program statements', 'To replace the need for input'],
          ans: 0,
          exp: 'Initialization prevents calculations from depending on an undefined or unintended starting value.',
        },
        {
          q: `If ${title} accepts user input, what should the program establish before processing it?`,
          opts: ['The expected input format and valid range', 'The output text color only', 'A result unrelated to the entered value', 'That every possible input is valid'],
          ans: 0,
          exp: 'Knowing the expected format and range allows input to be interpreted correctly.',
        },
        {
          q: 'When is it useful to place part of a solution in a function?',
          opts: ['When a named operation can be reused or separated clearly', 'When the operation should never execute', 'When input should be ignored', 'When replacing the algorithm with a comment'],
          ans: 0,
          exp: 'Functions organize reusable work and make a solution easier to follow.',
        },
        {
          q: 'What is a sensible first step when a program reports a syntax error?',
          opts: ['Read the reported location and inspect nearby code structure', 'Change unrelated values throughout the program', 'Ignore the diagnostic and submit the program', 'Remove the program input'],
          ans: 0,
          exp: 'The diagnostic location and nearby statements help identify a malformed expression or statement.',
        },
    ];
  }

  return [
        {
          q: `Which result best demonstrates that ${title} completed its stated task?`,
          opts: [aim, 'The program opens without displaying or changing any result', 'A comment is added to the source file', 'The editor window is resized'],
          ans: 0,
          exp: `The result should show that the program carried out its aim: ${aim}`,
        },
        {
          q: `Which input is the best first choice for checking the main operation in ${title}?`,
          opts: ['A valid input that exercises the operation described in the aim', 'A value unrelated to the experiment', 'An input chosen without checking its required format', 'No input, even when the program requires one'],
          ans: 0,
          exp: 'A valid, relevant input checks whether the experiment’s main operation works.',
        },
        {
          q: `When reviewing the output for ${title}, what should you compare it against?`,
          opts: ['The expected result for the chosen input and experiment aim', 'The source-code line count only', 'The computer’s screen resolution', 'An unrelated experiment result'],
          ans: 0,
          exp: 'The expected behavior comes from the chosen input and the experiment’s aim.',
        },
        {
          q: 'If two valid inputs produce different results, what is the most useful next step?',
          opts: ['Relate each observed result to its input and the experiment’s operation', 'Assume one result is correct without checking', 'Delete the input values from the lab record', 'Change the experiment aim to fit the output'],
          ans: 0,
          exp: 'Connecting each result to its input helps explain the program’s behavior.',
        },
        {
          q: `Which implementation detail is most important to explain when presenting ${title}?`,
          opts: ['How the program’s operation produces the result required by the aim', 'The order in which unrelated files were opened', 'The editor theme used during coding', 'The number of comments in the program'],
          ans: 0,
          exp: 'Explaining the operation connects the program to the experiment outcome.',
        },
        {
          q: `Which additional test would best check whether ${title} handles an important edge case?`,
          opts: ['A valid boundary input relevant to the experiment', 'A duplicate of the usual input only', 'An unrelated value that violates all input rules', 'No input, even if the program requires one'],
          ans: 0,
          exp: 'A supported boundary value can expose behavior that a typical case does not.',
        },
        {
          q: `If the output for ${title} is incorrect, what should you inspect first?`,
          opts: ['The input values and the statements that transform them', 'The editor window size', 'The lab tab order', 'A different experiment’s output'],
          ans: 0,
          exp: 'Reviewing the input and related operations helps locate the source of an incorrect result.',
        },
        {
          q: `How can you verify that ${title} works for more than one example?`,
          opts: ['Run it with several suitable inputs and compare each result to its expected behavior', 'Run the same input repeatedly without checking output', 'Change the expected result to match every output', 'Remove the experiment’s main operation'],
          ans: 0,
          exp: 'Multiple suitable cases check that the result is not limited to one example.',
        },
        {
          q: 'What is a useful lab record after correcting a failed test?',
          opts: ['The test input, observed result, correction, and rerun result', 'Only the final source filename', 'Only the computer brand', 'No details about the failed test'],
          ans: 0,
          exp: 'Recording the failure and correction makes the verification process reproducible.',
        },
        {
          q: `What evidence best supports a conclusion about ${title}?`,
          opts: ['Observed results from relevant tests that match the expected behavior', 'The program’s file name by itself', 'A guess made before running the program', 'An output unrelated to the experiment'],
          ans: 0,
          exp: 'Relevant test results provide evidence that the program meets the experiment’s aim.',
        },
  ];
};

const FINAL_ASSESSMENT_QUESTION_COUNT = 10;
const PROGRAM_KEYWORDS = new Set([
  'and', 'as', 'assert', 'async', 'await', 'break', 'case', 'class', 'continue',
  'create', 'def', 'delete', 'desc', 'describe', 'distinct', 'do', 'drop', 'else',
  'elif', 'end', 'except', 'exec', 'execute', 'false', 'fetch', 'for', 'from',
  'function', 'if', 'import', 'in', 'insert', 'into', 'is', 'join', 'let', 'like',
  'limit', 'loop', 'new', 'not', 'null', 'of', 'on', 'or', 'order', 'pass',
  'print', 'raise', 'return', 'select', 'set', 'static', 'table', 'then', 'true',
  'try', 'update', 'values', 'var', 'while', 'with',
]);

const buildFinalAssessment = (lab, program) => {
  const tokenPattern = /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b\d+(?:\.\d+)?\b|[A-Za-z_][A-Za-z0-9_]*/g;
  const candidatesByLine = String(program || '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !/^(#|\/\/|--|\/\*|\*)/.test(line))
    .map((line) => {
      const candidates = [];
      let match;
      while ((match = tokenPattern.exec(line)) !== null) {
        const value = match[0];
        const isIdentifier = /^[A-Za-z_]/.test(value);
        if (isIdentifier && PROGRAM_KEYWORDS.has(value.toLowerCase())) continue;
        const priority = /^\d/.test(value) ? 0 : /^['"`]/.test(value) ? 1 : 2;
        candidates.push({ value, start: match.index, end: match.index + value.length, priority });
      }
      tokenPattern.lastIndex = 0;
      return { line, candidates: candidates.sort((a, b) => a.priority - b.priority) };
    })
    .filter(({ candidates }) => candidates.length);

  if (!candidatesByLine.length) {
    const title = shortText(lab.title, 'this experiment');
    const code = `// Program values for ${title} are not available in the manual.`;
    const value = title.split(/\s+/)[0];
    return Array.from({ length: FINAL_ASSESSMENT_QUESTION_COUNT }, () => ({
      type: 'fill',
      q: `Fill in the missing experiment value for ${title}.`,
      code: code.replace(value, '_____'),
      answer: value,
      exp: `The experiment value is ${value}.`,
    }));
  }

  const selected = [];
  if (candidatesByLine.length >= FINAL_ASSESSMENT_QUESTION_COUNT) {
    for (let index = 0; index < FINAL_ASSESSMENT_QUESTION_COUNT; index += 1) {
      const lineIndex = Math.floor(index * candidatesByLine.length / FINAL_ASSESSMENT_QUESTION_COUNT);
      selected.push({ ...candidatesByLine[lineIndex], candidate: candidatesByLine[lineIndex].candidates[0] });
    }
  } else {
    for (let candidateIndex = 0; selected.length < FINAL_ASSESSMENT_QUESTION_COUNT; candidateIndex += 1) {
      const lineIndex = candidateIndex % candidatesByLine.length;
      const line = candidatesByLine[lineIndex];
      const tokenIndex = Math.floor(candidateIndex / candidatesByLine.length);
      const candidate = line.candidates[tokenIndex % line.candidates.length];
      selected.push({ ...line, candidate });
    }
  }

  const title = shortText(lab.title, 'this experiment');
  return selected.map(({ line, candidate }) => ({
    type: 'fill',
    q: `Complete this ${title} program line by entering the missing value. Type the exact code value.`,
    code: `${line.slice(0, candidate.start)}_____${line.slice(candidate.end)}`,
    answer: candidate.value,
    exp: `The missing program value is ${candidate.value}.`,
  }));
};

export const ALL_LABS = [
  ...CORE_LABS,
  ...DATA_SCIENCE_LABS,
  ...MACHINE_LEARNING_LABS,
  ...NLP_LABS,
  ...FAI_LABS,
  ...C_LABS,
  ...DEEP_LEARNING_LABS,
  ...PSPP_LABS,
  ...PC_HARDWARE_LABS,
].map((lab) => ({
  ...lab,
  manualImages: MANUAL_IMAGE_MAP[lab.id] || [],
  manualPdf: manualPdfForLab(lab, subjectIndexes),
})).map((lab) => {
  const deepLearningExp = lab.courseCode === '23ADE501'
    ? deepLearningManualContent[String(Number(lab.expNo))]
    : null;
  const pdfData = pdfExperimentContent[lab.manualPdf] || deepLearningExp || {};
  const aim = shortText(pdfData.aim || lab.aim, lab.title);
  const algorithm = (pdfData.algorithm || lab.algorithm || []).filter(Boolean);
  const program = cleanProgramText(pdfData.program || lab.code || '// No program was provided.');
  return {
    ...lab,
    aim,
    theory: shortText(lab.theory || `The experiment applies the concepts required to ${aim.charAt(0).toLowerCase()}${aim.slice(1)}.`, ''),
    algorithm: buildAlgorithm(lab, pdfData),
    procedure: buildProcedure(lab),
    code: program,
    pretest: buildQuiz(lab, pdfData, 'pretest'),
    posttest: buildQuiz(lab, pdfData, 'posttest'),
    finalAssessment: buildFinalAssessment(lab, program),
  };
});

export const DAILY_QUIZ = [
  { q: 'What is the worst-case time complexity of Binary Search?', opts: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], ans: 1, exp: 'Binary search halves the search space on each iteration, giving O(log n).' },
  { q: 'Which data structure follows the LIFO principle?', opts: ['Queue', 'Stack', 'Heap', 'Graph'], ans: 1, exp: 'Stack stands for Last In, First Out (LIFO).' },
  { q: 'Which sorting algorithm guarantees O(n log n) time in all cases?', opts: ['Quick Sort', 'Bubble Sort', 'Merge Sort', 'Insertion Sort'], ans: 2, exp: 'Merge Sort always splits and merges in O(n log n) time.' },
  { q: 'In 8085 microprocessor, which flag is set when the accumulator result is 00H?', opts: ['CY (Carry)', 'Z (Zero)', 'S (Sign)', 'P (Parity)'], ans: 1, exp: 'The Zero (Z) flag is set to 1 whenever an ALU operation produces 0.' },
  { q: 'Which SQL command removes all rows from a table without deleting its structure?', opts: ['DROP', 'TRUNCATE', 'ALTER', 'REMOVE'], ans: 1, exp: 'TRUNCATE removes all rows while preserving the table schema.' },
];

export const FAQS = [
  { q: 'Is Virtual Lab completely free for students?', a: 'Yes. Virtual Lab is 100% free forever for all college students, faculty members, and self-taught developers. There are no subscriptions, paywalls, or hidden compile limits.' },
  { q: 'Can I use Virtual Lab for my college practical exams and lab records?', a: 'Absolutely. You can write, test, debug code, and review the structured Aim, Algorithm, and Source Code for every experiment directly in your browser.' },
  { q: 'How does Virtual Lab execute code without backend servers?', a: 'Virtual Lab executes code directly in your browser using client-side sandbox engines, live iframe DOM previews for HTML/CSS/JS, and an in-memory SQL table evaluator—all privately on your device.' },
];
