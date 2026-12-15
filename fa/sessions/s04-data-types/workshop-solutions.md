<CourseSessionHeader />

در این بخش، پاسخ‌های تشریحی پرسش‌های کارگاه با استفاده از انواع داده (`long long`، `double`، `char` و `bool`)، تبدیل نوع، توابع ریاضی (`<cmath>`) و قالب‌بندی خروجی (`<iomanip>`) ارائه شده است.

## پاسخ‌های تشریحی {#solutions}

### ۱. تیراندازی به هدف {#q1}

برای جلوگیری از خطای احتمالی در محاسبهٔ مربع مختصات و مقایسهٔ دقیق با شعاع بدون استفاده از `if`، مقدار `x * x + y * y` در متغیر `long long` ذخیره می‌شود. سپس برای محاسبهٔ فاصله، مقدار به `double` تبدیل شده و با `sqrt` جذر آن گرفته می‌شود. در نهایت با `fixed` و `setprecision(2)` فاصله با ۲ رقم اعشار و با `boolalpha` مقدار `bool` به‌صورت `true` یا `false` چاپ می‌شود.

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

**بررسی روی نمونه (`3 4 5`):** مقدار `distSq` برابر با `25` است؛ بنابراین `d` برابر با `5.00` می‌شود و چون `25 <= 25` برقرار است، در خط دوم `true` چاپ می‌شود.

### ۲. رمز عبور مخفی {#q2}

در `C++` هر کاراکتر (`char`) معادل کد عددی `ASCII` خود است؛ بنابراین جمع سه کاراکتر به‌صورت خودکار به `int` ارتقا یافته و مجموع کدهای آن‌ها به دست می‌آید. با اضافه کردن `sum % 26` به کد کاراکتر `'A'` و تبدیل نتیجه به `char`، حرف بزرگ متناظر تولید می‌شود.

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

**بررسی روی نمونه (`a b c`):** مجموع کدهای `ASCII` برابر `97 + 98 + 99 = 294` است. باقی‌ماندهٔ `294 % 26` برابر `8` و کاراکتر `'A' + 8` برابر `I` است.

### ۳. مساحت مثلث {#q3}

ابتدا مختصات شش نقطه در متغیرهای `double` خوانده می‌شوند و طول سه ضلع با تابع `sqrt` محاسبه می‌گردد. استفاده از `fmax(0.0, ...)` در فرمول هرون تضمین می‌کند که اگر به دلیل خطای گرد کردن اعداد اعشاری در نقطه‌های هم‌خط مقدار زیر رادیکال کمی منفی شود (مثلاً `-1e-16`)، خروجی به‌جای `NaN` برابر `0.00` شود.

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

**بررسی روی نمونه (`0 0 3 0 0 4`):** طول اضلاع `3`، `4` و `5` به دست می‌آیند، نیم‌محیط برابر `6` می‌شود و مساحت برابر با `6.00` چاپ می‌شود.

### ۴. میانگین دقیق {#q4}

در تقسیم `sum / 3.0` به دلیل اعشاری بودن مخرج، تقسیم اعشاری انجام می‌شود؛ اما در `sum / 3` هر دو عملوند `int` هستند و تقسیم صحیح رخ می‌دهد. اختلاف این دو مقدار با دقت `4` رقم اعشار چاپ می‌شود.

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

**بررسی روی نمونه (`17 18 20`):** مقدار `sum` برابر `55` است؛ میانگین دقیق `18.3333...` و میانگین صحیح `18` می‌شود و اختلاف آن‌ها با ۴ رقم اعشار به‌صورت `0.3333` چاپ می‌گردد.

## بازبینی و مقایسه {#review}

کد هر سؤال را اجرا کنید، خروجی آن را با نتیجهٔ مورد انتظار در صفحهٔ کارگاه بسنجید و پاسخ خود را با راه‌حل ارائه‌شده مقایسه کنید.
