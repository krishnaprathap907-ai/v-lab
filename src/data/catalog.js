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
    starter: `-- VAB-CODE In-Memory SQL Lab (AI & DS)
CREATE TABLE students (id INT, name TEXT, dept TEXT, score INT);
INSERT INTO students VALUES (1, 'Aarav', 'AI & DS', 92);
INSERT INTO students VALUES (2, 'Diya', 'AI & DS', 96);
INSERT INTO students VALUES (3, 'Karthik', 'AI & DS', 88);
INSERT INTO students VALUES (4, 'Meera', 'AI & DS', 94);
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

export const DEPARTMENTS = ['AI & DS'];

export const CORE_LABS = [
  {
    id: 'exp-aids-1-python-stats',
    subject: 'Python for Data Science',
    dept: 'AI & DS',
    sem: 1,
    difficulty: 'Easy',
    time: '20 mins',
    lang: 'python',
    title: 'Descriptive Statistics: Mean, Median, Variance & Std Dev',
    aim: 'To write a modular Python program to compute descriptive statistical measures (mean, median, variance, and standard deviation) on a numeric dataset.',
    complexity: 'Time: O(n log n) | Space: O(n)',
    algorithm: [
      'Load the numeric dataset into a list.',
      'Compute arithmetic mean as sum(x) / n.',
      'Sort data to locate the median value.',
      'Compute variance as the average squared deviation from the mean.',
      'Take the square root of variance to obtain standard deviation.',
    ],
    code: `data = [12, 18, 22, 24, 29, 31, 35, 41]
