# AgriTrack - Selenium Automation Tests

This directory contains the Java Selenium WebDriver tests for the AgriTrack application.

## 📋 Prerequisites
1.  **Java Development Kit (JDK) 8** or higher installed.
2.  **Maven** installed (or use the embedded Maven in Eclipse/IntelliJ).
3.  **Google Chrome** browser installed.

## 🚀 How to Run in Eclipse
1.  Open Eclipse IDE.
2.  **File** > **Import** > **Maven** > **Existing Maven Projects**.
3.  Browse to this directory (`tests/selenium-java`) and click **Finish**.
4.  Let Maven download the dependencies (Selenium, WebDriverManager, JUnit).
5.  Navigate to `src/test/java/com/agritrack/test`.
6.  Right-click on a test file (e.g., `LoginTest.java`) or the package.
7.  Select **Run As** > **JUnit Test**.

## 🛠 Project Structure
```
src/test/java/com/agritrack/test/
├── BaseTest.java    # Setup/Teardown logic & WebDriver configuration
├── LoginTest.java   # Tests for Login page
├── SignupTest.java  # Tests for Signup page
└── FormTest.java    # Tests for Field Report form
```

## ⚙️ Configuration
- The `BaseTest.java` file assumes the frontend is running at `http://localhost:5000`.
- Update the `baseUrl` variable in `BaseTest.java` if your application is running on a different port.
