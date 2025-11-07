import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";

interface Book {
  id: number;
  title: string;
  writer: string;
  publisher: string;
  price: number;
  stock: number;
  genre: string;
  isbn?: string;
  description?: string;
  publication_year?: number;
  condition?: string;
}

const BookDetail = () => {
  const { id } = useParams<{ id: string }>(); // ambil parameter id dari URL
  const navigate = useNavigate();
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ambil token dari localStorage
  const token = localStorage.getItem("token");

  // fetch detail buku dari API
  useEffect(() => {
    const fetchBookDetail = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/api/books/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setBook(response.data);
      } catch (err: any) {
        setError("Gagal memuat detail buku. Pastikan Anda sudah login.");
      } finally {
        setLoading(false);
      }
    };
    fetchBookDetail();
  }, [id, token]);

  const handleDelete = async () => {
    const confirmDelete = window.confirm("Apakah Anda yakin ingin menghapus buku ini?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:3000/api/books/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      alert("Buku berhasil dihapus!");
      navigate("/");
    } catch (err) {
      alert("Gagal menghapus buku!");
    }
  };

  if (loading) return <p style={{ textAlign: "center" }}>Memuat data...</p>;
  if (error) return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;
  if (!book) return <p style={{ textAlign: "center" }}>Buku tidak ditemukan.</p>;

  return (
    <div style={{ padding: "40px", maxWidth: "800px", margin: "auto" }}>
      <h1 style={{ color: "#007bff", marginBottom: "10px" }}>{book.title}</h1>
      <h4 style={{ color: "#555" }}>by {book.writer}</h4>
      <hr />

      <p>
        <strong>Penerbit:</strong> {book.publisher}
      </p>
      <p>
        <strong>Harga:</strong> Rp {book.price.toLocaleString()}
      </p>
      <p>
        <strong>Stok:</strong> {book.stock}
      </p>
      <p>
        <strong>Genre:</strong> {book.genre}
      </p>
      {book.isbn && (
        <p>
          <strong>ISBN:</strong> {book.isbn}
        </p>
      )}
      {book.publication_year && (
        <p>
          <strong>Tahun Terbit:</strong> {book.publication_year}
        </p>
      )}
      {book.condition && (
        <p>
          <strong>Kondisi:</strong> {book.condition}
        </p>
      )}
      {book.description && (
        <div>
          <strong>Deskripsi:</strong>
          <p>{book.description}</p>
        </div>
      )}

      <div style={{ marginTop: "30px", display: "flex", gap: "10px" }}>
        <Link
          to="/"
          style={{
            padding: "10px 20px",
            backgroundColor: "#007bff",
            color: "white",
            borderRadius: "5px",
            textDecoration: "none",
          }}
        >
          ← Kembali ke Daftar Buku
        </Link>
        <button
          onClick={handleDelete}
          style={{
            padding: "10px 20px",
            backgroundColor: "red",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Hapus Buku
        </button>
      </div>
    </div>
  );
};

export default BookDetail;
