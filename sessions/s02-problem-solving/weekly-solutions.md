<CourseSessionHeader />

This section provides both a **flowchart** and **pseudocode** for each of the 12 weekly questions. All solutions rely exclusively on variables, conditionals, and loops.

## Worked solutions {#solutions}

### 1. Counting Odd Digits {#q1}

**Algorithm:**
To inspect each digit of `n` from right to left, while `n > 0`, extract the last digit using `n mod 10`. If this digit is odd (`digit mod 2 != 0`), increment `count` by `1`. Then remove the last digit using integer division `n = n div 10`.

**Flowchart:**
```mermaid
flowchart TD
    S(["Start"]) --> I1[/"Input n"/]
    I1 --> P1["count = 0"]
    P1 --> D1{"n > 0"}
    D1 -->|"Yes"| P2["digit = n mod 10"]
    P2 --> D2{"digit mod 2 != 0"}
    D2 -->|"Yes"| P3["count = count + 1"]
    P3 --> P4["n = n div 10"]
    D2 -->|"No"| P4
    P4 --> D1
    D1 -->|"No"| O1[/"Print count"/]
    O1 --> E(["End"])
```

**Pseudocode:**
```text
Start
Input n
count = 0
While n > 0:
    digit = n mod 10
    If digit mod 2 != 0:
        count = count + 1
    n = n div 10
Print count
End
```

**Sample trace (`49271`):** The extracted digits are `1`, `7`, `2`, `9`, and `4`. Three of them (`1`, `7`, `9`) are odd, so the output is `3`.

### 2. Closest Number {#q2}

**Algorithm:**
First read `n` and `k`. Read the first integer as the initial closest candidate (`best`) and store its absolute distance to `n` in `minDist`. For each of the remaining `k - 1` integers, compute its absolute distance to `n`; if it is strictly smaller than `minDist`, update both `minDist` and `best`.

**Flowchart:**
```mermaid
flowchart TD
    S(["Start"]) --> I1[/"Input n, k"/]
    I1 --> I2[/"Input best"/]
    I2 --> P1["diff = best - n"]
    P1 --> D1{"diff < 0"}
    D1 -->|"Yes"| P2["minDist = -diff"]
    D1 -->|"No"| P3["minDist = diff"]
    P2 --> P4["i = 2"]
    P3 --> P4
    P4 --> D2{"i <= k"}
    D2 -->|"Yes"| I3[/"Input x"/]
    I3 --> P5["dist = x - n"]
    P5 --> D3{"dist < 0"}
    D3 -->|"Yes"| P6["dist = -dist"]
    D3 -->|"No"| D4{"dist < minDist"}
    P6 --> D4
    D4 -->|"Yes"| P7["minDist = dist,<br/>best = x"]
    D4 -->|"No"| P8["i = i + 1"]
    P7 --> P8
    P8 --> D2
    D2 -->|"No"| O1[/"Print best"/]
    O1 --> E(["End"])
```

**Pseudocode:**
```text
Start
Input n, k
Input best
diff = best - n
If diff < 0:
    minDist = -diff
Else:
    minDist = diff

For i from 2 to k:
    Input x
    dist = x - n
    If dist < 0:
        dist = -dist
    If dist < minDist:
        minDist = dist
        best = x

Print best
End
```

**Sample trace (`10 5` and `3 7 12 18 25`):** Initially `best = 3` with `minDist = 7`. Reading `7` reduces `minDist` to `3`, and reading `12` reduces it to `2`, so `12` is printed.

### 3. Collatz {#q3}

**Algorithm:**
Initialize a step counter `steps = 0`. While `n != 1`, if `n` is even replace `n` with `n div 2`; otherwise replace `n` with `3 * n + 1`, and increment `steps` by `1`. Once `n` reaches `1`, print `steps`.

**Flowchart:**
```mermaid
flowchart TD
    S(["Start"]) --> I1[/"Input n"/]
    I1 --> P1["steps = 0"]
    P1 --> D1{"n != 1"}
    D1 -->|"Yes"| D2{"n mod 2 == 0"}
    D2 -->|"Yes"| P2["n = n div 2"]
    D2 -->|"No"| P3["n = 3 * n + 1"]
    P2 --> P4["steps = steps + 1"]
    P3 --> P4
    P4 --> D1
    D1 -->|"No"| O1[/"Print steps"/]
    O1 --> E(["End"])
```

