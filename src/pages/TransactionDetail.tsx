import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";

// Struktur data transaksi
interface Book {
  id: number;
  title: string;
  writer: string;
  price: number;
  quantity: number; // jumlah item buku yang dibeli
}

interface Transaction {
  id: number;
  amount: number;
  price: number;
  created_at: string;
  books: Book[];
}

const TransactionDetail = () => {
  const { id } = useParams<{ id: string }>(); // ambil parameter :id dari URL
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 🔹 Fetch detail transaksi berdasarkan ID
  useEffect(() => {
    const fetchTransactionDetail = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/api/transactions/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setTransaction(response.data);
      } catch (err) {
        console.error(err);
        setError("Gagal memuat detail transaksi.");
      } finally {
        setLoading(false);
      }
    };

    fetchTransactionDetail();
  }, [id, token]);

  if (loading) return <p style={{ textAlign: "center" }}>🔄 Memuat detail transaksi...</p>;
  if (error)
    return (
      <p style={{ textAlign: "center", color: "red", marginTop: "20px" }}>
        ⚠️ {error}
      </p>
    );
  if (!transaction)
    return <p style={{ textAlign: "center" }}>Transaksi tidak ditemukan.</p>;

  // Format tanggal menjadi lokal Indonesia
  const formattedDate = new Date(transaction.created_at).toLocaleString("id-ID");

  return (
    <div style={{ padding: "40px", maxWidth: "900px", margin: "auto" }}>
      <h1 style={{ color: "#007bff" }}>Detail Transaksi #{transaction.id}</h1>
      <p>
        <strong>Tanggal:</strong> {formattedDate}
      </p>
      <p>
        <strong>Jumlah Item:</strong> {transaction.amount}
      </p>
      <p>
        <strong>Total Harga:</strong> Rp {transaction.price.toLocaleString()}
      </p>

      <hr style={{ margin: "20px 0" }} />

      <h2 style={{ color: "#333" }}>📚 Buku yang Dibeli</h2>

      {transaction.books && transaction.books.length > 0 ? (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            background: "#f8f9fa",
            borderRadius: "8px",
            overflow: "hidden",
          }}
        >
          <thead style={{ background: "#007bff", color: "white" }}>
            <tr>
              <th style={{ padding: "10px", textAlign: "left" }}>Judul Buku</th>
              <th style={{ padding: "10px", textAlign: "left" }}>Penulis</th>
              <th style={{ padding: "10px", textAlign: "left" }}>Harga</th>
              <th style={{ padding: "10px", textAlign: "left" }}>Jumlah</th>
              <th style={{ padding: "10px", textAlign: "left" }}>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {transaction.books.map((book) => (
              <tr key={book.id}>
                <td style={{ padding: "10px" }}>{book.title}</td>
                <td style={{ padding: "10px" }}>{book.writer}</td>
                <td style={{ padding: "10px" }}>Rp {book.price.toLocaleString()}</td>
                <td style={{ padding: "10px" }}>{book.quantity}</td>
                <td style={{ padding: "10px" }}>
                  Rp {(book.price * book.quantity).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>Tidak ada buku dalam transaksi ini.</p>
      )}

      <div style={{ marginTop: "30px", display: "flex", gap: "10px" }}>
        <button
          onClick={() => navigate(-1)}
          style={{
            padding: "10px 20px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          ← Kembali
        </button>
        <Link
          to="/transactions"
          style={{
            padding: "10px 20px",
            backgroundColor: "#28a745",
            color: "white",
            borderRadius: "5px",
            textDecoration: "none",
          }}
        >
          Lihat Semua Transaksi
        </Link>
      </div>
    </div>
  );
};

export default TransactionDetail;
