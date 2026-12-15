<CourseSessionHeader />

This section presents worked solutions for the workshop questions using fundamental data types (`long long`, `double`, `char`, and `bool`), type conversion, math functions (`<cmath>`), and output formatting (`<iomanip>`).

## Worked solutions {#solutions}

### 1. Target Shooting {#q1}

To avoid potential integer overflow when squaring coordinates and to compare against the radius accurately without `if`, `x * x + y * y` is stored in a `long long` variable. It is then cast to `double` for `sqrt`. Finally, `fixed` and `setprecision(2)` print the distance to 2 decimal places, and `boolalpha` prints the `bool` value as `true` or `false`.

```cpp
#include <iostream>
#include <cmath>
#include <iomanip>
using namespace std;

int main() {
    long long x, y, r;
    cin >> x >> y >> r;

    long long distSq = x * x + y * y;
    double d = sqrt(static_cast<double>(distSq));
    bool isHit = (distSq <= r * r);

    cout << fixed << setprecision(2) << d << endl;
    cout << boolalpha << isHit << endl;

    return 0;
}
```

**Sample trace (`3 4 5`):** `distSq` is `25`, so `d` is `5.00`, and since `25 <= 25` is true, `true` is printed on the second line.

### 2. Secret Password {#q2}

In `C++`, a `char` holds its numeric `ASCII` code, so adding three `char` variables automatically promotes them to `int` and computes their sum. Adding `sum % 26` to `'A'` and casting the result back to `char` produces the corresponding uppercase letter.

```cpp
#include <iostream>
using namespace std;

int main() {
    char c1, c2, c3;
    cin >> c1 >> c2 >> c3;

    int sum = c1 + c2 + c3;
    char result = static_cast<char>('A' + (sum % 26));

    cout << result << endl;

    return 0;
}
```

**Sample trace (`a b c`):** The `ASCII` sum is `97 + 98 + 99 = 294`. The remainder `294 % 26` is `8`, and `'A' + 8` gives `'I'`.

### 3. Triangle Area {#q3}

First, the six coordinates are read into `double` variables and the three side lengths are computed using `sqrt`. Using `fmax(0.0, ...)` inside Heron's formula ensures that tiny negative floating-point rounding errors on collinear points (such as `-1e-16`) produce `0.00` instead of `NaN`.

```cpp
#include <iostream>
#include <cmath>
#include <iomanip>
using namespace std;

int main() {
    double x1, y1, x2, y2, x3, y3;
    cin >> x1 >> y1 >> x2 >> y2 >> x3 >> y3;

    double a = sqrt((x1 - x2) * (x1 - x2) + (y1 - y2) * (y1 - y2));
    double b = sqrt((x2 - x3) * (x2 - x3) + (y2 - y3) * (y2 - y3));
    double c = sqrt((x3 - x1) * (x3 - x1) + (y3 - y1) * (y3 - y1));

    double s = (a + b + c) / 2.0;
    double area = sqrt(fmax(0.0, s * (s - a) * (s - b) * (s - c)));

    cout << fixed << setprecision(2) << area << endl;

    return 0;
}
```

**Sample trace (`0 0 3 0 0 4`):** The side lengths evaluate to `3`, `4`, and `5`, the semi-perimeter is `6`, and the area is printed as `6.00`.

### 4. Exact Average {#q4}

Converting `sum` to `double` before dividing (`static_cast<double>(sum) / 3.0`) performs floating-point division, whereas `sum / 3` performs integer division because both operands are `int`. Their difference is printed to `4` decimal places.

```cpp
#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int a, b, c;
    cin >> a >> b >> c;

    int sum = a + b + c;
    double exactAvg = static_cast<double>(sum) / 3.0;
    int intAvg = sum / 3;
    double diff = exactAvg - intAvg;

    cout << fixed << setprecision(4) << diff << endl;

    return 0;
}
```

**Sample trace (`17 18 20`):** `sum` is `55`, `exactAvg` is `18.3333...`, `intAvg` is `18`, and their difference is printed to 4 decimal places as `0.3333`.

## Review and compare {#review}

Run your program for each question, check its output against the expected result in the workshop page, and compare your approach with the worked solution.
