<CourseSessionHeader />

For each question, write a `C++` program and verify its output against the examples.

## Questions {#questions}

### 1. Quadratic Roots {#q1}

Receive three integer coefficients `a`, `b`, and `c`, and determine how many real roots the following quadratic equation has:

`ax² + bx + c = 0`

Assume `a ≠ 0`. To find the number of real roots, first calculate the discriminant:

`Δ = b² − 4ac`

Depending on the value of `Δ`, there are three possible cases:

- If `Δ > 0`, the equation has two distinct real roots.
- If `Δ = 0`, the equation has one repeated real root.
- If `Δ < 0`, the equation has no real roots.

**Input**

The only line contains three space-separated integers `a`, `b`, and `c`.

**Output**

Depending on the type of roots, print exactly one of the following phrases:

- `Two Unique Roots` if the equation has two distinct real roots.
- `Double Root` if the equation has one repeated real root.
- `No Real Root` if the equation has no real roots.

**Examples**

| Input | Output |
| --- | --- |
| `1 -5 6` | `Two Unique Roots` |
| `1 2 1` | `Double Root` |
| `2 1 3` | `No Real Root` |

### 2. Good Integer {#q2}

You are given a four-digit integer. Determine whether at least three consecutive digits of this number are equal.

For example, in `1222` the last three digits are equal, so this number is considered a good integer.

If the condition holds, print `Yes`; otherwise, print `No`.

**Input**

The input consists of a single four-digit integer `n`, where `1000 ≤ n ≤ 9999`.

**Output**

Print `Yes` if at least three consecutive digits of the number are equal; otherwise, print `No`.

**Examples**

| Input | Output |
| --- | --- |
| `1118` | `Yes` |
| `1234` | `No` |
| `1222` | `Yes` |
| `1211` | `No` |
| `7777` | `Yes` |

### 3. Leap Year {#q3}

A Gregorian calendar year is given. Using the leap year rules, determine whether the year is a leap year.

To identify a leap year, follow these rules:

1. If the year is divisible by 400, it is a leap year.
2. Otherwise, if the year is divisible by 100, it is not a leap year.
3. Otherwise, if the year is divisible by 4, it is a leap year.
4. Otherwise, the year is not a leap year.

**Input**

The input consists of a single positive integer representing a calendar year.

**Output**

If the given year is a leap year, print `Leap Year`; otherwise, print `Not a Leap Year`.

**Examples**

| Input | Output |
| --- | --- |
| `2024` | `Leap Year` |
| `1900` | `Not a Leap Year` |
| `2000` | `Leap Year` |
| `2025` | `Not a Leap Year` |
| `2100` | `Not a Leap Year` |

### 4. Parking Fee {#q4}

A parking lot follows specific rules for calculating the fee for parked cars. Write a program that receives the entry hour, the exit hour, and the car type, then calculates and prints the final parking fee.

The fee rules are:

- For the first two hours, the parking fee is 2 dollars per hour.
- From the third hour onward, the fee is 1.5 dollars per hour.
- If the car type is `1`, the car receives a 50 percent discount.
- If the car type is `2`, the fee is calculated normally.
- If the exit hour is less than the entry hour, assume the car leaves on the following day.
- If the entry and exit hours are equal, the parking duration is considered zero hours.

For example, if a car enters at 10 and exits at 14, its parking duration is 4 hours. The first two hours cost 4 dollars and the next two hours cost 3 dollars; therefore, the final fee is 7 dollars.

**Input**

The only line contains three integers in the following order:

1. Entry hour of the car
2. Exit hour of the car
3. Car type

The entry and exit hours must be between 0 and 23 (inclusive). The car type must also be `1` or `2`.

**Output**

If the input is invalid, print `Invalid Input`.

Otherwise, print the final parking fee with a dollar sign and exactly two decimal places (for example, <bdi dir="ltr">&#36;4.00</bdi>).

**Examples**

| Input | Output |
| --- | --- |
| `10 12 2` | <bdi dir="ltr">&#36;4.00</bdi> |
| `10 14 2` | <bdi dir="ltr">&#36;7.00</bdi> |
| `10 12 5` | `Invalid Input` |
| `22 2 1` | <bdi dir="ltr">&#36;3.50</bdi> |

**Explanation**

- **Example 2:** The car stays for 4 hours. The first two hours cost 2 × 2 = 4 dollars and the next two hours cost 2 × 1.5 = 3 dollars, so the total is <bdi dir="ltr">&#36;7.00</bdi>.
- **Example 4:** The car enters at 22 and exits at 2 the next day, so it stays for 4 hours. The base fee is <bdi dir="ltr">&#36;7.00</bdi>; with the 50 percent discount for type `1`, the final fee is <bdi dir="ltr">&#36;3.50</bdi>.

## Review and compare {#review}

Compile and run your program for each question, and compare its output on all examples with the expected results in the tables.
