<CourseSessionHeader />

For each question, draw a flowchart and write pseudocode (unless otherwise specified).

## Questions {#questions}

### 1. Counting Odd Digits {#q1}

Calculate and print the number of odd digits in a positive integer.

**Input**

The only line contains a positive integer `n`.

**Output**

Print the number of odd digits in `n` on one line.

**Examples**

| Input   | Output |
| ------- | ------ |
| `49271` | `3`    |
| `503`   | `1`    |
| `24680` | `0`    |

### 2. Closest Number {#q2}

First receive an integer `n` and then several other integers, and find and print the number that has the smallest distance to `n`. If there are multiple numbers with equal distance, printing any one of them is sufficient.

**Input**

The first line contains two positive integers `n` and `k`, which are the reference number and the count of numbers, respectively.

The second line contains `k` integers.

**Output**

Print the number with the smallest distance to `n` on one line.

**Examples**

| Input                    | Output |
| ------------------------ | ------ |
| `10 5`&lt;br&gt;`3 7 12 18 25` | `12`   |
| `20 4`&lt;br&gt;`5 14 23 30`   | `23`   |
| `15 3`&lt;br&gt;`10 20 25`     | `10`   |

### 3. Collatz {#q3}

Construct the Collatz sequence for a positive integer `n`. At each step, if the number is even, divide it by `2`, and if it is odd, multiply it by `3` and add `1`. Continue this process until reaching `1`, and finally calculate and print the number of steps performed.

**Input**

The only line contains a positive integer `n`.

**Output**

Print the number of steps required for `n` to reach `1` on one line.

**Examples**

| Input | Output |
| ----- | ------ |
| `6`   | `8`    |
| `3`   | `7`    |
| `1`   | `0`    |

### 4. Palindrome {#q4}

Draw a flowchart to receive two positive integers `a` and `b` and find and print all palindrome numbers (numbers that read the same from left to right and from right to left) in the range between these two numbers.

**Input**

The only line contains two positive integers `a` and `b` specifying the start and end of the desired range. Assume `a < b`.

**Output**

Print all palindrome numbers in the range between `a` and `b` on one line in ascending order, separated by spaces.

**Examples**

| Input     | Output                                                       |
| --------- | ------------------------------------------------------------ |
| `10 150`  | `11 22 33 44 55 66 77 88 99 101 111 121 131 141`             |
| `100 250` | `101 111 121 131 141 151 161 171 181 191 202 212 222 232 242` |
| `20 30`   | `22`                                                         |

### 5. Multiple of 17 {#q5}

Receive two positive integers `a` and `b` and calculate and print the product of all numbers in the range between these two numbers that are not multiples of `17`. Assume `a < b`.

**Input**

The only line contains two positive integers `a` and `b` specifying the start and end of the desired range.

**Output**

Print the product of all numbers in the range between `a` and `b` that are not multiples of `17` on one line.

**Examples**

| Input   | Output  |
| ------- | ------- |
| `1 5`   | `24`    |
| `12 18` | `43680` |
| `15 18` | `16`    |

### 6. Base Conversion {#q6}

Draw a flowchart to receive a positive integer in base 8 and calculate and print its equivalent in base 16. To perform this conversion, first convert the input number to base 10, and then find its equivalent in base 16. Note that in representing base 16 numbers, the letters `A` through `F` are used to represent digits 10 through 15.

**Input**

The only line contains a positive integer `n` in base 8. Assume all digits of the input number are between `0` and `7`.

**Output**

Print the equivalent of the input number in base 16 on one line.

**Examples**

| Input  | Output |
| ------ | ------ |
| `157`  | `6F`   |
| `725`  | `1D5`  |
| `1234` | `29C`  |

### 7. Perfect Number {#q7}

Check whether a positive integer `n` is a perfect number or not. A perfect number is a number whose sum of all positive divisors smaller than itself is equal to the number itself. For example, `6` is a perfect number because the sum of its divisors is `1 + 2 + 3 = 6`.

