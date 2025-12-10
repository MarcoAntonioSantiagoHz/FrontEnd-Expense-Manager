# Company Expenses & Payments Management System

A complete, fully functional web application built with **pure Vanilla JavaScript, HTML, and CSS** (no frameworks or libraries).

## 🚀 Features

### Core Functionality
- **Complete CRUD Operations** for all modules
- **User Authentication** with session management
- **LocalStorage Database** for persistent data
- **Client-side Routing** for seamless navigation
- **Responsive Design** works on desktop, tablet, and mobile
- **Professional UI** inspired by modern dashboards like Stripe

### Modules

#### 1. Dashboard
- Real-time statistics cards
- Total expenses, balance, pending/completed payments
- Recent expenses and payments activity
- Quick navigation to all modules

#### 2. Expenses Management
- Add, edit, delete expenses
- Categories: Office Supplies, Travel, Equipment, Software, Utilities, Marketing
- Status tracking: Pending, Approved, Rejected
- Searchable and sortable table
- Total expenses by category

#### 3. Payments Management
- Full payment lifecycle management
- Multiple payment methods: Bank Transfer, Credit Card, Debit Card, Cash, Check
- Link payments to bank accounts
- Status: Pending, Completed, Failed, Cancelled
- Reference number tracking

#### 4. Bank Accounts
- Manage multiple bank accounts
- Account types: Checking, Savings, Credit, Business
- Real-time balance tracking
- Multi-currency support (USD, EUR, GBP, JPY)
- Account status management

#### 5. Users Management
- User roles: Admin, Manager, Employee, Accountant
- Department assignment
- Email validation
- Password-protected accounts
- Active/Inactive status

### UI Components (All Custom-Built)
- **Modals** - For create/edit operations with overlay
- **Tables** - Sortable, with actions and empty states
- **Forms** - With validation and error handling
- **Toast Notifications** - Success, error, warning, info
- **Badges** - Status indicators with color coding
- **Cards** - Stats cards and content cards
- **Buttons** - Primary, secondary, success, danger variants
- **Layout** - Sidebar navigation, topbar, responsive grid

## 📁 Project Structure

```
payments-expenses-project/
├── index.html                 # Main HTML file
├── css/
│   └── main.css              # Complete CSS (design system + components)
├── js/
│   ├── app.js                # Application entry point
│   ├── components/
│   │   ├── Layout.js         # Main layout (sidebar, topbar)
│   │   ├── Modal.js          # Modal component
│   │   ├── Toast.js          # Toast notifications
│   │   ├── Table.js          # Data table component
│   │   └── Form.js           # Form component with validation
│   ├── models/
│   │   └── Storage.js        # LocalStorage models (CRUD operations)
│   ├── views/
│   │   ├── LoginView.js      # Login screen
│   │   ├── DashboardView.js  # Dashboard screen
│   │   ├── ExpensesView.js   # Expenses management
│   │   ├── PaymentsView.js   # Payments management
│   │   ├── AccountsView.js   # Bank accounts management
│   │   └── UsersView.js      # Users management
│   ├── router/
│   │   └── Router.js         # Client-side router
│   ├── services/
│   │   └── AuthService.js    # Authentication service
│   └── utils/
│       ├── helpers.js        # Utility functions
│       └── seedData.js       # Initial data seeder
└── README.md                 # This file
```

## 🏃‍♂️ How to Run

### Option 1: Direct File Opening
1. Simply open `index.html` in your web browser
2. That's it! No build tools, no npm install required

### Option 2: Local Server (Recommended)
For better ES6 module support, use a local server:

**Using Python:**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Using Node.js (http-server):**
```bash
npx http-server -p 8000
```

**Using PHP:**
```bash
php -S localhost:8000
```

Then navigate to: `http://localhost:8000`

## 🔐 Login Credentials

### Demo Account
- **Email:** `admin@example.com`
- **Password:** `admin123`

### Other Accounts
- **John (Manager)** - john@example.com / john123
- **Sarah (Accountant)** - sarah@example.com / sarah123
- **Mike (Employee)** - mike@example.com / mike123

## 💾 Data Persistence

All data is stored in **LocalStorage**:
- Expenses
- Payments
- Bank Accounts
- Users
- Authentication Session

**To reset data:** Clear browser LocalStorage or use browser DevTools:
```javascript
localStorage.clear();
location.reload();
```

## 🎨 Design System

### Color Palette
- **Primary:** #635BFF (Purple)
- **Success:** #10B981 (Green)
- **Warning:** #F59E0B (Orange)
- **Danger:** #EF4444 (Red)
- **Info:** #3B82F6 (Blue)

### Typography
- **Font Family:** System fonts (-apple-system, Segoe UI, Roboto)
- **Font Sizes:** 0.75rem to 1.875rem
- **Weights:** 400 (normal), 500 (medium), 600 (semibold), 700 (bold)

### Spacing System
- XS: 0.25rem
- SM: 0.5rem
- MD: 1rem
- LG: 1.5rem
- XL: 2rem
- 2XL: 3rem

## 📱 Responsive Breakpoints

- **Desktop:** > 1024px
- **Tablet:** 768px - 1024px
- **Mobile:** < 768px

## ⚡ Key Features Explained

### Routing
Client-side routing with hash-based navigation:
- `/dashboard` - Main dashboard
- `/expenses` - Expenses list and management
- `/payments` - Payments list and management
- `/accounts` - Bank accounts management
- `/users` - Users management

### Authentication
- Session-based authentication (24-hour expiry)
- Protected routes (redirects to login if not authenticated)
- Logout functionality
- Current user context throughout the app

### Validation
- Email format validation
- Required field validation
- Number validation (positive amounts)
- Custom validation rules per field
- Real-time error display

### CRUD Operations
All modules support:
- **Create:** Add new records via modals
- **Read:** View all records in tables
- **Update:** Edit existing records
- **Delete:** Remove records with confirmation

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, Flexbox, Grid, Animations
- **JavaScript ES6+** - Modules, Classes, Arrow Functions, Async/Await
- **LocalStorage API** - Client-side data persistence

## 🌟 Code Quality

- **Modular Architecture** - Separation of concerns
- **Reusable Components** - DRY principle
- **Clean Code** - Readable and maintainable
- **No External Dependencies** - Pure vanilla implementation
- **ES6 Modules** - Modern JavaScript imports/exports

## 📝 Browser Support

Works in all modern browsers that support:
- ES6 Modules
- LocalStorage
- CSS Custom Properties
- Flexbox & Grid

**Recommended browsers:**
- Chrome 61+
- Firefox 60+
- Safari 11+
- Edge 16+

## 🎯 Future Enhancements (Optional)

- Export data to CSV/Excel
- Dark mode theme
- Advanced filtering and search
- Charts and visualizations (Chart.js integration)
- Email notifications
- Print receipts/invoices
- Multi-language support
- Backend API integration

## 📄 License

This is a demo project for educational purposes.

## 👨‍💻 Author

Created with ❤️ using pure Vanilla JavaScript

---

**Note:** This application runs entirely in the browser. No server-side code or database is required. All data is stored locally in your browser's LocalStorage.
