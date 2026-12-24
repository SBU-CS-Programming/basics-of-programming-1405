<CourseSessionHeader />

This section presents worked solutions for the 12 weekly questions in `C++`. Each program reads the input, performs the required calculation, and prints the result.

## Worked solutions {#solutions}

### 1. Follow Limit {#q1}

The social network allows Ali to follow at most `2 * A + 100` accounts. Since he already follows `B` accounts, the number of additional accounts he can follow is `(2 * A + 100) - B`. With the given constraints this value is never negative, and it fits easily in an `int`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int A, B;
    cin >> A >> B;

    int maximumAllowed = 2 * A + 100;
    int additional = maximumAllowed - B;

    cout << additional << endl;

    return 0;
}
```

**Sample trace (`200 300`):** `maximumAllowed = 2 * 200 + 100 = 500`, so `additional = 500 - 300 = 200`.

**Sample trace (`10000 0`):** `maximumAllowed = 2 * 10000 + 100 = 20100`, so `additional = 20100 - 0 = 20100`.

### 2. Train Delay {#q2}

Adding the delay gives `A + B`. Since the clock is in 24-hour format, the new hour is `(A + B) % 24`. The remainder operator wraps values that reach or pass `24` back into the range `0` to `23`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int A, B;
    cin >> A >> B;

    int arrivalHour = (A + B) % 24;

    cout << arrivalHour << endl;

    return 0;
}
```

**Sample trace (`15 5`):** `(15 + 5) % 24 = 20 % 24 = 20`.

**Sample trace (`13 11`):** `(13 + 11) % 24 = 24 % 24 = 0`, which represents midnight in 24-hour format.

### 3. White Cells {#q3}

A cell stays white only if neither its row nor its column is chosen. After painting `h` rows, `H - h` rows remain unpainted; after painting `w` columns, `W - w` columns remain unpainted. Every intersection of an unpainted row and an unpainted column is a white cell, so the answer is `(H - h) * (W - w)`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int H, W, h, w;
    cin >> H >> W;
    cin >> h >> w;

    int whiteCells = (H - h) * (W - w);

    cout << whiteCells << endl;

    return 0;
}
```

**Sample trace (`3 2` and `2 1`):** `(3 - 2) * (2 - 1) = 1 * 1 = 1`.

**Sample trace (`5 5` and `2 3`):** `(5 - 2) * (5 - 3) = 3 * 2 = 6`.

**Sample trace (`2 4` and `2 4`):** `(2 - 2) * (4 - 4) = 0 * 0 = 0`.

### 4. Buying Ice Cream {#q4}

After buying the cake, `X - A` Tomans remain. Integer division by `B` gives the maximum number of ice creams that can be bought, and the remainder is the money left after buying them. The answer is therefore `(X - A) % B`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int X, A, B;
    cin >> X;
    cin >> A;
    cin >> B;

    int moneyAfterCake = X - A;
    int moneyLeft = moneyAfterCake % B;

    cout << moneyLeft << endl;

    return 0;
}
```

**Sample trace (`1234 150 100`):** After the cake, `1234 - 150 = 1084` Tomans remain. `1084 / 100 = 10` ice creams can be bought, and `1084 % 100 = 84` Tomans are left.

**Sample trace (`1000 108 108`):** `1000 - 108 = 892`, and `892 % 108 = 28`.

**Sample trace (`579 123 456`):** `579 - 123 = 456`, and `456 % 456 = 0`.

**Sample trace (`7477 549 593`):** `7477 - 549 = 6928`. Since `6928 = 11 * 593 + 405`, the remainder is `405`.

### 5. Restaurant Discount {#q5}

