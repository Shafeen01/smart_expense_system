# SmartSpend – Financial Insights System

A web-based personal finance management application that helps users track income and expenses, analyze spending patterns, and monitor savings goals.

## Features

- Add and manage income and expense transactions
- Filter transactions by category and transaction type
- Automatically categorize expenses using rule-based keyword matching
- View monthly income, expenses, net balance, and transaction count
- Analyze category-wise spending and daily spending trends
- Compare expenses across recent months
- Generate basic financial insights such as highest spending category, savings rate, and daily average spending
- Create and track savings goals with progress indicators
- Persist transactions and savings goals in browser `localStorage`
- Responsive interface for smaller screens

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Chart.js
- Browser LocalStorage

## Project Structure

```text
smart_expense_system/
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run

1. Clone or download this repository.
2. Open `index.html` in a modern web browser.
3. Add transactions and explore the dashboard, analytics, and savings goals.

## Implementation Notes

- Expense categorization is implemented using predefined keyword rules.
- Charts are rendered with Chart.js.
- Data is stored locally in the browser using `localStorage`.

## Future Improvements

- User authentication
- Database-backed storage
- Budget limits and alerts
- Export transactions to CSV
- More advanced expense categorization

## Author

**Tasbiya Shafeen**
