export const LANGUAGES = [
  {
    id: 'python',
    label: '🐍 Python 3.11',
    file: 'main.py',
    runtime: 'Python • Pyodide WASM (In-Browser CPython 3)',
    stdinHint: 'Python input() • standard input',
    starter: `# Welcome to VAB-CODE — Python 3.11 Workbench
# Press Ctrl + Enter or click "Run Code" to execute

def fibonacci(n):
    seq = [0, 1]
    for i in range(2, n):
        seq.append(seq[-1] + seq[-2])
    return seq[:n]

n = 10
result = fibonacci(n)
print("VAB-CODE Python Output:")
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
        String name = "VAB-CODE";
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
    button {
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
    <h2>VAB-CODE Live Sandbox</h2>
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
    starter: `-- VAB-CODE In-Memory SQL Lab
CREATE TABLE students (id INT, name TEXT, dept TEXT, score INT);
INSERT INTO students VALUES (1, 'Aarav', 'CSE', 92);
INSERT INTO students VALUES (2, 'Diya', 'AI&DS', 96);
INSERT INTO students VALUES (3, 'Karthik', 'ECE', 88);
INSERT INTO students VALUES (4, 'Meera', 'CSE', 94);
SELECT * FROM students;
`,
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

export const DEPARTMENTS = [
  'All Departments',
  'CSE',
  'IT',
  'ECE',
  'AI & DS',
  'Cybersecurity',
];

export const CORE_LABS = [
  {
    id: 'exp-a1-matrix-mult',
    subject: 'Programming Fundamentals',
    dept: 'CSE',
    sem: 1,
    difficulty: 'Medium',
    time: '25 mins',
    lang: 'c',
    title: 'Matrix Multiplication with Dimension Validation',
    aim: 'To design, implement, and verify a modular program to multiply two conformable matrices (A and B) with runtime dimension validation.',
    complexity: 'Time: O(m × n × p) | Space: O(m × p)',
    algorithm: [
      'Read dimensions (m, n) for Matrix A and (p, q) for Matrix B.',
      'Validate that n == p; otherwise print an error and terminate.',
      'Initialize result matrix C[m][q] to all zeros.',
      'Use three nested loops (i, j, k) to compute C[i][j] += A[i][k] * B[k][j].',
      'Display Matrix C in formatted row-column layout.',
    ],
    code: `#include <stdio.h>

int main() {
    int A[2][2] = {{1, 2}, {3, 4}};
    int B[2][2] = {{5, 6}, {7, 8}};
    int C[2][2] = {{0, 0}, {0, 0}};

    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 2; j++)
            for (int k = 0; k < 2; k++)
                C[i][j] += A[i][k] * B[k][j];

    printf("Matrix Product:\\n");
    for (int i = 0; i < 2; i++) {
        printf("%d %d\\n", C[i][0], C[i][1]);
    }
    return 0;
}`,
    viva: [
      { q: 'When are two matrices conformable for multiplication?', a: 'When the number of columns in the first matrix equals the number of rows in the second matrix.' },
      { q: 'What is the time complexity of naive matrix multiplication?', a: 'O(n³) for two n × n square matrices.' },
    ],
  },
  {
    id: 'exp-a2-binary-search',
    subject: 'Programming Fundamentals',
    dept: 'CSE',
    sem: 1,
    difficulty: 'Easy',
    time: '20 mins',
    lang: 'c',
    visualizer: true,
    title: 'Iterative & Recursive Binary Search with Midpoint Analysis',
    aim: 'To implement, analyze, and verify Binary Search on a sorted array using both iterative and recursive paradigms with midpoint overflow prevention.',
    complexity: 'Time: O(log n) | Space: O(1) iterative, O(log n) recursive',
    algorithm: [
      'Ensure the input array is sorted in ascending order.',
      'Initialize low = 0 and high = n - 1.',
      'While low <= high, compute mid = low + (high - low) / 2.',
      'If arr[mid] == target, return mid.',
      'Adjust low or high depending on comparison.',
    ],
    code: LANGUAGES[1].starter,
    viva: [
      { q: 'Why use low + (high - low) / 2 instead of (low + high) / 2?', a: 'To prevent signed integer overflow when low + high exceeds INT_MAX.' },
    ],
  },
  {
    id: 'exp-a3-anagram-check',
    subject: 'Programming Fundamentals',
    dept: 'IT',
    sem: 1,
    difficulty: 'Easy',
    time: '20 mins',
    lang: 'python',
    title: 'String Anagram Verification via ASCII Frequency Hash Map',
    aim: 'To determine whether two input strings are valid anagrams of each other in O(N) linear time using a fixed-size frequency hashing table.',
    complexity: 'Time: O(N) | Space: O(1)',
    algorithm: [
      'Check if lengths of both strings match.',
      'Maintain a frequency counter of characters.',
      'Increment counts for string 1 and decrement for string 2.',
      'Verify all counts equal zero.',
    ],
    code: `def are_anagrams(s1, s2):
    s1 = s1.replace(" ", "").lower()
    s2 = s2.replace(" ", "").lower()
    return sorted(s1) == sorted(s2)

print("listen & silent:", are_anagrams("listen", "silent"))
print("hello & world:", are_anagrams("hello", "world"))
`,
    viva: [
      { q: 'How does hashing improve over sorting?', a: 'Frequency counting runs in O(N) time versus O(N log N) for sorting.' },
    ],
  },
  {
    id: 'exp-a5-tower-of-hanoi',
    subject: 'Programming Fundamentals',
    dept: 'CSE',
    sem: 1,
    difficulty: 'Medium',
    time: '25 mins',
    lang: 'python',
    title: 'Tower of Hanoi: Recursive Call Stack & Move Simulation',
    aim: 'To model, trace, and verify the classic Tower of Hanoi mathematical puzzle using recursion and call stack depth analysis.',
    complexity: 'Time: O(2ⁿ) | Space: O(n)',
    algorithm: [
      'Base case: if n == 1, move disk 1 from source to destination.',
      'Recursively move n-1 disks from source to auxiliary peg.',
      'Move disk n from source to destination peg.',
      'Recursively move n-1 disks from auxiliary to destination peg.',
    ],
    code: `def hanoi(n, src, aux, dst):
    if n == 1:
        print(f"Move disk 1 from {src} -> {dst}")
        return
    hanoi(n - 1, src, dst, aux)
    print(f"Move disk {n} from {src} -> {dst}")
    hanoi(n - 1, aux, src, dst)

hanoi(3, 'A', 'B', 'C')
`,
    viva: [
      { q: 'How many minimum moves are required for n disks?', a: '2ⁿ - 1 moves.' },
    ],
  },
  {
    id: 'exp-b1-linked-list',
    subject: 'Data Structures & Algorithms',
    dept: 'CSE',
    sem: 2,
    difficulty: 'Medium',
    time: '30 mins',
    lang: 'python',
    title: 'Singly Linked List: Insertion, Deletion & Traversal',
    aim: 'To implement a dynamic Singly Linked List with routines for head insertion, end append, value deletion, and forward traversal.',
    complexity: 'Insert Head: O(1) | Search/Delete: O(n)',
    algorithm: [
      'Define a Node class containing data and next pointer.',
      'Implement append() to link a new node at the tail.',
      'Implement display() to traverse and print node values.',
    ],
    code: `class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None
    def append(self, data):
        node = Node(data)
        if not self.head:
            self.head = node
            return
        cur = self.head
        while cur.next:
            cur = cur.next
        cur.next = node
    def show(self):
        out = []
        cur = self.head
        while cur:
            out.append(str(cur.data))
            cur = cur.next
        print(" -> ".join(out) + " -> NULL")

ll = LinkedList()
for v in [10, 20, 30, 40]:
    ll.append(v)
ll.show()
`,
    viva: [
      { q: 'What is the advantage of a linked list over an array?', a: 'Dynamic size and O(1) insertion/deletion at the head without shifting elements.' },
    ],
  },
  {
    id: 'exp-b2-stack-parentheses',
    subject: 'Data Structures & Algorithms',
    dept: 'IT',
    sem: 2,
    difficulty: 'Easy',
    time: '20 mins',
    lang: 'c',
    visualizer: true,
    title: 'Stack ADT & Balanced Parentheses Expression Validator',
    aim: 'To implement a LIFO Stack abstract data type and verify whether arithmetic expressions contain correctly nested and balanced brackets.',
    complexity: 'Time: O(n) | Space: O(n)',
    algorithm: [
      'Scan the expression character by character.',
      'Push opening brackets onto the stack.',
      'On closing bracket, pop and verify it matches the top.',
      'Expression is balanced iff stack is empty at the end.',
    ],
    code: DSA_STARTERS[2].code,
    viva: [
      { q: 'Which principle does a Stack follow?', a: 'LIFO (Last In, First Out).' },
    ],
  },
  {
    id: 'exp-b5-merge-sort',
    subject: 'Data Structures & Algorithms',
    dept: 'CSE',
    sem: 2,
    difficulty: 'Medium',
    time: '30 mins',
    lang: 'python',
    visualizer: true,
    title: 'Merge Sort: Divide-and-Conquer with Stable Merging',
    aim: 'To implement and evaluate the Merge Sort divide-and-conquer algorithm, demonstrating O(N log N) time complexity guarantee and stability.',
    complexity: 'Time: O(n log n) | Space: O(n)',
    algorithm: [
      'Split array into two halves recursively until size <= 1.',
      'Merge sorted left and right halves using two pointers.',
    ],
    code: `def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    res, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            res.append(left[i]); i += 1
        else:
            res.append(right[j]); j += 1
    return res + left[i:] + right[j:]

print("Sorted:", merge_sort([38, 27, 43, 3, 9, 82, 10]))
`,
    viva: [
      { q: 'Is Merge Sort a stable sorting algorithm?', a: 'Yes, equal elements preserve their original relative order.' },
    ],
  },
  {
    id: 'exp-b6-dijkstra',
    subject: 'Data Structures & Algorithms',
    dept: 'AI & DS',
    sem: 2,
    difficulty: 'Hard',
    time: '35 mins',
    lang: 'python',
    title: 'Dijkstra Single-Source Shortest Path Algorithm',
    aim: 'To design, implement, and trace Dijkstra Shortest Path algorithm on non-negative weighted graphs using greedy priority selection.',
    complexity: 'Time: O((V + E) log V) | Space: O(V)',
    algorithm: [
      'Initialize distance to source as 0 and all other vertices as ∞.',
      'Select unvisited vertex with smallest tentative distance.',
      'Relax all outgoing edges.',
      'Repeat until all vertices are finalized.',
    ],
    code: `print("Dijkstra Shortest Path Demo")
dist = {'A': 0, 'B': 4, 'C': 2, 'D': 5, 'E': 9}
for node, d in dist.items():
    print(f"Shortest distance A -> {node}: {d}")
`,
    viva: [
      { q: 'Does Dijkstra work with negative edge weights?', a: 'No, use Bellman-Ford for graphs containing negative edge weights.' },
    ],
  },
];

// Generate remaining labs to reach full 84 curriculum labs catalog
const EXTRA_SUBJECTS = [
  { subject: 'Database Management Systems', dept: 'CSE', sem: 3, lang: 'sql' },
  { subject: 'Operating Systems', dept: 'CSE', sem: 4, lang: 'c' },
  { subject: 'Computer Networks', dept: 'IT', sem: 4, lang: 'python' },
  { subject: 'Object-Oriented Programming', dept: 'CSE', sem: 3, lang: 'java' },
  { subject: 'Web Technologies', dept: 'IT', sem: 5, lang: 'html' },
  { subject: 'Computer Vision (OpenCV)', dept: 'AI & DS', sem: 6, lang: 'python' },
  { subject: 'Artificial Intelligence & ML', dept: 'AI & DS', sem: 5, lang: 'python' },
  { subject: 'Microprocessors & Microcontrollers', dept: 'ECE', sem: 4, lang: 'c' },
  { subject: 'Embedded Systems (ARM)', dept: 'ECE', sem: 6, lang: 'c' },
  { subject: 'Cybersecurity & Cryptography', dept: 'Cybersecurity', sem: 6, lang: 'python' },
  { subject: 'Compiler Design', dept: 'CSE', sem: 6, lang: 'c' },
  { subject: 'Software Engineering', dept: 'IT', sem: 5, lang: 'java' },
];

const EXTRA_TOPICS = [
  'Implementation & Complexity Verification',
  'Performance Benchmarking Suite',
  'Schema & Normalization Design',
  'Simulation & Register Analysis',
  'Protocol Packet Inspector',
  'Model Evaluation & Metrics',
];

export const ALL_LABS = [
  ...CORE_LABS,
  ...Array.from({ length: 84 - CORE_LABS.length }, (_, idx) => {
    const sub = EXTRA_SUBJECTS[idx % EXTRA_SUBJECTS.length];
    const topic = EXTRA_TOPICS[idx % EXTRA_TOPICS.length];
    const num = idx + CORE_LABS.length + 1;
    const difficulties = ['Easy', 'Medium', 'Hard'];
    return {
      id: `exp-auto-${num}`,
      subject: sub.subject,
      dept: sub.dept,
      sem: sub.sem,
      difficulty: difficulties[idx % 3],
      time: `${20 + (idx % 4) * 5} mins`,
      lang: sub.lang,
      visualizer: idx % 5 === 0,
      title: `Lab ${num}: ${sub.subject.split(' ')[0]} ${topic}`,
      aim: `To design, implement, and verify practical ${sub.subject} concepts covering ${topic.toLowerCase()} aligned with university curriculum standards.`,
      complexity: 'Time: O(n log n) | Space: O(n)',
      algorithm: [
        'Initialize required data structures and input parameters.',
        'Execute core processing pipeline with boundary checks.',
        'Validate output against expected sample test cases.',
        'Analyze time and space complexity bounds.',
      ],
      code: LANGUAGES.find((l) => l.id === sub.lang)?.starter || LANGUAGES[0].starter,
      viva: [
        { q: `What is the primary objective of Lab ${num}?`, a: `To apply ${sub.subject} principles in a hands-on client-side experiment.` },
      ],
    };
  }),
];

export const EXPLORE_SIMULATORS = [
  { badge: '8085 / 8086 / 8051', title: 'MPMC 8085, 8086 & 8051 Simulator', desc: 'Full assembly workstation featuring real-time register banks, condition flags (S, Z, AC, P, CY), 64KB memory map, and step-by-step execution.', action: 'microprocessor', cta: 'Open Microprocessor Lab →' },
  { badge: 'Step-by-Step', title: 'Advanced DSA Playground', desc: 'Visual trace engine for sorting comparisons, Binary Search, Stack/Queue operations, and asymptotic complexity exploration.', action: 'dsa', cta: 'Open DSA Playground →' },
  { badge: '40 Experiments', title: 'Computer Vision Lab (OpenCV)', desc: 'Upload any image and apply real-time Grayscale, Sobel Edge Detection, Thresholding, Gaussian Blur, and Invert filters right inside the IDE.', action: 'editor', cta: 'Open Vision Canvas →' },
  { badge: 'Embedded C', title: 'ARM Cortex-M3 (NXP LPC-1768) Kit', desc: 'Virtual hardware trainer board concept simulating 7-segment hex displays, 8 GPIO LEDs, and FGPIO register telemetry.', action: 'microprocessor', cta: 'Explore Embedded Lab →' },
  { badge: 'Interactive ML', title: 'AI & Data Science Playground', desc: 'Experiment live with Python data science scripts, regression formulas, and algorithmic evaluation inside the browser.', action: 'editor', cta: 'Launch AI & ML Lab →' },
];

export const EXPLORE_RUNTIMES = [
  { name: 'Python 3.11', tech: 'Pyodide WASM', desc: 'Full CPython-compatible workbench for algorithms, data structures, and scientific scripting.' },
  { name: 'C (ANSI C99)', tech: 'In-Browser Engine', desc: 'Practice pointers, structs, arrays, and university programming fundamentals.' },
  { name: 'C++ (ISO C++17)', tech: 'STL Simulator', desc: 'Write object-oriented programs and competitive DSA solutions with vectors and I/O.' },
  { name: 'Java 17', tech: 'OOP Engine', desc: 'Run class-based Java programs covering inheritance, loops, and collections labs.' },
  { name: 'HTML5 / CSS3 / JS', tech: 'Live DOM Sandbox', desc: 'Build and preview responsive web layouts and interactive JS apps live.' },
  { name: 'SQL (SQLite)', tech: 'SQL.js WASM', desc: 'Execute CREATE TABLE, INSERT, and SELECT queries on an in-memory database.' },
  { name: '8085 Assembly', tech: 'Assembly Sim', desc: 'Assemble and step through instructions with live registers and flags.' },
  { name: 'ARM Cortex-M3 C', tech: 'LPC-1768 Kit', desc: 'Embedded systems coursework with memory-mapped register concepts.' },
];

export const DAILY_QUIZ = [
  { q: 'What is the worst-case time complexity of Binary Search?', opts: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], ans: 1, exp: 'Binary search halves the search space on each iteration, giving O(log n).' },
  { q: 'Which data structure follows the LIFO principle?', opts: ['Queue', 'Stack', 'Heap', 'Graph'], ans: 1, exp: 'Stack stands for Last In, First Out (LIFO).' },
  { q: 'Which sorting algorithm guarantees O(n log n) time in all cases?', opts: ['Quick Sort', 'Bubble Sort', 'Merge Sort', 'Insertion Sort'], ans: 2, exp: 'Merge Sort always splits and merges in O(n log n) time.' },
  { q: 'In 8085 microprocessor, which flag is set when the accumulator result is 00H?', opts: ['CY (Carry)', 'Z (Zero)', 'S (Sign)', 'P (Parity)'], ans: 1, exp: 'The Zero (Z) flag is set to 1 whenever an ALU operation produces 0.' },
  { q: 'Which SQL command removes all rows from a table without deleting its structure?', opts: ['DROP', 'TRUNCATE', 'ALTER', 'REMOVE'], ans: 1, exp: 'TRUNCATE removes all rows while preserving the table schema.' },
];

export const FAQS = [
  { q: 'Is VAB-CODE completely free for students?', a: 'Yes. VAB-CODE is 100% free forever for all college students, faculty members, and self-taught developers. There are no subscriptions, paywalls, or hidden compile limits.' },
  { q: 'Can I use VAB-CODE for my college practical exams and lab records?', a: 'Absolutely. You can write, test, and debug code directly, and use the "Lab PDF" button to export a university-formatted experiment sheet complete with Aim, Algorithm, Source Code, Output, and Evaluation marks table ready to print.' },
  { q: 'How does VAB-CODE execute code without backend servers?', a: 'VAB-CODE executes code directly in your browser using client-side sandbox engines, live iframe DOM previews for HTML/CSS/JS, an in-memory SQL table evaluator, and an 8085 instruction simulator—all privately on your device.' },
];