**Pseudocode:**
```text
Start
Input n
steps = 0
While n != 1:
    If n mod 2 == 0:
        n = n div 2
    Else:
        n = 3 * n + 1
    steps = steps + 1
Print steps
End
```

**Sample trace (`6`):** The sequence `6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1` takes `8` steps to reach `1`, so `8` is printed.

### 4. Palindrome {#q4}

**Note:** Although the question only asks for a flowchart, its pseudocode is also provided here for completeness.

**Algorithm:**
Iterate `num` over the range between `a` and `b` (from `a + 1` to `b - 1`). For each `num`, compute the reversed number `rev`, and if `rev == num`, print `num`.

**Flowchart:**
```mermaid
flowchart TD
    S(["Start"]) --> I1[/"Input a, b"/]
    I1 --> P1["num = a + 1"]
    P1 --> D1{"num < b"}
    D1 -->|"Yes"| P2["temp = num, rev = 0"]
    P2 --> D2{"temp > 0"}
    D2 -->|"Yes"| P3["rev = rev * 10 +<br/>(temp mod 10)"]
    P3 --> P4["temp = temp div 10"]
    P4 --> D2
    D2 -->|"No"| D3{"rev == num"}
    D3 -->|"Yes"| O1[/"Print num"/]
    O1 --> P5["num = num + 1"]
    D3 -->|"No"| P5
    P5 --> D1
    D1 -->|"No"| E(["End"])
```

**Pseudocode:**
```text
Start
Input a, b
For num from a + 1 to b - 1:
    temp = num
    rev = 0
    While temp > 0:
        rev = rev * 10 + (temp mod 10)
        temp = temp div 10
    If rev == num:
        Print num + " "
End
```

**Sample trace (`20 30`):** Among numbers from `21` to `29`, only `22` equals its reverse, so `22` is printed.

### 5. Multiple of 17 {#q5}

**Algorithm:**
Initialize `product = 1`. Iterate `num` from `a + 1` to `b - 1`; whenever `num` is not divisible by `17` (`num mod 17 != 0`), multiply `product` by `num`. Finally, print `product`.

**Flowchart:**
```mermaid
flowchart TD
    S(["Start"]) --> I1[/"Input a, b"/]
    I1 --> P1["product = 1,<br/>num = a + 1"]
    P1 --> D1{"num < b"}
    D1 -->|"Yes"| D2{"num mod 17 != 0"}
    D2 -->|"Yes"| P2["product =<br/>product * num"]
    P2 --> P3["num = num + 1"]
    D2 -->|"No"| P3
    P3 --> D1
    D1 -->|"No"| O1[/"Print product"/]
    O1 --> E(["End"])
```

**Pseudocode:**
```text
Start
Input a, b
product = 1
For num from a + 1 to b - 1:
    If num mod 17 != 0:
        product = product * num
Print product
End
```

**Sample trace (`12 18`):** The integers between `12` and `18` are `13`, `14`, `15`, `16`, and `17`. Excluding `17`, the product `13 * 14 * 15 * 16 = 43680` is printed.

### 6. Base Conversion {#q6}

**Note:** Although the question only asks for a flowchart, its pseudocode is also provided here for completeness.

**Algorithm:**
First convert the base-8 integer `n` to base 10 (`dec`) by multiplying each digit by powers of `8`. Then repeatedly divide `dec` by `16`, mapping remainders `0–9` to `'0'–'9'` and `10–15` to `'A'–'F'`, prepending each character to `hex`.

**Flowchart:**
```mermaid
flowchart TD
    S(["Start"]) --> I1[/"Input n"/]
    I1 --> P1["dec = 0, power = 1"]
    P1 --> D1{"n > 0"}
    D1 -->|"Yes"| P2["digit = n mod 10"]
    P2 --> P3["dec = dec +<br/>digit * power"]
    P3 --> P4["power = power * 8,<br/>n = n div 10"]
    P4 --> D1
    D1 -->|"No"| P5["hex = ''"]
    P5 --> D2{"dec > 0"}
    D2 -->|"Yes"| P6["rem = dec mod 16"]
    P6 --> D3{"rem < 10"}
    D3 -->|"Yes"| P7["ch = digit character<br/>of rem"]
    D3 -->|"No"| P8["ch = letter 'A'..'F'<br/>for 10..15"]
    P7 --> P9["hex = ch + hex,<br/>dec = dec div 16"]
    P8 --> P9
    P9 --> D2
    D2 -->|"No"| O1[/"Print hex"/]
    O1 --> E(["End"])
```

