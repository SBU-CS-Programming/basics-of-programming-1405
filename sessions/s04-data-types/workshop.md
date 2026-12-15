<CourseSessionHeader />

For each question, write a `C++` program and verify its output against the examples.

## Questions {#questions}

### 1. Target Shooting {#q1}

There is a circular target with radius `r` centered at the origin `(0, 0)`. The coordinates of the point where an arrow hits are given as `(x, y)`.

Write a program that first calculates the distance from the hit point to the center of the target, and then determines whether the arrow hit the target or not.

Use the following formula to calculate the distance:

`d = √(x^2 + y^2)`

**Note:** Using the `if` statement is not allowed.

**Input**

The input consists of one line containing three integers `x`, `y`, and `r`, specifying the coordinates of the hit point and the radius of the target, respectively.

**Constraints**

* `-10^4 ≤ x, y ≤ 10^4`
* `0 < r ≤ 10^4`

**Output**

The output must consist of two lines:
* On the first line, print the distance from the hit point to the center of the target with exactly `2` decimal places.
* On the second line, print the hit result as `true` or `false`.

**Examples**

Example 1

Input:
```text
3 4 5
```

Output:
```text
5.00
true
```

Example 2

Input:
```text
3 4 4
```

Output:
```text
5.00
false
```

Example 3

Input:
```text
0 0 2
```

Output:
```text
0.00
true
```

### 2. Secret Password {#q2}

A password consists of three lowercase English letters. To encrypt this password, we first find the `ASCII` code of each letter and calculate their sum.

Then we convert the remainder of dividing this sum by `26` into an uppercase English letter such that:
* `0` corresponds to `A`.
* `1` corresponds to `B`.
* `2` corresponds to `C`.
* And so on up to `25`, which corresponds to `Z`.

Write a program that receives the three password letters and prints the encrypted letter.

**Input**

The input consists of one line containing three space-separated lowercase English letters.

**Output**

The program must print one uppercase English letter obtained by the described method.

**Examples**

| Input   | Output |
| ------- | ------ |
| `a b c` | `I`    |
| `a a a` | `F`    |

**Explanation**

* **Example 1:** The sum of the `ASCII` codes of the three letters is `97 + 98 + 99 = 294`. The remainder when divided by `26` is `8`; therefore, the letter corresponding to index `8`, which is `I`, is the output.

### 3. Triangle Area {#q3}

The coordinates of the three vertices of a triangle in the coordinate plane are given as `(x1, y1)`, `(x2, y2)`, and `(x3, y3)`. Write a program that receives the coordinates of these three vertices and calculates the area of the triangle using Heron's formula.

To do this, first compute the lengths of the three sides of the triangle using the distance formula between two points. The distance between `(x1, y1)` and `(x2, y2)` is given by:

`d = √((x1 - x2)^2 + (y1 - y2)^2)`

After computing the lengths of the three sides `a`, `b`, and `c`, compute the semi-perimeter of the triangle:

`s = (a + b + c) / 2`

Finally, find the area of the triangle using Heron's formula:

`A = √(s × (s - a) × (s - b) × (s - c))`

**Input**

The input consists of one line containing six space-separated real numbers `x1`, `y1`, `x2`, `y2`, `x3`, and `y3`, specifying the coordinates of the three vertices of the triangle in order. It is guaranteed that the input coordinates form either a valid triangle or three collinear points.

**Constraints**

* `-10^3 ≤ x_i, y_i ≤ 10^3`

**Output**

The program must print the area of the triangle with exactly `2` decimal places.

**Examples**

| Input                 | Output |
| --------------------- | ------ |
| `0 0 3 0 0 4`         | `6.00` |
| `0 0 2 0 1 1.7320508` | `1.73` |
| `0 0 1 1 2 2`         | `0.00` |

**Explanation**

* **Example 1:** The side lengths of the triangle are `3`, `4`, and `5`. Thus, the semi-perimeter is `6`, and the area is `√(6 × (6 - 3) × (6 - 4) × (6 - 5)) = √36 = 6`.

### 4. Exact Average {#q4}

Receive three integer grades from the input. Then calculate the difference between the exact average of these three grades and their integer average.

The exact average is the result of floating-point division of the sum of the three grades by `3`. The integer average is the result of integer division of the sum of the grades by `3`.

Finally, print the difference between these two averages with a precision of `4` decimal places.

**Input**

The only line contains three integers `a`, `b`, and `c`, representing the grades of three courses.

**Constraints**

* `0 ≤ a, b, c ≤ 20`

**Output**

Print the difference between the exact average and the integer average with exactly `4` decimal places.

**Examples**

| Input      | Output   |
| ---------- | -------- |
| `17 18 20` | `0.3333` |

**Explanation**

* **Example 1:** The sum of the grades is `55`. The exact average is `55 / 3 = 18.3333...` and the integer average is `18`; therefore, their difference is `0.3333...`.

## Review and compare {#review}

Compile and run your program for each question, and compare its output across all examples with the expected results.
