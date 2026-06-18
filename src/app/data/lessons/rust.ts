import { Lesson } from '../../lesson';

/**
 * Rust lessons. Basics are small, self-contained snippets — usually a fn main
 * with a println! — to build muscle memory for the syntax and the borrow rules.
 * Algorithms are the core function on its own, matching the bare-function style
 * of the other languages' snippets.
 */
export const RUST_LESSONS: Lesson[] = [
  // ── basics ──────────────────────────────────────────────────────────────
  {
    id: 'rust-basics-hello-world',
    langId: 'rust',
    category: 'basics',
    title: 'Hello, World',
    filename: 'hello_world.rs',
    summary:
      'Every Rust program starts at fn main, the entry point the runtime calls. println! is a macro — the ! ' +
      'gives it away — and it adds the trailing newline for you, so you rarely write one by hand.',
    code: `fn main() {
    println!("Hello, World!");
}`,
  },
  {
    id: 'rust-basics-variables',
    langId: 'rust',
    category: 'basics',
    title: 'Variables (let / mut)',
    filename: 'variables.rs',
    summary:
      'let binds a value, and bindings are immutable by default — that is the safe default Rust pushes you ' +
      'toward. Adding mut opts a binding into mutation, which is exactly what the compiler makes you spell out.',
    code: `fn main() {
    let name = "ada";
    let mut count = 0;

    count += 1;
    println!("{name} has {count} point");
}`,
  },
  {
    id: 'rust-basics-arithmetic',
    langId: 'rust',
    category: 'basics',
    title: 'Arithmetic & Types',
    filename: 'arithmetic.rs',
    summary:
      'Rust is statically typed, but type inference fills in the obvious cases. Integer / truncates and % gives ' +
      'the remainder, while mixing an i32 with an f64 is a compile error — you convert with as on purpose.',
    code: `fn main() {
    let a: i32 = 17;
    let b: i32 = 5;

    println!("quotient  = {}", a / b);
    println!("remainder = {}", a % b);
    println!("as float  = {}", a as f64 / b as f64);
}`,
  },
  {
    id: 'rust-basics-strings-format',
    langId: 'rust',
    category: 'basics',
    title: 'Strings & format!',
    filename: 'strings.rs',
    summary:
      'An owned String grows; a &str is a borrowed view. format! builds a new String from a template using {} ' +
      'placeholders, the same machinery println! uses but handing you the string instead of printing it.',
    code: `fn main() {
    let mut greeting = String::from("Hello");
    greeting.push_str(", World");

    let line = format!("{greeting}! ({} chars)", greeting.len());
    println!("{line}");
}`,
  },
  {
    id: 'rust-basics-if-else',
    langId: 'rust',
    category: 'basics',
    title: 'if / else',
    filename: 'if_else.rs',
    summary:
      'Branching reads top to bottom, and the first true arm wins. In Rust an if is also an expression, so the ' +
      'whole ladder can produce a value you bind straight to a let — no ternary operator needed.',
    code: `fn main() {
    let score = 72;

    let grade = if score >= 90 {
        "A"
    } else if score >= 60 {
        "pass"
    } else {
        "retake"
    };
    println!("grade: {grade}");
}`,
  },
  {
    id: 'rust-basics-loops',
    langId: 'rust',
    category: 'basics',
    title: 'Loops (loop / while / for)',
    filename: 'loops.rs',
    summary:
      'Three loops for three jobs: loop runs until you break (and can break with a value), while runs while a ' +
      'condition holds, and for walks any iterator. The for is the one you reach for most.',
    code: `fn main() {
    let mut n = 0;
    let doubled = loop {
        n += 1;
        if n == 5 {
            break n * 2;
        }
    };

    for i in 0..3 {
        println!("i = {i}");
    }
    println!("doubled = {doubled}");
}`,
  },
  {
    id: 'rust-basics-ranges',
    langId: 'rust',
    category: 'basics',
    title: 'Ranges',
    filename: 'ranges.rs',
    summary:
      'a..b is a range that excludes the end; a..=b includes it. Ranges are iterators, so they drive for loops ' +
      'directly and carry methods like sum and rev without any extra collection in between.',
    code: `fn main() {
    let total: i32 = (1..=5).sum();
    println!("sum 1..=5 = {total}");

    for i in (0..6).rev().step_by(2) {
        print!("{i} ");
    }
    println!();
}`,
  },
  {
    id: 'rust-basics-vectors',
    langId: 'rust',
    category: 'basics',
    title: 'Vectors (Vec)',
    filename: 'vectors.rs',
    summary:
      'Vec<T> is the growable array — contiguous, heap-backed, and the default container for a list of values. ' +
      'push appends, indexing reads, and len reports the count; the vec! macro builds one from a literal list.',
    code: `fn main() {
    let mut nums = vec![4, 8, 15];
    nums.push(16);
    nums.push(23);

    let sum: i32 = nums.iter().sum();
    println!("{} items, sum = {sum}", nums.len());
}`,
  },
  {
    id: 'rust-basics-iterators',
    langId: 'rust',
    category: 'basics',
    title: 'Iterators (map / filter / collect)',
    filename: 'iterators.rs',
    summary:
      'Iterator adapters are lazy: map and filter describe a pipeline that does no work until something pulls on ' +
      'it. collect is that pull — it drains the chain into a concrete collection like a Vec.',
    code: `fn main() {
    let squares: Vec<i32> = (1..=6)
        .filter(|n| n % 2 == 0)
        .map(|n| n * n)
        .collect();

    println!("{:?}", squares);
}`,
  },
  {
    id: 'rust-basics-functions',
    langId: 'rust',
    category: 'basics',
    title: 'Functions',
    filename: 'functions.rs',
    summary:
      'A function names its parameters with types and its return type after ->. The last expression with no ' +
      'semicolon is the return value, so an explicit return is usually unnecessary — that tail is the result.',
    code: `fn max(a: i32, b: i32) -> i32 {
    if a > b {
        a
    } else {
        b
    }
}

fn main() {
    println!("max(3, 9) = {}", max(3, 9));
}`,
  },
  {
    id: 'rust-basics-structs',
    langId: 'rust',
    category: 'basics',
    title: 'Structs',
    filename: 'structs.rs',
    summary:
      'A struct groups named fields under one type. Methods live in an impl block and take &self to borrow the ' +
      'instance, which is how a Point knows how to compute things about its own data.',
    code: `struct Point {
    x: i32,
    y: i32,
}

impl Point {
    fn manhattan(&self) -> i32 {
        self.x.abs() + self.y.abs()
    }
}

fn main() {
    let p = Point { x: 3, y: -4 };
    println!("distance = {}", p.manhattan());
}`,
  },
  {
    id: 'rust-basics-enums',
    langId: 'rust',
    category: 'basics',
    title: 'Enums',
    filename: 'enums.rs',
    summary:
      'An enum is a type that is exactly one of several variants, and each variant can carry its own data. That ' +
      'makes Rust enums real sum types — Move below holds an (x, y) pair the other variants do not.',
    code: `enum Command {
    Quit,
    Move { x: i32, y: i32 },
    Write(String),
}

fn main() {
    let cmd = Command::Move { x: 3, y: 4 };

    if let Command::Move { x, y } = cmd {
        println!("move to ({x}, {y})");
    }
}`,
  },
  {
    id: 'rust-basics-pattern-matching',
    langId: 'rust',
    category: 'basics',
    title: 'Pattern Matching (match)',
    filename: 'match.rs',
    summary:
      'match compares a value against patterns top to bottom and runs the first that fits. It must be ' +
      'exhaustive, so the compiler forces you to handle every case — _ is the catch-all when you mean "the rest".',
    code: `fn main() {
    let n = 3;

    let label = match n {
        0 => "zero",
        1 | 2 => "small",
        3..=9 => "medium",
        _ => "large",
    };
    println!("{n} is {label}");
}`,
  },
  {
    id: 'rust-basics-option',
    langId: 'rust',
    category: 'basics',
    title: 'Option<T>',
    filename: 'option.rs',
    summary:
      'Rust has no null. Option<T> is Some(value) or None, so a "might be missing" value is visible in the type ' +
      'and the compiler makes you handle the empty case — here unwrap_or supplies a fallback.',
    code: `fn first_even(nums: &[i32]) -> Option<i32> {
    nums.iter().copied().find(|n| n % 2 == 0)
}

fn main() {
    let nums = [1, 3, 4, 7];
    let found = first_even(&nums).unwrap_or(-1);
    println!("first even = {found}");
}`,
  },
  {
    id: 'rust-basics-result',
    langId: 'rust',
    category: 'basics',
    title: 'Result<T, E> & Error Handling',
    filename: 'result.rs',
    summary:
      'Result<T, E> is Ok(value) or Err(error) — recoverable failure carried in the type, not thrown. The ? ' +
      'operator unwraps an Ok or returns the Err early, so the happy path stays flat and readable.',
    code: `fn parse_sum(a: &str, b: &str) -> Result<i32, std::num::ParseIntError> {
    let x: i32 = a.parse()?;
    let y: i32 = b.parse()?;
    Ok(x + y)
}

fn main() {
    match parse_sum("21", "21") {
        Ok(n) => println!("sum = {n}"),
        Err(e) => println!("error: {e}"),
    }
}`,
  },
  {
    id: 'rust-basics-ownership-move',
    langId: 'rust',
    category: 'basics',
    title: 'Ownership & Move',
    filename: 'ownership.rs',
    summary:
      'Every value has a single owner, and assigning or passing a non-Copy value moves ownership rather than ' +
      'copying it. After the move the old binding is gone — clone makes an explicit deep copy when you need both.',
    code: `fn main() {
    let s1 = String::from("recoding");
    let s2 = s1.clone();

    // s1 is still valid because we cloned instead of moving it away
    println!("{s1} and {s2}");

    let taken = s2;
    println!("owner is now: {taken}");
}`,
  },
  {
    id: 'rust-basics-borrowing',
    langId: 'rust',
    category: 'basics',
    title: 'Borrowing & References',
    filename: 'borrowing.rs',
    summary:
      'A reference lets a function read or write a value without taking ownership. &T borrows immutably (many at ' +
      'once), &mut T borrows mutably (exactly one) — the rule that prevents data races at compile time.',
    code: `fn double_all(nums: &mut Vec<i32>) {
    for n in nums.iter_mut() {
        *n *= 2;
    }
}

fn main() {
    let mut nums = vec![1, 2, 3];
    double_all(&mut nums);
    println!("{:?}", nums);
}`,
  },
  {
    id: 'rust-basics-traits',
    langId: 'rust',
    category: 'basics',
    title: 'Traits',
    filename: 'traits.rs',
    summary:
      'A trait is a set of methods a type promises to provide — shared behaviour across otherwise unrelated ' +
      'types. Implement it with impl Trait for Type, and any value of that type can be used where the trait is asked for.',
    code: `trait Greet {
    fn greet(&self) -> String;
}

struct Dog;

impl Greet for Dog {
    fn greet(&self) -> String {
        String::from("woof")
    }
}

fn main() {
    let d = Dog;
    println!("{}", d.greet());
}`,
  },
  {
    id: 'rust-basics-closures',
    langId: 'rust',
    category: 'basics',
    title: 'Closures',
    filename: 'closures.rs',
    summary:
      'A closure is an anonymous function written |args| body that can capture variables from the surrounding ' +
      'scope. Here add captures base, so calling it later still remembers the value it closed over.',
    code: `fn main() {
    let base = 10;
    let add = |x: i32| x + base;

    let result: Vec<i32> = (1..=3).map(add).collect();
    println!("{:?}", result);
}`,
  },
  {
    id: 'rust-basics-generics',
    langId: 'rust',
    category: 'basics',
    title: 'Generics',
    filename: 'generics.rs',
    summary:
      'Generics let one function work over many types. The <T: PartialOrd> bound says T must be comparable, so ' +
      'largest can use > on any type that supports it — written once, monomorphised per type at compile time.',
    code: `fn largest<T: PartialOrd + Copy>(items: &[T]) -> T {
    let mut best = items[0];
    for &item in &items[1..] {
        if item > best {
            best = item;
        }
    }
    best
}

fn main() {
    println!("{}", largest(&[3, 9, 2, 7]));
}`,
  },

  // ── algorithms ──────────────────────────────────────────────────────────
  {
    id: 'rust-algorithms-quicksort',
    langId: 'rust',
    category: 'algorithms',
    title: 'Quicksort',
    filename: 'quick_sort.rs',
    summary:
      'Quicksort in Rust: ownership moves the vector through each call, and Iterator::partition splits it ' +
      'into the two halves in one pass. concat() stitches the sorted pieces back together.',
    code: `fn quick_sort(mut arr: Vec<i32>) -> Vec<i32> {
    if arr.len() <= 1 {
        return arr;
    }
    let pivot = arr.remove(0);
    let (left, right): (Vec<i32>, Vec<i32>) =
        arr.into_iter().partition(|&n| n < pivot);
    [quick_sort(left), vec![pivot], quick_sort(right)].concat()
}`,
  },
  {
    id: 'rust-algorithms-bubble-sort',
    langId: 'rust',
    category: 'algorithms',
    title: 'Bubble Sort',
    filename: 'bubble_sort.rs',
    summary:
      'The teaching sort: each pass walks the slice swapping out-of-order neighbours so the largest value ' +
      "'bubbles' to the end. The swapped flag turns an already-sorted slice into a single O(n) pass and stops early.",
    code: `fn bubble_sort(arr: &mut [i32]) {
    let n = arr.len();
    for i in 0..n {
        let mut swapped = false;
        for j in 0..n - 1 - i {
            if arr[j] > arr[j + 1] {
                arr.swap(j, j + 1);
                swapped = true;
            }
        }
        if !swapped {
            break;
        }
    }
}`,
  },
  {
    id: 'rust-algorithms-insertion-sort',
    langId: 'rust',
    category: 'algorithms',
    title: 'Insertion Sort',
    filename: 'insertion_sort.rs',
    summary:
      'How you sort a hand of cards: take the next value as the key, slide every larger sorted element one ' +
      'place right, then drop the key into the gap. Quadratic in the worst case, but excellent on nearly-sorted data.',
    code: `fn insertion_sort(arr: &mut [i32]) {
    for i in 1..arr.len() {
        let key = arr[i];
        let mut j = i;
        while j > 0 && arr[j - 1] > key {
            arr[j] = arr[j - 1];
            j -= 1;
        }
        arr[j] = key;
    }
}`,
  },
  {
    id: 'rust-algorithms-binary-search',
    langId: 'rust',
    category: 'algorithms',
    title: 'Binary Search',
    filename: 'binary_search.rs',
    summary:
      'Find a value in a sorted slice in O(log n) by halving the search window each step. lo + (hi - lo) / 2 ' +
      'computes the midpoint without the integer overflow the obvious (lo + hi) / 2 can hit on large indices.',
    code: `fn binary_search(arr: &[i32], target: i32) -> Option<usize> {
    let mut lo = 0;
    let mut hi = arr.len();
    while lo < hi {
        let mid = lo + (hi - lo) / 2;
        if arr[mid] == target {
            return Some(mid);
        } else if arr[mid] < target {
            lo = mid + 1;
        } else {
            hi = mid;
        }
    }
    None
}`,
  },
  {
    id: 'rust-algorithms-linear-search',
    langId: 'rust',
    category: 'algorithms',
    title: 'Linear Search',
    filename: 'linear_search.rs',
    summary:
      'The baseline search: scan from the front and return the first matching index, or None if the value never ' +
      "appears. O(n), but it needs no ordering — the fallback whenever the data isn't sorted.",
    code: `fn linear_search(arr: &[i32], target: i32) -> Option<usize> {
    for (i, &value) in arr.iter().enumerate() {
        if value == target {
            return Some(i);
        }
    }
    None
}`,
  },
  {
    id: 'rust-algorithms-fibonacci',
    langId: 'rust',
    category: 'algorithms',
    title: 'Fibonacci',
    filename: 'fibonacci.rs',
    summary:
      'The iterative Fibonacci: carry the last two numbers in a and b and roll them forward n times. Linear ' +
      'time and constant space — none of the exponential blow-up the naive double-recursion suffers.',
    code: `fn fibonacci(n: u32) -> u64 {
    let mut a: u64 = 0;
    let mut b: u64 = 1;
    for _ in 0..n {
        let next = a + b;
        a = b;
        b = next;
    }
    a
}`,
  },
  {
    id: 'rust-algorithms-gcd',
    langId: 'rust',
    category: 'algorithms',
    title: "Euclid's GCD",
    filename: 'gcd.rs',
    summary:
      'One of the oldest algorithms still in use: the greatest common divisor of a and b equals that of b and ' +
      'a % b, so replace the pair with the remainder until it hits zero. The survivor is the answer.',
    code: `fn gcd(mut a: u64, mut b: u64) -> u64 {
    while b != 0 {
        let tmp = b;
        b = a % b;
        a = tmp;
    }
    a
}`,
  },
  {
    id: 'rust-algorithms-sieve',
    langId: 'rust',
    category: 'algorithms',
    title: 'Sieve of Eratosthenes',
    filename: 'sieve.rs',
    summary:
      'Find every prime up to n by elimination: assume all are prime, then for each prime p strike out its ' +
      'multiples. Starting at p*p skips work already done, making it far faster than testing each number alone.',
    code: `fn sieve(n: usize) -> Vec<usize> {
    let mut is_prime = vec![true; n + 1];
    is_prime[0] = false;
    if n >= 1 {
        is_prime[1] = false;
    }
    let mut p = 2;
    while p * p <= n {
        if is_prime[p] {
            for m in (p * p..=n).step_by(p) {
                is_prime[m] = false;
            }
        }
        p += 1;
    }
    (2..=n).filter(|&i| is_prime[i]).collect()
}`,
  },
  {
    id: 'rust-algorithms-reverse-string',
    langId: 'rust',
    category: 'algorithms',
    title: 'Reverse a String',
    filename: 'reverse_string.rs',
    summary:
      'Reverse by characters, not bytes: chars() yields whole Unicode scalar values, rev() flips their order, ' +
      'and collect rebuilds a String. Working at the char level keeps multi-byte characters intact.',
    code: `fn reverse(s: &str) -> String {
    s.chars().rev().collect()
}`,
  },
  {
    id: 'rust-algorithms-reverse-linked-list',
    langId: 'rust',
    category: 'algorithms',
    title: 'Reverse a Linked List',
    filename: 'reverse_list.rs',
    summary:
      'The pointer-rewiring classic, done with owned Box nodes: take each node out of the old list, point its ' +
      'next at the growing prev, and move it across. Option::take swaps in None so ownership flows cleanly.',
    code: `struct Node {
    value: i32,
    next: Option<Box<Node>>,
}

fn reverse(mut head: Option<Box<Node>>) -> Option<Box<Node>> {
    let mut prev = None;
    while let Some(mut node) = head {
        head = node.next.take();
        node.next = prev;
        prev = Some(node);
    }
    prev
}`,
  },

  // ── data structures ──────────────────────────────────────────────────────
  {
    id: 'rust-data-structures-stack',
    langId: 'rust',
    category: 'data-structures',
    title: 'Stack (LIFO)',
    filename: 'stack.rs',
    summary:
      'A stack is last-in, first-out: the value you push most recently is the first to come back out. A Vec already grows from one end, so push and pop wrap it directly, and pop hands back an Option since the stack may be empty.',
    code: `struct Stack<T> {
    items: Vec<T>,
}

impl<T> Stack<T> {
    fn new() -> Self {
        Stack { items: Vec::new() }
    }
    fn push(&mut self, value: T) {
        self.items.push(value);
    }
    fn pop(&mut self) -> Option<T> {
        self.items.pop()
    }
}`,
  },
  {
    id: 'rust-data-structures-queue',
    langId: 'rust',
    category: 'data-structures',
    title: 'Queue (FIFO)',
    filename: 'queue.rs',
    summary:
      "A queue is first-in, first-out: values leave in the order they arrived. Backing it with a VecDeque lets you push onto the back and pop from the front in O(1), which a plain Vec can't do cheaply.",
    code: `use std::collections::VecDeque;

struct Queue<T> {
    items: VecDeque<T>,
}

impl<T> Queue<T> {
    fn new() -> Self {
        Queue { items: VecDeque::new() }
    }
    fn enqueue(&mut self, value: T) {
        self.items.push_back(value);
    }
    fn dequeue(&mut self) -> Option<T> {
        self.items.pop_front()
    }
}`,
  },
  {
    id: 'rust-data-structures-singly-linked-list',
    langId: 'rust',
    category: 'data-structures',
    title: 'Singly Linked List',
    filename: 'singly_linked_list.rs',
    summary:
      'Each node owns a boxed link to the next, so the list is a chain of heap allocations. prepend hangs a new node in front by taking the old head with Option::take, and traversal just follows next until it runs out.',
    code: `struct Node {
    value: i32,
    next: Option<Box<Node>>,
}

struct List {
    head: Option<Box<Node>>,
}

impl List {
    fn prepend(&mut self, value: i32) {
        let node = Box::new(Node { value, next: self.head.take() });
        self.head = Some(node);
    }
    fn traverse(&self) {
        let mut cur = &self.head;
        while let Some(node) = cur {
            print!("{} ", node.value);
            cur = &node.next;
        }
        println!();
    }
}`,
  },
  {
    id: 'rust-data-structures-doubly-linked-list',
    langId: 'rust',
    category: 'data-structures',
    title: 'Doubly Linked List',
    filename: 'doubly_linked_list.rs',
    summary:
      "A doubly linked node points both ways, so two nodes share ownership of each other: Rc gives shared ownership and RefCell allows the runtime mutation. insert_after splices a node in by rewiring four links: the new node's prev and next and its neighbours' pointers.",
    code: `use std::cell::RefCell;
use std::rc::Rc;

type Link = Option<Rc<RefCell<Node>>>;

struct Node {
    value: i32,
    prev: Link,
    next: Link,
}

fn insert_after(node: &Rc<RefCell<Node>>, value: i32) {
    let next = node.borrow().next.clone();
    let fresh = Rc::new(RefCell::new(Node {
        value,
        prev: Some(node.clone()),
        next: next.clone(),
    }));
    if let Some(n) = next {
        n.borrow_mut().prev = Some(fresh.clone());
    }
    node.borrow_mut().next = Some(fresh);
}`,
  },
  {
    id: 'rust-data-structures-binary-search-tree',
    langId: 'rust',
    category: 'data-structures',
    title: 'Binary Search Tree',
    filename: 'binary_search_tree.rs',
    summary:
      'A BST keeps smaller values to the left and larger to the right, so every operation walks one path down instead of the whole tree. insert recurses toward the correct empty slot; contains follows the same comparisons to find a value in O(log n) on a balanced tree.',
    code: `struct Node {
    value: i32,
    left: Option<Box<Node>>,
    right: Option<Box<Node>>,
}

impl Node {
    fn insert(&mut self, value: i32) {
        let side = if value < self.value { &mut self.left } else { &mut self.right };
        match side {
            Some(node) => node.insert(value),
            None => *side = Some(Box::new(Node { value, left: None, right: None })),
        }
    }
    fn contains(&self, value: i32) -> bool {
        if value == self.value {
            return true;
        }
        let side = if value < self.value { &self.left } else { &self.right };
        side.as_ref().is_some_and(|node| node.contains(value))
    }
}`,
  },
  {
    id: 'rust-data-structures-hash-map',
    langId: 'rust',
    category: 'data-structures',
    title: 'Hash Map',
    filename: 'hash_map.rs',
    summary:
      'A hash map turns a key into a bucket index with a hash function, then stores key/value pairs in that bucket. When two keys land in the same bucket they share it (a collision), so get scans the bucket for an exact key match.',
    code: `struct HashMap {
    buckets: Vec<Vec<(String, i32)>>,
}

impl HashMap {
    fn hash(&self, key: &str) -> usize {
        key.bytes()
            .fold(0usize, |h, b| h.wrapping_mul(31).wrapping_add(b as usize))
            % self.buckets.len()
    }
    fn put(&mut self, key: &str, value: i32) {
        let index = self.hash(key);
        let bucket = &mut self.buckets[index];
        for entry in bucket.iter_mut() {
            if entry.0 == key {
                entry.1 = value;
                return;
            }
        }
        bucket.push((key.to_string(), value));
    }
    fn get(&self, key: &str) -> Option<i32> {
        self.buckets[self.hash(key)].iter().find(|e| e.0 == key).map(|e| e.1)
    }
}`,
  },
  {
    id: 'rust-data-structures-min-heap',
    langId: 'rust',
    category: 'data-structures',
    title: 'Min-Heap',
    filename: 'min_heap.rs',
    summary:
      "A binary heap lives in a flat Vec: the children of index i sit at 2i+1 and 2i+2. push appends the value, then sifts it up by swapping with its parent while it's smaller, until the smallest value has bubbled to the root at index 0.",
    code: `struct MinHeap {
    items: Vec<i32>,
}

impl MinHeap {
    fn push(&mut self, value: i32) {
        self.items.push(value);
        let mut i = self.items.len() - 1;
        while i > 0 {
            let parent = (i - 1) / 2;
            if self.items[parent] <= self.items[i] {
                break;
            }
            self.items.swap(parent, i);
            i = parent;
        }
    }
}`,
  },
  {
    id: 'rust-data-structures-graph',
    langId: 'rust',
    category: 'data-structures',
    title: 'Graph (Adjacency List)',
    filename: 'graph.rs',
    summary:
      'An adjacency list maps each node to its neighbours, so an edge just appends to two lists. bfs explores outward in rings from the start, using a queue for the frontier and a seen list so each node is visited once.',
    code: `use std::collections::{HashMap, VecDeque};

struct Graph {
    adj: HashMap<i32, Vec<i32>>,
}

impl Graph {
    fn add_edge(&mut self, from: i32, to: i32) {
        self.adj.entry(from).or_default().push(to);
        self.adj.entry(to).or_default().push(from);
    }
    fn bfs(&self, start: i32) -> Vec<i32> {
        let mut seen = vec![start];
        let mut queue = VecDeque::from([start]);
        while let Some(node) = queue.pop_front() {
            for &next in self.adj.get(&node).into_iter().flatten() {
                if !seen.contains(&next) {
                    seen.push(next);
                    queue.push_back(next);
                }
            }
        }
        seen
    }
}`,
  },
  {
    id: 'rust-data-structures-trie',
    langId: 'rust',
    category: 'data-structures',
    title: 'Trie (Prefix Tree)',
    filename: 'trie.rs',
    summary:
      'A trie stores words by sharing their common prefixes: each node holds a child per next character. insert walks the word, creating nodes as needed, and marks the final one as an end so search can tell a stored word from a mere prefix.',
    code: `use std::collections::HashMap;

#[derive(Default)]
struct Trie {
    children: HashMap<char, Trie>,
    end: bool,
}

impl Trie {
    fn insert(&mut self, word: &str) {
        let mut node = self;
        for ch in word.chars() {
            node = node.children.entry(ch).or_default();
        }
        node.end = true;
    }
    fn search(&self, word: &str) -> bool {
        let mut node = self;
        for ch in word.chars() {
            match node.children.get(&ch) {
                Some(next) => node = next,
                None => return false,
            }
        }
        node.end
    }
}`,
  },
  {
    id: 'rust-data-structures-union-find',
    langId: 'rust',
    category: 'data-structures',
    title: 'Union-Find',
    filename: 'union_find.rs',
    summary:
      'Union-find tracks disjoint sets by giving each set a representative root. find walks parent links to that root and rewrites them on the way back (path compression) so later lookups are nearly flat; union just points one root at the other.',
    code: `struct UnionFind {
    parent: Vec<usize>,
}

impl UnionFind {
    fn new(n: usize) -> Self {
        UnionFind { parent: (0..n).collect() }
    }
    fn find(&mut self, x: usize) -> usize {
        if self.parent[x] != x {
            self.parent[x] = self.find(self.parent[x]);
        }
        self.parent[x]
    }
    fn union(&mut self, a: usize, b: usize) {
        let ra = self.find(a);
        let rb = self.find(b);
        self.parent[ra] = rb;
    }
}`,
  },
];
