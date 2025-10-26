# 💰 Expense Tracker App

A full-stack expense tracking application built with React and Express.js that helps you track daily expenses, categorize them, and visualize spending patterns with interactive charts.

## Features

- ✅ Add, view, and delete expenses
- 📊 Interactive charts (Pie & Bar charts)
- 🏷️ Expense categorization
- 💰 Real-time total calculation
- 📱 Responsive design
- 🗄️ MongoDB data persistence

## Tech Stack

**Frontend:**
- React 18
- Chart.js & react-chartjs-2
- Axios for API calls
- CSS3 with Grid & Flexbox

**Backend:**
- Node.js & Express.js
- MongoDB with Mongoose
- CORS enabled
- RESTful API

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/JOLINE29/expense-tracker-app.git
   cd expense-tracker-app
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   npm run dev
   ```

3. **Setup Frontend** (in new terminal)
   ```bash
   cd frontend
   npm install
   npm start
   ```

4. **Open your browser**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## API Endpoints

- `GET /api/expenses` - Get all expenses
- `POST /api/expenses` - Add new expense
- `DELETE /api/expenses/:id` - Delete expense
- `GET /api/expenses/stats` - Get category statistics

## Project Structure

```
expense-tracker-app/
├── backend/
│   ├── server.js          # Express server
│   ├── package.json       # Backend dependencies
│   └── .env              # Environment variables
├── frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── App.js        # Main app component
│   │   └── index.js      # React entry point
│   ├── public/
│   └── package.json      # Frontend dependencies
└── README.md
```

## Environment Variables

Create `.env` file in backend directory:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/expense-tracker
```

## Screenshots

- Dashboard with expense form and list
- Interactive pie chart showing category distribution
- Bar chart displaying spending by category
- Responsive design for mobile devices

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).