**Input**

The only line contains a positive integer `n`.

**Output**

Print `YES` if the input number is perfect, and `NO` otherwise, on one line.

**Examples**

| Input | Output |
| ----- | ------ |
| `6`   | `YES`  |
| `12`  | `NO`   |
| `28`  | `YES`  |

### 8. Armstrong {#q8}

Check whether a positive integer `n` is an Armstrong number or not. An Armstrong number is a number where the sum of its digits raised to the power of the total number of digits equals the number itself. For example, `153` is an Armstrong number because it has 3 digits and $1^3 + 5^3 + 3^3 = 153$.

**Input**

The only line contains a positive integer `n`.

**Output**

Print `YES` if the input number is an Armstrong number, and `NO` otherwise, on one line.

**Examples**

| Input  | Output |
| ------ | ------ |
| `153`  | `YES`  |
| `123`  | `NO`   |
| `9474` | `YES`  |

### 9. Prime Number {#q9}

Receive two positive integers `a` and `b`, find all prime numbers in the range between these two numbers, and print them in ascending order. A prime number is a number greater than `1` that is only divisible by `1` and itself. Assume `a < b`.

**Input**

The only line contains two positive integers `a` and `b` specifying the start and end of the desired range.

**Output**

Print all prime numbers in the range between `a` and `b` on one line in ascending order, separated by spaces.

**Examples**

| Input   | Output              |
| ------- | ------------------- |
| `10 30` | `11 13 17 19 23 29` |
| `1 15`  | `2 3 5 7 11 13`     |
| `20 25` | `23`                |

### 10. The k-th Number Not Divisible by n {#q10}

Draw a flowchart that first receives a specified number of test cases, and then for each test case, receives two positive integers `n` and `k`, and finds and prints the `k`-th positive integer that is not divisible by `n`.

**Note:** Because the use of arrays is not allowed in this exercise, the program must process the test cases sequentially; that is, immediately after receiving the input of each test case, calculate and print the answer for that test case, and then proceed to receive the input of the next test case. There is no need to store the inputs or outputs of the test cases.

**Input**

The first line contains a positive integer `t`, which specifies the number of test cases.

Then at each step, two positive integers `n` and `k` are given.

**Constraints**

* $1 \le t \le 100$
* $1 \le n, k \le 10^9$

**Output**

For each test case, immediately after receiving its input, print the `k`-th positive integer that is not divisible by `n` on one line.

**Examples**

| Input                                                        | Output                                                       |
| ------------------------------------------------------------ | ------------------------------------------------------------ |
| `6`&lt;br&gt;`3 7`&lt;br&gt;`4 12`&lt;br&gt;`2 1000000000`&lt;br&gt;`7 97`&lt;br&gt;`1000000000 1000000000`&lt;br&gt;`2 1` | `10`&lt;br&gt;`15`&lt;br&gt;`1999999999`&lt;br&gt;`113`&lt;br&gt;`1000000001`&lt;br&gt;`1` |

### 11. Flipping Game (Bonus) {#q11}

Draw a flowchart or write pseudocode that first receives a positive integer `n` and then `n` numbers, each of which can only be `0` or `1`.

You are allowed to perform **exactly one** move. In this move, you must choose two positions `i` and `j` such that $1 \le i \le j \le n$, and flip all the numbers in the range `[i, j]` using the relation $a_k = 1 - a_k$ (all zeros in this range become ones, and all ones become zeros).

Calculate and print the maximum number of `1`s achievable in the sequence after performing **exactly one** move.

**Important Notes**

* Performing **exactly one** move is mandatory, even if the sequence consists of all ones from the beginning.
* Choosing a range of length one is also allowed.
* This is a bonus question and requires careful examination and analysis.
* The use of arrays, functions, and any other built-in features or tools is prohibited. All calculations must be performed solely using variables, conditionals, and loops.

