import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

interface Transaction {
  id: number;
  amount: number;
  price: number;
  created_at: string;
}

const Transactions = () => {
  const token = localStorage.getItem("token");
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState<"id" | "amount" | "price">("id");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // 🔹 Ambil data transaksi dari API
  useEffect(() => {
    const fetchTransactions = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await axios.get(
          `http://localhost:3000/api/transactions?search=${search}&sort=${sortField}&order=${sortOrder}&page=${page}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setTransactions(response.data.data || []);
        setTotalPages(response.data.totalPages || 1);
      } catch (err) {
        console.error(err);
        setError("Gagal memuat data transaksi.");
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [search, sortField, sortOrder, page, token]);

  // 🔹 Ganti urutan sort (naik / turun)
  const toggleSortOrder = () => {
    setSortOrder(sortOrder === "asc" ? "desc" : "asc");
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ color: "#007bff", marginBottom: "20px" }}>Daftar Transaksi</h1>

      {/* 🔍 Input pencarian dan dropdown sort */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
          alignItems: "center",
        }}
      >
        <input
          type="text"
          placeholder="Cari transaksi berdasarkan ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            flex: 1,
          }}
        />

        {/* Dropdown Sort */}
        <select
          value={sortField}
          onChange={(e) => setSortField(e.target.value as "id" | "amount" | "price")}
          style={{
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            background: "white",
          }}
        >
          <option value="id">Urutkan Berdasarkan ID</option>
          <option value="amount">Urutkan Berdasarkan Jumlah</option>
          <option value="price">Urutkan Berdasarkan Harga</option>
        </select>

        {/* Tombol toggle urutan */}
        <button
          onClick={toggleSortOrder}
          style={{
            padding: "10px 20px",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          {sortOrder === "asc" ? "⬆️ Naik" : "⬇️ Turun"}
        </button>
      </div>

      {/* 🔄 Kondisi Loading */}
      {loading && <p>🔄 Memuat transaksi...</p>}

      {/* ⚠️ Kondisi Error */}
      {error && (
        <div
          style={{
            background: "#ffdddd",
            color: "red",
            padding: "10px",
            borderRadius: "5px",
          }}
        >
          {error}
        </div>
      )}

      {/* 🚫 Kondisi Kosong */}
      {!loading && !error && transactions.length === 0 && (
        <p>Tidak ada transaksi ditemukan.</p>
      )}

      {/* ✅ Tabel Transaksi */}
      {!loading && !error && transactions.length > 0 && (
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
              <th style={{ padding: "10px", textAlign: "left" }}>ID</th>
              <th style={{ padding: "10px", textAlign: "left" }}>Jumlah Item</th>
              <th style={{ padding: "10px", textAlign: "left" }}>Total Harga</th>
              <th style={{ padding: "10px", textAlign: "left" }}>Tanggal</th>
              <th style={{ padding: "10px", textAlign: "left" }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((trx) => (
              <tr key={trx.id}>
                <td style={{ padding: "10px" }}>#{trx.id}</td>
                <td style={{ padding: "10px" }}>{trx.amount}</td>
                <td style={{ padding: "10px" }}>Rp {trx.price.toLocaleString()}</td>
                <td style={{ padding: "10px" }}>
                  {new Date(trx.created_at).toLocaleDateString("id-ID")}
                </td>
                <td style={{ padding: "10px" }}>
                  <Link
                    to={`/transactions/${trx.id}`}
                    style={{
                      background: "#28a745",
                      color: "white",
                      padding: "6px 12px",
                      borderRadius: "5px",
                      textDecoration: "none",
                    }}
                  >
                    Detail
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* 🔢 Pagination */}
      <div
        style={{
          marginTop: "20px",
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          alignItems: "center",
        }}
      >
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          style={{
            padding: "8px 16px",
            borderRadius: "5px",
            border: "1px solid #007bff",
            background: page === 1 ? "#ccc" : "#007bff",
            color: "white",
            cursor: page === 1 ? "not-allowed" : "pointer",
          }}
        >
          ← Sebelumnya
        </button>

        <span>
          Halaman {page} dari {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
          style={{
            padding: "8px 16px",
            borderRadius: "5px",
            border: "1px solid #007bff",
            background: page === totalPages ? "#ccc" : "#007bff",
            color: "white",
            cursor: page === totalPages ? "not-allowed" : "pointer",
          }}
        >
          Selanjutnya →
        </button>
      </div>
    </div>
  );
};

export default Transactions;
