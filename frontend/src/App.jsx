
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://127.0.0.1:8000/api/equipment/";
const LOGIN_URL = "http://127.0.0.1:8000/api/token/";
const WS_URL = "ws://127.0.0.1:8000/ws/equipment/";

function App() {
  const [token, setToken] = useState(
    localStorage.getItem("accessToken")
  );

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [equipment, setEquipment] = useState([]);
  const [name, setName] = useState("");
  const [equipmentType, setEquipmentType] = useState("");
  const [status, setStatus] = useState("Available");
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [connected, setConnected] = useState(false);

  const getHeaders = () => ({
    Authorization: `Bearer ${token}`,
  });

  const fetchEquipment = async () => {
    try {
      const response = await axios.get(API_URL, {
        headers: getHeaders(),
      });

      setEquipment(response.data);
    } catch (error) {
      console.error("Error loading equipment:", error);

      if (error.response?.status === 401) {
        logout();
        return;
      }

      setMessage("Unable to load equipment. Check the backend server.");
    }
  };

  const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");

    setToken(null);
    setEquipment([]);
    setConnected(false);
    clearForm();

    setMessage("");
    setLoginError("");
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    setLoginError("");

    try {
      const response = await axios.post(LOGIN_URL, {
        username: username,
        password: password,
      });

      localStorage.setItem("accessToken", response.data.access);
      localStorage.setItem("refreshToken", response.data.refresh);

      setToken(response.data.access);
      setPassword("");
    } catch (error) {
      console.error("Login error:", error);
      setLoginError("Invalid username or password. Please try again.");
    }
  };

  useEffect(() => {
    if (!token) {
      return;
    }

    fetchEquipment();

    const socket = new WebSocket(
      `${WS_URL}?token=${encodeURIComponent(token)}`
    );

    socket.onopen = () => {
      setConnected(true);
    };

    socket.onmessage = () => {
      fetchEquipment();
    };

    socket.onclose = () => {
      setConnected(false);
    };

    socket.onerror = () => {
      setConnected(false);
    };

    return () => {
      socket.close();
    };
  }, [token]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const equipmentData = {
      name: name,
      equipment_type: equipmentType,
      status: status,
    };

    try {
      if (editingId) {
        await axios.put(
          API_URL + editingId + "/",
          equipmentData,
          { headers: getHeaders() }
        );

        setMessage("Equipment updated successfully!");
      } else {
        await axios.post(
          API_URL,
          equipmentData,
          { headers: getHeaders() }
        );

        setMessage("Equipment added successfully!");
      }

      clearForm();
      fetchEquipment();
    } catch (error) {
      console.error("Error saving equipment:", error);

      if (error.response?.status === 401) {
        logout();
        return;
      }

      setMessage("Unable to save equipment. Please try again.");
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setName(item.name);
    setEquipmentType(item.equipment_type);
    setStatus(item.status);
    setMessage("");
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this equipment?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await axios.delete(API_URL + id + "/", {
        headers: getHeaders(),
      });

      setMessage("Equipment deleted successfully!");
      fetchEquipment();
    } catch (error) {
      console.error("Error deleting equipment:", error);

      if (error.response?.status === 401) {
        logout();
        return;
      }

      setMessage("Unable to delete equipment.");
    }
  };

  const clearForm = () => {
    setName("");
    setEquipmentType("");
    setStatus("Available");
    setEditingId(null);
  };

  // Login screen
  if (!token) {
    return (
      <div className="app">
        <header className="header">
          <h1>Equipment Tracker</h1>
          <p>Manage and monitor your equipment</p>
        </header>

        <main className="container">
          <section className="form-section login-section">
            <h2>Login</h2>

            <form onSubmit={handleLogin}>
              <label>Username</label>
              <input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                required
              />

              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />

              <button type="submit">Login</button>
            </form>

            {loginError && (
              <p className="message">{loginError}</p>
            )}
          </section>
        </main>
      </div>
    );
  }

  // Equipment dashboard
  return (
    <div className="app">
      <header className="header">
        <h1>Equipment Tracker</h1>
        <p>Manage and monitor your equipment</p>

        <div className="connection">
          <span className={connected ? "online-dot" : "offline-dot"}></span>
          {connected ? "Live connection active" : "Connecting to server..."}
        </div>

        <button className="logout-button" onClick={logout}>
          Logout
        </button>
      </header>

      <main className="container">
        <section className="form-section">
          <h2>{editingId ? "Edit Equipment" : "Add New Equipment"}</h2>

          <form onSubmit={handleSubmit}>
            <label>Equipment Name</label>
            <input
              type="text"
              placeholder="Enter equipment name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />

            <label>Equipment Type</label>
            <input
              type="text"
              placeholder="Enter equipment type"
              value={equipmentType}
              onChange={(event) => setEquipmentType(event.target.value)}
              required
            />

            <label>Status</label>
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              <option value="Available">Available</option>
              <option value="In Use">In Use</option>
              <option value="Maintenance">Maintenance</option>
            </select>

            <div className="form-buttons">
              <button type="submit">
                {editingId ? "Update Equipment" : "Add Equipment"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="cancel-button"
                  onClick={clearForm}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          {message && <p className="message">{message}</p>}
        </section>

        <section className="equipment-section">
          <h2>Equipment List</h2>

          <p className="equipment-count">
            Total Equipment: {equipment.length}
          </p>

          {equipment.length === 0 ? (
            <p>No equipment found. Add your first equipment.</p>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {equipment.map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{item.name}</td>
                      <td>{item.equipment_type}</td>
                      <td>
                        <span className="status">{item.status}</span>
                      </td>
                      <td>
                        <button
                          className="edit-button"
                          onClick={() => handleEdit(item)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-button"
                          onClick={() => handleDelete(item.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
