<CourseSessionHeader />

For each question, write a `C++` program and verify its output against the examples.

## Questions {#questions}

### 1. Follow Limit {#q1}

Time limit: 1 second | Memory limit: 256 MB

Ali is a member of a social network that places a specific limit on the number of accounts a user can follow. According to the rules of this social network, each user can follow at most twice the number of their followers plus `100` accounts.

Currently, Ali has `A` followers and follows `B` accounts. Write a program that takes these two numbers and determines the maximum number of additional accounts Ali can follow.

**Input**

The only line contains two space-separated integers `A` and `B`, representing the number of Ali's followers and the number of accounts he currently follows, respectively.

**Constraints**

* `0 ≤ A, B ≤ 10000`
* `B ≤ 2 × A + 100`

**Output**

In the only line of output, print an integer representing the maximum number of additional accounts Ali can follow.

**Examples**

| Input     | Output  |
| --------- | ------- |
| `200 300` | `200`   |
| `10000 0` | `20100` |

**Explanation**

* **Example 1:** According to the social network's rules, Ali can follow at most `500` accounts (`2 × 200 + 100 = 500`). Since he currently follows `300` accounts, he can follow `200` more accounts.

### 2. Train Delay {#q2}

Time limit: 1 second | Memory limit: 256 MB

According to the train schedule, a train is supposed to arrive at a station at hour `A`. However, due to issues along the route, the train will arrive at its destination `B` hours late. Write a program to calculate the new arrival hour of the train.

Note that time in this problem is represented in 24-hour format; that is, the hours of the day range from `0` to `23`, and after hour `23`, the clock starts again from `0`.

**Input**

The only line contains two space-separated integers `A` and `B`, where `A` is the scheduled arrival hour of the train and `B` is the delay in hours.

**Constraints**

* `1 ≤ A ≤ 23`
* `1 ≤ B ≤ 24`

**Output**

In the only line of output, print an integer representing the new arrival hour of the train in 24-hour format.

**Examples**

| Input   | Output |
| ------- | ------ |
| `15 5`  | `20`   |
| `13 11` | `0`    |

**Explanation**

* **Example 1:** The train was scheduled to arrive at `15`, so with a `5`-hour delay it will arrive at `20`.
* **Example 2:** The train was scheduled to arrive at `13`. With an `11`-hour delay, it will arrive at midnight, which is represented as `0` in 24-hour format.

### 3. White Cells {#q3}

Time limit: 1 second | Memory limit: 256 MB

There is a rectangular grid consisting of `H` rows and `W` columns. Initially, all cells of the grid are white.

In one step, `h` rows and `w` columns are chosen from the grid, and all cells that belong to at least one of the chosen rows or columns are painted black. Write a program to calculate the number of remaining white cells after painting.

Note that the number of remaining white cells does not depend on which specific rows and columns are chosen.

**Input**

The input consists of two lines. The first line contains two space-separated integers `H` and `W`, representing the number of rows and columns of the grid, respectively. The second line contains two space-separated integers `h` and `w`, representing the number of chosen rows and columns to paint, respectively.

**Constraints**

* `1 ≤ H, W ≤ 20`
* `1 ≤ h ≤ H`
* `1 ≤ w ≤ W`

**Output**

In the only line of output, print an integer representing the number of remaining white cells after painting.

**Examples**

Example 1

Input:
```text
3 2
2 1
```

Output:
```text
1
```

Example 2

Input:
```text
5 5
2 3
```

Output:
```text
6
```

Example 3

Input:
```text
2 4
2 4
```

Output:
```text
0
```

**Explanation**

* **Example 1:** The grid initially has `3` rows and `2` columns. After painting `2` rows and `1` column, only `1` white cell remains.
* **Example 3:** In this example, all cells of the grid are painted black, so no white cells remain.

### 4. Buying Ice Cream {#q4}

Time limit: 1 second | Memory limit: 256 MB

A person goes to a store with `X` Tomans to buy a cake and ice cream. First, they buy one cake for `A` Tomans. Then, they decide to buy as many ice creams as possible with the remaining money. Each ice cream costs `B` Tomans.

Write a program to calculate the amount of money remaining after these purchases.

**Input**

The input consists of three lines:
* First line: integer `X` (the initial amount of money)
* Second line: integer `A` (the price of one cake)
* Third line: integer `B` (the price of one ice cream)

**Constraints**

* `1 ≤ A, B ≤ 1000`
* `A + B ≤ X ≤ 10000`

**Output**

In the only line of output, print an integer representing the amount of money remaining after buying one cake and the maximum possible number of ice creams.

**Examples**

Example 1

Input:
```text
1234
150
100
```

Output:
```text
84
```

Example 2

Input:
```text
1000
108
108
```

Output:
```text
28
```

Example 3

Input:
```text
579
123
456
```

