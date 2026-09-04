# SmartSpend – Financial Insights System

A web-based personal finance management application designed to help users track their income and expenses, understand spending patterns, and manage their savings goals.

## Features

- Add, view, and manage income and expense transactions
- Filter transactions by category and transaction type
- Automatically categorize expenses using rule-based keyword matching
- View monthly income, expenses, net balance, and transaction count
- Analyze category-wise and daily spending trends
- Compare expenses across recent months
- Generate financial insights such as:
  - Highest spending category
  - Savings rate
  - Daily average spending
- Create and track savings goals with progress indicators
- Persist transactions and savings goals using browser `localStorage`
- Responsive user interface for different screen sizes

## Technologies Used

- **HTML5** – Page structure and content
- **CSS3** – Styling and responsive interface
- **JavaScript** – Application logic and transaction management
- **Chart.js** – Data visualization and spending analytics
- **LocalStorage** – Client-side data persistence

## Project Structure

```text
SmartSpend/
├── index.html
├── style.css
├── script.js
├── README.md
└── screenshots/
    ├── dashboard.png
    ├── transactions.png
    └── analytics.png
````

## Screenshots

### Dashboard

![SmartSpend Dashboard](screenshots/dashboard.png)

### Transactions

![SmartSpend Transactions](screenshots/transactions.png)

### Analytics

![SmartSpend Analytics](screenshots/analytics.png)

## How to Run

1. Clone or download this repository.
2. Open the project folder.
3. Open `index.html` in a modern web browser.
4. Add transactions and explore the dashboard, analytics, and savings goals.

No server or additional installation is required.

## Implementation Notes

* Expense categorization is implemented using predefined keyword rules.
* Charts are rendered using Chart.js.
* Transaction and savings goal data are stored locally in the browser using `localStorage`.
* The application runs entirely on the client side.

## Future Improvements

* User authentication and personalized accounts
* Database-backed storage
* Budget limits and spending alerts
* Export transactions to CSV
* More advanced expense categorization
* Cloud-based data synchronization

## Author

**Tasbiya Shafeen**

