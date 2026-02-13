import api from "../services/api";
import { Link } from "react-router-dom";

export default function Login() {
  const handleSubmit = async e => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      window.location = "/";
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="container mt-5 col-md-4">
      <h3 className="mb-3">Login</h3>

      <form onSubmit={handleSubmit}>
        <input
          name="email"
          className="form-control mb-2"
          placeholder="Email"
          required
        />
        <input
          name="password"
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          required
        />

        <button className="btn btn-primary w-100">Login</button>
      </form>

      <p className="mt-3">
        New user? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}
