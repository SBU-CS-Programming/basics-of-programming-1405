<CourseSessionHeader />

This section presents worked solutions for the four workshop questions in `C++`. Each program reads the input, checks the required conditions, and prints the result.

## Worked solutions {#solutions}

### 1. Quadratic Roots {#q1}

Read `a`, `b`, and `c`, then compute the discriminant `delta = b * b - 4 * a * c`. Its sign decides the output: a positive value means two distinct real roots, zero means one repeated real root, and a negative value means no real roots. The coefficients are stored in `long long` so that the products `b * b` and `4 * a * c` have a much larger range before overflowing.

```cpp
#include <iostream>
using namespace std;

int main() {
    long long a, b, c;
    cin >> a >> b >> c;

    long long delta = b * b - 4 * a * c;

    if (delta > 0) {
        cout << "Two Unique Roots" << endl;
    } else if (delta == 0) {
        cout << "Double Root" << endl;
    } else {
        cout << "No Real Root" << endl;
    }

    return 0;
}
```

**Sample trace (`1 -5 6`):** `delta = (-5) * (-5) - 4 * 1 * 6 = 25 - 24 = 1`, which is positive, so the output is `Two Unique Roots`.

**Sample trace (`1 2 1`):** `delta = 2 * 2 - 4 * 1 * 1 = 4 - 4 = 0`, so the output is `Double Root`.

**Sample trace (`2 1 3`):** `delta = 1 * 1 - 4 * 2 * 3 = 1 - 24 = -23`, which is negative, so the output is `No Real Root`.

### 2. Good Integer {#q2}

Split the four-digit number `n` into its digits: thousands `d1 = n / 1000`, hundreds `d2 = (n / 100) % 10`, tens `d3 = (n / 10) % 10`, and units `d4 = n % 10`. A four-digit number has at least three consecutive equal digits only when its first three digits are equal or its last three digits are equal. So the condition is `(d1 == d2 && d2 == d3) || (d2 == d3 && d3 == d4)`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;

    int d1 = n / 1000;
    int d2 = (n / 100) % 10;
    int d3 = (n / 10) % 10;
    int d4 = n % 10;

    bool firstThreeEqual = (d1 == d2 && d2 == d3);
    bool lastThreeEqual = (d2 == d3 && d3 == d4);
    bool good = firstThreeEqual || lastThreeEqual;

    if (good) {
        cout << "Yes" << endl;
    } else {
        cout << "No" << endl;
    }

    return 0;
}
```

**Sample trace (`1118`):** The digits are `1`, `1`, `1`, and `8`. `firstThreeEqual` is true, so the output is `Yes`.

**Sample trace (`1234`):** The digits are `1`, `2`, `3`, and `4`. Neither condition holds, so the output is `No`.

**Sample trace (`1222`):** The digits are `1`, `2`, `2`, and `2`. `lastThreeEqual` is true, so the output is `Yes`.

**Sample trace (`1211`):** The digits are `1`, `2`, `1`, and `1`. The first three digits are not equal because `1 != 2`, and the last three digits are not equal because `2 != 1`, so the output is `No`.

**Sample trace (`7777`):** All four digits are equal, so both conditions hold and the output is `Yes`.

### 3. Leap Year {#q3}

A year is a leap year if it is divisible by `400`, or if it is divisible by `4` but not by `100`. In `C++`, divisibility is checked with the remainder operator `%`: a number `x` is divisible by `k` when `x % k == 0`. The program combines the two rules with `||` and `&&` and prints the matching phrase.

```cpp
#include <iostream>
using namespace std;

int main() {
    int year;
    cin >> year;

    bool leap = (year % 400 == 0) || (year % 4 == 0 && year % 100 != 0);

    if (leap) {
        cout << "Leap Year" << endl;
    } else {
        cout << "Not a Leap Year" << endl;
    }

    return 0;
}
```

**Sample trace (`2024`):** `2024 % 400 = 24`, and `2024 % 4 = 0` with `2024 % 100 = 24`, so `leap` is true and the output is `Leap Year`.

**Sample trace (`1900`):** `1900 % 400 = 300`, and although `1900 % 4 = 0`, also `1900 % 100 = 0`, so `leap` is false and the output is `Not a Leap Year`.

**Sample trace (`2000`):** `2000 % 400 = 0`, so `leap` is true and the output is `Leap Year`.

**Sample trace (`2025`):** `2025 % 4 = 1`, so `leap` is false and the output is `Not a Leap Year`.

**Sample trace (`2100`):** `2100 % 400 = 100`, and since `2100 % 100 = 0`, `leap` is false and the output is `Not a Leap Year`.

### 4. Parking Fee {#q4}

Read `entry`, `exitHour`, and `type`. First validate the input: both hours must be between `0` and `23`, and the car type must be `1` or `2`. If any of these checks fails, print `Invalid Input`.

For valid input, compute the parking duration in hours. If `exitHour >= entry`, the car leaves on the same day, so `duration = exitHour - entry`. Otherwise it leaves on the following day, so `duration = 24 - entry + exitHour`. The first `min(duration, 2)` hours cost `2` dollars each, and the remaining `max(duration - 2, 0)` hours cost `1.5` dollars each. If `type == 1`, multiply the fee by `0.5`.

Finally, print the fee with `fixed` and `setprecision(2)` so that it always has exactly two digits after the decimal point. The expression `char(36)` produces the dollar sign character.

```cpp
#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int entry, exitHour, type;
    cin >> entry >> exitHour >> type;

    bool validHours = (entry >= 0 && entry <= 23) && (exitHour >= 0 && exitHour <= 23);
    bool validType = (type == 1 || type == 2);

    if (!validHours || !validType) {
        cout << "Invalid Input" << endl;
        return 0;
    }

    int duration;
    if (exitHour >= entry) {
        duration = exitHour - entry;
    } else {
        duration = 24 - entry + exitHour;
    }

    int firstHours = duration < 2 ? duration : 2;
    int extraHours = duration > 2 ? duration - 2 : 0;

    double fee = firstHours * 2.0 + extraHours * 1.5;

    if (type == 1) {
        fee = fee * 0.5;
    }

    cout << char(36) << fixed << setprecision(2) << fee << endl;

    return 0;
}
```

**Sample trace (`10 12 2`):** `duration = 12 - 10 = 2`, `firstHours = 2`, and `extraHours = 0`. The fee is `2 * 2.0 = 4.0`, and since the car type is `2` there is no discount. The output is <bdi dir="ltr">&#36;4.00</bdi>.

**Sample trace (`10 14 2`):** `duration = 4`, so `firstHours = 2` and `extraHours = 2`. The fee is `2 * 2.0 + 2 * 1.5 = 4.0 + 3.0 = 7.0`, and the output is <bdi dir="ltr">&#36;7.00</bdi>.

**Sample trace (`10 12 5`):** The car type `5` is neither `1` nor `2`, so the input is invalid and the output is `Invalid Input`.

**Sample trace (`22 2 1`):** Since the exit hour is less than the entry hour, `duration = 24 - 22 + 2 = 4`. The base fee is `2 * 2.0 + 2 * 1.5 = 7.0`, and the `50` percent discount for type `1` gives `fee = 7.0 * 0.5 = 3.5`. The output is <bdi dir="ltr">&#36;3.50</bdi>.

## Review and compare {#review}

Compile and run each program on all examples, and compare its output with the expected results in the question tables. Also check that every branch, including invalid input for the parking fee, prints the required phrase.