The initial cost is `800 * N` Tomans. The customer receives a `200`-Toman refund for each complete group of `15` meals, and the number of complete groups is `N / 15` using integer division. The final cost is `800 * N - (N / 15) * 200`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int N;
    cin >> N;

    int totalCost = 800 * N;
    int discountCount = N / 15;
    int finalCost = totalCost - discountCount * 200;

    cout << finalCost << endl;

    return 0;
}
```

**Sample trace (`20`):** `totalCost = 16000` and `discountCount = 20 / 15 = 1`, so `finalCost = 16000 - 1 * 200 = 15800`.

**Sample trace (`60`):** `totalCost = 48000` and `discountCount = 60 / 15 = 4`, so `finalCost = 48000 - 4 * 200 = 47200`.

### 6. Pastry Machine {#q6}

Each production happens at a whole second: `A`, `2A`, `3A`, and so on. Up to time `T + 0.5`, exactly the productions at times `A`, `2A`, ..., up to `T` have happened, because `A` is at least `1` and no production falls between `T` and `T + 0.5`. The number of such productions is `T / A` using integer division, and each produces `B` pastries, so the total is `(T / A) * B`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int A, B, T;
    cin >> A >> B >> T;

    int productionCount = T / A;
    int totalPastries = productionCount * B;

    cout << totalPastries << endl;

    return 0;
}
```

**Sample trace (`3 5 7`):** `productionCount = 7 / 3 = 2`, so `totalPastries = 2 * 5 = 10`.

**Sample trace (`3 2 9`):** `productionCount = 9 / 3 = 3`, so `totalPastries = 3 * 2 = 6`.

**Sample trace (`20 20 19`):** `productionCount = 19 / 20 = 0`, so `totalPastries = 0 * 20 = 0`.

### 7. Smallest Even Multiple {#q7}

The answer must be a multiple of `n` and also even. If `n` is already even, `n` itself is the smallest such number. If `n` is odd, every odd multiple of `n` is odd, so the first even multiple is `2 * n`. In short: if `n` is even the answer is `n`; otherwise it is `2 * n`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;

    int answer = (n % 2 == 0) ? n : 2 * n;

    cout << answer << endl;

    return 0;
}
```

**Sample trace (`5`):** `5` is odd, so `answer = 2 * 5 = 10`.

**Sample trace (`6`):** `6` is even, so `answer = n = 6`.

### 8. Remaining Change {#q8}

The customer pays only with `1000`-Toman bills and uses the minimum number of them. That number is `(N + 999) / 1000` using integer division, which rounds `N` up to the next multiple of `1000`. The amount paid is the number of bills times `1000`, and the cashier must return `paid - N`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int N;
    cin >> N;

    int bills = (N + 999) / 1000;
    int paid = bills * 1000;
    int change = paid - N;

    cout << change << endl;

    return 0;
}
```

**Sample trace (`1900`):** `bills = (1900 + 999) / 1000 = 2`, so `paid = 2000` and `change = 2000 - 1900 = 100`.

**Sample trace (`3000`):** `bills = (3000 + 999) / 1000 = 3`, so `paid = 3000` and `change = 3000 - 3000 = 0`.

### 9. Cyclic Digit Sum {#q9}

Split `N` into its digits: the hundreds digit is `a = N / 100`, the tens digit is `b = (N / 10) % 10`, and the units digit is `c = N % 10`. The three numbers are `abc = 100 * a + 10 * b + c` (which equals `N`), `bca = 100 * b + 10 * c + a`, and `cab = 100 * c + 10 * a + b`. The program adds these three values and prints the sum.

```cpp
#include <iostream>
using namespace std;

int main() {
    int N;
    cin >> N;

    int a = N / 100;
    int b = (N / 10) % 10;
    int c = N % 10;

    int bca = 100 * b + 10 * c + a;
    int cab = 100 * c + 10 * a + b;
    int sum = N + bca + cab;

    cout << sum << endl;

    return 0;
}
```

**Sample trace (`123`):** `a = 1`, `b = 2`, and `c = 3`. Then `bca = 231`, `cab = 312`, and `123 + 231 + 312 = 666`.

