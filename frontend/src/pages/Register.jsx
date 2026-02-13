import api from "../services/api";
import { Link } from "react-router-dom";

export default function Register() {
  const handleSubmit = async e => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      await api.post("/auth/register", { name, email, password });
      alert("Registered successfully");
      window.location = "/login";
    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <div className="container mt-5 col-md-4">
      <h3 className="mb-3">Register</h3>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          className="form-control mb-2"
          placeholder="Name"
          required
        />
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

        <button className="btn btn-success w-100">Register</button>
      </form>

      <p className="mt-3">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}