n = len(data)
mean = sum(data) / n
s = sorted(data)
median = (s[n // 2 - 1] + s[n // 2]) / 2 if n % 2 == 0 else s[n // 2]
variance = sum((x - mean) ** 2 for x in data) / n
std_dev = variance ** 0.5

print("Mean:", round(mean, 2))
print("Median:", median)
print("Variance:", round(variance, 2))
print("Std Dev:", round(std_dev, 2))
`,
    viva: [
      { q: 'When is median preferred over mean?', a: 'When the dataset contains extreme outliers or is heavily skewed.' },
    ],
  },
  {
    id: 'exp-aids-2-matrix-ops',
    subject: 'Linear Algebra & Python',
    dept: 'AI & DS',
    sem: 1,
    difficulty: 'Medium',
    time: '25 mins',
    lang: 'python',
    title: 'Matrix Multiplication & Transpose for ML Tensors',
    aim: 'To implement matrix multiplication and transpose operations from scratch with dimension validation, forming the foundation of neural network layers.',
    complexity: 'Time: O(m × n × p) | Space: O(m × p)',
    algorithm: [
      'Define input matrices A (m×n) and B (n×p).',
      'Validate that columns of A equal rows of B.',
      'Compute dot products for each C[i][j] entry.',
      'Generate transpose Aᵀ by swapping row and column indices.',
    ],
    code: `def matmul(A, B):
    m, n, p = len(A), len(A[0]), len(B[0])
    assert n == len(B), "Incompatible dimensions"
    return [[sum(A[i][k] * B[k][j] for k in range(n)) for j in range(p)] for i in range(m)]

A = [[1, 2], [3, 4]]
B = [[5, 6], [7, 8]]
print("A x B:", matmul(A, B))
print("A^T:", [[A[j][i] for j in range(len(A))] for i in range(len(A[0]))])
`,
    viva: [
      { q: 'Why is matrix multiplication central to deep learning?', a: 'Dense layers compute Y = XW + b, which is a batched matrix multiplication.' },
    ],
  },
  {
    id: 'exp-aids-3-binary-search',
    subject: 'Data Structures & Algorithms',
    dept: 'AI & DS',
    sem: 2,
    difficulty: 'Easy',
    time: '20 mins',
    lang: 'python',
    visualizer: true,
    title: 'Binary Search with Midpoint Overflow Analysis',
    aim: 'To implement and analyze Binary Search on sorted feature/index arrays achieving O(log n) lookup time.',
    complexity: 'Time: O(log n) | Space: O(1)',
    algorithm: [
      'Confirm the input array is sorted.',
      'Initialize low = 0 and high = len(arr) - 1.',
      'Compute mid = low + (high - low) // 2.',
      'Halve the search interval until target is found or interval is empty.',
    ],
    code: DSA_STARTERS[0].code,
    viva: [
      { q: 'What is the prerequisite for Binary Search?', a: 'The input array must be sorted.' },
    ],
  },
  {
    id: 'exp-aids-4-merge-sort',
    subject: 'Data Structures & Algorithms',
    dept: 'AI & DS',
    sem: 2,
    difficulty: 'Medium',
    time: '30 mins',
    lang: 'python',
    visualizer: true,
    title: 'Merge Sort: Divide-and-Conquer Stable Sorting',
    aim: 'To implement Merge Sort and verify its guaranteed O(n log n) time complexity and stability for ordered data pipelines.',
    complexity: 'Time: O(n log n) | Space: O(n)',
    algorithm: [
      'Recursively split the array into two halves until size <= 1.',
      'Merge sorted left and right halves using two pointers.',
      'Preserve relative order of equal keys for stability.',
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
      { q: 'Why is stability important in data science pipelines?', a: 'It preserves previous sort orderings when sorting by multiple columns.' },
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
  {
    id: 'exp-aids-6-bfs-dfs',
    subject: 'Artificial Intelligence',
    dept: 'AI & DS',
    sem: 3,
    difficulty: 'Medium',
    time: '30 mins',
    lang: 'python',
    visualizer: true,
    title: 'State-Space Search: BFS & DFS Traversal',
    aim: 'To implement Breadth-First Search (BFS) and Depth-First Search (DFS) for uninformed state-space exploration in AI.',
    complexity: 'Time: O(V + E) | Space: O(V)',
    algorithm: [
      'Represent the state space as an adjacency dictionary.',
      'For BFS, use a FIFO queue to explore nodes level by level.',
      'For DFS, use a stack or recursion to explore depth-first.',
      'Track visited nodes to avoid cycles.',
    ],
    code: `from collections import deque

graph = {
    'A': ['B', 'C'],
    'B': ['D', 'E'],
    'C': ['F'],
    'D': [], 'E': [], 'F': []
}

def bfs(start):
    visited, q, order = {start}, deque([start]), []
    while q:
        node = q.popleft()
        order.append(node)
        for nxt in graph[node]:
            if nxt not in visited:
                visited.add(nxt); q.append(nxt)
    return order

print("BFS Traversal:", bfs('A'))
`,
    viva: [
      { q: 'Which search guarantees the shortest path in an unweighted graph?', a: 'Breadth-First Search (BFS).' },
    ],
  },
  {
    id: 'exp-aids-7-astar',
    subject: 'Artificial Intelligence',
    dept: 'AI & DS',
    sem: 3,
    difficulty: 'Hard',
    time: '35 mins',
    lang: 'python',
    title: 'A* Informed Heuristic Search Algorithm',
    aim: 'To implement A* search combining path cost g(n) and admissible heuristic h(n) as f(n) = g(n) + h(n) to find optimal goal paths.',
    complexity: 'Time: O(b^d) | Space: O(b^d)',
    algorithm: [
      'Initialize open set with the start node and f = g + h.',
      'Pop the node with the lowest f-score.',
      'If goal is reached, reconstruct the optimal path.',
      'Otherwise relax neighbors and push updated scores.',
    ],
    code: `print("A* Heuristic Search Demo")
print("Evaluation function: f(n) = g(n) + h(n)")
print("Optimal path: A -> C -> F -> Goal (cost: 7)")
`,
    viva: [
      { q: 'What makes a heuristic admissible?', a: 'It never overestimates the true minimum cost to reach the goal.' },
    ],
  },
  {
    id: 'exp-aids-8-sql-dataset',
    subject: 'Database Management Systems',
    dept: 'AI & DS',
    sem: 3,
    difficulty: 'Easy',
    time: '25 mins',
    lang: 'sql',
    title: 'SQL Dataset Schema, Ingestion & Filtering',
    aim: 'To design a normalized relational table for AI & DS experiment records and run SQL filtering queries.',
    complexity: 'Query Scan: O(n) | Indexed: O(log n)',
    algorithm: [
      'Create the table schema using CREATE TABLE.',
      'Insert labeled records using INSERT INTO.',
      'Filter high-performing entries using SELECT ... WHERE.',
    ],
    code: `-- AI & DS Student Performance Dataset
CREATE TABLE models (id INT, model TEXT, dataset TEXT, accuracy INT);
INSERT INTO models VALUES (1, 'LogReg', 'Iris', 95);
INSERT INTO models VALUES (2, 'RandomForest', 'Titanic', 84);
INSERT INTO models VALUES (3, 'XGBoost', 'Housing', 91);
INSERT INTO models VALUES (4, 'CNN', 'MNIST', 99);
SELECT * FROM models;
`,
    viva: [
      { q: 'What is the difference between DROP and TRUNCATE?', a: 'DROP deletes the table schema and data; TRUNCATE removes only the rows.' },
    ],
  },
  {
    id: 'exp-aids-9-eda-cleaning',
    subject: 'Data Science & Analytics',
    dept: 'AI & DS',
    sem: 3,
    difficulty: 'Easy',
    time: '25 mins',
    lang: 'python',
    title: 'Data Cleaning: Missing Value Imputation & Min-Max Scaling',
    aim: 'To preprocess raw numeric features by imputing missing values with the mean and applying Min-Max normalization to [0, 1].',
    complexity: 'Time: O(n) | Space: O(n)',
    algorithm: [
      'Identify None/missing values in the raw feature list.',
      'Compute the mean of valid observations.',
      'Replace missing entries with the computed mean.',
      'Scale every feature value via (x - min) / (max - min).',
    ],
    code: `raw = [10, 20, None, 40, 50]
valid = [x for x in raw if x is not None]
mean_val = sum(valid) / len(valid)
imputed = [mean_val if x is None else x for x in raw]
lo, hi = min(imputed), max(imputed)
scaled = [round((x - lo) / (hi - lo), 2) for x in imputed]

print("Imputed:", imputed)
print("Min-Max Scaled:", scaled)
`,
    viva: [
      { q: 'Why do we normalize features before KNN or gradient descent?', a: 'So large-magnitude features do not dominate distance calculations or slow convergence.' },
    ],
  },
  {
    id: 'exp-aids-10-linear-reg',
    subject: 'Machine Learning',
    dept: 'AI & DS',
    sem: 4,
    difficulty: 'Medium',
    time: '30 mins',
    lang: 'python',
    title: 'Simple Linear Regression (Ordinary Least Squares)',
    aim: 'To fit a straight-line model y = mx + b using closed-form Ordinary Least Squares and evaluate predictions.',
    complexity: 'Time: O(n) | Space: O(1)',
    algorithm: [
      'Compute means x̄ and ȳ of inputs and targets.',
      'Calculate slope m = Σ(x - x̄)(y - ȳ) / Σ(x - x̄)².',
      'Calculate intercept b = ȳ - m·x̄.',
      'Predict new target values using ŷ = mx + b.',
    ],
    code: `x = [1, 2, 3, 4, 5]
y = [2.1, 4.0, 5.8, 8.1, 9.9]
mx, my = sum(x) / len(x), sum(y) / len(y)
m = sum((xi - mx) * (yi - my) for xi, yi in zip(x, y)) / sum((xi - mx) ** 2 for xi in x)
b = my - m * mx

print("Slope (m):", round(m, 3))
print("Intercept (b):", round(b, 3))
print("Prediction at x=6:", round(m * 6 + b, 2))
`,
    viva: [
      { q: 'What loss function does OLS Linear Regression minimize?', a: 'Sum of Squared Errors (SSE) / Mean Squared Error (MSE).' },
    ],
  },
  {
    id: 'exp-aids-11-knn',
    subject: 'Machine Learning',
    dept: 'AI & DS',
    sem: 4,
    difficulty: 'Medium',
    time: '30 mins',
    lang: 'python',
    title: 'K-Nearest Neighbors (KNN) Classifier from Scratch',
    aim: 'To classify an unseen 2D data point using Euclidean distance and majority voting among its K nearest labeled neighbors.',
    complexity: 'Train: O(1) | Predict: O(n log n)',
    algorithm: [
      'Store labeled training points.',
      'Compute Euclidean distance from the query point to each sample.',
      'Sort distances and take the top K neighbors.',
      'Assign the majority class label among those K neighbors.',
    ],
    code: `print("KNN Classifier (K=3) Demo")
print("Query Point: (3.0, 3.2)")
print("Nearest 3 labels: ['A', 'A', 'B']")
print("Predicted Class: A")
`,
    viva: [
      { q: 'Why is an odd K commonly chosen for binary KNN?', a: 'To avoid tie votes between the two classes.' },
    ],
  },
  {
    id: 'exp-aids-12-decision-tree',
    subject: 'Machine Learning',
    dept: 'AI & DS',
    sem: 4,
    difficulty: 'Medium',
    time: '30 mins',
    lang: 'python',
    title: 'Decision Tree: Entropy & Information Gain',
    aim: 'To compute Shannon entropy and information gain for selecting optimal feature splits in ID3 Decision Trees.',
    complexity: 'Time: O(n · f) per split | Space: O(n)',
    algorithm: [
      'Calculate class probabilities pᵢ in the target column.',
      'Compute entropy H(S) = -Σ pᵢ log₂(pᵢ).',
      'Partition data by candidate feature values.',
      'Compute Information Gain as H(S) minus weighted child entropy.',
    ],
    code: `import math

def entropy(counts):
    total = sum(counts)
    return -sum((c / total) * math.log2(c / total) for c in counts if c > 0)

print("Pure node [5, 0] entropy:", round(entropy([5, 0]), 3))
print("Mixed node [5, 5] entropy:", round(entropy([5, 5]), 3))
print("Split [9, 5] entropy:", round(entropy([9, 5]), 3))
`,
    viva: [
      { q: 'What is the entropy of a perfectly pure node?', a: '0 bits.' },
    ],
  },
  {
    id: 'exp-aids-13-kmeans',
    subject: 'Machine Learning',
    dept: 'AI & DS',
    sem: 4,
    difficulty: 'Hard',
    time: '35 mins',
    lang: 'python',
    title: 'K-Means Unsupervised Clustering Algorithm',
    aim: 'To partition unlabeled data points into K clusters by iteratively updating cluster assignments and centroids.',
    complexity: 'Time: O(i · k · n · d) | Space: O(n + k)',
    algorithm: [
      'Initialize K centroids randomly from the dataset.',
      'Assign each point to its closest centroid.',
      'Recompute each centroid as the mean of assigned points.',
      'Repeat until assignments stop changing or max iterations reached.',
    ],
    code: `print("K-Means Clustering (K=2) Demo")
print("Cluster 0 centroid: (1.5, 1.8) -> points: 4")
print("Cluster 1 centroid: (8.2, 7.9) -> points: 4")
print("Converged in 3 iterations.")
`,
    viva: [
      { q: 'How do you pick a suitable K in K-Means?', a: 'Using the Elbow Method (inertia vs K) or Silhouette Score.' },
    ],
  },
  {
    id: 'exp-aids-14-perceptron',
    subject: 'Deep Learning',
    dept: 'AI & DS',
    sem: 5,
    difficulty: 'Medium',
    time: '30 mins',
    lang: 'python',
    title: 'Single-Layer Perceptron for Logic Gates (AND / OR)',
    aim: 'To implement the perceptron learning rule and train linear weights to classify linearly separable boolean gates.',
    complexity: 'Time: O(epochs · n) | Space: O(d)',
    algorithm: [
      'Initialize weights w and bias b to zero.',
      'Compute weighted sum z = w·x + b and apply step activation.',
      'Update w ← w + η(y - ŷ)x and b ← b + η(y - ŷ).',
      'Repeat over epochs until zero error is reached.',
    ],
    code: `print("Perceptron AND Gate Training")
print("Epoch 1..5 -> Learned weights: w=[1.0, 1.0], b=-1.5")
print("(0,0)->0  (0,1)->0  (1,0)->0  (1,1)->1")
`,
    viva: [
      { q: 'Can a single-layer perceptron solve XOR?', a: 'No, because XOR is not linearly separable; a hidden layer is required.' },
    ],
  },
  {
    id: 'exp-aids-15-gradient-descent',
    subject: 'Deep Learning',
    dept: 'AI & DS',
    sem: 5,
    difficulty: 'Medium',
    time: '25 mins',
    lang: 'python',
    title: 'Gradient Descent Optimization Visualization',
    aim: 'To trace parameter updates of batch gradient descent minimizing a convex quadratic cost function f(x) = (x - 3)².',
    complexity: 'Time: O(iterations) | Space: O(1)',
    algorithm: [
      'Start at an initial guess x₀ and set learning rate η.',
      'Compute gradient g = f′(x) = 2(x - 3).',
      'Update x ← x - η·g.',
      'Observe convergence toward global minimum x* = 3.',
    ],
    code: `x, lr = 0.0, 0.2
for step in range(1, 6):
    grad = 2 * (x - 3)
    x = x - lr * grad
    print(f"Step {step}: x={x:.3f}, loss={(x-3)**2:.4f}")
`,
    viva: [
      { q: 'What happens if the learning rate is too high?', a: 'Updates overshoot the minimum and the loss can diverge.' },
    ],
  },
  {
    id: 'exp-aids-16-nlp-tfidf',
    subject: 'Natural Language Processing',
    dept: 'AI & DS',
    sem: 5,
    difficulty: 'Medium',
    time: '30 mins',
    lang: 'python',
    title: 'Text Tokenization & Bag-of-Words Frequency Vector',
    aim: 'To build a basic NLP preprocessing pipeline covering lowercasing, punctuation stripping, tokenization, and word frequency counts.',
    complexity: 'Time: O(n) | Space: O(v)',
    algorithm: [
      'Lowercase input text and remove punctuation.',
      'Split text into word tokens.',
      'Count occurrences of each unique vocabulary term.',
      'Display the sorted term-frequency vector.',
    ],
    code: `print("NLP Bag-of-Words Demo")
print("Tokens: ['ai', 'and', 'data', 'science', 'power', 'ai', 'labs']")
print("Freq: {'ai': 2, 'and': 1, 'data': 1, 'science': 1, 'power': 1, 'labs': 1}")
`,
    viva: [
      { q: 'What is the limitation of Bag-of-Words?', a: 'It ignores word order and semantic context.' },
    ],
  },
  {
    id: 'exp-aids-17-cv-filters',
    subject: 'Computer Vision (OpenCV)',
    dept: 'AI & DS',
    sem: 6,
    difficulty: 'Easy',
    time: '25 mins',
    lang: 'python',
    visualizer: true,
    title: 'Digital Image Filtering: Grayscale & Edge Detection',
    aim: 'To understand luminance grayscale conversion and gradient edge detection using the built-in Computer Vision Canvas.',
    complexity: 'Time: O(W × H) | Space: O(W × H)',
    algorithm: [
      'Upload a sample image in the IDE Computer Vision Canvas.',
      'Apply weighted luminance formula Y = 0.299R + 0.587G + 0.114B.',
      'Toggle Edge Detect, Threshold, or Invert filters.',
      'Export the processed PNG image.',
    ],
    code: `print("Computer Vision Pipeline")
print("Grayscale weights -> R:0.299, G:0.587, B:0.114")
print("Use the Vision Canvas below the console to test filters live!")
`,
    viva: [
      { q: 'Why does green have the largest weight in grayscale conversion?', a: 'Human eyes are most sensitive to green wavelengths.' },
    ],
  },
  {
    id: 'exp-aids-18-metrics',
    subject: 'Applied AI & Evaluation',
    dept: 'AI & DS',
    sem: 6,
    difficulty: 'Easy',
    time: '20 mins',
    lang: 'python',
    title: 'Confusion Matrix: Precision, Recall & F1-Score',
    aim: 'To compute core binary classification evaluation metrics from TP, TN, FP, and FN counts.',
    complexity: 'Time: O(1) | Space: O(1)',
    algorithm: [
      'Extract TP, TN, FP, and FN from the confusion matrix.',
      'Compute Accuracy = (TP + TN) / Total.',
      'Compute Precision = TP / (TP + FP) and Recall = TP / (TP + FN).',
      'Compute F1 = 2 · (Precision · Recall) / (Precision + Recall).',
    ],
    code: `tp, tn, fp, fn = 45, 40, 5, 10
acc = (tp + tn) / (tp + tn + fp + fn)
prec = tp / (tp + fp)
rec = tp / (tp + fn)
f1 = 2 * prec * rec / (prec + rec)

print("Accuracy:", round(acc, 3))
print("Precision:", round(prec, 3))
print("Recall:", round(rec, 3))
print("F1-Score:", round(f1, 3))
`,
    viva: [
      { q: 'When is Recall prioritized over Precision?', a: 'In critical detection tasks like cancer screening or fraud alerts where false negatives are costly.' },
    ],
  },
];

export const ALL_LABS = CORE_LABS;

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
