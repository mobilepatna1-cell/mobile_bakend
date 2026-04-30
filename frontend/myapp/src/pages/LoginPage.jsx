import { useState } from "react";
import { Link } from "react-router-dom";
import { login, signup } from "../services/login";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { storeContext } from "../contextAPI/AuthContext";
import { toast } from "react-toastify";

export default function AuthPage() {
  const { login: contextLogin } = useContext(storeContext);
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    number: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrorMsg("");
    setLoading(true);

    const payload = {
      number: formData.number.trim(),
      password: formData.password.trim(),
    };

    if (!isLogin) {
      payload.name = formData.name.trim();
    }

    try {
      if (isLogin) {
        const res = await login(payload);
        console.log("Login Success:", res);
        if (res.success || res.status === 200) {
          contextLogin(res.data.user, res.data.accessToken);
          if (res?.data?.user?.role === "admin") {
            navigate("/admin");
          } else {
            navigate("/");
          }
        }
      } else {
        const res = await signup(payload);
        console.log("Signup Success:", res);
        if (res.success || res.status === 200) {
          contextLogin(res.data.user, res.data.accessToken);
          if (res.data.user.role === "admin") {
            navigate("/admin");
          } else {
            navigate("/");
          }
        }
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        background: "#f8fafc",
        minHeight: "80vh",
        fontFamily: "'DM Sans', system-ui, sans-serif",
      }}
      className="d-flex align-items-center justify-content-center px-3 py-5"
    >
      <div
        className="bg-white p-4 p-md-5 w-100"
        style={{
          maxWidth: 420,
          borderRadius: 16,
          border: "1px solid #e2e8f0",
        }}
      >
        <h1 style={{ fontSize: 22, fontWeight: 800 }}>
          {isLogin ? "Login" : "Sign Up"}
        </h1>

        <p style={{ fontSize: 14, color: "#64748b" }}>
          {isLogin
            ? "Welcome back! Please enter your details."
            : "Create a new account to get started."}
        </p>

        {/* ERROR MESSAGE */}
        {errorMsg && (
          <div className="alert alert-danger" style={{ fontSize: 13 }}>
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                name="name"
                className="form-control"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div className="mb-3">
            <label className="form-label">Phone Number</label>
            <input
              type="text"
              name="number"
              className="form-control"
              value={formData.number}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-dark w-100"
            disabled={loading}
          >
            {loading ? "Please wait..." : isLogin ? "Log In" : "Create Account"}
          </button>
        </form>

        <div className="text-center mt-3">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button
            onClick={() => setIsLogin(!isLogin)}
            style={{
              border: "none",
              background: "none",
              color: "#f97316",
              fontWeight: "bold",
            }}
          >
            {isLogin ? "Sign Up" : "Log In"}
          </button>
        </div>

        <p className="text-center mt-3">
          <Link to="/">← Back to home</Link>
        </p>
      </div>
    </div>
  );
}
