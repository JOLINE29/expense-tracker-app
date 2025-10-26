import React from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);

const ExpenseChart = ({ stats }) => {
  if (!stats || stats.length === 0) {
    return (
      <div className="chart-container">
        <h2>Expense Analytics</h2>
        <p>No data available for charts</p>
      </div>
    );
  }

  const pieData = {
    labels: stats.map(stat => stat._id),
    datasets: [
      {
        data: stats.map(stat => stat.total),
        backgroundColor: [
          '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0',
          '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF'
        ],
        borderWidth: 2,
      },
    ],
  };

  const barData = {
    labels: stats.map(stat => stat._id),
    datasets: [
      {
        label: 'Amount Spent ($)',
        data: stats.map(stat => stat.total),
        backgroundColor: 'rgba(102, 126, 234, 0.6)',
        borderColor: 'rgba(102, 126, 234, 1)',
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
      },
    },
  };

  return (
    <div className="chart-container">
      <h2>Expense Analytics</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
        <div>
          <h3>Category Distribution</h3>
          <Pie data={pieData} options={options} />
        </div>
        <div>
          <h3>Spending by Category</h3>
          <Bar data={barData} options={options} />
        </div>
      </div>
    </div>
  );
};

export default ExpenseChart;