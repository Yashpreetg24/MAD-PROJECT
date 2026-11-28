# ExpenseFlow — Personal Expense Tracker

A clean, modern personal finance mobile application built with **React Native** and **Expo** (JavaScript). ExpenseFlow helps users track daily income and expenses in **INR (₹)**, categorize transactions, search and filter history, visualize spending patterns, and persist all data locally on the device using **AsyncStorage** — with no backend or login required.

---

## Project Objectives

- Build an offline-first, responsive mobile expense tracker suitable for everyday personal finance management.
- Demonstrate clean React Native architecture using functional components, React Hooks (`useState`, `useEffect`, `useMemo`, `useCallback`, `useContext`), and modular separation of UI, state, storage, and business logic.
- Provide accurate, real-time financial calculations and custom visualizations without heavy third-party chart dependencies.

---

## Features

### 1. Dashboard (`src/screens/DashboardScreen.js`)
- **Total Balance Hero Card** displaying current net balance (`Total Income - Total Expenses`) in INR (`₹`).
- **Income & Expense Summary** showing all-time totals at a glance.
- **Monthly Spending Overview** with a dynamic progress bar comparing monthly expenses against income (turning red when spending reaches 90%+).
- **Quick Action Button** (`+ Add Transaction`) for immediate entry.
- **Recent Transactions** list showing the latest 5 transactions with tap-to-edit support.

### 2. Transactions History (`src/screens/TransactionsScreen.js`)
- Full chronological list of all recorded transactions using `FlatList`.
- **Income vs Expense Strip** showing counts and totals for each type.
- **Search Bar** filtering by transaction title or description.
- **Type Filter** (`All`, `Income`, `Expenses`) and **Category Filter Chips** that adapt dynamically.
- **Edit & Delete** support with confirmation dialogs before deleting.
- Dedicated empty states for both an empty ledger and unmatched search filters (with one-tap reset).

### 3. Add / Edit Transaction (`src/screens/AddTransactionScreen.js`)
- Modal form supporting both **Creating** new transactions and **Editing** existing ones.
- Segmented **Expense / Income** toggle that automatically switches available categories.
- Prominent INR (`₹`) amount input, title input, category chips with icons, `YYYY-MM-DD` date input (with `Today` / `Yesterday` quick chips), and optional notes.
- Inline form validation for title, bounded positive amount, category, and valid local calendar dates.

### 4. Analytics (`src/screens/AnalyticsScreen.js`)
- **Monthly KPI Cards** for current month's expenses and income.
- **Income vs Expenses Comparison** with a proportional stacked cashflow bar and savings/deficit rate badge.
- **6-Month Spending Trend** built with custom pure React Native bar visualizations.
- **Category-Wise Expense Breakdown** showing icons, transaction counts, INR totals, percentage shares, and color-coded progress bars.

### 5. Settings (`src/screens/SettingsScreen.js`)
- Displays currency (`INR • ₹`), Indian numbering format (`en-IN`), and local AsyncStorage status.
- Shows total stored transaction count.
- **Clear All Transaction Data** action protected by a destructive confirmation dialog.
- Application metadata (name, version, platform).

---

## Technology Stack

| Layer | Technology |
| --- | --- |
| Framework | React Native (`0.88.1`) & Expo (`~58.1.0`) |
| Language | JavaScript (ES6+) |
| Navigation | React Navigation (`@react-navigation/native`, `@react-navigation/bottom-tabs`, `@react-navigation/native-stack`) |
| Local Persistence | `@react-native-async-storage/async-storage` |
| Icons | `@expo/vector-icons` (`Ionicons`) |
| State & Hooks | React Context API (`TransactionContext`) + `useState`, `useEffect`, `useMemo`, `useCallback` |
| Styling | React Native `StyleSheet` with centralized theme tokens |

---

## Project Architecture

```text
MAD-PROJECT/
├── assets/                          # App icon, splash, and adaptive icon assets
├── src/
│   ├── components/
│   │   ├── Card.js                  # Reusable rounded card container with subtle shadow
│   │   ├── EmptyState.js            # Reusable empty/error state UI
│   │   ├── ScreenContainer.js       # Safe-area wrapper with consistent background
│   │   ├── SectionHeader.js         # Section title with optional action link
│   │   └── TransactionItem.js       # Transaction row with category icon, amount & delete button
│   ├── constants/
│   │   └── categories.js            # INR currency config, income & expense category metadata
│   ├── context/
│   │   └── TransactionContext.js    # Global transaction state, CRUD actions & memoized summary
│   ├── navigation/
│   │   └── index.js                 # Bottom Tab Navigator + Root Stack Navigator (modal form)
│   ├── screens/
│   │   ├── AddTransactionScreen.js  # Create/Edit transaction form with validation
│   │   ├── AnalyticsScreen.js       # Cashflow comparison, 6-month trend & category breakdown
│   │   ├── DashboardScreen.js       # Balance hero card, monthly overview & recent entries
│   │   ├── SettingsScreen.js        # Preferences, clear-all data & app info
│   │   └── TransactionsScreen.js    # Searchable, filterable transaction history
│   ├── storage/
│   │   └── transactionStorage.js    # AsyncStorage CRUD helpers (@expenseflow_transactions_v1)
│   ├── theme/
│   │   ├── colors.js                # Light theme palette (dark navy text + emerald green accent)
│   │   ├── index.js                 # Barrel export for theme tokens
│   │   ├── spacing.js               # Spacing scale, border radii & shadow presets
│   │   └── typography.js            # Consistent font sizes & weights
│   └── utils/
│       ├── calculations.js          # Financial totals, category breakdown & 6-month trend math
│       └── formatters.js            # INR currency formatter & timezone-safe date helpers
├── App.js                           # Root SafeAreaProvider, TransactionProvider & AppNavigator
├── app.json                         # Expo app configuration
└── package.json                     # Dependencies and npm scripts
```

---

## Installation & Running the App

### Prerequisites
- **Node.js** (v18+ recommended)
- **npm**
- **Expo Go** app installed on your Android or iOS device (or an Android Studio Emulator / iOS Simulator)

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/Yashpreetg24/MAD-PROJECT.git
   cd MAD-PROJECT
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the Expo development server**
   ```bash
   npx expo start
   ```

4. **Run on a device or emulator**
   - **Android Phone (Expo Go)**: Scan the QR code shown in the terminal using the Expo Go app.
   - **Android Emulator**: Press `a` in the terminal (or run `npm run android`).
   - **iOS Simulator (macOS)**: Press `i` in the terminal (or run `npm run ios`).

---

## Data Persistence & Transaction Schema

All transactions are stored locally under the AsyncStorage key `@expenseflow_transactions_v1` as a JSON array. Each transaction object follows this structure:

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