**Pseudocode:**
```text
Start
Input n
dec = 0
power = 1
While n > 0:
    digit = n mod 10
    dec = dec + digit * power
    power = power * 8
    n = n div 10

hex = ""
While dec > 0:
    rem = dec mod 16
    If rem < 10:
        ch = character(rem)
    Else if rem == 10: ch = "A"
    Else if rem == 11: ch = "B"
    Else if rem == 12: ch = "C"
    Else if rem == 13: ch = "D"
    Else if rem == 14: ch = "E"
    Else: ch = "F"
    hex = ch + hex
    dec = dec div 16

Print hex
End
```

**Sample trace (`725`):** In base 10 this equals `5*1 + 2*8 + 7*64 = 469`. Extracting base-16 remainders yields `5`, `13` (`D`), and `1` from right to left, producing `1D5`.

### 7. Perfect Number {#q7}

**Algorithm:**
Initialize `sum = 0`. Loop `i` from `1` to `n div 2`; if `n mod i == 0`, add `i` to `sum`. After the loop, if `sum == n`, print `YES`; otherwise print `NO`.

**Flowchart:**
```mermaid
flowchart TD
    S(["Start"]) --> I1[/"Input n"/]
    I1 --> P1["sum = 0, i = 1"]
    P1 --> D1{"i <= n div 2"}
    D1 -->|"Yes"| D2{"n mod i == 0"}
    D2 -->|"Yes"| P2["sum = sum + i"]
    P2 --> P3["i = i + 1"]
    D2 -->|"No"| P3
    P3 --> D1
    D1 -->|"No"| D3{"sum == n"}
    D3 -->|"Yes"| O1[/"Print 'YES'"/]
    D3 -->|"No"| O2[/"Print 'NO'"/]
    O1 --> E(["End"])
    O2 --> E
```

**Pseudocode:**
```text
Start
Input n
sum = 0
For i from 1 to n div 2:
    If n mod i == 0:
        sum = sum + i

If sum == n:
    Print "YES"
Else:
    Print "NO"
End
```

**Sample trace (`28`):** The proper positive divisors of `28` are `1`, `2`, `4`, `7`, and `14`, whose sum is `28`, so `YES` is printed.

### 8. Armstrong {#q8}

**Algorithm:**
First count the total number of digits of `n` in `count` using a temporary copy `temp = n`. Next, iterate through the digits again with `temp = n`, raise each digit to the power `count` using an inner loop, and accumulate the sum in `sum`. Finally, check whether `sum == n`.

**Flowchart:**
```mermaid
flowchart TD
    S(["Start"]) --> I1[/"Input n"/]
    I1 --> P1["temp = n, count = 0"]
    P1 --> D1{"temp > 0"}
    D1 -->|"Yes"| P2["count = count + 1,<br/>temp = temp div 10"]
    P2 --> D1
    D1 -->|"No"| P3["temp = n, sum = 0"]
    P3 --> D2{"temp > 0"}
    D2 -->|"Yes"| P4["digit = temp mod 10,<br/>p = 1, j = 1"]
    P4 --> D3{"j <= count"}
    D3 -->|"Yes"| P5["p = p * digit,<br/>j = j + 1"]
    P5 --> D3
    D3 -->|"No"| P6["sum = sum + p,<br/>temp = temp div 10"]
    P6 --> D2
    D2 -->|"No"| D4{"sum == n"}
    D4 -->|"Yes"| O1[/"Print 'YES'"/]
    D4 -->|"No"| O2[/"Print 'NO'"/]
    O1 --> E(["End"])
    O2 --> E
```

**Pseudocode:**
```text
Start
Input n
temp = n
count = 0
While temp > 0:
    count = count + 1
    temp = temp div 10

temp = n
sum = 0
While temp > 0:
    digit = temp mod 10
    p = 1
    For j from 1 to count:
        p = p * digit
    sum = sum + p
    temp = temp div 10

If sum == n:
    Print "YES"
Else:
    Print "NO"
End
```

**Sample trace (`153`):** There are `3` digits, and `1^3 + 5^3 + 3^3 = 1 + 125 + 27 = 153`, so `YES` is printed.

### 9. Prime Number {#q9}

