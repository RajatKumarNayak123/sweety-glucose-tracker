
import { useState, useEffect } from "react";
import { Eye, EyeOff, Trash2, Pencil } from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts";
import "./App.css";
const TODAY_DATE = (() => {
  const today = new Date();
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
})();
function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [user, setUser] = useState(() => {
  const token = localStorage.getItem("token");
  const savedUser = localStorage.getItem("user");

  if (!token || !savedUser) {
    return null;
  }

  try {
    return JSON.parse(savedUser);
  } catch {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    return null;
  }
});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [readings, setReadings] = useState([]);
  const [summary, setSummary] = useState(null);
  const [dailyReport, setDailyReport] = useState(null);
  const [monthlyReport, setMonthlyReport] = useState(null);
  const [previousMonthReport, setPreviousMonthReport] = useState(null);
  const [readingDate, setReadingDate] = useState(TODAY_DATE);

  const [timeSlot, setTimeSlot] = useState("Morning"); 
  const [glucoseValue, setGlucoseValue] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [editingReadingId, setEditingReadingId] = useState(null);
const fetchDashboardData = async () => {
  const token = localStorage.getItem("token");
  const today = new Date();

const todayDate = `${today.getFullYear()}-${String(
  today.getMonth() + 1
).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  try {
    const [
  readingsResponse,
  summaryResponse,
  dailyResponse,
  monthlyResponse,
  previousMonthResponse,
] = await Promise.all([
  fetch("https://sweety-glucose-tracker-d0xu.onrender.com/api/glucose", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }),

  fetch("https://sweety-glucose-tracker-d0xu.onrender.com/api/reports/summary", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }),

  fetch(`https://sweety-glucose-tracker-d0xu.onrender.com/api/reports/daily?date=${todayDate}`, {
  headers: { Authorization: `Bearer ${token}` },
}),

  fetch(`https://sweety-glucose-tracker-d0xu.onrender.com/api/reports/month-to-date?date=${todayDate}`, {
  headers: { Authorization: `Bearer ${token}` },
}),

  fetch("https://sweety-glucose-tracker-d0xu.onrender.com/api/reports/previous-month", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }),
]);

  const responses = [
  ["Readings", readingsResponse],
  ["Summary", summaryResponse],
  ["Daily", dailyResponse],
  ["Monthly", monthlyResponse],
  ["Previous Month", previousMonthResponse],
];

responses.forEach(([name, response]) => {
  console.log(name, response.status);
  if (!response.ok) {
    console.error(name, response.status);
  }
});

if (responses.some(([, response]) => !response.ok)) {
  throw new Error("One or more dashboard APIs failed");
}

    const readingsData = await readingsResponse.json();
    const summaryData = await summaryResponse.json();
    const dailyData = await dailyResponse.json();
    const monthlyData = await monthlyResponse.json();
    const previousMonthData = await previousMonthResponse.json();
    setReadings(readingsData.readings || []);
    setSummary(summaryData.summary);
    setDailyReport(dailyData);
    console.log("Daily Report:", dailyData);
    console.log("Monthly Report:", monthlyData);
    console.log("Previous Month Report:", previousMonthData);
    setMonthlyReport(monthlyData);
    setPreviousMonthReport(previousMonthData);
  } catch (error) {
    console.error(error.message);
  }
};

useEffect(() => {
  if (!user) return;

  async function loadDashboard() {
    await fetchDashboardData();
  }

  loadDashboard();
}, [user]);

const handleDeleteReading = async (id) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this reading?"
  );

  if (!confirmed) return;

  const token = localStorage.getItem("token");

  try {
    const response = await fetch(
      `https://sweety-glucose-tracker-d0xu.onrender.com/api/glucose/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to delete reading");
    }

    fetchDashboardData();
    alert("Reading deleted successfully!");
  } catch (error) {
    alert(error.message);
  }
};

const handleEditClick = (reading) => {
  setEditingReadingId(reading.id);
  setReadingDate(reading.reading_date.slice(0, 10));
  setTimeSlot(reading.time_slot);
  setGlucoseValue(String(reading.glucose_value));
  setFormMessage("");
};

const handleUpdateReading = async (e) => {
  e.preventDefault();

  const token = localStorage.getItem("token");

  try {
    const response = await fetch(
      `https://sweety-glucose-tracker-d0xu.onrender.com/api/glucose/${editingReadingId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          reading_date: readingDate,
          time_slot: timeSlot,
          glucose_value: Number(glucoseValue),
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to update reading");
    }

    setFormMessage("Glucose reading updated successfully!");
    setEditingReadingId(null);
    setGlucoseValue("");
    await fetchDashboardData();
  } catch (error) {
    setFormMessage(error.message);
  }
};

