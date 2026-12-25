<CourseSessionHeader />

For each question, write a `C++` program and verify its output against the examples.

## Questions {#questions}

### 1. Smart Labeler {#q1}

In a smart warehouse, each package has a positive integer tracking number printed on it. During each shift, the line operator must inspect and label packages with numbers from `a` to `b` (including both `a` and `b`) in order.

The old printer of this department only stores the English names of single-digit numbers (`1` to `9`) and prints them in lowercase (`one` to `nine`). For numbers greater than `9`, the printer prints only whether the package number is even or odd (`even` for even numbers and `odd` for odd numbers) to separate package routes into two conveyor belts.

Write a `C++` program that receives `a` and `b` and prints the printer's output for all numbers in the range `[a, b]`.

**Input**

The input consists of two lines:

- The first line contains the integer `a`.
- The second line contains the integer `b`.

**Output**

For each integer `i` in the range `[a, b]`, on a separate line:

- If `1 ≤ i ≤ 9`, print its English name in lowercase (`one`, `two`, `three`, `four`, `five`, `six`, `seven`, `eight`, `nine`).
- If `i > 9` and `i` is even, print `even`.
- If `i > 9` and `i` is odd, print `odd`.

**Constraints**

* `1 ≤ a ≤ b ≤ 10^6`
* Arrays, `vector`, and functions (except `main`) are not allowed.

**Examples**

Example 1

Input:
```text
8
11
```

Output:
```text
eight
nine
even
odd
```

**Explanation**

* **Example 1:** For `8` and `9`, since they are single-digit, their English names (`eight` and `nine`) are printed. For `10`, since it is greater than `9` and even, `even` is printed. For `11`, since it is greater than `9` and odd, `odd` is printed.

### 2. Odd Security Code {#q2}

A space base commander wants to choose exactly `x` astronauts out of `n` volunteers for a special mission.

Each astronaut has a positive integer security code on their card. According to the base security protocol, the team is allowed to launch when the sum of the codes of these `x` people is odd.

Write a `C++` program that determines, for `t` independent scenarios, whether it is possible to choose exactly `x` astronauts whose codes have an odd sum.

**Input**

- The first line contains the integer `t` (the number of scenarios).
- In each scenario:
  - The first line contains two integers `n` and `x`.
  - The second line contains `n` integers `a_1, a_2, ..., a_n` representing the codes of the astronauts.

**Output**

For each scenario, on a separate line, print `Yes` if forming the team is possible and `No` otherwise.

**Constraints**

* `1 ≤ t ≤ 100`
* `1 ≤ x ≤ n ≤ 1000`
* `1 ≤ a_i ≤ 1000`
* Arrays, `vector`, and functions are not allowed.

**Examples**

Example 1

Input:
```text
5
1 1
999
1 1
1000
2 1
51 50
2 2
51 50
3 3
101 102 103
```

Output:
```text
Yes
No
Yes
Yes
No
```

**Explanation**

* **Scenario 4:** With `n = 2` and `x = 2`, the sum `51 + 50 = 101` is odd, so the answer is `Yes`.
* **Scenario 5:** With `n = 3` and `x = 3`, all three people must be selected and the sum `101 + 102 + 103 = 306` is even, so the answer is `No`.

### 3. Binary to Octal Conversion {#q3}

Write a `C++` program that receives a number in base 2 (binary) and calculates and prints its equivalent in base 8 (octal).

**Input**

The only input line contains a non-negative integer consisting of the digits `0` and `1`, representing a number in base 2.

The number of input digits is at most 19.

**Output**

Print the equivalent of the input number in base 8.

**Constraints**

* Using functions (except the `main` function) is not allowed.
* Using `while` loops for the conversion is required.

**Examples**

Example 1

Input:
```text
1011
```

Output:
```text
13
```

### 4. Travel Expenses {#q4}

Write a program that receives the daily expenses of a trip and calculates and prints the following information:

1. Calculate the total travel expenses.
2. Calculate the number of days whose expense was more than 500 thousand Tomans.
3. Display the daily average expense with two decimal places.

**Input**

A sequence of non-negative integers is given, where each number represents the expense of one day of the trip (in thousand Tomans). Entering `-1` marks the end of the sequence and must not be included in the calculations.

**Output**

The output consists of three lines:

- First line: total travel expenses
- Second line: number of days whose expense was more than 500 thousand Tomans
- Third line: daily average expense with exactly two decimal places

**Examples**

Example 1

Input:
```text
200
600
300
800
-1
```

Output:
```text
1900
2
475.00
```

### 5. Shipping Cost System {#q5}

Write a `C++` program that receives package weight, delivery distance, and service type, calculates the final shipping cost of the order, and determines its category.

**Initial condition (order rejection)**

- The package weight must not be more than 30 kilograms.
- If the package weight is more than 30 kilograms, the order is rejected and the phrase `REJECT` is printed.

**Cost calculation rules**

**1. Cost based on package weight**

- From 1 to 5 kilograms: 50 thousand Tomans
- From 6 to 10 kilograms: 80 thousand Tomans
- From 11 to 20 kilograms: 120 thousand Tomans
- From 21 to 30 kilograms: 180 thousand Tomans

