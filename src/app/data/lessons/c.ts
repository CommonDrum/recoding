import { Lesson } from '../../lesson';

/**
 * C lessons. Basics are complete, runnable mini-programs — the fastest way to
 * build muscle memory for the syntax. Algorithms are the core function on its
 * own, matching the bare-function style of the other languages' snippets.
 */
export const C_LESSONS: Lesson[] = [
  // ── basics ────────────────────────────────────────────────────────────────
  {
    id: 'c-basics-hello-world',
    langId: 'c',
    category: 'basics',
    title: 'Hello, World',
    filename: 'hello_world.c',
    summary:
      'Every C journey starts here. #include pulls in the standard I/O header so printf is in scope, main is ' +
      'the entry point the runtime calls, and returning 0 tells the OS the program succeeded.',
    code: `#include <stdio.h>

int main(void) {
    printf("Hello, World!\\n");
    return 0;
}`,
  },
  {
    id: 'c-basics-variables',
    langId: 'c',
    category: 'basics',
    title: 'Variables & Types',
    filename: 'variables.c',
    summary:
      'C is statically typed: every variable names its type up front. Here an int, a float, and a char each ' +
      'get a printf conversion specifier — %d, %.2f, %c — that has to match the value it prints.',
    code: `#include <stdio.h>

int main(void) {
    int age = 30;
    float pi = 3.14159f;
    char grade = 'A';

    printf("age=%d pi=%.2f grade=%c\\n", age, pi, grade);
    return 0;
}`,
  },
  {
    id: 'c-basics-arithmetic',
    langId: 'c',
    category: 'basics',
    title: 'Arithmetic Operators',
    filename: 'arithmetic.c',
    summary:
      'The five integer operators. The one to watch is /: between two ints it truncates toward zero, and % ' +
      "gives the remainder left behind — together they're how you split a number into whole parts.",
    code: `#include <stdio.h>

int main(void) {
    int a = 17, b = 5;

    printf("sum       = %d\\n", a + b);
    printf("difference= %d\\n", a - b);
    printf("product   = %d\\n", a * b);
    printf("quotient  = %d\\n", a / b);
    printf("remainder = %d\\n", a % b);
    return 0;
}`,
  },
  {
    id: 'c-basics-if-else',
    langId: 'c',
    category: 'basics',
    title: 'if / else',
    filename: 'if_else.c',
    summary:
      'Branching with an if / else-if / else ladder. Conditions are evaluated top to bottom and the first ' +
      'true branch wins, so order the ranges from most specific to the catch-all at the end.',
    code: `#include <stdio.h>

int main(void) {
    int score = 72;

    if (score >= 90) {
        printf("grade: A\\n");
    } else if (score >= 60) {
        printf("grade: pass\\n");
    } else {
        printf("grade: retake\\n");
    }
    return 0;
}`,
  },
  {
    id: 'c-basics-ternary',
    langId: 'c',
    category: 'basics',
    title: 'Ternary Operator',
    filename: 'ternary.c',
    summary:
      "cond ? a : b is an if/else that's an expression — it produces a value instead of running statements. " +
      "Perfect for picking one of two things to assign, like the label for a number's sign.",
    code: `#include <stdio.h>

int main(void) {
    int n = -4;
    const char *sign = n >= 0 ? "non-negative" : "negative";

    printf("%d is %s\\n", n, sign);
    return 0;
}`,
  },
  {
    id: 'c-basics-switch',
    langId: 'c',
    category: 'basics',
    title: 'switch Statement',
    filename: 'switch.c',
    summary:
      'switch dispatches on one integer value. Each case needs its own break — without it execution falls ' +
      'through to the next case — and default catches everything the cases missed.',
    code: `#include <stdio.h>

int main(void) {
    int day = 3;

    switch (day) {
        case 1: printf("Monday\\n"); break;
        case 3: printf("Wednesday\\n"); break;
        case 5: printf("Friday\\n"); break;
        default: printf("weekend\\n");
    }
    return 0;
}`,
  },
  {
    id: 'c-basics-for-loop',
    langId: 'c',
    category: 'basics',
    title: 'for Loop',
    filename: 'for_loop.c',
    summary:
      'The canonical counting loop: init, condition, and step all live in the for header. This one walks 1..5 ' +
      "and prints each square — the shape you'll type more than any other in C.",
    code: `#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 5; i++) {
        printf("%d squared is %d\\n", i, i * i);
    }
    return 0;
}`,
  },
  {
    id: 'c-basics-while-loop',
    langId: 'c',
    category: 'basics',
    title: 'while Loop',
    filename: 'while_loop.c',
    summary:
      'while keeps the loop going as long as its condition holds, checked before each pass. Here n is halved ' +
      'every iteration until it reaches 1 — the loop body must move toward making the condition false.',
    code: `#include <stdio.h>

int main(void) {
    int n = 16;

    while (n > 1) {
        printf("%d ", n);
        n /= 2;
    }
    printf("\\n");
    return 0;
}`,
  },
  {
    id: 'c-basics-do-while',
    langId: 'c',
    category: 'basics',
    title: 'do-while Loop',
    filename: 'do_while.c',
    summary:
      "do-while is while's cousin that checks the condition at the bottom, so the body always runs at least " +
      'once. Handy for countdowns and menus — anything that must happen before you decide to repeat it.',
    code: `#include <stdio.h>

int main(void) {
    int countdown = 3;

    do {
        printf("%d...\\n", countdown);
        countdown--;
    } while (countdown > 0);

    printf("liftoff!\\n");
    return 0;
}`,
  },
  {
    id: 'c-basics-functions',
    langId: 'c',
    category: 'basics',
    title: 'Functions',
    filename: 'functions.c',
    summary:
      "A function bundles a calculation behind a name and a return type. Defined above main so it's already " +
      "declared when called, max takes two ints and hands one back — the unit you'll build everything from.",
    code: `#include <stdio.h>

int max(int a, int b) {
    return a > b ? a : b;
}

int main(void) {
    printf("max(3, 9) = %d\\n", max(3, 9));
    return 0;
}`,
  },
  {
    id: 'c-basics-recursion',
    langId: 'c',
    category: 'basics',
    title: 'Recursion',
    filename: 'recursion.c',
    summary:
      'A function that calls itself. factorial leans on the base case (n <= 1 returns 1) to stop the descent, ' +
      'then multiplies on the way back up. No base case means infinite recursion and a blown stack.',
    code: `#include <stdio.h>

long factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

int main(void) {
    printf("5! = %ld\\n", factorial(5));
    return 0;
}`,
  },
  {
    id: 'c-basics-arrays',
    langId: 'c',
    category: 'basics',
    title: 'Arrays',
    filename: 'arrays.c',
    summary:
      'An array is a fixed run of same-typed values laid out back to back. Indices start at 0, so a length-5 ' +
      'array runs 0..4 — the loop here visits each slot once to accumulate a sum.',
    code: `#include <stdio.h>

int main(void) {
    int nums[5] = {4, 8, 15, 16, 23};
    int sum = 0;

    for (int i = 0; i < 5; i++) {
        sum += nums[i];
    }
    printf("sum = %d\\n", sum);
    return 0;
}`,
  },
  {
    id: 'c-basics-strings',
    langId: 'c',
    category: 'basics',
    title: 'Strings',
    filename: 'strings.c',
    summary:
      "A C string is just a char array ending in a '\\0' sentinel — there's no length stored anywhere. To " +
      'measure one you walk forward until you hit that terminator, which is exactly what strlen does too.',
    code: `#include <stdio.h>

int main(void) {
    char name[] = "recoding";
    int len = 0;

    while (name[len] != '\\0') {
        len++;
    }
    printf("length of %s is %d\\n", name, len);
    return 0;
}`,
  },
  {
    id: 'c-basics-pointers',
    langId: 'c',
    category: 'basics',
    title: 'Pointers',
    filename: 'pointers.c',
    summary:
      'A pointer holds an address. & takes the address of a variable, * dereferences it to reach the value ' +
      'there — and because ptr points at value, writing through *ptr changes value itself.',
    code: `#include <stdio.h>

int main(void) {
    int value = 42;
    int *ptr = &value;

    printf("value     = %d\\n", value);
    printf("*ptr      = %d\\n", *ptr);
    *ptr = 100;
    printf("value now = %d\\n", value);
    return 0;
}`,
  },
  {
    id: 'c-basics-pointer-swap',
    langId: 'c',
    category: 'basics',
    title: 'Swap by Pointer',
    filename: 'pointer_swap.c',
    summary:
      'C passes arguments by value, so a plain swap(int, int) only shuffles copies. Passing addresses instead ' +
      "lets the function reach back through the pointers and exchange the callers' real variables.",
    code: `#include <stdio.h>

void swap(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

int main(void) {
    int x = 1, y = 2;
    swap(&x, &y);
    printf("x=%d y=%d\\n", x, y);
    return 0;
}`,
  },
  {
    id: 'c-basics-structs',
    langId: 'c',
    category: 'basics',
    title: 'Structs',
    filename: 'structs.c',
    summary:
      'A struct groups related fields under one type so they travel together. Once declared, you create a ' +
      "Point with a brace list and reach its members with the dot operator — C's basic record type.",
    code: `#include <stdio.h>

struct Point {
    int x;
    int y;
};

int main(void) {
    struct Point p = {3, 4};
    printf("point at (%d, %d)\\n", p.x, p.y);
    return 0;
}`,
  },
  {
    id: 'c-basics-enums',
    langId: 'c',
    category: 'basics',
    title: 'Enums',
    filename: 'enums.c',
    summary:
      'An enum gives names to a set of related integer constants. Left to itself the list counts from 0, so ' +
      'NORTH is 0 and EAST is 1 — readable names in the source, plain ints underneath.',
    code: `#include <stdio.h>

enum Direction { NORTH, EAST, SOUTH, WEST };

int main(void) {
    enum Direction heading = EAST;

    if (heading == EAST) {
        printf("heading east (%d)\\n", heading);
    }
    return 0;
}`,
  },
  {
    id: 'c-basics-typedef',
    langId: 'c',
    category: 'basics',
    title: 'typedef',
    filename: 'typedef.c',
    summary:
      'typedef coins a new name for an existing type. Pairing it with an anonymous struct lets you write ' +
      'Player instead of struct Player everywhere — the idiom most C codebases use for their record types.',
    code: `#include <stdio.h>

typedef struct {
    char name[16];
    int score;
} Player;

int main(void) {
    Player p = {"ada", 9001};
    printf("%s scored %d\\n", p.name, p.score);
    return 0;
}`,
  },
  {
    id: 'c-basics-bitwise',
    langId: 'c',
    category: 'basics',
    title: 'Bitwise Flags',
    filename: 'bitwise.c',
    summary:
      'Bit operators let one integer hold many on/off flags. Shift 1 to a position to make a mask, OR it in to ' +
      'set a bit, AND with the inverse (~) to clear one — the packing trick behind permission and option fields.',
    code: `#include <stdio.h>

int main(void) {
    unsigned int flags = 0;

    flags |= (1u << 2);   /* set bit 2 */
    flags |= (1u << 0);   /* set bit 0 */
    flags &= ~(1u << 0);  /* clear bit 0 */

    printf("flags = %u\\n", flags);
    printf("bit 2 set? %d\\n", (flags >> 2) & 1u);
    return 0;
}`,
  },
  {
    id: 'c-basics-dynamic-memory',
    langId: 'c',
    category: 'basics',
    title: 'Dynamic Memory',
    filename: 'dynamic_memory.c',
    summary:
      "When a size isn't known until run time, malloc carves out that many bytes on the heap and hands back a " +
      'pointer. The rule that defines C: every malloc you own you must free, exactly once, or it leaks.',
    code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n = 4;
    int *arr = malloc(n * sizeof(int));

    for (int i = 0; i < n; i++) {
        arr[i] = i * i;
    }
    printf("arr[3] = %d\\n", arr[3]);

    free(arr);
    return 0;
}`,
  },

  // ── algorithms ──────────────────────────────────────────────────────────────
  {
    id: 'c-algorithms-quicksort',
    langId: 'c',
    category: 'algorithms',
    title: 'Quicksort',
    filename: 'quick_sort.c',
    summary:
      "Divide-and-conquer, in place: Hoare's two-pointer partition walks inward from both ends, swapping pairs " +
      'around a middle pivot, then recurses on each side with pointer arithmetic — no allocation, the way C wants it.',
    code: `void quick_sort(int *arr, int n) {
    if (n <= 1) return;
    int pivot = arr[n / 2], i = 0, j = n - 1;
    while (i <= j) {
        while (arr[i] < pivot) i++;
        while (arr[j] > pivot) j--;
        if (i <= j) {
            int tmp = arr[i];
            arr[i++] = arr[j];
            arr[j--] = tmp;
        }
    }
    quick_sort(arr, j + 1);
    quick_sort(arr + i, n - i);
}`,
  },
  {
    id: 'c-algorithms-bubble-sort',
    langId: 'c',
    category: 'algorithms',
    title: 'Bubble Sort',
    filename: 'bubble_sort.c',
    summary:
      'The teaching sort: each pass walks the array swapping out-of-order neighbours, so the largest value ' +
      "'bubbles' to the end. The swapped flag turns an already-sorted array into a single O(n) pass.",
    code: `void bubble_sort(int *arr, int n) {
    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                int tmp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = tmp;
                swapped = 1;
            }
        }
        if (!swapped) return;
    }
}`,
  },
  {
    id: 'c-algorithms-insertion-sort',
    langId: 'c',
    category: 'algorithms',
    title: 'Insertion Sort',
    filename: 'insertion_sort.c',
    summary:
      'How you sort a hand of cards: take the next value as the key, slide every larger sorted element one ' +
      'place right, then drop the key into the gap. Quadratic in the worst case, but excellent on nearly-sorted data.',
    code: `void insertion_sort(int *arr, int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`,
  },
  {
    id: 'c-algorithms-binary-search',
    langId: 'c',
    category: 'algorithms',
    title: 'Binary Search',
    filename: 'binary_search.c',
    summary:
      'Find a value in a sorted array in O(log n) by halving the search window each step. The lo + (hi - lo) / 2 ' +
      'midpoint avoids the integer overflow that the obvious (lo + hi) / 2 can hit on large indices.',
    code: `int binary_search(const int *arr, int n, int target) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
  },
  {
    id: 'c-algorithms-linear-search',
    langId: 'c',
    category: 'algorithms',
    title: 'Linear Search',
    filename: 'linear_search.c',
    summary:
      'The baseline search: scan from the front and return the first matching index, or -1 if the value never ' +
      "appears. O(n), but it needs no ordering — the fallback whenever the data isn't sorted.",
    code: `int linear_search(const int *arr, int n, int target) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == target) return i;
    }
    return -1;
}`,
  },
  {
    id: 'c-algorithms-fibonacci',
    langId: 'c',
    category: 'algorithms',
    title: 'Fibonacci',
    filename: 'fibonacci.c',
    summary:
      'The iterative Fibonacci: carry the last two numbers in a and b and roll them forward n times. Linear ' +
      'time and constant space — none of the exponential blow-up the naive double-recursion suffers.',
    code: `long fibonacci(int n) {
    long a = 0, b = 1;
    for (int i = 0; i < n; i++) {
        long next = a + b;
        a = b;
        b = next;
    }
    return a;
}`,
  },
  {
    id: 'c-algorithms-gcd',
    langId: 'c',
    category: 'algorithms',
    title: "Euclid's GCD",
    filename: 'gcd.c',
    summary:
      'One of the oldest algorithms still in use: the greatest common divisor of a and b equals that of b and ' +
      'a % b, so replace the pair with the remainder until it hits zero. The survivor is the answer.',
    code: `int gcd(int a, int b) {
    while (b != 0) {
        int tmp = b;
        b = a % b;
        a = tmp;
    }
    return a;
}`,
  },
  {
    id: 'c-algorithms-sieve',
    langId: 'c',
    category: 'algorithms',
    title: 'Sieve of Eratosthenes',
    filename: 'sieve.c',
    summary:
      'Find every prime up to n by elimination: assume all are prime, then for each prime p strike out its ' +
      'multiples. Starting at p*p skips work already done, making it far faster than testing each number alone.',
    code: `#include <stdbool.h>

void sieve(bool *is_prime, int n) {
    for (int i = 0; i <= n; i++) {
        is_prime[i] = i >= 2;
    }
    for (int p = 2; p * p <= n; p++) {
        if (!is_prime[p]) continue;
        for (int m = p * p; m <= n; m += p) {
            is_prime[m] = false;
        }
    }
}`,
  },
  {
    id: 'c-algorithms-reverse-string',
    langId: 'c',
    category: 'algorithms',
    title: 'Reverse a String',
    filename: 'reverse_string.c',
    summary:
      'In-place reversal with two pointers closing toward the middle: swap the ends, step inward, stop when ' +
      "they meet. No second buffer, so it mutates the caller's char array directly.",
    code: `#include <string.h>

void reverse(char *s) {
    int i = 0, j = (int)strlen(s) - 1;
    while (i < j) {
        char tmp = s[i];
        s[i++] = s[j];
        s[j--] = tmp;
    }
}`,
  },
  {
    id: 'c-algorithms-reverse-linked-list',
    langId: 'c',
    category: 'algorithms',
    title: 'Reverse a Linked List',
    filename: 'reverse_list.c',
    summary:
      'The pointer-rewiring classic: walk the list once, and at each node remember next before flipping the ' +
      'link to point back at prev. When head runs off the end, prev is the new head of the reversed list.',
    code: `struct Node {
    int value;
    struct Node *next;
};

struct Node *reverse(struct Node *head) {
    struct Node *prev = NULL;
    while (head != NULL) {
        struct Node *next = head->next;
        head->next = prev;
        prev = head;
        head = next;
    }
    return prev;
}`,
  },

  // ── data structures ──────────────────────────────────────────────────────
  {
    id: 'c-data-structures-stack',
    langId: 'c',
    category: 'data-structures',
    title: 'Stack (LIFO)',
    filename: 'stack.c',
    summary:
      'A stack hands back what you most recently put in — last in, first out. Backed by a plain array and a top index, push writes at top then steps it up, and pop steps down first to reach the live element.',
    code: `#define CAP 64

typedef struct {
    int data[CAP];
    int top;
} Stack;

void push(Stack *s, int value) {
    if (s->top < CAP) s->data[s->top++] = value;
}

int pop(Stack *s) {
    return s->data[--s->top];
}`,
  },
  {
    id: 'c-data-structures-queue',
    langId: 'c',
    category: 'data-structures',
    title: 'Queue (FIFO)',
    filename: 'queue.c',
    summary:
      'A queue serves in arrival order — first in, first out. Two indices chase each other around a fixed array: enqueue writes at tail, dequeue reads at head, and % CAP wraps each one back to the start.',
    code: `#define CAP 64

typedef struct {
    int data[CAP];
    int head, tail;
} Queue;

void enqueue(Queue *q, int value) {
    q->data[q->tail++ % CAP] = value;
}

int dequeue(Queue *q) {
    return q->data[q->head++ % CAP];
}`,
  },
  {
    id: 'c-data-structures-singly-linked-list',
    langId: 'c',
    category: 'data-structures',
    title: 'Singly Linked List',
    filename: 'singly_linked_list.c',
    summary:
      'Each node holds a value and a pointer to the next, so the list is just a chain of mallocs. prepend builds a node whose next is the old head and returns it; traverse follows the next links until one is NULL.',
    code: `#include <stdlib.h>
#include <stdio.h>

typedef struct Node {
    int value;
    struct Node *next;
} Node;

Node *prepend(Node *head, int value) {
    Node *node = malloc(sizeof(Node));
    node->value = value;
    node->next = head;
    return node;
}

void traverse(Node *head) {
    for (Node *n = head; n != NULL; n = n->next) {
        printf("%d ", n->value);
    }
    printf("\\n");
}`,
  },
  {
    id: 'c-data-structures-doubly-linked-list',
    langId: 'c',
    category: 'data-structures',
    title: 'Doubly Linked List',
    filename: 'doubly_linked_list.c',
    summary:
      'A doubly linked node carries both prev and next, so you can walk in either direction. Splicing fresh in after node means wiring four pointers — guarding the case where node was the last one and has no successor.',
    code: `typedef struct Node {
    int value;
    struct Node *prev, *next;
} Node;

void insert_after(Node *node, Node *fresh) {
    fresh->prev = node;
    fresh->next = node->next;
    if (node->next != NULL) {
        node->next->prev = fresh;
    }
    node->next = fresh;
}`,
  },
  {
    id: 'c-data-structures-binary-search-tree',
    langId: 'c',
    category: 'data-structures',
    title: 'Binary Search Tree',
    filename: 'binary_search_tree.c',
    summary:
      'Every node keeps smaller keys on its left and larger on its right, so lookups halve the work at each step. insert recurses down to the empty spot; contains follows the same left/right rule with a plain loop.',
    code: `#include <stdlib.h>

typedef struct Node {
    int key;
    struct Node *left, *right;
} Node;

Node *insert(Node *root, int key) {
    if (root == NULL) {
        Node *node = malloc(sizeof(Node));
        node->key = key;
        node->left = node->right = NULL;
        return node;
    }
    if (key < root->key) root->left = insert(root->left, key);
    else if (key > root->key) root->right = insert(root->right, key);
    return root;
}

int contains(Node *root, int key) {
    while (root != NULL) {
        if (key == root->key) return 1;
        root = key < root->key ? root->left : root->right;
    }
    return 0;
}`,
  },
  {
    id: 'c-data-structures-hash-map',
    langId: 'c',
    category: 'data-structures',
    title: 'Hash Map',
    filename: 'hash_map.c',
    summary:
      "A hash map turns a key into a bucket index, then handles collisions with a small linked list per bucket. hash mixes the string's bytes (the FNV trick) into a slot; put prepends a node and get scans that one chain.",
    code: `#include <stdlib.h>
#include <string.h>

#define NBUCKETS 16

typedef struct Entry {
    const char *key;
    int value;
    struct Entry *next;
} Entry;

unsigned hash(const char *key) {
    unsigned h = 2166136261u;
    while (*key) h = (h ^ (unsigned char)*key++) * 16777619u;
    return h % NBUCKETS;
}

void put(Entry **buckets, const char *key, int value) {
    unsigned i = hash(key);
    Entry *e = malloc(sizeof(Entry));
    e->key = key;
    e->value = value;
    e->next = buckets[i];
    buckets[i] = e;
}

int get(Entry **buckets, const char *key) {
    for (Entry *e = buckets[hash(key)]; e != NULL; e = e->next) {
        if (strcmp(e->key, key) == 0) return e->value;
    }
    return -1;
}`,
  },
  {
    id: 'c-data-structures-min-heap',
    langId: 'c',
    category: 'data-structures',
    title: 'Min-Heap',
    filename: 'min_heap.c',
    summary:
      'A binary heap lives in a flat array where child i sits at parent (i-1)/2, no pointers needed. push appends at the end, then sifts the new value up past any larger parent until the smallest sits at index 0.',
    code: `#define CAP 64

typedef struct {
    int data[CAP];
    int size;
} MinHeap;

void push(MinHeap *h, int value) {
    int i = h->size++;
    h->data[i] = value;
    while (i > 0 && h->data[(i - 1) / 2] > h->data[i]) {
        int parent = (i - 1) / 2;
        int tmp = h->data[i];
        h->data[i] = h->data[parent];
        h->data[parent] = tmp;
        i = parent;
    }
}`,
  },
  {
    id: 'c-data-structures-graph',
    langId: 'c',
    category: 'data-structures',
    title: 'Graph (Adjacency List)',
    filename: 'graph.c',
    summary:
      "An adjacency list stores, per vertex, a linked list of the vertices it connects to — far leaner than a full matrix when edges are sparse. add_edge prepends an edge node both ways for an undirected graph; neighbours walks one vertex's chain.",
    code: `#include <stdlib.h>
#include <stdio.h>

#define MAX_V 16

typedef struct Edge {
    int to;
    struct Edge *next;
} Edge;

typedef struct {
    Edge *adj[MAX_V];
} Graph;

void add_link(Graph *g, int u, int v) {
    Edge *e = malloc(sizeof(Edge));
    e->to = v;
    e->next = g->adj[u];
    g->adj[u] = e;
}

void add_edge(Graph *g, int u, int v) {
    add_link(g, u, v);
    add_link(g, v, u);
}

void neighbours(Graph *g, int u) {
    for (Edge *e = g->adj[u]; e != NULL; e = e->next) {
        printf("%d ", e->to);
    }
    printf("\\n");
}`,
  },
  {
    id: 'c-data-structures-trie',
    langId: 'c',
    category: 'data-structures',
    title: 'Trie',
    filename: 'trie.c',
    summary:
      'A trie spells words out one letter at a time, branching on each of the 26 children. insert walks the word, creating missing nodes, and flags the last as a word end; search retraces the path and reads that flag.',
    code: `#include <stdlib.h>

typedef struct Trie {
    struct Trie *child[26];
    int is_word;
} Trie;

void insert(Trie *root, const char *word) {
    for (; *word; word++) {
        int i = *word - 'a';
        if (root->child[i] == NULL) {
            root->child[i] = calloc(1, sizeof(Trie));
        }
        root = root->child[i];
    }
    root->is_word = 1;
}

int search(Trie *root, const char *word) {
    for (; *word; word++) {
        root = root->child[*word - 'a'];
        if (root == NULL) return 0;
    }
    return root->is_word;
}`,
  },
  {
    id: 'c-data-structures-union-find',
    langId: 'c',
    category: 'data-structures',
    title: 'Union-Find',
    filename: 'union_find.c',
    summary:
      'Disjoint sets answer "are these two in the same group?" by giving each group one root. find climbs parent links to the root, halving the path as it goes so later calls are nearly instant; union just points one root at the other.',
    code: `int find(int *parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

void union_sets(int *parent, int a, int b) {
    parent[find(parent, a)] = find(parent, b);
}`,
  },
];
