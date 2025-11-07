import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";

export default function BooksList() {
  const [books, setBooks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosClient.get("/books")
      .then((res) => setBooks(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  if (books.length === 0) return <p>Tidak ada buku.</p>;

  return (
    <div>
      <h2>Daftar Buku</h2>
      <ul>
        {books.map((b) => (
          <li key={b.id}>{b.title} - {b.writer} - Rp{b.price}</li>
        ))}
      </ul>
    </div>
  );
}
