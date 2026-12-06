<CourseSessionHeader />

This guide covers the steps for installing a compiler on Windows and macOS, setting up `VS Code`, the initial template of a `C++` program, and methods for compiling and running code.

## Compiler Setup {#compiler-setup}

Before writing and running code in `VS Code`, a `C++` compiler must be installed on your system and configured in the system `PATH`.

### Windows (MinGW-w64) {#windows}

1. **Check System Architecture and Download the Appropriate Version:**
First, check your Windows architecture via `Settings → System → About → System type`, and download one of the following versions accordingly:

- **64-bit Windows (`x64`) – Suitable for most systems:**
  [Download MinGW-w64 64-bit](https://github.com/niXman/mingw-builds-binaries/releases/download/16.2.0-rt_v14-rev1/x86_64-16.2.0-release-posix-seh-ucrt-rt_v14-rev1.7z)
- **32-bit Windows (`x86`):**
  [Download MinGW-w64 32-bit](https://github.com/niXman/mingw-builds-binaries/releases/download/16.2.0-rt_v14-rev1/i686-16.2.0-release-posix-dwarf-ucrt-rt_v14-rev1.7z)

2. **Extract the File:**
Extract the downloaded file using a tool such as `7-Zip` or `WinRAR`, and move the extracted folder to a desired location; for example:
- 64-bit version: `C:\mingw64`
- 32-bit version: `C:\mingw32`

(Choosing these specific paths is not mandatory; you may choose any other location you prefer.)

3. **Add to the `Path` Environment Variable:**
After moving the folder, add the path of the compiler's `bin` folder to the `Path` environment variable under `System variables`:
- Search for `Edit the system environment variables` in the Start menu and open it.
- Click the `Environment Variables` button.
- In the lower section (`System variables`), select the `Path` variable and click `Edit`.
- Click `New` and enter the path to the `bin` folder; for example, if you placed the 64-bit version in `C:\mingw64`, add the following path:

```text
C:\mingw64\bin
```

- Finally, click `OK` to close all windows.

4. **Verify the Installation:**
Open a new `CMD` window or `VS Code` terminal and run the following command:

```bash
g++ --version
```

If `GCC` version information is displayed, the compiler has been installed and recognized properly.

### macOS (Xcode) {#macos}

On macOS, you can use the `Xcode` Command Line Tools to access a `C++` compiler:

1. **Install Compiler Tools (A Fast, Lightweight Method):**
Open `Terminal` and run the following command:

```bash
xcode-select --install
```

In the window that opens, click `Install` and wait for the installation to complete.

*(Alternatively, you can install the full `Xcode` application from the `App Store` and open it once to accept the license agreement.)*

2. **Verify the Installation:**
After the installation finishes, run the following command in Terminal:

```bash
g++ --version
```

If the compiler version information is displayed, your system is ready to compile `C++` programs.

## Installing and Setting Up VS Code {#vscode-setup}

1. Download and install `Visual Studio Code` from its official website. (During installation on Windows, make sure the `Add to PATH` option is checked.)

2. Open `VS Code`, go to the `Extensions` panel (`Ctrl + Shift + X` on Windows or `Cmd + Shift + X` on macOS), and search for and install the following extensions:

- `C/C++` (by Microsoft)
- `C/C++ Extension Pack` (by Microsoft)
- `Code Runner` (by Jun Han)

## Initial C++ Program Template {#cpp-template}

To write a program, create a file with the `.cpp` extension (for example, `main.cpp`) and use the following basic structure:

```cpp
#include <iostream>
using namespace std;

int main() {

    // Your code goes here

    return 0;
}
```

## Compiling and Running Methods in VS Code {#run-methods}

After saving your `.cpp` file, you can run your program in three ways. Note that **for all three methods, a `C++` compiler must already be properly installed and configured in `PATH`.**

### 1. Keyboard Shortcut {#shortcut}

If you have installed the `Code Runner` extension, simply press the following key combination:

- Windows: `Ctrl + Alt + N`
- macOS: `Ctrl + Option + N`

### 2. Run Button {#run-button}

You can click the `Run Code` button (the triangle play icon in the top-right corner of the `VS Code` window).

### 3. Compile and Run via Terminal {#terminal}

Open the `VS Code` terminal (`Terminal → New Terminal`) and first enter the following command to compile the program:

```bash
g++ main.cpp -o main
```

This command compiles `main.cpp` and creates the executable file (`main.exe` on Windows or `main` on macOS). Then, to run the program, enter the command corresponding to your operating system:

- **On Windows:**

```powershell
.\main.exe
```

- **On macOS:**

```bash
./main
```