Output:
```text
0
```

Example 4

Input:
```text
7477
549
593
```

Output:
```text
405
```

**Explanation**

* **Example 1:** After buying one cake, `1084` Tomans remain. With this amount, `10` ice creams can be bought, leaving `84` Tomans at the end.

### 5. Restaurant Discount {#q5}

Time limit: 1 second | Memory limit: 256 MB

A restaurant has introduced a special promotion to encourage its customers. The price of each meal at this restaurant is `800` Tomans, and for every `15` meals purchased, `200` Tomans is refunded to the customer.

A customer has purchased `N` meals from this restaurant so far. Write a program to calculate the final net amount paid by the customer after deducting all received discounts.

**Input**

The only line contains an integer `N`, representing the number of meals purchased by the customer.

**Constraints**

* `1 ≤ N ≤ 100`

**Output**

In the only line of output, print an integer representing the final amount paid by the customer after applying the discounts.

**Examples**

| Input | Output  |
| ----- | ------- |
| `20`  | `15800` |
| `60`  | `47200` |

**Explanation**

* **Example 1:** The initial cost of `20` meals is `16000` Tomans. By purchasing this many meals, the customer receives the `200`-Toman discount once, so the final cost is `15800` Tomans.
* **Example 2:** The initial cost of `60` meals is `48000` Tomans. The customer receives the `200`-Toman discount `4` times, reducing the initial cost by `800` Tomans in total, so the final cost is `47200` Tomans.

### 6. Pastry Machine {#q6}

Time limit: 1 second | Memory limit: 256 MB

In a pastry factory, there is a machine that produces a fixed number of pastries at regular intervals. After being turned on, the machine produces `B` pastries every `A` seconds; in other words, production occurs at times `A`, `2A`, `3A`, and so on.

Write a program to calculate the total number of pastries produced up to time `T + 0.5` seconds after turning on the machine. Note that no pastries are produced at the exact moment the machine is turned on.

**Input**

The only line contains three space-separated integers `A`, `B`, and `T`, where `A` is the time interval between consecutive productions, `B` is the number of pastries produced each time, and `T` specifies the target time.

**Constraints**

* `1 ≤ A, B, T ≤ 20`

**Output**

In the only line of output, print an integer representing the total number of pastries produced up to `T + 0.5` seconds after the machine is turned on.

**Examples**

| Input      | Output |
| ---------- | ------ |
| `3 5 7`    | `10`   |
| `3 2 9`    | `6`    |
| `20 20 19` | `0`    |

**Explanation**

* **Example 1:** The machine produces `5` pastries at the 3rd second and `5` pastries at the 6th second. Thus, by `7.5` seconds, a total of `10` pastries have been produced.
* **Example 3:** Since the first production occurs at the 20th second, no pastries have been produced by `19.5` seconds.

### 7. Smallest Even Multiple {#q7}

Time limit: 1 second | Memory limit: 256 MB

Given a positive integer `n`, find the smallest positive integer that is divisible by both `n` and `2`. In other words, find the smallest positive even multiple of `n`.

Write a program that takes `n` and calculates this value.

**Input**

The only line contains a positive integer `n`.

**Constraints**

* `1 ≤ n ≤ 150`

**Output**

In the only line of output, print the smallest positive integer divisible by both `n` and `2`.

**Examples**

| Input | Output |
| ----- | ------ |
| `5`   | `10`   |
| `6`   | `6`    |

**Explanation**

* **Example 1:** `10` is the smallest positive integer divisible by both `5` and `2`.
* **Example 2:** Since `6` is already even and divisible by `6`, the answer is `6`.

### 8. Remaining Change {#q8}

Time limit: 1 second | Memory limit: 256 MB

A customer at a store wants to buy an item costing `N` Tomans. They only have `1000`-Toman bills and want to pay for the item using the minimum possible number of bills. After receiving the money, the cashier returns the extra amount paid to the customer.

Write a program to calculate the amount of money the cashier must return to the customer.

**Input**

The only line contains an integer `N`, representing the price of the item in Tomans.

**Constraints**

* `1 ≤ N ≤ 10000`

**Output**

In the only line of output, print an integer representing the amount of money the cashier must return to the customer.

**Examples**

| Input  | Output |
| ------ | ------ |
| `1900` | `100`  |
| `3000` | `0`    |

**Explanation**

* **Example 1:** To buy an item costing `1900` Tomans, the customer hands over two `1000`-Toman bills, so the cashier must return `100` Tomans.
* **Example 2:** Here, by paying three `1000`-Toman bills, the customer pays the exact price of the item, so no change needs to be returned.

### 9. Cyclic Digit Sum {#q9}

Time limit: 1 second | Memory limit: 256 MB

