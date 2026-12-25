<CourseSessionHeader />

This section presents worked solutions for the four workshop questions in `C++`. Each program uses loops to process the input, and the sample traces show how the variables change on the provided examples.

## Worked solutions {#solutions}

### 1. Grade Average {#q1}

Read the number of courses `n`, then use a loop that runs exactly `n` times. On each iteration, read one grade as a `double` and add it to `sum`. After the loop, divide `sum` by `n` to get the average. Since `n` is positive, division by zero cannot occur.

Print the result with `fixed` and `setprecision(2)`. The `fixed` manipulator keeps the decimal point in a fixed position, and `setprecision(2)` asks for exactly two digits after it, so `17.5` is printed as `17.50`.

```cpp
#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int n;
    double grade;
    double sum = 0.0;

    cin >> n;

    for (int i = 1; i <= n; ++i) {
        cin >> grade;
        sum += grade;
    }

    double average = sum / n;
    cout << fixed << setprecision(2) << average << '\n';

    return 0;
}
```

**Sample trace (`4`, then `18`, `16.5`, `20`, `15.5`):** The loop reads all four grades, so `sum` becomes `18 + 16.5 + 20 + 15.5 = 70.0`. Then `average = 70.0 / 4 = 17.5`, which is printed with two decimal places as `17.50`.

### 2. Number of Divisors {#q2}

Check candidate divisors from `1` upward and count each divisor only once. Divisors come in pairs: if `i` divides `n`, then `n / i` also divides `n`. The loop only needs to reach the square root of `n`, which is checked safely with `i <= n / i` instead of multiplying `i * i`.

For every `i` that divides `n`, add `2` for the pair `i` and `n / i`. If both members of the pair are equal, which happens when `n` is a perfect square and `i * i == n`, add only `1` so the same divisor is not counted twice.

```cpp
#include <iostream>
using namespace std;

int main() {
    long long n;
    long long count = 0;

    cin >> n;

    for (long long i = 1; i <= n / i; ++i) {
        if (n % i == 0) {
            if (i == n / i) {
                count += 1;
            } else {
                count += 2;
            }
        }
    }

    cout << count << '\n';

    return 0;
}
```

**Sample trace (`12`):** `i = 1` gives the pair `1` and `12`, so `count = 2`. `i = 2` gives `2` and `6`, so `count = 4`. `i = 3` gives `3` and `4`, so `count = 6`. Next `i = 4` fails the condition `4 <= 12 / 4`, because `4 <= 3` is false, so the loop stops. The output is `6`.

**Sample trace (`7`):** `i = 1` gives the pair `1` and `7`, so `count = 2`. `i = 2` does not divide `7`, and `i = 3` fails the condition `3 <= 7 / 3`, so the loop stops. The output is `2`.

### 3. Hollow Right Triangle {#q3}

Print the triangle one row at a time, using `i` as the row number from `1` to `n`.

- Row `1` is a single `*`.
- An inner row `i` has its first star in column `1` and its second star in column `2i - 1`. The number of spaces between them is therefore `(2i - 1) - 1 - 1 = 2i - 3`.
- The last row `n` contains `n` stars separated by single spaces. This branch also handles `n = 1` correctly, producing a single `*`.

No trailing spaces are printed: spaces are placed only between stars, never after the final star of a row.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    int n;
    cin >> n;

    for (int i = 1; i <= n; ++i) {
        if (i == n) {
            for (int j = 1; j <= n; ++j) {
                if (j > 1) {
                    cout << ' ';
                }
                cout << '*';
            }
        } else if (i == 1) {
            cout << '*';
        } else {
            cout << '*' << string(2 * i - 3, ' ') << '*';
        }
        cout << '\n';
    }

    return 0;
}
```

**Sample trace (`5`):** Row `1` prints `*`. Row `2` prints `*`, one space, and `*`. Row `3` prints `*`, three spaces, and `*`. Row `4` prints `*`, five spaces, and `*`. Row `5` is the last row, so it prints five stars separated by one space. The rows have no trailing spaces and match the required pattern.

### 4. Perfect Number {#q4}

A proper divisor of `n` is a positive divisor smaller than `n`. Every proper divisor is at most `n / 2`, so a loop from `1` through `n / 2` visits every possible proper divisor without including `n` itself.

Whenever `n % i == 0`, add `i` to `sum`. After the loop, compare `sum` with `n`. If they are equal, print `Perfect`; otherwise, print `Not Perfect`. For `n = 1`, the loop performs no iterations, `sum` stays `0`, and the output is `Not Perfect`, which is correct because `1` has no proper positive divisors.

```cpp
#include <iostream>
using namespace std;

int main() {
    long long n;
    long long sum = 0;

    cin >> n;

    for (long long i = 1; i <= n / 2; ++i) {
        if (n % i == 0) {
            sum += i;
        }
    }

    if (sum == n) {
        cout << "Perfect" << '\n';
    } else {
        cout << "Not Perfect" << '\n';
    }

    return 0;
}
```

**Sample trace (`6`):** The loop checks `i = 1`, `2`, and `3`. All three divide `6`, so `sum = 1 + 2 + 3 = 6`. Since `sum == n`, the output is `Perfect`.

**Sample trace (`12`):** The loop checks `i = 1` through `6`. The divisors are `1`, `2`, `3`, `4`, and `6`, so `sum = 1 + 2 + 3 + 4 + 6 = 16`. Since `16 != 12`, the output is `Not Perfect`.

## Review and compare {#review}

Compile and run each program on every example from the questions and compare the output with the expected result. Also try boundary inputs such as `n = 1` for the triangle and perfect-number programs, and a perfect square such as `n = 16` for the divisor-counting program, where the middle divisor should be counted only once.