**Sample trace (`999`):** `a = b = c = 9`, so `bca = 999`, `cab = 999`, and `999 + 999 + 999 = 2997`.

### 10. Last Turn {#q10}

If person `A` gets the first card, the cards go to `A`, `A + 1`, and so on, wrapping around after person `N`. The last (K-th) card goes to the person who is `K - 1` steps after `A` in this circular order. Subtracting `1` converts person numbers to zero-based positions, so the answer is `((A - 1) + (K - 1)) % N + 1`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int N, K, A;
    cin >> N >> K >> A;

    int lastPerson = (A - 1 + K - 1) % N + 1;

    cout << lastPerson << endl;

    return 0;
}
```

**Sample trace (`3 3 2`):** `(2 - 1 + 3 - 1) % 3 + 1 = 3 % 3 + 1 = 0 + 1 = 1`.

**Sample trace (`1 100 1`):** `(1 - 1 + 100 - 1) % 1 + 1 = 99 % 1 + 1 = 0 + 1 = 1`.

**Sample trace (`3 14 2`):** `(2 - 1 + 14 - 1) % 3 + 1 = 14 % 3 + 1 = 2 + 1 = 3`.

### 11. Passing the Ball (Bonus) {#q11}

The ball starts at person `1`. Its positions repeat in a cycle of length `2 * (N - 1)`: it moves from `1` to `N` in `N - 1` seconds, then returns from `N` to `1` in another `N - 1` seconds. Let `r = T % (2 * (N - 1))` be the position within the current cycle.

- If `r <= N - 1`, the ball is moving toward `N`, and the holder is `1 + r`.
- Otherwise, the ball is moving back toward `1`, and the holder is `2 * N - 1 - r`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int N, T;
    cin >> N >> T;

    int period = 2 * (N - 1);
    int r = T % period;

    int holder;
    if (r <= N - 1) {
        holder = 1 + r;
    } else {
        holder = 2 * N - 1 - r;
    }

    cout << holder << endl;

    return 0;
}
```

**Sample trace (`4 5`):** `period = 2 * 3 = 6` and `r = 5 % 6 = 5`. Since `5 > 3`, `holder = 2 * 4 - 1 - 5 = 2`.

**Sample trace (`3 2`):** `period = 2 * 2 = 4` and `r = 2 % 4 = 2`. Since `2 <= 2`, `holder = 1 + 2 = 3`.

### 12. City Square Paving (Bonus) {#q12}

Along the length we need `ceil(n / a)` flagstones, and along the width we need `ceil(m / a)` flagstones. Since flagstones cannot be cut and may extend beyond the square, the total is the product of these two counts. For positive integers, `ceil(n / a)` can be computed with integer arithmetic as `(n + a - 1) / a`. Because `n`, `m`, and `a` can be as large as `10^9`, the program uses `long long`; the result can be as large as `10^18`, which does not fit in an `int`.

```cpp
#include <iostream>
using namespace std;

int main() {
    long long n, m, a;
    cin >> n >> m >> a;

    long long alongLength = (n + a - 1) / a;
    long long alongWidth = (m + a - 1) / a;
    long long total = alongLength * alongWidth;

    cout << total << endl;

    return 0;
}
```

**Sample trace (`6 6 4`):** `alongLength = (6 + 4 - 1) / 4 = 9 / 4 = 2` and `alongWidth = 2`, so `total = 2 * 2 = 4`.

**Sample trace (`10 15 5`):** `alongLength = 14 / 5 = 2` and `alongWidth = 19 / 5 = 3`, so `total = 2 * 3 = 6`.

**Sample trace (`3 4 5`):** `alongLength = 7 / 5 = 1` and `alongWidth = 8 / 5 = 1`, so `total = 1 * 1 = 1`.

## Review and compare {#review}

Compile and run each program on all sample inputs, and compare its output with the expected results on the questions page. Also check that each calculation uses a data type large enough to hold its largest possible result.
