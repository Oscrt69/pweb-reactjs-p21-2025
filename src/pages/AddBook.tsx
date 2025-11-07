import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

interface Genre {
  id: number;
  name: string;
}

const AddBook = () => {
  const navigate = useNavigate();
  const [genres, setGenres] = useState<Genre[]>([]);
  const [form, setForm] = useState({
    title: "",
    writer: "",
    publisher: "",
    price: "",
    stock: "",
    genre_id: "",
    description: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const token = localStorage.getItem("token");

  // Ambil daftar genre dari API saat halaman pertama kali dibuka
  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/genres", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setGenres(response.data);
      } catch (err) {
        console.error(err);
        setError("Gagal memuat daftar genre.");
      }
    };
    fetchGenres();
  }, [token]);

  // Tangani perubahan input form
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Tangani submit form untuk menambah buku baru
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!form.title || !form.writer || !form.publisher || !form.price || !form.stock || !form.genre_id) {
      setError("Semua kolom wajib diisi!");
      setLoading(false);
      return;
    }

    try {
      await axios.post(
        "http://localhost:3000/api/books",
        {
          title: form.title,
          writer: form.writer,
          publisher: form.publisher,
          price: parseFloat(form.price),
          stock: parseInt(form.stock),
          genre_id: parseInt(form.genre_id),
          description: form.description,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert("Buku berhasil ditambahkan!");
      navigate("/");
    } catch (err) {
      console.error(err);
      setError("Gagal menambahkan buku!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "40px", maxWidth: "600px", margin: "auto" }}>
      <h1 style={{ color: "#007bff", marginBottom: "20px" }}>Tambah Buku Baru</h1>

      {error && (
        <div style={{ backgroundColor: "#ffdddd", color: "red", padding: "10px", borderRadius: "5px", marginBottom: "15px" }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "15px" }}>
          <label>Judul Buku</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Masukkan judul buku"
            style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
            required
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Penulis</label>
          <input
            type="text"
            name="writer"
            value={form.writer}
            onChange={handleChange}
            placeholder="Masukkan nama penulis"
            style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
            required
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Penerbit</label>
          <input
            type="text"
            name="publisher"
            value={form.publisher}
            onChange={handleChange}
            placeholder="Masukkan nama penerbit"
            style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
            required
          />
        </div>

        <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
          <div style={{ flex: 1 }}>
            <label>Harga</label>
            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="Masukkan harga"
              style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
              required
            />
          </div>

          <div style={{ flex: 1 }}>
            <label>Stok</label>
            <input
              type="number"
              name="stock"
              value={form.stock}
              onChange={handleChange}
              placeholder="Masukkan stok"
              style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
              required
            />
          </div>
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Genre</label>
          <select
            name="genre_id"
            value={form.genre_id}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
            required
          >
            <option value="">Pilih Genre</option>
            {genres.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Deskripsi (Opsional)</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Masukkan deskripsi buku (opsional)"
            style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc", minHeight: "100px" }}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: loading ? "#aaa" : "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Menambahkan..." : "Tambah Buku"}
        </button>
      </form>
    </div>
  );
};

export default AddBook;
