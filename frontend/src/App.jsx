import { useState } from "react";
import axios from "axios";

function App() {
  const [backendMessage, setBackendMessage] = useState("");
  const [formData, setFormData] = useState({ name: "", description: "" });
  const [response, setResponse] = useState("");

  // Fetch GET message
  const getMessage = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:9000/");
      setBackendMessage(res.data.message);
    } catch (err) {
      setBackendMessage("❌ Cannot connect to backend");
    }
  };

  // Send POST data
  const sendData = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:9000/send/", formData);
      setResponse(res.data.message + " (Name: " + res.data.name + ")");
    } catch (err) {
      setResponse("❌ Failed to send data");
    }
  };

  return (
    <div
      style={{
        textAlign: "center",
        fontFamily: "Arial",
        background: "#f5f6fa",
        minHeight: "100vh",
        padding: "60px",
      }}
    >
      <h1 style={{ color: "#273c75" }}>🚀 FastAPI + React (Vite) Project</h1>

      <button
        onClick={getMessage}
        style={{
          padding: "10px 20px",
          marginTop: "20px",
          border: "none",
          backgroundColor: "#0097e6",
          color: "white",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Get Message from FastAPI
      </button>

      <p style={{ marginTop: "20px", fontSize: "18px" }}>{backendMessage}</p>

      <hr style={{ margin: "40px 0" }} />

      <h2>Send Data to FastAPI (POST)</h2>
      <form
        onSubmit={sendData}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
          maxWidth: "300px",
          margin: "auto",
        }}
      >
        <input
          type="text"
          placeholder="Enter name"
          value={formData.name}
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
          style={{ padding: "8px", width: "100%" }}
        />
        <input
          type="text"
          placeholder="Enter description"
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
          style={{ padding: "8px", width: "100%" }}
        />
        <button
          type="submit"
          style={{
            padding: "10px 20px",
            border: "none",
            backgroundColor: "#44bd32",
            color: "white",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Send to FastAPI
        </button>
      </form>

      <p style={{ marginTop: "20px", color: "#2f3640" }}>{response}</p>

      <footer
        style={{
          position: "fixed",
          bottom: "10px",
          width: "100%",
          color: "#718093",
          fontSize: "14px",
        }}
      >
        Built by Mohamed 💻 | FastAPI + React (Vite)
      </footer>
    </div>
  );
}

export default App;
