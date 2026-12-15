<CourseSessionHeader />

For each question, write a `C++` program and verify its output against the given example.

## Questions {#questions}

### 1. Rectangle Area and Perimeter {#q1}

Write a program that receives the length and width of a rectangle and calculates and prints its area and perimeter.

**Input**

The only line contains two positive integers representing the length and width of the rectangle, respectively.

**Output**

Print the area and perimeter of the rectangle on one line, separated by a single space.

**Examples**

| Input | Output  |
| ----- | ------- |
| `5 3` | `15 16` |

### 2. Convert Seconds to Minutes and Seconds {#q2}

Write a program that receives the total number of seconds and converts it into minutes and remaining seconds.

**Input**

The only line contains a positive integer representing the total number of seconds.

**Output**

Print the number of minutes and remaining seconds on one line, separated by a single space.

**Examples**

| Input | Output |
| ----- | ------ |
| `125` | `2 5`  |

### 3. Exploring the Postfix Increment Operator {#q3}

Receive two integers `a` and `b`. First, assign the value of `a` to variable `x`. Then, using the postfix increment operator (`++`), store the current value of `x` in variable `y`. Next, add `b` to `x`.

Finally, print the values of `x` and `y`.

**Input**

The only line contains two integers `a` and `b`.

**Output**

Print the final value of `x` and the value of `y` on one line, separated by a single space.

**Examples**

| Input | Output |
| ----- | ------ |
| `5 3` | `9 5`  |

### 4. Checking Entry Permission {#q4}

Write a program that receives a person's age, ticket status, and guest status, and determines whether they are allowed to enter.

The conditions for being allowed to enter are as follows:

- The person is at least `18` years old and has a ticket.
- Or the person is a guest; in this case, age and having a ticket do not matter.

**Input**

The only line contains three integers in the following order:

- `age`: the person's age
- `hasTicket`: ticket status (`1` means having a ticket, and `0` means not having a ticket)
- `isGuest`: guest status (`1` means being a guest, and `0` means not being a guest)

**Output**

Print `1` if the person is allowed to enter, and `0` otherwise, on one line.

**Examples**

| Input    | Output |
| -------- | ------ |
| `20 1 0` | `1`    |

## Review and compare {#review}

Compile and run your program for each question, and compare its output on the sample input with the expected result in the table.
