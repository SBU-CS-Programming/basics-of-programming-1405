<CourseSessionHeader />

This section presents worked solutions for the workshop questions using the basic structure of `C++`, standard input and output (`cin` and `cout`), and fundamental operators.

## Worked solutions {#solutions}

### 1. Rectangle Area and Perimeter {#q1}

After reading the length and width, the area is computed as `length * width` and the perimeter as `2 * (length + width)`, and both are printed separated by a space.

```cpp
#include <iostream>
using namespace std;

int main() {
    int length, width;
    cin >> length >> width;

    int area = length * width;
    int perimeter = 2 * (length + width);

    cout << area << " " << perimeter << endl;

    return 0;
}
```

**Sample trace (`5 3`):** `area` becomes `15` and `perimeter` becomes `16`, producing the output `15 16`.

### 2. Convert Seconds to Minutes and Seconds {#q2}

Integer division by `60` (`totalSeconds / 60`) gives the number of full minutes, while the modulo operator (`totalSeconds % 60`) gives the remaining seconds.

```cpp
#include <iostream>
using namespace std;

int main() {
    int totalSeconds;
    cin >> totalSeconds;

    int minutes = totalSeconds / 60;
    int remainingSeconds = totalSeconds % 60;

    cout << minutes << " " << remainingSeconds << endl;

    return 0;
}
```

**Sample trace (`125`):** `125 / 60` evaluates to `2` and `125 % 60` evaluates to `5`, producing the output `2 5`.

### 3. Exploring the Postfix Increment Operator {#q3}

In the statement `y = x++`, the current value of `x` is first assigned to `y`, and then `x` is incremented by `1`. Afterward, `b` is added to `x` using `x += b`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;

    int x = a;
    int y = x++;
    x += b;

    cout << x << " " << y << endl;

    return 0;
}
```

**Sample trace (`5 3`):** Initially `x = 5`. Executing `y = x++` assigns `5` to `y` and updates `x` to `6`. Then `x += 3` sets `x` to `9`, producing the output `9 5`.

### 4. Checking Entry Permission {#q4}

Using relational and logical operators, the entry condition is stored in a `bool` variable. In `C++`, printing a `bool` value with `cout` outputs `1` for `true` and `0` for `false`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int age, hasTicket, isGuest;
    cin >> age >> hasTicket >> isGuest;

    bool canEnter = (age >= 18 && hasTicket == 1) || (isGuest == 1);

    cout << canEnter << endl;

    return 0;
}
```

**Sample trace (`20 1 0`):** Since both `age >= 18` and `hasTicket == 1` are true, the logical expression evaluates to `true` (`1`), producing the output `1`.

## Review and compare {#review}

Run your program for each question, check its output against the expected result in the workshop page, and compare your approach with the worked solution.
