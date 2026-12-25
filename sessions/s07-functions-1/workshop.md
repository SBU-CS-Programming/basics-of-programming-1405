<CourseSessionHeader />

For each question, write a `C++` program or trace the given code as requested, and check your work against the provided examples.

## Questions {#questions}

### 1. Count and Sum of Prime Numbers {#q1}

Write a `C++` program that reads two integers `L` and `R` from the input and prints the **count** and **sum** of the prime numbers in the closed interval `[L, R]`.

> **Teaching note:** Implement the primality test in a separate function (for example, `bool isPrime(int n)`) and use it in the main program. Remember that `1` is **not prime**.

**Input**

- One line contains two integers `L` and `R`, separated by a space, where `1 ≤ L ≤ R ≤ 10000`.

**Output**

Print the count of prime numbers first, followed by a space and then their sum on one line. If there are no prime numbers in the interval, print `0 0`.

**Examples**

**Example 1**

Input:
```text
1 10
```

Output:
```text
4 17
```

The prime numbers in this interval are `2`, `3`, `5`, and `7`.

**Example 2**

Input:
```text
14 16
```

Output:
```text
0 0
```

None of `14`, `15`, and `16` is prime.

### 2. Number of Steps to One (Collatz) {#q2}

Using a well-known mathematical rule (the Collatz conjecture), start from a positive integer `n` and repeat the following steps until the number reaches `1`:

- If `n` is **even**, divide it by `2` (`n / 2`).
- If `n` is **odd**, multiply it by `3` and add `1` (`3 * n + 1`).

Write a `C++` program that reads two positive integers `a` and `b` from the input and prints the number of steps needed for **each** of them to reach `1`.

> **Function design:** Instead of repeating the loop that counts the steps twice in `main`, write a simple function such as `int collatzSteps(long long n)` and call it once for `a` and once for `b`. Using `long long` helps avoid overflow during intermediate calculations.

**Input**

- One line contains two positive integers `a` and `b`, separated by a space, where `1 ≤ a, b ≤ 1000`.

**Output**

Print the number of steps for `a` first, followed by a space and then the number of steps for `b` on one line. If a number is `1` from the beginning, its number of steps is `0`.

**Examples**

**Example 1**

Input:
```text
6 3
```

Output:
```text
8 7
```

The path for `6` is `6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1`, which takes `8` steps. The path for `3` is `3 → 10 → 5 → 16 → 8 → 4 → 2 → 1`, which takes `7` steps.

**Example 2**

Input:
```text
1 4
```

Output:
```text
0 2
```

The number `1` is already at `1`, so it takes `0` steps. The path for `4` is `4 → 2 → 1`, which takes `2` steps.

**Example 3**

Input:
```text
5 8
```

Output:
```text
5 3
```

The path for `5` is `5 → 16 → 8 → 4 → 2 → 1`, which takes `5` steps. The path for `8` is `8 → 4 → 2 → 1`, which takes `3` steps.

### 3. Output Prediction: Reference and Scope Pitfalls {#q3}

Without running the code, trace the following program on paper:

```cpp
#include <iostream>
using namespace std;

int x = 10;

void f(int a, int &b) {
    int x = 5;
    a = a + x;
    b = b + x;
    cout << a << " " << b << " " << x << endl;
}

int main() {
    int a = 2, b = 3;
    f(b, a);
    cout << a << " " << b << " " << x << endl;
    return 0;
}
```

**What to explain**

1. Give the exact output of **both lines** of the program.
2. Explain what happens exactly when `f(b, a)` is called, and why one of the variables `a` and `b` changes in `main` while the other stays unchanged.
3. Explain why `x` prints a different value inside `f` and inside `main`.

### 4. Bug Hunt: Two Hidden Function Errors {#q4}

A programmer intended to write a program that does the following:

1. First, if the number `a` is even, return its double; otherwise, return the number itself. Then print the returned value.
2. Next, call the function `addFive` to increase the value of the variable `a` by `5` and print its new value.

However, the code below contains **2 important bugs**:

```cpp
#include <iostream>
using namespace std;

int doubleIfEven(int n) {
    if (n % 2 == 0) {
        return n * 2;
    }
}

void addFive(int num) {
    num += 5;
}

int main() {
    int a = 7;
    cout << "res = " << doubleIfEven(a) << endl;
    addFive(a);
    cout << "a = " << a << endl;
    return 0;
}
```

**What to explain**

1. What is the bug in `doubleIfEven`, and why does it cause a problem for the value `a = 7`? How should it be fixed?
2. What is the bug in `addFive`, and why does the value of `a` in `main` not change? Give one way to fix it.
3. After both bugs are fixed, what is the exact output of the program?

## Review and compare {#review}

Compile and run each program and compare its output with every example. For the tracing and debugging questions, write down the scope and parameter-passing steps first, then check your reasoning with a compiler.