**Algorithm:**
Loop `num` from `a + 1` to `b - 1`. For each `num > 1`, assume `isPrime = true` and test candidate divisors `d` starting from `2` while `d * d <= num`. If any `d` divides `num`, set `isPrime = false` and stop checking; if `isPrime` remains `true`, print `num`.

**Flowchart:**
```mermaid
flowchart TD
    S(["Start"]) --> I1[/"Input a, b"/]
    I1 --> P1["num = a + 1"]
    P1 --> D1{"num < b"}
    D1 -->|"Yes"| D2{"num > 1"}
    D2 -->|"No"| P5["num = num + 1"]
    D2 -->|"Yes"| P2["isPrime = true,<br/>d = 2"]
    P2 --> D3{"d * d <= num<br/>and isPrime"}
    D3 -->|"Yes"| D4{"num mod d == 0"}
    D4 -->|"Yes"| P3["isPrime = false"]
    P3 --> P4["d = d + 1"]
    D4 -->|"No"| P4
    P4 --> D3
    D3 -->|"No"| D5{"isPrime == true"}
    D5 -->|"Yes"| O1[/"Print num"/]
    O1 --> P5
    D5 -->|"No"| P5
    P5 --> D1
    D1 -->|"No"| E(["End"])
```

**Pseudocode:**
```text
Start
Input a, b
For num from a + 1 to b - 1:
    If num > 1:
        isPrime = true
        d = 2
        While d * d <= num and isPrime == true:
            If num mod d == 0:
                isPrime = false
            d = d + 1
        If isPrime == true:
            Print num + " "
End
```

**Sample trace (`20 25`):** Among `21`, `22`, `23`, and `24`, only `23` has no divisors between `2` and `4`, so `23` is printed.

### 10. The k-th Number Not Divisible by n {#q10}

**Note:** Although the question only asks for a flowchart, its pseudocode is also provided here for completeness.

**Algorithm:**
Every block of `n` consecutive positive integers (`1..n`, `n+1..2n`, etc.) contains `n - 1` numbers not divisible by `n` and one multiple of `n`. Without arrays or counting up to `10^9`, each test case is processed sequentially using `ans = k + ((k - 1) div (n - 1))`.

**Flowchart:**
```mermaid
flowchart TD
    S(["Start"]) --> I1[/"Input t"/]
    I1 --> P1["i = 1"]
    P1 --> D1{"i <= t"}
    D1 -->|"Yes"| I2[/"Input n, k"/]
    I2 --> P2["ans = k +<br/>((k - 1) div (n - 1))"]
    P2 --> O1[/"Print ans"/]
    O1 --> P3["i = i + 1"]
    P3 --> D1
    D1 -->|"No"| E(["End"])
```

**Pseudocode:**
```text
Start
Input t
For i from 1 to t:
    Input n, k
    ans = k + ((k - 1) div (n - 1))
    Print ans
End
```

**Sample trace (`3 7` and `7 97`):** For `n = 3, k = 7`, `7 + 6 div 2 = 10`; for `n = 7, k = 97`, `97 + 96 div 6 = 113`. Both match the expected outputs.

### 11. Flipping Game (Bonus) {#q11}

**Note:** Although the question asks for either a flowchart or pseudocode, both are provided here for completeness (without arrays or functions).

