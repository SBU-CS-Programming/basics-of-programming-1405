<CourseSessionHeader />

For each question, write a `C++` program that follows the design requirements, or answer the tracing questions based on your own code.

## Questions {#questions}

### 1. Reverse Printing Without Arrays {#q1}

Write a `C++` program that first reads a positive integer `n` and then reads `n` integers from the input, and prints them **in reverse order**.

> **Design requirement:** In this question, you are **not allowed** to use arrays, `vector`, strings (`string`), or loops (`for`/`while`). All reading and reverse printing must be done inside a recursive function (for example, `void printReverse(int n)`).
>
> *Hint: In each call, read one number `x`, print the rest in reverse using a recursive call, and finally print `x` itself.*

**Input**

- The first line contains a positive integer `n`, where `1 ≤ n ≤ 100`.
- The second line contains `n` integers `a_1, a_2, ..., a_n`, separated by spaces, where `-10^9 ≤ a_i ≤ 10^9` for every `i`.

**Output**

Print the same `n` numbers in one line, **from last to first**, separated by a single space.

**Examples**

**Example 1**

Input:
```text
4
1 2 3 4
```

Output:
```text
4 3 2 1
```

**Example 2**

Input:
```text
5
7 -3 0 12 5
```

Output:
```text
5 12 0 -3 7
```

**Example 3**

Input:
```text
1
42
```

Output:
```text
42
```

### 2. Number Mirror (Recursive Round Trip) {#q2}

Write a `C++` program that reads a positive integer `n` from the input and prints the numbers first in descending order from `n` down to `1`, and immediately afterward in ascending order from `1` up to `n`.

> **Design requirement:** This pattern must be implemented by a recursive function, without any loops, arrays, or global variables.

**Input**

- A single positive integer `n`, where `1 ≤ n ≤ 20`.

**Output**

Print the numbers of the mirror pattern on one line, separated by a space.

**Examples**

**Example 1**

Input:
```text
4
```

Output:
```text
4 3 2 1 1 2 3 4
```

**Example 2**

Input:
```text
1
```

Output:
```text
1 1
```

### 3. Call Stack Trace and Code Changes {#q3}

Answer the following precisely based on the recursive function you wrote in Question 2:

1. **Call Stack trace:** For the input `n = 3`, explain step by step the order in which the functions are called, where the `Base Case` is reached, which numbers are printed on the way **down** (before the recursive call), and which numbers are printed on the way **back** (after the recursive call).
2. **Changes to your own code:**
   - If we remove the `Base Case` condition from your code, what happens and why?
   - If we place **both** `cout` statements **after** the recursive call, what is the exact output for `n = 3`?

## Review and compare {#review}

Compile and run your programs on all examples and compare their output with the expected results. For Question 3, draw the call stack for `n = 3` and check each printed value against the order of calls and returns.
