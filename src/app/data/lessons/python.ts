import { Lesson } from '../../lesson';

/**
 * Python lessons. Basics are small, self-contained snippets — the fastest way to
 * build muscle memory for the syntax and its significant indentation. Algorithms
 * are the core function on its own, matching the bare-function style of the other
 * languages' snippets.
 */
export const PYTHON_LESSONS: Lesson[] = [
  // ── basics ──────────────────────────────────────────────────────────────
  {
    id: 'python-basics-hello-world',
    langId: 'python',
    category: 'basics',
    title: 'Hello, World',
    filename: 'hello_world.py',
    summary:
      'Every Python journey starts here. print is a built-in function, so it needs no import and no boilerplate ' +
      'main — the script body runs top to bottom, and print adds the trailing newline for you.',
    code: `print("Hello, World!")`,
  },
  {
    id: 'python-basics-variables',
    langId: 'python',
    category: 'basics',
    title: 'Variables & Types',
    filename: 'variables.py',
    summary:
      'Python is dynamically typed: a name takes on whatever type you assign to it, no declaration needed. Here ' +
      'an int, a float, a str, and a bool each get a name, and type() reports what each one became.',
    code: `age = 30
pi = 3.14159
name = "ada"
active = True

print(age, type(age))
print(pi, type(pi))
print(name, type(name))
print(active, type(active))`,
  },
  {
    id: 'python-basics-arithmetic',
    langId: 'python',
    category: 'basics',
    title: 'Arithmetic Operators',
    filename: 'arithmetic.py',
    summary:
      'The everyday operators. The pair to watch is // and %: // is floor division that discards the fraction, ' +
      'and % gives the remainder left behind — together they split a number into whole parts. ** is power.',
    code: `a, b = 17, 5

print("sum        =", a + b)
print("difference =", a - b)
print("product    =", a * b)
print("quotient   =", a / b)
print("floor div  =", a // b)
print("remainder  =", a % b)
print("power      =", a ** b)`,
  },
  {
    id: 'python-basics-f-strings',
    langId: 'python',
    category: 'basics',
    title: 'f-strings',
    filename: 'f_strings.py',
    summary:
      'Prefix a string with f and any {expression} inside it is evaluated and dropped in place. A colon adds a ' +
      'format spec — :.1f rounds to one decimal — making f-strings the modern way to build readable output.',
    code: `name = "ada"
score = 91.5

print(f"{name} scored {score:.1f}")
print(f"{name.upper()} has {len(name)} letters")
print(f"2 + 2 = {2 + 2}")`,
  },
  {
    id: 'python-basics-if-elif-else',
    langId: 'python',
    category: 'basics',
    title: 'if / elif / else',
    filename: 'if_elif_else.py',
    summary:
      'Branching with an if / elif / else ladder. Conditions are checked top to bottom and the first true branch ' +
      'wins, so order the ranges from most specific down to the catch-all else at the end.',
    code: `score = 72

if score >= 90:
    print("grade: A")
elif score >= 60:
    print("grade: pass")
else:
    print("grade: retake")`,
  },
  {
    id: 'python-basics-conditional-expression',
    langId: 'python',
    category: 'basics',
    title: 'Conditional Expression',
    filename: 'ternary.py',
    summary:
      "Python's ternary reads like a sentence: a if cond else b. It's an expression, so it produces a value " +
      "instead of running statements — perfect for picking one of two things to assign, like a number's sign.",
    code: `n = -4
sign = "non-negative" if n >= 0 else "negative"

print(f"{n} is {sign}")`,
  },
  {
    id: 'python-basics-match-statement',
    langId: 'python',
    category: 'basics',
    title: 'match Statement',
    filename: 'match_statement.py',
    summary:
      'Structural pattern matching dispatches on a value, case by case. Each case is tried in order, the first ' +
      'matching one runs, and case _ is the wildcard that catches everything the others missed.',
    code: `day = 3

match day:
    case 1:
        print("Monday")
    case 3:
        print("Wednesday")
    case 5:
        print("Friday")
    case _:
        print("weekend")`,
  },
  {
    id: 'python-basics-for-loop',
    langId: 'python',
    category: 'basics',
    title: 'for Loop with range',
    filename: 'for_loop.py',
    summary:
      'The canonical counting loop: range(1, 6) yields 1..5, and for binds each to i in turn. The upper bound is ' +
      "exclusive, so range stops one short of it — the off-by-one you'll internalize fast.",
    code: `for i in range(1, 6):
    print(f"{i} squared is {i * i}")`,
  },
  {
    id: 'python-basics-while-loop',
    langId: 'python',
    category: 'basics',
    title: 'while Loop',
    filename: 'while_loop.py',
    summary:
      'while keeps the loop going as long as its condition holds, checked before each pass. Here n is halved ' +
      'every iteration until it reaches 1 — the body must move toward making the condition false, or it never ends.',
    code: `n = 16

while n > 1:
    print(n, end=" ")
    n //= 2
print()`,
  },
  {
    id: 'python-basics-lists',
    langId: 'python',
    category: 'basics',
    title: 'Lists',
    filename: 'lists.py',
    summary:
      'A list is an ordered, mutable sequence written in square brackets. append grows it, indexing reaches a ' +
      'slot, and slicing carves out a sub-range — the workhorse container you reach for first in Python.',
    code: `nums = [4, 8, 15, 16, 23]
nums.append(42)

print(nums[0])
print(nums[-1])
print(nums[1:3])
print(sum(nums))`,
  },
  {
    id: 'python-basics-list-comprehensions',
    langId: 'python',
    category: 'basics',
    title: 'List Comprehensions',
    filename: 'comprehensions.py',
    summary:
      'A comprehension builds a list in one expression: the transform up front, the source after for, and an ' +
      'optional if to filter. It replaces the build-an-empty-list-and-append loop with a single readable line.',
    code: `squares = [n * n for n in range(1, 6)]
evens = [n for n in range(10) if n % 2 == 0]

print(squares)
print(evens)`,
  },
  {
    id: 'python-basics-dictionaries',
    langId: 'python',
    category: 'basics',
    title: 'Dictionaries',
    filename: 'dictionaries.py',
    summary:
      'A dict maps keys to values with fast lookup, written in braces as key: value pairs. Index by key to read ' +
      'or write, and .get returns a default instead of raising when the key is missing.',
    code: `scores = {"ada": 91, "alan": 85}
scores["grace"] = 99

print(scores["ada"])
print(scores.get("linus", 0))

for name, score in scores.items():
    print(f"{name}: {score}")`,
  },
  {
    id: 'python-basics-functions',
    langId: 'python',
    category: 'basics',
    title: 'Functions',
    filename: 'functions.py',
    summary:
      'def bundles a calculation behind a name. A parameter with an = becomes a default, so callers can omit it — ' +
      'here greeting falls back to "Hello" unless the caller supplies their own.',
    code: `def greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"

print(greet("ada"))
print(greet("alan", "Hi"))`,
  },
  {
    id: 'python-basics-lambdas',
    langId: 'python',
    category: 'basics',
    title: 'Lambdas',
    filename: 'lambdas.py',
    summary:
      'A lambda is a one-line anonymous function: lambda args: expression. Handy as the key argument to sort, ' +
      'where it tells the sort what to compare — here the second item of each pair.',
    code: `square = lambda x: x * x
print(square(5))

pairs = [("ada", 91), ("alan", 85), ("grace", 99)]
pairs.sort(key=lambda p: p[1], reverse=True)
print(pairs)`,
  },
  {
    id: 'python-basics-tuples-unpacking',
    langId: 'python',
    category: 'basics',
    title: 'Tuples & Unpacking',
    filename: 'tuples.py',
    summary:
      'A tuple is an immutable sequence written with commas. Unpacking spreads its items across names in one go, ' +
      'which makes the no-temp swap a, b = b, a possible and lets a function return several values at once.',
    code: `point = (3, 4)
x, y = point
print(f"x={x} y={y}")

a, b = 1, 2
a, b = b, a
print(f"a={a} b={b}")`,
  },
  {
    id: 'python-basics-sets',
    langId: 'python',
    category: 'basics',
    title: 'Sets',
    filename: 'sets.py',
    summary:
      'A set is an unordered collection of unique values — adding a duplicate is a no-op. Beyond fast membership ' +
      'tests, sets support the math operators: | for union, & for intersection, - for difference.',
    code: `a = {1, 2, 3, 4}
b = {3, 4, 5, 6}

print(a | b)
print(a & b)
print(a - b)
print(3 in a)`,
  },
  {
    id: 'python-basics-classes',
    langId: 'python',
    category: 'basics',
    title: 'Classes',
    filename: 'classes.py',
    summary:
      '__init__ is the constructor, run when you call the class; self is the instance it fills in. Other methods ' +
      "take self too, so they can reach the attributes set up here — Python's basic blueprint for objects.",
    code: `class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def distance(self):
        return (self.x ** 2 + self.y ** 2) ** 0.5

p = Point(3, 4)
print(p.distance())`,
  },
  {
    id: 'python-basics-exceptions',
    langId: 'python',
    category: 'basics',
    title: 'Exceptions',
    filename: 'exceptions.py',
    summary:
      'try runs code that might fail; except catches a specific error type and handles it instead of crashing. ' +
      'else runs only when no exception fired, and finally always runs — for cleanup that must happen either way.',
    code: `try:
    result = 10 / 0
except ZeroDivisionError:
    print("cannot divide by zero")
else:
    print(result)
finally:
    print("done")`,
  },
  {
    id: 'python-basics-generators',
    langId: 'python',
    category: 'basics',
    title: 'Generators',
    filename: 'generators.py',
    summary:
      'A function with yield is a generator: it pauses at each yield and resumes where it left off on the next ' +
      'request. Values are produced lazily, one at a time, so it never holds the whole sequence in memory.',
    code: `def countdown(n):
    while n > 0:
        yield n
        n -= 1

for value in countdown(3):
    print(value)`,
  },
  {
    id: 'python-basics-decorators',
    langId: 'python',
    category: 'basics',
    title: 'Decorators',
    filename: 'decorators.py',
    summary:
      'A decorator wraps a function to add behaviour without touching its body. shout returns a new function ' +
      'that calls the original and upper-cases the result; the @shout line applies it at definition time.',
    code: `def shout(func):
    def wrapper(name):
        return func(name).upper()
    return wrapper

@shout
def greet(name):
    return f"hello, {name}"

print(greet("ada"))`,
  },

  // ── algorithms ──────────────────────────────────────────────────────────
  {
    id: 'python-algorithms-quicksort',
    langId: 'python',
    category: 'algorithms',
    title: 'Quicksort',
    filename: 'quick_sort.py',
    summary:
      'The same quicksort, Pythonically: list comprehensions stand in for the filters, and concatenation ' +
      'replaces the spread. Indentation is structure here, so the editor auto-advances through it on each ' +
      'new line.',
    code: `def quick_sort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[0]
    left = [n for n in arr[1:] if n < pivot]
    right = [n for n in arr[1:] if n >= pivot]
    return quick_sort(left) + [pivot] + quick_sort(right)`,
  },
  {
    id: 'python-algorithms-bubble-sort',
    langId: 'python',
    category: 'algorithms',
    title: 'Bubble Sort',
    filename: 'bubble_sort.py',
    summary:
      'The teaching sort: each pass walks the list swapping out-of-order neighbours, so the largest value ' +
      "'bubbles' to the end. The swapped flag turns an already-sorted list into a single O(n) pass.",
    code: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:
            break
    return arr`,
  },
  {
    id: 'python-algorithms-insertion-sort',
    langId: 'python',
    category: 'algorithms',
    title: 'Insertion Sort',
    filename: 'insertion_sort.py',
    summary:
      'How you sort a hand of cards: take the next value as the key, slide every larger sorted element one ' +
      'place right, then drop the key into the gap. Quadratic in the worst case, but excellent on nearly-sorted data.',
    code: `def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr`,
  },
  {
    id: 'python-algorithms-binary-search',
    langId: 'python',
    category: 'algorithms',
    title: 'Binary Search',
    filename: 'binary_search.py',
    summary:
      'Find a value in a sorted list in O(log n) by halving the search window each step. The lo + (hi - lo) // 2 ' +
      'midpoint mirrors the overflow-safe form from lower-level languages, even though Python ints never overflow.',
    code: `def binary_search(arr, target):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if arr[mid] == target:
            return mid
        if arr[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
  },
  {
    id: 'python-algorithms-linear-search',
    langId: 'python',
    category: 'algorithms',
    title: 'Linear Search',
    filename: 'linear_search.py',
    summary:
      'The baseline search: scan from the front and return the first matching index, or -1 if the value never ' +
      'appears. enumerate hands you index and value together, and it needs no ordering — the fallback for unsorted data.',
    code: `def linear_search(arr, target):
    for i, value in enumerate(arr):
        if value == target:
            return i
    return -1`,
  },
  {
    id: 'python-algorithms-fibonacci',
    langId: 'python',
    category: 'algorithms',
    title: 'Fibonacci',
    filename: 'fibonacci.py',
    summary:
      'The iterative Fibonacci: carry the last two numbers in a and b and roll them forward n times with a ' +
      'single tuple assignment. Linear time and constant space — none of the exponential blow-up of naive recursion.',
    code: `def fibonacci(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a`,
  },
  {
    id: 'python-algorithms-gcd',
    langId: 'python',
    category: 'algorithms',
    title: "Euclid's GCD",
    filename: 'gcd.py',
    summary:
      'One of the oldest algorithms still in use: the greatest common divisor of a and b equals that of b and ' +
      'a % b, so replace the pair with the remainder until it hits zero. The tuple assignment does both updates at once.',
    code: `def gcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a`,
  },
  {
    id: 'python-algorithms-sieve',
    langId: 'python',
    category: 'algorithms',
    title: 'Sieve of Eratosthenes',
    filename: 'sieve.py',
    summary:
      'Find every prime up to n by elimination: assume all are prime, then for each prime p strike out its ' +
      'multiples. Starting at p*p skips work already done, making it far faster than testing each number alone.',
    code: `def sieve(n):
    is_prime = [False, False] + [True] * (n - 1)
    p = 2
    while p * p <= n:
        if is_prime[p]:
            for m in range(p * p, n + 1, p):
                is_prime[m] = False
        p += 1
    return [i for i, prime in enumerate(is_prime) if prime]`,
  },
  {
    id: 'python-algorithms-reverse-string',
    langId: 'python',
    category: 'algorithms',
    title: 'Reverse a String',
    filename: 'reverse_string.py',
    summary:
      'Python strings are immutable, so you build a reversed copy rather than swapping in place. The slice [::-1] ' +
      'walks the whole string with a step of -1 — the idiomatic one-liner everyone reaches for.',
    code: `def reverse(s):
    return s[::-1]`,
  },
  {
    id: 'python-algorithms-reverse-linked-list',
    langId: 'python',
    category: 'algorithms',
    title: 'Reverse a Linked List',
    filename: 'reverse_list.py',
    summary:
      'The pointer-rewiring classic: walk the list once, and at each node remember the next link before flipping ' +
      'the current one to point back at prev. When head runs off the end, prev is the new head of the reversed list.',
    code: `class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next

def reverse(head):
    prev = None
    while head is not None:
        nxt = head.next
        head.next = prev
        prev = head
        head = nxt
    return prev`,
  },

  // ── data structures ──────────────────────────────────────────────────────
  {
    id: 'python-data-structures-stack',
    langId: 'python',
    category: 'data-structures',
    title: 'Stack',
    filename: 'stack.py',
    summary:
      'A stack is last-in, first-out: the last thing pushed is the first popped. A plain list is already a stack — append puts a value on top, pop takes the same one back off the end.',
    code: `class Stack:
    def __init__(self):
        self.items = []

    def push(self, value):
        self.items.append(value)

    def pop(self):
        if not self.items:
            raise IndexError("pop from empty stack")
        return self.items.pop()

    def peek(self):
        return self.items[-1]`,
  },
  {
    id: 'python-data-structures-queue',
    langId: 'python',
    category: 'data-structures',
    title: 'Queue',
    filename: 'queue.py',
    summary:
      'A queue is first-in, first-out — the mirror of a stack. deque gives O(1) at both ends, so append adds to the back and popleft removes from the front in line order.',
    code: `from collections import deque

class Queue:
    def __init__(self):
        self.items = deque()

    def enqueue(self, value):
        self.items.append(value)

    def dequeue(self):
        if not self.items:
            raise IndexError("dequeue from empty queue")
        return self.items.popleft()`,
  },
  {
    id: 'python-data-structures-singly-linked-list',
    langId: 'python',
    category: 'data-structures',
    title: 'Singly Linked List',
    filename: 'singly_linked_list.py',
    summary:
      'A chain of nodes, each holding a value and a link to the next. prepend splices a node onto the head in O(1), and traverse follows next from the head until it runs off the end.',
    code: `class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next

class LinkedList:
    def __init__(self):
        self.head = None

    def prepend(self, value):
        self.head = Node(value, self.head)

    def traverse(self):
        node = self.head
        while node:
            yield node.value
            node = node.next`,
  },
  {
    id: 'python-data-structures-doubly-linked-list',
    langId: 'python',
    category: 'data-structures',
    title: 'Doubly Linked List',
    filename: 'doubly_linked_list.py',
    summary:
      "Each node points both ways, so you can walk forward or back. insert_front wires the new node's next to the old head and patches that head's prev back to it — keeping both links in sync is the whole job.",
    code: `class Node:
    def __init__(self, value):
        self.value = value
        self.prev = None
        self.next = None

class DoublyLinkedList:
    def __init__(self):
        self.head = None

    def insert_front(self, value):
        node = Node(value)
        node.next = self.head
        if self.head:
            self.head.prev = node
        self.head = node`,
  },
  {
    id: 'python-data-structures-binary-search-tree',
    langId: 'python',
    category: 'data-structures',
    title: 'Binary Search Tree',
    filename: 'binary_search_tree.py',
    summary:
      'A BST keeps smaller values left and larger right, so each comparison halves the search. insert and contains both recurse down the side the key belongs on until they find a slot or a match.',
    code: `class Node:
    def __init__(self, key):
        self.key = key
        self.left = None
        self.right = None

def insert(root, key):
    if root is None:
        return Node(key)
    if key < root.key:
        root.left = insert(root.left, key)
    elif key > root.key:
        root.right = insert(root.right, key)
    return root

def contains(root, key):
    if root is None:
        return False
    if key == root.key:
        return True
    branch = root.left if key < root.key else root.right
    return contains(branch, key)`,
  },
  {
    id: 'python-data-structures-hash-map',
    langId: 'python',
    category: 'data-structures',
    title: 'Hash Map',
    filename: 'hash_map.py',
    summary:
      'A hash map turns a key into a bucket index with a hash function, then stores the pair there. When two keys land in the same bucket, the list holds both — put overwrites a match, get scans the chain.',
    code: `class HashMap:
    def __init__(self, size=8):
        self.buckets = [[] for _ in range(size)]

    def _index(self, key):
        return hash(key) % len(self.buckets)

    def put(self, key, value):
        bucket = self.buckets[self._index(key)]
        for i, (k, _) in enumerate(bucket):
            if k == key:
                bucket[i] = (key, value)
                return
        bucket.append((key, value))

    def get(self, key):
        for k, v in self.buckets[self._index(key)]:
            if k == key:
                return v
        raise KeyError(key)`,
  },
  {
    id: 'python-data-structures-min-heap',
    langId: 'python',
    category: 'data-structures',
    title: 'Min-Heap',
    filename: 'min_heap.py',
    summary:
      "A binary heap lives in a flat array where a node's children sit at 2i+1 and 2i+2. push appends, then sifts the new value up by swapping with its parent while it's smaller — keeping the minimum at the root.",
    code: `class MinHeap:
    def __init__(self):
        self.data = []

    def push(self, value):
        self.data.append(value)
        self._sift_up(len(self.data) - 1)

    def _sift_up(self, i):
        while i > 0:
            parent = (i - 1) // 2
            if self.data[i] >= self.data[parent]:
                break
            self.data[i], self.data[parent] = self.data[parent], self.data[i]
            i = parent

    def peek(self):
        return self.data[0]`,
  },
  {
    id: 'python-data-structures-graph',
    langId: 'python',
    category: 'data-structures',
    title: 'Graph',
    filename: 'graph.py',
    summary:
      'An adjacency list maps each vertex to its neighbours. add_edge records the link both ways for an undirected graph, and bfs spreads out level by level using a queue and a visited set to avoid revisiting.',
    code: `from collections import deque

class Graph:
    def __init__(self):
        self.adj = {}

    def add_edge(self, u, v):
        self.adj.setdefault(u, []).append(v)
        self.adj.setdefault(v, []).append(u)

    def bfs(self, start):
        seen = {start}
        queue = deque([start])
        while queue:
            node = queue.popleft()
            yield node
            for nb in self.adj.get(node, []):
                if nb not in seen:
                    seen.add(nb)
                    queue.append(nb)`,
  },
  {
    id: 'python-data-structures-trie',
    langId: 'python',
    category: 'data-structures',
    title: 'Trie',
    filename: 'trie.py',
    summary:
      'A trie stores words along shared prefix paths, one node per character. insert walks the word creating children as needed and flags the final node; search follows the same path and checks that end flag.',
    code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_word = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            node = node.children.setdefault(ch, TrieNode())
        node.is_word = True

    def search(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                return False
            node = node.children[ch]
        return node.is_word`,
  },
  {
    id: 'python-data-structures-union-find',
    langId: 'python',
    category: 'data-structures',
    title: 'Union-Find',
    filename: 'union_find.py',
    summary:
      'Disjoint-set tracks which group each element belongs to by pointing at a representative parent. find flattens the chain as it climbs (path compression), and union joins two groups by linking one root to the other.',
    code: `class UnionFind:
    def __init__(self, n):
        self.parent = list(range(n))

    def find(self, x):
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def union(self, a, b):
        ra, rb = self.find(a), self.find(b)
        if ra != rb:
            self.parent[ra] = rb`,
  },
];
