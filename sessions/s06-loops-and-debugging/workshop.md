<CourseSessionHeader />

For each question, write a `C++` program and verify its output against the examples.

## Questions {#questions}

### 1. Grade Average {#q1}

Write a `C++` program that receives the number of courses a student has taken, then receives the grade of each course, and finally calculates and prints the student's grade average.

**Input**

- The first line contains the number of courses `n` (a positive integer).
- Each of the next `n` lines contains the grade of one course (a decimal number).

**Output**

Print the student's grade average with exactly two decimal places.

**Examples**

Example 1

Input:
```text
4
18
16.5
20
15.5
```

Output:
```text
17.50
```

**Explanation**

- **Example 1:** The sum of the grades is `18 + 16.5 + 20 + 15.5 = 70`, and `70 ÷ 4 = 17.5`, which is printed with two decimal places as `17.50`.

### 2. Number of Divisors {#q2}

Write a `C++` program that receives a positive integer and calculates and prints the number of its positive divisors.

**Input**

The only line contains a single positive integer `n`.

**Output**

Print the number of positive divisors of `n`.

**Examples**

| Input | Output |
| --- | --- |
| `12` | `6` |
| `7` | `2` |

**Explanation**

- **Example 1:** The positive divisors of `12` are `1`, `2`, `3`, `4`, `6`, and `12`, so there are `6` divisors.
- **Example 2:** `7` is only divisible by `1` and `7`, so it has `2` positive divisors.

### 3. Hollow Right Triangle {#q3}

Write a `C++` program that receives a positive integer `n` and prints a hollow right-angled triangle with `*` characters. The vertical leg is in the first column and the horizontal leg is in the last row.

More precisely, the output has `n` rows:

- Row `1` is a single `*`.
- Row `i` for `2 ≤ i ≤ n - 1` has two `*` characters: the first at column `1` and the second at column `2i - 1`, with spaces between them.
- Row `n` contains `n` stars at columns `1`, `3`, ..., `2n - 1`, separated by single spaces.

No line has trailing spaces.

**Input**

The only line contains a positive integer `n`, the number of rows of the triangle.

**Output**

Print the hollow right-angled triangle with `n` rows according to the pattern described above.

**Examples**

Example 1

Input:
```text
5
```

Output:
```text
*
* *
*   *
*     *
* * * * *
```

**Explanation**

- **Example 1:** In rows two, three, and four, the stars are at columns `1` and `3`, `1` and `5`, and `1` and `7`, respectively. In the last row, the stars are printed at columns `1`, `3`, `5`, `7`, and `9`, separated by single spaces.

### 4. Perfect Number {#q4}

Write a `C++` program that receives a positive integer `n` and determines whether it is a perfect number.

A number is perfect if the sum of its positive divisors excluding the number itself is equal to the number.

**Input**

The only line contains a single positive integer `n`.

**Output**

If `n` is a perfect number, print `Perfect`; otherwise, print `Not Perfect`.

**Examples**

| Input | Output |
| --- | --- |
| `6` | `Perfect` |
| `12` | `Not Perfect` |

**Explanation**

- **Example 1:** The positive divisors of `6` excluding `6` are `1`, `2`, and `3`, and `1 + 2 + 3 = 6`, so the output is `Perfect`.
- **Example 2:** The positive divisors of `12` excluding `12` are `1`, `2`, `3`, `4`, and `6`, and `1 + 2 + 3 + 4 + 6 = 16`, which is not equal to `12`, so the output is `Not Perfect`.

## Review and compare {#review}

Compile and run your program for each question, and compare its output on every example with the expected output.