const handleAddReading = async (e) => {
  e.preventDefault();

  const token = localStorage.getItem("token");

  try {
    const response = await fetch("https://sweety-glucose-tracker-d0xu.onrender.com/api/glucose", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        reading_date: readingDate,
        time_slot: timeSlot,
        glucose_value: Number(glucoseValue),
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to add reading");
    }

    setFormMessage("Glucose reading added successfully!");
    setGlucoseValue("");
    fetchDashboardData();
  } catch (error) {
    setFormMessage(error.message);
  }
};


const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const endpoint = isLogin ? "login" : "signup";

    const response = await fetch(
      `https://sweety-glucose-tracker-d0xu.onrender.com/api/auth/${endpoint}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(
          isLogin
            ? { email, password }
            : { name, email, password }
        ),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong");
    }

    if (isLogin) {
  localStorage.setItem("token", data.token);
  localStorage.setItem("user", JSON.stringify(data.user));
  setUser(data.user);
  alert(data.message);
} else {
  setIsLogin(true);
  setPassword("");

  alert("Registration successful! Please login.");
}
  } catch (error) {
    alert(error.message);
  }
};


   if (user) {
  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div className="dashboard-brand">
          <span>♥</span>
          <h1>GlucoCare</h1>
        </div>

        <div className="user-info">
          <span>Welcome, {user.name}</span>
          <button
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("user");
              setUser(null);
            }}
          >
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-content">
        <h2>Dashboard Overview</h2>
        <p>Track your blood glucose and stay informed about your health.</p>
        
   
<div className="summary-cards">
  <div className="summary-card">
    <span>Highest Glucose</span>
    <h3>{summary?.highest ?? "--"} <small>mg/dL</small></h3>
  </div>

  <div className="summary-card">
    <span>Lowest Glucose</span>
    <h3>{summary?.lowest ?? "--"} <small>mg/dL</small></h3>
  </div>

  <div className="summary-card">
    <span>Average Glucose</span>
    <h3>{summary?.average ?? "--"} <small>mg/dL</small></h3>
  </div>

  <div className="summary-card">
    <span>Total Readings</span>
    <h3>{summary?.total_readings ?? 0}</h3>
  </div>
</div>


<div className="chart-section">
  <h2>Glucose Trend</h2>
  <p>Track how your glucose levels change over time.</p>

  {readings.length > 0 ? (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart
        data={[...readings]
          .sort((a, b) =>
            new Date(a.reading_date) - new Date(b.reading_date)
          )
          .map((reading) => ({
            date: reading.reading_date,
            glucose: Number(reading.glucose_value),
          }))}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Line
          type="monotone"
          dataKey="glucose"
          stroke="#7651d5"
          strokeWidth={3}
          dot={{ r: 5 }}
          activeDot={{ r: 7 }}
        />
      </LineChart>
    </ResponsiveContainer>
  ) : (
    <p>No glucose data available yet.</p>
  )}
</div>


<div className="reports-section">
  {[
    { title: "Daily Report", report: dailyReport, icon: "📅" },
    { title: "Monthly Report", report: monthlyReport, icon: "📊" },
    { title: "Previous Month", report: previousMonthReport, icon: "📈" },
  ].map((item) => (
    <div className="report-card" key={item.title}>
      <div className="report-card-header">
        <h3>{item.icon} {item.title}</h3>
        <span className="report-count">
          {item.report?.count ?? 0}
        </span>
      </div>

      <p className="report-subtitle">Total glucose readings</p>

      <div className="report-readings">
        {item.report?.readings?.length > 0 ? (
          item.report.readings.map((reading) => (
            <div className="report-reading" key={reading.id}>
              <div>
                <strong>{reading.time_slot}</strong>
                <small>{reading.reading_date}</small>
              </div>
              <span>{reading.glucose_value} mg/dL</span>
            </div>
          ))
        ) : (
          <p className="empty-report">No readings available.</p>
        )}
      </div>
    </div>
  ))}
</div>


        <section className="reading-form-section">
  <h2>{editingReadingId ? "Edit Glucose Reading" : "Add Glucose Reading"}</h2>
  <p>Record your blood glucose level.</p>

    <form onSubmit={editingReadingId ? handleUpdateReading : handleAddReading} className="reading-form">
    <div className="form-group">
      <label>Reading Date</label>
      <input
        type="date"
        value={readingDate}
        max={TODAY_DATE}
        onChange={(e) => setReadingDate(e.target.value)}
        required
      />
    </div>

    <div className="form-group">
      <label>Time Slot</label>
      <select
        value={timeSlot}
        onChange={(e) => setTimeSlot(e.target.value)}
        required
      >
        <option>Morning</option>
        <option>After breakfast</option>
        <option>After lunch</option>
        <option>After dinner</option>
      </select>
    </div>

    <div className="form-group">
      <label>Glucose Level (mg/dL)</label>
      <input
        type="number"
        min="40"
        max="600"
        step="1"
        placeholder="Enter glucose level"
        value={glucoseValue}
        onChange={(e) => setGlucoseValue(e.target.value)}
        required
      />
    </div>

    <button type="submit" className="submit-btn">
      {editingReadingId ? "Save Changes" : "Save Reading"}
    </button>

    {formMessage && <p>{formMessage}</p>}
  </form>
</section>
<section className="reading-history-section">
  <h2>Recent Glucose Readings</h2>
  <p>View and manage your glucose records.</p>

  <div className="table-container">
    <table className="readings-table">
      <thead>
  <tr>
    <th>Date</th>
    <th>Time Slot</th>
    <th>Glucose Level</th>
    <th>Actions</th>
  </tr>
</thead>

      <tbody>
  {readings.length > 0 ? (
    readings.map((reading) => (
      <tr key={reading.id}>
        <td>{reading.reading_date}</td>
        <td>{reading.time_slot}</td>
        <td>{reading.glucose_value} mg/dL</td>
        <td>
  <button
    type="button"
    className="edit-btn"
    onClick={() => handleEditClick(reading)}
  >
    <Pencil size={16} />
    Edit
  </button>

  <button
    type="button"
    className="delete-btn"
    onClick={() => handleDeleteReading(reading.id)}
  >
    <Trash2 size={16} />
    Delete
  </button>
</td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan="4">No glucose readings found.</td>
    </tr>
  )}
</tbody>
    </table>
  </div>
</section>
      </main>
    </div>
  );
}

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="brand">
          <div className="brand-icon">♥</div>
          <h1>GlucoCare</h1>
          <p>Blood Glucose Tracker</p>
        </div>

        <div className="auth-card">
          <h2>{isLogin ? "Welcome Back!" : "Create Account"}</h2>
          <p className="subtitle">
            {isLogin
              ? "Sign in to track your glucose levels"
              : "Start managing your glucose readings"}
          </p>

          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            )}

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
  <label>Password</label>

  <div className="password-input-wrapper">
    <input
      type={showPassword ? "text" : "password"}
      placeholder="Enter your password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      required
    />

    <button
  type="button"
  className="password-toggle"
  onClick={() => setShowPassword(!showPassword)}
  aria-label={showPassword ? "Hide password" : "Show password"}
>
  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
</button>
  </div>
</div>

            <button type="submit" className="submit-btn">
              {isLogin ? "Sign In" : "Create Account"}
            </button>
          </form>

          <div className="switch-auth">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? "Sign Up" : "Sign In"}
            </button>
          </div>
        </div>

        <p className="footer-text">
          Your health, your numbers, your control.
        </p>
      </div>
    </div>
  );
}

export default App;