**Input**

The first line contains a positive integer `n`, specifying the number of elements in the sequence.

The second line contains `n` integers, each equal to `0` or `1`, separated by spaces.

**Constraints**

* $1 \le n \le 100$

**Output**

Print the maximum number of ones that can be obtained after performing **exactly one** move on one line.

**Examples**

| Input              | Output |
| ------------------ | ------ |
| `5`&lt;br&gt;`1 0 0 1 0` | `4`    |
| `4`&lt;br&gt;`1 0 0 1`   | `4`    |
| `3`&lt;br&gt;`1 1 1`     | `2`    |

**Explanation**

* **Example 1:** Choosing the range from position 2 to 5 changes `[1, 0, 0, 1, 0]` to `[1, 1, 1, 0, 1]`, resulting in `4` ones.
* **Example 2:** Choosing the range from position 2 to 3 changes the sequence to `[1, 1, 1, 1]`, so the answer is `4`.
* **Example 3:** Since all numbers are initially one, at least one number must be flipped. Choosing any single-element range yields `2` ones.

### 12. Vacations (Bonus) {#q12}

Draw a flowchart or write pseudocode to help Julia organize her schedule of activities during her `n` days of vacation in the best possible way. During this time, she intends to both improve her programming skills and exercise.

For each day, we know whether the gym is open and whether an online programming contest is held, giving four possible states:
* `0`: Gym closed, no contest held.
* `1`: Gym closed, contest held.
* `2`: Gym open, no contest held.
* `3`: Gym open, contest held.

On each day, Julia can choose one of three activities:
* **Rest:** Do no activity.
* **Participate in the contest:** If a contest is held on that day.
* **Exercise:** If the gym is open on that day.

Julia has two important rules:
1. She cannot exercise on two consecutive days.
2. She cannot participate in a contest on two consecutive days.

Calculate the **minimum number of days** Julia is forced to rest while following these rules.

**Important Constraints**

* The use of arrays is prohibited.
* The use of functions is prohibited.
* The use of any other built-in tool, command, or feature that performs the main logic of the problem is prohibited.
* All calculations must be performed only using variables, conditionals, and loops.
* The goal is designing an algorithm and drawing a flowchart or writing pseudocode; therefore, you must implement the problem-solving logic yourself.

**Input**

The first line contains a positive integer `n`, specifying the number of Julia's vacation days.

The second line contains `n` integers `a_1, a_2, ..., a_n` separated by spaces, specifying the status of the gym and the contest for each day.

| Value | Gym Status | Contest Status |
| :---: | :--------: | :------------: |
|  `0`  |   Closed   |    Not held    |
|  `1`  |   Closed   |      Held      |
|  `2`  |    Open    |    Not held    |
|  `3`  |    Open    |      Held      |

**Constraints**

* $1 \le n \le 100$
* $0 \le a_i \le 3$

**Output**

Print the minimum number of days Julia is forced to rest on one line.

**Examples**

| Input                  | Output |
| ---------------------- | ------ |
| `4`&lt;br&gt;`1 3 2 0`       | `2`    |
| `7`&lt;br&gt;`1 3 3 2 1 2 3` | `0`    |
| `2`&lt;br&gt;`2 2`           | `1`    |

**Explanation**

* **Example 1:** Julia can participate in the contest on day 1 and exercise on day 3, resting on days 2 and 4. The minimum number of rest days is `2`.
* **Example 2:** Julia can participate in the contest on days 1, 3, 5, and 7, and exercise on days 2, 4, and 6. She does not need to rest, so the answer is `0`.
* **Example 3:** On both days the gym is open, but she cannot exercise on two consecutive days, so she exercises on one day and rests on the other. The answer is `1`.

## Review and compare {#review}

Trace your flowchart and pseudocode on the examples for each question. Compare the output from each representation with the expected result in the table.