Given a three-digit number, we want to construct two new numbers by cyclically shifting its digits. If the digits of the original number from left to right are `a`, `b`, and `c`, cyclically shifting the digits produces the following three numbers:

* `abc` (the original number)
* `bca` (the first shift)
* `cab` (the second shift)

Write a program to calculate the sum of these three numbers.

**Input**

The only line contains a three-digit integer `N`. It is guaranteed that none of the digits of the input number is zero.

**Constraints**

* `111 ≤ N ≤ 999`

**Output**

In the only line of output, print an integer representing the sum of the original number and the two numbers obtained by cyclically shifting its digits.

**Examples**

| Input | Output |
| ----- | ------ |
| `123` | `666`  |
| `999` | `2997` |

**Explanation**

* **Example 1:** Cyclically shifting the digits of `123` gives `231` and `312`. Therefore: `123 + 231 + 312 = 666`.
* **Example 2:** Shifting the digits does not change the value in this case. Therefore: `999 + 999 + 999 = 2997`.

### 10. Last Turn {#q10}

Time limit: 1 second | Memory limit: 256 MB

In a group game, `N` people are sitting in a circle and are numbered from `1` to `N`. A total of `K` cards are to be distributed among them. Distribution starts from person `A` and continues in order of the people's numbers, giving one card to one person on each turn.

After person `N` receives a card, distribution wraps around and continues from person `1`. This process continues until all cards are distributed. Write a program to determine which person receives the last card.

**Input**

The only line contains three space-separated integers `N`, `K`, and `A`, representing the number of people, the number of cards, and the number of the person who receives the first card, respectively.

**Constraints**

* `1 ≤ N, K ≤ 1000`
* `1 ≤ A ≤ N`

**Output**

In the only line of output, print an integer representing the number of the person who receives the last card.

**Examples**

| Input     | Output |
| --------- | ------ |
| `3 3 2`   | `1`    |
| `1 100 1` | `1`    |
| `3 14 2`  | `3`    |

**Explanation**

* **Example 1:** The cards are given to persons `2`, `3`, and `1` in order, so the last card goes to person `1`.
* **Example 2:** Since there is only one person in the game, all cards are given to that person.

### 11. Passing the Ball (Bonus) {#q11}

Time limit: 1 second | Memory limit: 256 MB

In a group game, `N` people are standing in a line and are numbered from `1` to `N`. At the beginning of the game, person `1` holds a ball. Each second, the person holding the ball passes it to the next person in the ball's current direction of movement. Whenever the ball reaches either end of the line, its direction reverses and it moves in the opposite direction.

This process continues indefinitely. Write a program to determine which person holds the ball after `T` seconds.

**Input**

The only line contains two space-separated integers `N` and `T`, representing the number of people in the line and the elapsed time in seconds since the game started, respectively.

**Constraints**

* `2 ≤ N ≤ 1000`
* `1 ≤ T ≤ 1000`

**Output**

In the only line of output, print an integer representing the number of the person holding the ball after `T` seconds.

**Examples**

| Input | Output |
| ----- | ------ |
| `4 5` | `2`    |
| `3 2` | `3`    |

**Explanation**

* **Example 1:** The ball moves among the people in the following order: `1 → 2 → 3 → 4 → 3 → 2`. Thus, after `5` seconds, person `2` holds the ball.
* **Example 2:** After `2` seconds, the ball reaches person `3`.

### 12. City Square Paving (Bonus) {#q12}

Time limit: 1 second | Memory limit: 256 MB

The municipality intends to pave the city's main square using square flagstones. The square is a rectangle of length `n` meters and width `m` meters, and square flagstones with side length `a` meters are used to cover it.

The municipality wants to cover the entire surface of the square using the minimum possible number of flagstones, subject to the following conditions:

* The entire surface of the square must be covered.
* Flagstones must not be cut or broken.
* The sides of the flagstones must be parallel to the sides of the square.
* It is allowed for parts of the flagstones to extend beyond the borders of the square.

Write a program to calculate the minimum number of flagstones required to completely cover the square.

**Input**

The only line contains three space-separated positive integers `n`, `m`, and `a`, representing the length of the square, the width of the square, and the side length of each flagstone in meters, respectively.

**Constraints**

* `1 ≤ n, m, a ≤ 10^9`

**Output**

In the only line of output, print an integer representing the minimum number of flagstones needed to completely cover the square.

**Examples**

| Input     | Output |
| --------- | ------ |
| `6 6 4`   | `4`    |
| `10 15 5` | `6`    |
| `3 4 5`   | `1`    |

**Explanation**

* **Example 1:** To cover the square, `2` flagstones are needed along the length and `2` along the width, making `4` flagstones in total.
* **Example 3:** In this example, a single flagstone is enough to cover the entire surface of the square.

## Review and compare {#review}

Compile and run your program for each question, and compare its output across all examples with the expected results.