**2. Cost based on delivery distance**

- Less than 10 kilometers: 20 thousand Tomans
- From 10 to 50 kilometers: 40 thousand Tomans
- More than 50 kilometers: 70 thousand Tomans

**3. Service type**

- Normal delivery (`N`): no extra cost
- Express delivery (`Y`): 50 percent increase in the total cost

**Order ranking**

After calculating the final cost, the order is categorized according to the following conditions:

- Cost less than 100 thousand Tomans: `ECONOMY`
- Cost from 100 to 200 thousand Tomans: `STANDARD`
- Cost more than 200 thousand Tomans: `PREMIUM`

**Input**

The only input line contains three values in the following order:

1. Package weight in kilograms
2. Delivery distance in kilometers
3. Service type (`Y` for express delivery and `N` for normal delivery)

**Output**

If the package weight is more than 30 kilograms, print only `REJECT`.

Otherwise, the output consists of three lines:

- First line: final shipping cost
- Second line: the phrase `ACCEPT`
- Third line: order category (`ECONOMY`, `STANDARD`, or `PREMIUM`)

**Examples**

Example 1

Input:
```text
8 20 Y
```

Output:
```text
180
ACCEPT
STANDARD
```

Example 2

Input:
```text
35 15 N
```

Output:
```text
REJECT
```

Example 3

Input:
```text
4 5 N
```

Output:
```text
70
ACCEPT
ECONOMY
```

### 6. Coin Combinations {#q6}

You have a number of coins in your pocket, consisting of:

- `A` coins of 500 Tomans
- `B` coins of 100 Tomans
- `C` coins of 50 Tomans

You want to buy an item from a vending machine for exactly `X` Tomans. The machine does not give any change, so you must pay exactly `X` Tomans. Note that coins of the same value are indistinguishable, and only the number of selected coins of each type matters (you may select none of a coin type).

Write a `C++` program that determines in how many different ways you can make exactly `X` Tomans with your coins.

**Input**

The input is given on four consecutive lines:

- First line: `A` (number of 500-Toman coins)
- Second line: `B` (number of 100-Toman coins)
- Third line: `C` (number of 50-Toman coins)
- Fourth line: `X` (required amount)

**Output**

On a single line, print the total number of possible ways to make `X` Tomans.

**Constraints**

* `0 ≤ A, B, C ≤ 50`
* `A + B + C ≥ 1`
* `50 ≤ X ≤ 20000` and `X` is a multiple of `50`.
* Arrays, `vector`, and functions are not allowed.

**Examples**

Example 1

Input:
```text
2
2
2
100
```

Output:
```text
2
```

Example 2

Input:
```text
5
1
0
150
```

Output:
```text
0
```

**Explanation**

* **Example 1:** There are two ways to make `100` Tomans: one 100-Toman coin, or two 50-Toman coins.
* **Example 2:** We have no 50-Toman coins (`C = 0`), so it is impossible to make `150` Tomans and the answer is `0`.

### 7. Antenna Center {#q7}

An aerial survey team has scanned the surface of an area as a grid of size `n × m` (with rows `1` to `n` from top to bottom and columns `1` to `m` from left to right).

In this area, there is a central antenna at unknown coordinates `(h, k)`, and all cells whose Manhattan distance from the center is less than or equal to the coverage radius `r` (`|h - a| + |k - b| ≤ r`) are marked with the character `#`, while the remaining cells are marked with `.`. It is guaranteed that this entire diamond-shaped region lies completely inside the grid (there is at least one `#` cell in the grid).

Write a `C++` program that finds the center coordinates `(h, k)` for `t` different maps.

**Input**

- The first line contains the integer `t` (number of maps).
- For each map, first two integers `n` and `m` are given.
- Next, `n` lines are given, each containing `m` characters from `.` and `#`.

**Output**

For each map, on a separate line, print the two integers `h` and `k` (1-based) separated by a single space.

**Constraints**

* `1 ≤ t ≤ 10^4`
* `1 ≤ n, m ≤ 2 × 10^5`
* The sum of `n × m` over all tests does not exceed `2 × 10^5`.
* Arrays (one-dimensional or two-dimensional), `vector`, and functions (except `main`) are not allowed.

**Examples**

Example 1

Input:
```text
3
5 5
.....
..#..
.###.
..#..
.....
5 6
......
......
.#....
###...
.#....
1 1
#
```

Output:
```text
3 3
4 2
1 1
```

**Explanation**

* **Map 1:** The `#` cells span rows `2` to `4` and columns `2` to `4`; therefore the center is exactly `(3, 3)`.
* **Map 2:** The row range is `[3, 5]` and the column range is `[1, 3]`, whose center is `(4, 2)`.

### 8. Pattern Printing {#q8}

Write a `C++` program that receives an odd integer `n` and prints the pattern of two intersecting diamonds according to the examples below.

**Input**

The only input line contains an odd integer `n` that indicates the size of the pattern.

**Output**

Print the requested pattern in `n` rows using `*` characters and spaces.

