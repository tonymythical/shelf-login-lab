import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";

import { useBooks } from "../context/BooksContext.jsx";
import { useAuthFetch } from "../hooks/useAuthFetch.js";
import { STATUSES, LABELS } from "./StatusTag.jsx";

function AddBook() {
  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({ shouldUnregister: true });
  const { dispatch } = useBooks();
  const authFetch = useAuthFetch();
  const navigate = useNavigate();

  const status = watch("status");

  async function saveBook(data) {
    try {
      const res = await authFetch("/api/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json();
        setError("root", { message: body.error });
        return;
      }

      const book = await res.json();
      dispatch({ type: "book_added", book });
      navigate(`/books/${book.id}`);
    } catch (err) {
      console.error(err);
      setError("root", { message: "Could not reach the server." });
    }
  }

  return (
    <section className="book-page">
      <h2>Add a book</h2>

      <form className="book-form" onSubmit={handleSubmit(saveBook)}>
        {errors.root && (
          <p className="form-error">{errors.root.message}</p>
        )}

        <div className="field">
          <label className="field-label" htmlFor="title">Title</label>
          <input
            id="title"
            className={errors.title ? "input input-error" : "input"}
            {...register("title", {
              required: "Enter the book's title",
              validate: (value) =>
                value.trim() !== "" || "Enter a title, not only spaces",
            })}
          />
          {errors.title && (
            <p className="field-error">{errors.title.message}</p>
          )}
        </div>

        <div className="field">
          <label className="field-label" htmlFor="author">Author</label>
          <input
            id="author"
            className={errors.author ? "input input-error" : "input"}
            {...register("author", { required: "Enter who wrote it" })}
          />
          {errors.author && (
            <p className="field-error">{errors.author.message}</p>
          )}
        </div>

        <div className="field">
          <label className="field-label" htmlFor="status">Status</label>
          <select id="status" className="input" {...register("status")}>
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {LABELS[status]}
              </option>
            ))}
          </select>
        </div>

        {status !== "want" && (
          <div className="field">
            <label className="field-label" htmlFor="rating">Rating</label>
            <input
              id="rating"
              className={errors.rating ? "input input-error" : "input"}
              type="number"
              {...register("rating", {
                required: "Give it a rating from 1 to 5",
                min: { value: 1, message: "Enter a rating from 1 to 5" },
                max: { value: 5, message: "Enter a rating from 1 to 5" },
                valueAsNumber: true,
              })}
            />
            {errors.rating && (
              <p className="field-error">{errors.rating.message}</p>
            )}
          </div>
        )}

        <div className="field">
          <label className="field-label" htmlFor="notes">Notes</label>
          <textarea
            id="notes"
            className="input"
            rows="4"
            {...register("notes")}
          />
        </div>

        <button className="book-form-submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Add book"}
        </button>
      </form>
    </section>
  );
}

export default AddBook;