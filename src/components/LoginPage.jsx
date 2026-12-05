import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router";

import { BASE, LOGIN } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

function LoginPage() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm();
  const { login, reason } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/books";

  async function signIn(credentials) {
    try {
      const res = await fetch(BASE + LOGIN, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });

      if (res.status === 401) {
        setError("root", {
          message: "Email or password is incorrect.",
        });
        return;
      }

      if (!res.ok) {
        setError("root", {
          message: `The server answered ${res.status}.`,
        });
        return;
      }

      const { token, user } = await res.json();
      login(token, user);
      navigate(from, { replace: true });
    } catch (err) {
      console.error(err);
      setError("root", {
        message: "Could not reach the server.",
      });
    }
  }

  return (
    <section className="book-page">
      <h2>Sign in</h2>

      {reason === "expired" && (
        <p className="form-error">
          Your session expired. Sign in again.
        </p>
      )}

      <form className="book-form" onSubmit={handleSubmit(signIn)}>
        {errors.root && (
          <p className="form-error">{errors.root.message}</p>
        )}

        <div className="field">
          <label className="field-label" htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            className={errors.email ? "input input-error" : "input"}
            {...register("email", {
              required: "Enter your email address",
            })}
          />
          {errors.email && (
            <p className="field-error">{errors.email.message}</p>
          )}
        </div>

        <div className="field">
          <label className="field-label" htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            className={errors.password ? "input input-error" : "input"}
            {...register("password", {
              required: "Enter your password",
            })}
          />
          {errors.password && (
            <p className="field-error">{errors.password.message}</p>
          )}
        </div>

        <button className="book-form-submit" disabled={isSubmitting}>
          {isSubmitting ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </section>
  );
}

export default LoginPage;