**Examples**

Example 1

Input:
```text
5
```

Output:
```text
  *   *
 * * * *
*   *   *
 * * * *
  *   *
```

Example 2

Input:
```text
7
```

Output:
```text
   *     *
  * *   * *
 *   * *   *
*     *     *
 *   * *   *
  * *   * *
   *     *
```

### 9. Library Spiral Archive {#q9}

In a very large library, the archive shelves are numbered in the form of an infinite spiral grid that starts with the number `1` at the top-left corner (row `1` and column `1`). The first five layers of this spiral are shown below:

```text
1 2 9 10 25
4 3 8 11 24
5 6 7 12 23
16 15 14 13 22
17 18 19 20 21
```

The archive clerk receives the row number `y` and column number `x` for `t` different requests and must say which number is written in cell `(y, x)`.

Since the grid dimensions are very large (up to `10^9`), building the grid in memory or traversing it cell by cell is not possible. Write a `C++` program that calculates and prints the value of cell `(y, x)` in constant time.

**Input**

- The first line contains the integer `t` (number of requests).
- In each of the next `t` lines, two integers `y` (row number) and `x` (column number) are given.

**Output**

For each request, print the number in row `y` and column `x` on a single line.

**Constraints**

* `1 ≤ t ≤ 10^5`
* `1 ≤ y, x ≤ 10^9`
* Arrays, `vector`, and functions (except `main`) are not allowed.

**Examples**

Example 1

Input:
```text
3
2 3
1 1
4 2
```

Output:
```text
8
1
15
```

**Explanation**

* **Example 1:** Looking at the sample grid: the number `8` is in row `2` and column `3`, `1` is in row `1` and column `1`, and `15` is in row `4` and column `2`.

### 10. Damaged Dragons {#q10}

A prince, to amuse himself, imagines that a large number of dragons have attacked him.

He decides to deal with the dragons in different ways:

- He strikes every dragon whose number is a multiple of `k`.
- The tail of every dragon whose number is a multiple of `l` gets caught in the balcony.
- The foot of every dragon whose number is a multiple of `m` gets trampled.
- Every dragon whose number is a multiple of `n` flees in fear of the prince's threat.

The prince has counted `d` dragons in total.

Write a program that calculates the number of dragons for which at least one of the events above has occurred.

**Input**

Five integers `k`, `l`, `m`, `n`, and `d` are given, each on its own line.

**Output**

Print the number of dragons that satisfy at least one of the conditions above.

**Constraints**

* `1 ≤ k, l, m, n ≤ 10`
* `1 ≤ d ≤ 10^5`

**Examples**

Example 1

Input:
```text
1
2
3
4
12
```

Output:
```text
12
```

### 11. Square Matrix Construction (Bonus) {#q11}

Write a `C++` program that receives a positive integer `n` and generates and prints an `n × n` square matrix according to the following rules:

- All elements on the main diagonal of the matrix are zero.
- Elements one position above and below the main diagonal are `1`.
- Elements two positions above and below the main diagonal are `2`.
- Similarly, the value of each element equals its distance from the main diagonal.

**Input**

The only input line contains a positive integer `n` that determines the number of rows and columns of the matrix.

**Output**

Print the constructed matrix in `n` rows. The elements of each row must be separated from each other by a single space.

**Examples**

Example 1

Input:
```text
5
```

Output:
```text
0 1 2 3 4
1 0 1 2 3
2 1 0 1 2
3 2 1 0 1
4 3 2 1 0
```

### 12. Equipment Packaging (Bonus) {#q12}

The manager of a training workshop needs exactly `n` tools for the workshop (no fewer and no more).

The equipment store sells packages with capacities from `1` to `k` tools (for every integer `d` in the range `[1, k]`, a package of `d` tools is available). However, according to the workshop warehouse rules, for accounting simplicity, the manager **can choose only one package size `d`** and then buy as many packages of that same size as needed so that the total number of tools is exactly `n` (`d` must be a divisor of `n`).

Write a `C++` program that finds, for `t` different orders, the minimum number of packages needed to buy exactly `n` tools.

**Input**

- The first line contains the integer `t` (number of orders).
- In each of the next `t` lines, two integers `n` and `k` are given.

**Output**

For each order, print the minimum possible number of packages on a single line.

**Constraints**

* `1 ≤ t ≤ 100`
* `1 ≤ n, k ≤ 10^9`
* Arrays, `vector`, and functions are not allowed.

**Examples**

Example 1

Input:
```text
5
8 7
8 1
6 10
999999733 999999732
999999733 999999733
```

Output:
```text
2
8
1
999999733
1
```

**Explanation**

* **`n = 8, k = 7`:** The best choice is the 4-tool package; with `2` packages we get exactly `8` tools.
* **`n = 999999733`, `k = 999999732`:** `999999733` is a prime number and there is no divisor other than `1` in the range `[1, k]`, so `999999733` single-tool packages must be bought. (Note: a linear loop up to `n` times out on this test, and the search must go up to `√n`.)

## Review and compare {#review}

Compile and run your program for each question, and compare its output across all examples with the expected results.
