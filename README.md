# ExpenseFlow — Personal Expense Tracker

A clean, modern, offline-first personal finance mobile application built with **React Native**, **Expo (SDK 58)**, and **JavaScript**. ExpenseFlow helps users track daily income and expenses in **INR (₹)**, organize entries into categories, search and filter transaction history, analyze spending patterns, and store all financial records locally on the device using **AsyncStorage** — without requiring any backend server, user login, or cloud hosting.

---

## Table of Contents

1. [Project Introduction](#1-project-introduction)
2. [Key Features](#2-key-features)
3. [Application Screens](#3-application-screens)
4. [Technology Stack](#4-technology-stack)
5. [Project Architecture](#5-project-architecture)
6. [Prerequisites](#6-prerequisites)
7. [Installation and Setup Guide](#7-installation-and-setup-guide)
8. [How to Run the Application](#8-how-to-run-the-application)
9. [How to Use ExpenseFlow](#9-how-to-use-expenseflow)
10. [Data Storage and Persistence](#10-data-storage-and-persistence)
11. [Screenshots (Optional)](#11-screenshots-optional)
12. [Troubleshooting](#12-troubleshooting)
13. [Frequently Asked Questions](#13-frequently-asked-questions)
14. [Project Limitations and Future Improvements](#14-project-limitations-and-future-improvements)
15. [Author and Project Information](#15-author-and-project-information)

---

## 1. Project Introduction

### What ExpenseFlow Does
**ExpenseFlow** is a mobile personal expense tracker designed to give users an instant, accurate view of their personal cashflow. Users can record income and expense transactions, categorize spending, search past entries, inspect monthly trends, and manage their local data from a clean, minimalist interface.

### Purpose & Problem Solved
Many students and everyday users rely on scattered notes or complex spreadsheets to keep track of daily spending, making it difficult to know how much money is left or where most of it goes each month. ExpenseFlow solves this by offering:
- Immediate calculation of **Total Balance**, **Total Income**, **Total Expenses**, and **Monthly Expenses**.
- Simple categorization with recognizable icons and colors.
- Visual spending analytics that require zero setup, zero accounts, and zero internet access after installation.

### Intended Users
- College students managing monthly allowances or part-time income.
- Individuals looking for a lightweight, private, offline INR (`₹`) expense tracker.
- Faculty reviewers / evaluators testing a React Native + Expo Mobile Application Development project locally via **Expo Go**.

---

## 2. Key Features

- **Real-Time Financial Dashboard**: Displays net balance (`Total Income - Total Expenses`), all-time income and expense totals, a monthly spending progress bar (which turns red when spending reaches `>= 90%` of income), and the 5 most recent transactions.
- **Full CRUD for Transactions**: Create new income or expense entries, tap any existing entry to edit its details, or delete entries with a confirmation dialog.
- **INR (`₹`) Currency & Indian Numbering**: Formats all amounts using `en-IN` grouping (for example, `₹1,25,000`) and compact chart labels (`₹1.2k`, `₹1.5L`).
- **8 Expense Categories & 5 Income Categories**:
  - *Expenses*: Food & Dining, Transport, Shopping, Bills & Utilities, Entertainment, Healthcare, Education, Other.
  - *Income*: Salary, Freelance, Investments, Gift / Allowance, Other Income.
- **Search & Multi-Filter History**: Filter transactions by type (`All`, `Income`, `Expenses`), filter by category chips, and search by title or description in real time.
- **Spending Analytics**: Visualizes monthly KPIs, overall Income vs. Expenses cashflow split (with savings/deficit percentage), a 6-month spending bar chart, and a category-wise percentage breakdown.
- **Offline Local Persistence**: Saves every change automatically to device storage using `AsyncStorage` so data remains intact after closing and reopening the app.
- **Safe-Area & Cross-Platform Layout**: Adapts to Android status bars and iPhone rounded corners/home indicators using `react-native-safe-area-context`.

---

## 3. Application Screens

ExpenseFlow consists of **5 screens** connected through a bottom tab navigator (`MainTabs`) inside a root native stack navigator (`Stack.Navigator`).

### 1. Dashboard (`src/screens/DashboardScreen.js`)
- **Purpose**: Serves as the home overview of the user's finances.
- **Displayed Information**: App header (`ExpenseFlow` + `Welcome back!`), current month badge, dark navy Total Balance hero card (`Total Balance`, `Total Income`, `Total Expenses`), Monthly Spending Overview card with progress bar, and up to 5 Recent Transactions.
- **User Actions**: Tap **Add Transaction** to open the creation modal, tap **Analytics** to jump to the Analytics tab, tap **See All** to open the Transactions tab, or tap any recent transaction to edit it.

### 2. Transactions (`src/screens/TransactionsScreen.js`)
- **Purpose**: Displays the complete, searchable, and filterable transaction ledger.
- **Displayed Information**: Matching entry count, side-by-side Income and Expense summary cards, search bar, type filter tabs (`All`, `Income`, `Expenses`), horizontal category filter pills, and the scrollable `FlatList` of transaction cards.
- **User Actions**: Search by title/description, filter by type or category, tap **Reset Filters** when no matches exist, tap **+ Add** to create a transaction, tap any card to edit, or tap the trash icon to delete with confirmation.

### 3. Add / Edit Transaction (`src/screens/AddTransactionScreen.js`)
- **Purpose**: Modal form for recording a new transaction or updating/deleting an existing one.
- **Displayed Information**: Segmented **Expense / Income** toggle, INR (`₹`) amount field, title field, category chip selector (switches automatically between expense and income categories), `YYYY-MM-DD` date field with `Today` / `Yesterday` quick chips, optional description box, and inline validation errors.
- **User Actions**: Fill and validate fields, tap **Save Transaction** / **Update Transaction**, tap **Cancel** or **X** to dismiss, or tap the top-right trash icon (in Edit mode) to delete the entry.

### 4. Analytics (`src/screens/AnalyticsScreen.js`)
- **Purpose**: Turns stored transaction history into visual spending insights.
- **Displayed Information**: Monthly Expenses & Monthly Income KPI cards, Income vs. Expenses proportional stacked bar with `% Saved` / `% Deficit` badge, a custom 6-Month Spending Trend vertical bar chart, and a sorted Category Breakdown list with progress bars.
- **User Actions**: Scroll through monthly trends and category shares; shows a guided empty state when no transactions exist yet.

### 5. Settings (`src/screens/SettingsScreen.js`)
- **Purpose**: Displays app configuration, storage status, and data management controls.
- **Displayed Information**: Currency (`Indian Rupee (INR • ₹)`), Number Format (`Indian (en-IN)`), Storage Mode (`Local Offline (AsyncStorage)`), count of stored transactions, and application metadata (`ExpenseFlow`, version `1.0.0`, `React Native • Expo`).
- **User Actions**: Tap **Clear All Transaction Data** (enabled when at least 1 transaction exists) and confirm in the alert dialog to wipe all stored entries.

---

## 4. Technology Stack

| Technology / Package | Version (`package.json`) | Purpose in ExpenseFlow |
| --- | --- | --- |
| **React Native** | `0.88.1` | Core cross-platform mobile UI framework |
| **Expo** | `~58.1.0` | Managed React Native toolchain, Metro bundler, and Expo Go runtime |
| **React** | `19.3.0` | Component model and Hooks (`useState`, `useEffect`, `useMemo`, `useCallback`, `useContext`) |
| **JavaScript (ES6+)** | — | Application language (no TypeScript) |
| **@react-navigation/native** | `^7.5.2` | Root `NavigationContainer` and `useNavigation` / `useRoute` hooks |
| **@react-navigation/bottom-tabs** | `^7.22.0` | 4-tab bottom navigation bar (`Dashboard`, `Transactions`, `Analytics`, `Settings`) |
| **@react-navigation/native-stack** | `^7.21.1` | Root stack presenting `AddTransaction` as a modal over `MainTabs` |
| **@react-native-async-storage/async-storage** | `2.2.0` | Persistent local key-value storage on the device |
| **@expo/vector-icons** | `^15.0.2` | `Ionicons` icon library for navigation tabs, categories, and buttons |
| **expo-font** | `~58.0.12` | Required peer dependency for loading `@expo/vector-icons` fonts |
| **expo-status-bar** | `~58.0.5` | Configures status bar appearance (`style="dark"`) |
| **react-native-safe-area-context** | `~5.11.1` | Safe-area insets for notches, status bars, and bottom home indicators |
| **react-native-screens** | `~4.30.1` | Native screen container optimization for React Navigation |
| **react-native-web** | `^0.21.4` | Installed in `package.json` (note: `react-dom` is not installed, so mobile via Expo Go is the primary target) |

---

## 5. Project Architecture

```text
MAD-PROJECT/
├── assets/                             # App icon, adaptive icons, splash icon, favicon
│   ├── android-icon-background.png
│   ├── android-icon-foreground.png
│   ├── android-icon-monochrome.png
│   ├── favicon.png
│   ├── icon.png
│   └── splash-icon.png
├── src/
│   ├── components/                     # Reusable UI building blocks
│   │   ├── Card.js                     # Rounded surface card with subtle border & shadow
│   │   ├── EmptyState.js               # Icon + title + subtitle card for empty/error states
│   │   ├── ScreenContainer.js          # SafeAreaView wrapper with consistent background
│   │   ├── SectionHeader.js            # Section heading with optional right action link
│   │   └── TransactionItem.js          # Transaction row with category icon, date & amount
│   ├── constants/
│   │   └── categories.js               # INR config, transaction types & 13 category presets
│   ├── context/
│   │   └── TransactionContext.js       # Global state, AsyncStorage sync & memoized summary
│   ├── navigation/
│   │   └── index.js                    # Root Stack Navigator + Bottom Tab Navigator
│   ├── screens/                        # Application screens
│   │   ├── AddTransactionScreen.js     # Create/Edit transaction modal form & validation
│   │   ├── AnalyticsScreen.js          # Cashflow split, 6-month trend & category bars
│   │   ├── DashboardScreen.js          # Balance hero card, monthly summary & recent list
│   │   ├── SettingsScreen.js           # App info, preferences & Clear All Data action
│   │   └── TransactionsScreen.js       # Searchable, filterable transaction FlatList
│   ├── storage/
│   │   └── transactionStorage.js       # AsyncStorage CRUD functions (@expenseflow_transactions_v1)
│   ├── theme/                          # Centralized design tokens
│   │   ├── colors.js                   # Light slate background, navy text, emerald accent
│   │   ├── index.js                    # Barrel export for theme tokens
│   │   ├── spacing.js                  # Spacing scale, border radii & shadow styles
│   │   └── typography.js               # Font sizes, weights & letter spacing
│   └── utils/                          # Pure helper functions
│       ├── calculations.js             # Financial totals, category breakdown & 6-month trend
│       └── formatters.js               # INR formatting, compact currency & local date parsing
├── App.js                              # Root providers (SafeAreaProvider, TransactionProvider)
├── index.js                            # Expo entry point (registerRootComponent)
├── app.json                            # Expo configuration (name, slug, icons, plugins)
├── package.json                        # Dependencies and Expo scripts
├── package-lock.json                   # Locked npm dependency tree
├── LICENSE                             # Project license
└── README.md                           # Project documentation
```

### Key Architectural Decisions
- **Separation of Concerns**: UI components (`src/screens/`, `src/components/`) do not contain raw storage or math logic. AsyncStorage calls live in `src/storage/transactionStorage.js`, and all financial calculations live as pure functions in `src/utils/calculations.js`.
- **Single Source of Truth (`TransactionContext.js`)**: Loads transactions once at startup, sorts them newest-first, exposes `addTransaction`, `updateTransaction`, `deleteTransaction`, and `clearAllTransactions`, and uses `useMemo` to recompute `summary` immediately after any change.
- **Timezone-Safe Date Handling (`formatters.js`)**: `parseLocalDate` and `toLocalISODate` parse and format `YYYY-MM-DD` strings in local calendar time so entries never shift by a day due to UTC conversion.

---

## 6. Prerequisites

Before running ExpenseFlow on a computer, make sure you have:

1. **Node.js** (v18 LTS or newer; tested on **v22.23.2**) — [nodejs.org](https://nodejs.org/)
2. **npm** (bundled with Node.js; tested on **10.9.8**)
3. **Git** — [git-scm.com](https://git-scm.com/)
4. **Code Editor** (recommended: [Visual Studio Code](https://code.visualstudio.com/))
5. **Expo Go App** installed on your mobile device:
   - **Android**: Install **Expo Go** from the Google Play Store.
   - **iPhone (iOS)**: Install **Expo Go** from the Apple App Store *(requires signing into the same free Expo account on both Expo CLI and Expo Go)*.
6. **Optional Emulator**: Android Studio (with an Android Virtual Device) on Windows/macOS, or Xcode (with iOS Simulator) on macOS.

---

## 7. Installation and Setup Guide

Follow these steps in exact order to run ExpenseFlow locally from GitHub. **No deployment or APK build is required.**

### Step 1: Clone the GitHub repository
Open your terminal (Command Prompt / PowerShell on Windows, or Terminal on macOS/Linux) and run:
```bash
git clone https://github.com/Yashpreetg24/MAD-PROJECT.git
```
*This downloads the complete ExpenseFlow source code from GitHub onto your computer.*

### Step 2: Open the project directory
```bash
cd MAD-PROJECT
```
*Moves your terminal into the project root folder containing `package.json` and `App.js`.*

### Step 3: Install dependencies using npm
```bash
npm install
```
*Reads `package.json` and `package-lock.json` and installs React Native, Expo, React Navigation, AsyncStorage, and icon packages into `node_modules/`.*

### Step 4: Start the Expo development server
```bash
npx expo start
```
*Starts the Metro bundler and displays a QR code in your terminal along with interactive keyboard shortcuts (`a` for Android emulator, `i` for iOS simulator, `r` to reload).*

### Step 5: Connect an Android device using Expo Go
1. Ensure your **computer** and **Android phone** are connected to the **same Wi-Fi network**.
2. Open the **Expo Go** app on your Android phone.

### Step 6: Scan the QR code and open ExpenseFlow
1. Inside **Expo Go** on Android, tap **Scan QR code**.
2. Point your camera at the QR code in your computer's terminal.
3. Wait a few seconds while Metro bundles the JavaScript (`index.js`) and loads **ExpenseFlow** on your phone.

> [!NOTE]
> Keep the terminal running `npx expo start` open while testing. Closing the terminal stops the Metro development server.

---

## 8. How to Run the Application

### Option A: Physical Android Phone (Recommended)
1. Run `npx expo start` in the project directory.
2. Open **Expo Go** on your Android phone (on the same Wi-Fi) and scan the QR code.

### Option B: Android Emulator (via Android Studio)
1. Open **Android Studio** -> **Virtual Device Manager** and start an Android emulator.
2. In the project folder, run:
   ```bash
   npm run android
   ```
   *(Or press `a` inside an already-running `npx expo start` terminal.)*

### Option C: iOS Simulator (macOS with Xcode)
1. Ensure Xcode and an iOS Simulator runtime are installed.
2. Run:
   ```bash
   npm run ios
   ```
   *(Or press `i` inside an already-running `npx expo start` terminal.)*

### Option D: Physical iPhone (Expo Go)
1. Create a free Expo account at [expo.dev](https://expo.dev).
2. Run `npx expo login` on your computer and sign into the **same account** inside **Expo Go** on your iPhone.
3. Run `npx expo start` and scan the QR code with the iPhone Camera app.

> [!IMPORTANT]
> You **do not** need Vercel, Netlify, or any web hosting platform. Expo runs a local Metro bundler on your machine and streams the app directly to Expo Go or your emulator. *(Web mode `npm run web` is not configured out-of-the-box because `react-dom` is not installed.)*

---

## 9. How to Use ExpenseFlow

1. **Navigate Between Screens**: Use the bottom tab bar to switch between **Dashboard**, **Transactions**, **Analytics**, and **Settings**.
2. **Add Income**:
   - Tap **Add Transaction** on the Dashboard (or **+ Add** on the Transactions screen).
   - Select **Income** at the top toggle.
   - Enter an amount (e.g., `25000`), a title (e.g., `Monthly Stipend`), pick a category (e.g., `Salary`), verify the date (`Today` / `Yesterday` chips or `YYYY-MM-DD`), add an optional note, and tap **Save Transaction**.
3. **Add Expense**:
   - Open **Add Transaction**, keep **Expense** selected, enter the amount, title, and category (e.g., `Food & Dining`), and tap **Save Transaction**.
4. **View & Filter Transactions**:
   - Open the **Transactions** tab to see all entries sorted newest-first.
   - Type in the search box to match titles or descriptions.
   - Tap **All**, **Income**, or **Expenses**, and scroll the horizontal category pills to narrow the list. Tap **Reset Filters** if needed.
5. **Edit a Transaction**:
   - Tap any transaction row on **Dashboard** or **Transactions**.
   - Modify any field and tap **Update Transaction**.
6. **Delete a Transaction**:
   - Tap the trash icon on any row in **Transactions**, or open a transaction in Edit mode and tap the top-right trash icon, then confirm deletion.
7. **View Analytics & Financial Summaries**:
   - **Dashboard** automatically updates **Total Balance**, **Total Income**, **Total Expenses**, and **This Month's Expenses** immediately after every change.
   - **Analytics** shows Monthly KPIs, Income vs. Expenses comparison bar, 6-Month Spending Trend, and Category Breakdown percentages.
8. **Clear All Data**:
   - Open **Settings**, tap **Clear All Transaction Data**, and confirm in the dialog to reset all local records.

---

## 10. Data Storage and Persistence

- **Storage Mechanism**: ExpenseFlow uses `@react-native-async-storage/async-storage` in [src/storage/transactionStorage.js](file:///Users/yashpreetgupta/Desktop/MAD-PROJECT/src/storage/transactionStorage.js) under the key `@expenseflow_transactions_v1`.
- **Local-Only Storage**: All transactions are stored as a JSON array **locally on the device** (inside Expo Go's app storage on your phone or emulator). There is **no** remote backend, database, or cloud synchronization.
- **Persistence Across Restarts**: Closing Expo Go or restarting the app preserves all saved transactions; `TransactionProvider` automatically loads them on startup via `useEffect`.
- **No Cross-Device Sharing**: Because data is stored locally on each device, transactions added on one phone will **not** automatically appear on another phone or computer.

### Stored Transaction Object Format
```json
{
  "id": "m3x9k2a-f4b1c",
  "title": "Grocery Shopping",
  "amount": 1250,
  "type": "expense",
  "category": "food",
  "date": "2026-11-28",
  "description": "Weekly vegetables and fruits",
  "createdAt": "2026-11-28T17:15:00.000Z"
}
```

---

## 11. Troubleshooting

| Problem | Cause | Solution |
| --- | --- | --- |
| `npm install` fails with peer/network error | Unstable network or stale npm cache | Check internet access and run `npm install` again; if cache is corrupted, run `npm cache clean --force` then `npm install`. |
| `expo: command not found` | Expo CLI not installed globally | Always prefix commands with `npx`, e.g. `npx expo start`. |
| QR code fails to connect / times out on phone | Computer and phone are on different Wi-Fi networks, or college/office Wi-Fi blocks local ports | Connect both devices to the same Wi-Fi (or a mobile hotspot), or start Expo with tunnel mode: `npx expo start --tunnel ngrok`. |
| iPhone Expo Go says *"You need to be signed in"* | Expo SDK 58 requires matching Expo login on iOS | Run `npx expo login` in your terminal and sign into the same Expo account inside the iPhone Expo Go app. |
| Metro bundler serves stale code or errors | Cached bundler state | Stop the server (`Ctrl + C`) and restart with a cleared cache: `npx expo start -c`. |
| Dependency compatibility warning | Mismatched Expo package versions | Run `npx expo-doctor` to diagnose and `npx expo install --fix` if needed. |
| Android emulator doesn't launch when pressing `a` | Android Studio emulator not running or `adb` not in PATH | Open Android Studio, launch an AVD manually first, then press `a` in the Expo terminal. |

---

## 12. Frequently Asked Questions

- **Do I need an APK to run this project?**
  No. You can run and test the entire app directly through **Expo Go** or an emulator using `npx expo start`.
- **Do I need Vercel or any hosting platform?**
  No. ExpenseFlow is a mobile app, not a deployed website. Everything runs locally via Expo's Metro bundler.
- **Do I need to deploy the application?**
  No deployment is required to evaluate or demonstrate all features.
- **Do I need Expo Go?**
  Yes, if you are running it on a physical Android or iPhone without building a standalone binary.
- **Can I run this project on another computer?**
  Yes. Any Windows, macOS, or Linux machine with Node.js, npm, and Git can clone the repo, run `npm install`, and start it with `npx expo start`.
- **Does the application require an internet connection?**
  An internet connection is needed for `npm install` and for Expo Go to initially download the bundle from Metro (if using `--tunnel`). Once loaded, all ExpenseFlow features and `AsyncStorage` persistence work completely offline.
- **Where is transaction data stored?**
  Locally on the phone/emulator inside AsyncStorage under the key `@expenseflow_transactions_v1`.

---

## 13. Project Limitations and Future Improvements

### Current Limitations
- **Local-Only Storage**: Data is tied to a single device; uninstalling Expo Go or clearing app data removes stored transactions.
- **No Export / Backup**: Transactions cannot currently be exported to CSV or PDF.
- **Text-Based Date Input**: Dates are entered in `YYYY-MM-DD` format (with `Today` / `Yesterday` quick chips) rather than a native calendar picker modal.
- **Single Currency**: Currency is fixed to INR (`₹`).

### Possible Future Improvements
- Add a native date picker component (`@react-native-community/datetimepicker`).
- Support CSV/PDF export and JSON backup/restore.
- Add monthly budget limits per category with visual alerts.
- Support recurring transactions (e.g., monthly rent or subscriptions).
- Optional multi-currency selector and dark mode theme.

---

## 14. Author and Project Information

- **Application**: ExpenseFlow — Personal Expense Tracker
- **Author**: Yashpreet Gupta (`yashpreetg2024@gmail.com`)
- **Repository**: [https://github.com/Yashpreetg24/MAD-PROJECT](https://github.com/Yashpreetg24/MAD-PROJECT)
- **License**: See [LICENSE](file:///Users/yashpreetgupta/Desktop/MAD-PROJECT/LICENSE)

---

## 15. Screenshots (Optional)

> *No application screenshots are currently stored in this repository. After running ExpenseFlow on your phone or emulator, you can capture screenshots, save them in a `docs/screenshots/` folder, and embed them below using relative paths (for example: `![Dashboard](docs/screenshots/dashboard.png)`).*