**Algorithm:**
Flipping a segment `[i, j]` converts every `0` into `1` (`+1` gain) and every `1` into `0` (`-1` gain). Maximizing the final number of `1`s reduces to counting the initial `1`s (`totalOnes`) and finding the **maximum non-empty subarray sum** of gains (`maxGain`) in a single streaming pass (Kadane's algorithm), then printing `totalOnes + maxGain`.

**Flowchart:**
```mermaid
flowchart TD
    S(["Start"]) --> I1[/"Input n"/]
    I1 --> P1["totalOnes = 0,<br/>curGain = 0,<br/>maxGain = 0, i = 1"]
    P1 --> D1{"i <= n"}
    D1 -->|"Yes"| I2[/"Input x"/]
    I2 --> D2{"x == 1"}
    D2 -->|"Yes"| P2["totalOnes = totalOnes + 1,<br/>gain = -1"]
    D2 -->|"No"| P3["gain = 1"]
    P2 --> D3{"i == 1"}
    P3 --> D3
    D3 -->|"Yes"| P4["curGain = gain,<br/>maxGain = gain"]
    D3 -->|"No"| D4{"curGain + gain > gain"}
    D4 -->|"Yes"| P5["curGain =<br/>curGain + gain"]
    D4 -->|"No"| P6["curGain = gain"]
    P5 --> D5{"curGain > maxGain"}
    P6 --> D5
    D5 -->|"Yes"| P7["maxGain = curGain"]
    D5 -->|"No"| P8["i = i + 1"]
    P7 --> P8
    P4 --> P8
    P8 --> D1
    D1 -->|"No"| O1[/"Print<br/>totalOnes + maxGain"/]
    O1 --> E(["End"])
```

**Pseudocode:**
```text
Start
Input n
totalOnes = 0
curGain = 0
maxGain = 0

For i from 1 to n:
    Input x
    If x == 1:
        totalOnes = totalOnes + 1
        gain = -1
    Else:
        gain = 1

    If i == 1:
        curGain = gain
        maxGain = gain
    Else:
        If curGain + gain > gain:
            curGain = curGain + gain
        Else:
            curGain = gain

        If curGain > maxGain:
            maxGain = curGain

Print totalOnes + maxGain
End
```

**Sample trace (`3` and `1 1 1`):** `totalOnes = 3` and `gain = -1` at every step, giving `maxGain = -1` and the answer `3 + (-1) = 2`.

### 12. Vacations (Bonus) {#q12}

**Note:** Although the question asks for either a flowchart or pseudocode, both are provided here for completeness (without arrays or functions).

**Algorithm:**
Maintain three streaming variables representing the minimum rest days up to today depending on today's choice: `dpRest` (resting), `dpContest` (contest), and `dpGym` (exercising), using `INF = 1000` when an option is unavailable. On each day, transition from yesterday's valid previous states without repeating the same activity consecutively.

**Flowchart:**
```mermaid
flowchart TD
    S(["Start"]) --> I1[/"Input n"/]
    I1 --> P1["dpRest = 0,<br/>dpContest = 0, dpGym = 0,<br/>INF = 1000, i = 1"]
    P1 --> D1{"i <= n"}
    D1 -->|"Yes"| I2[/"Input a"/]
    I2 --> P2["minAll = smallest of<br/>dpRest, dpContest, dpGym"]
    P2 --> P3["nextRest = minAll + 1"]
    P3 --> D2{"a == 1 or a == 3"}
    D2 -->|"Yes"| P4["nextContest = smallest of<br/>dpRest, dpGym"]
    D2 -->|"No"| P5["nextContest = INF"]
    P4 --> D3{"a == 2 or a == 3"}
    P5 --> D3
    D3 -->|"Yes"| P6["nextGym = smallest of<br/>dpRest, dpContest"]
    D3 -->|"No"| P7["nextGym = INF"]
    P6 --> P8["dpRest = nextRest,<br/>dpContest = nextContest,<br/>dpGym = nextGym, i = i + 1"]
    P7 --> P8
    P8 --> D1
    D1 -->|"No"| P9["ans = smallest of<br/>dpRest, dpContest, dpGym"]
    P9 --> O1[/"Print ans"/]
    O1 --> E(["End"])
```

**Pseudocode:**
```text
Start
Input n
dpRest = 0
dpContest = 0
dpGym = 0
INF = 1000

For i from 1 to n:
    Input a

    minAll = dpRest
    If dpContest < minAll: minAll = dpContest
    If dpGym < minAll: minAll = dpGym
    nextRest = minAll + 1

    If a == 1 or a == 3:
        nextContest = dpRest
        If dpGym < nextContest:
            nextContest = dpGym
    Else:
        nextContest = INF

    If a == 2 or a == 3:
        nextGym = dpRest
        If dpContest < nextGym:
            nextGym = dpContest
    Else:
        nextGym = INF

    dpRest = nextRest
    dpContest = nextContest
    dpGym = nextGym

ans = dpRest
If dpContest < ans: ans = dpContest
If dpGym < ans: ans = dpGym
Print ans
End
```

**Sample trace (`4` and `1 3 2 0`):** On day 1 `dpContest = 0`, on day 2 `dpGym = 0`, on day 3 `dpRest = 1` and `dpGym = 1`, and on day 4 resting is forced, yielding `ans = 2`.

## Review and compare {#review}

Trace both the flowchart and pseudocode for each question on all sample inputs, and compare the resulting outputs with the expected results on the questions page.
