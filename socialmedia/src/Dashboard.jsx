import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

// Dummy analytics data
const data = [
  { month: "Jan", followers: 400, likes: 240, comments: 80 },
  { month: "Feb", followers: 600, likes: 350, comments: 120 },
  { month: "Mar", followers: 900, likes: 500, comments: 200 },
  { month: "Apr", followers: 1200, likes: 800, comments: 300 },
  { month: "May", followers: 1500, likes: 1000, comments: 400 },
];

const Dashboard = () => {
  return (
    <div style={{ minHeight: "100vh", background: "#f9fafb", padding: "20px" }}>
      <h1 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "20px" }}>
        Social Media Analytics
      </h1>

      {/* Stats Section */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <h2>Followers</h2>
          <p style={{ fontSize: "22px", fontWeight: "bold" }}>12,450</p>
        </div>
        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <h2>Likes</h2>
          <p style={{ fontSize: "22px", fontWeight: "bold" }}>8,320</p>
        </div>
        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <h2>Comments</h2>
          <p style={{ fontSize: "22px", fontWeight: "bold" }}>1,540</p>
        </div>
        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <h2>Shares</h2>
          <p style={{ fontSize: "22px", fontWeight: "bold" }}>920</p>
        </div>
      </div>

      {/* Chart Section */}
      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>Engagement Over Time</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="followers" stroke="#3b82f6" strokeWidth={2} />
            <Line type="monotone" dataKey="likes" stroke="#10b981" strokeWidth={2} />
            <Line type="monotone" dataKey="comments" stroke="#a855f7" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Dashboard;
