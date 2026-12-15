<CourseSessionHeader />

در این بخش، پاسخ‌های تشریحی پرسش‌های کارگاه با استفاده از ساختار پایهٔ `C++`، ورودی و خروجی استاندارد (`cin` و `cout`) و عملگرهای مقدماتی ارائه شده است.

## پاسخ‌های تشریحی {#solutions}

### ۱. محاسبهٔ مساحت و محیط مستطیل {#q1}

پس از دریافت طول و عرض، مساحت از ضرب طول در عرض (`length * width`) و محیط از رابطهٔ `2 * (length + width)` محاسبه و با یک فاصله چاپ می‌شوند.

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

**بررسی روی نمونه (`5 3`):** مقدار `area` برابر با `15` و مقدار `perimeter` برابر با `16` می‌شود و خروجی `15 16` چاپ خواهد شد.

### ۲. تبدیل ثانیه به دقیقه و ثانیه {#q2}

با تقسیم صحیح تعداد کل ثانیه‌ها بر `60` (`totalSeconds / 60`) تعداد دقیقه‌های کامل به دست می‌آید و با عملگر باقی‌مانده (`totalSeconds % 60`) ثانیه‌های باقی‌مانده محاسبه می‌شوند.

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

**بررسی روی نمونه (`125`):** حاصل `125 / 60` برابر با `2` و حاصل `125 % 60` برابر با `5` است؛ بنابراین خروجی `2 5` چاپ می‌شود.

### ۳. بررسی عملگر افزایش پسوندی {#q3}

در عبارت `y = x++`، ابتدا مقدار فعلی `x` در `y` ذخیره می‌شود و سپس مقدار `x` یک واحد افزایش می‌یابد. در مرحلهٔ بعد مقدار `b` به `x` اضافه می‌شود (`x += b`).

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

**بررسی روی نمونه (`5 3`):** ابتدا `x = 5` است. با اجرای `y = x++`، متغیر `y` مقدار `5` را می‌گیرد و `x` برابر `6` می‌شود. سپس با `x += 3`، مقدار `x` به `9` می‌رسد و خروجی `9 5` چاپ می‌شود.

### ۴. بررسی مجوز ورود {#q4}

با ترکیب عملگرهای رابطه‌ای و منطقی، شرط ورود در یک متغیر منطقی (`bool`) ذخیره می‌شود. در `C++` هنگام چاپ مقدار `bool` با `cout`، مقدار درست به‌صورت `1` و مقدار نادرست به‌صورت `0` نمایش داده می‌شود.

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

**بررسی روی نمونه (`20 1 0`):** چون `age >= 18` و `hasTicket == 1` هر دو برقرارند، عبارت منطقی مقدار درست (`1`) می‌گیرد و خروجی `1` چاپ می‌شود.

## بازبینی و مقایسه {#review}

کد هر سؤال را اجرا کنید، خروجی آن را با نتیجهٔ مورد انتظار در صفحهٔ کارگاه بسنجید و پاسخ خود را با راه‌حل ارائه‌شده مقایسه کنید.
