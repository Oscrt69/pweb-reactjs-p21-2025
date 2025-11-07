import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const Navbar = () => {
  const navigate = useNavigate();
  const [userEmail, setUserEmail] = useState<string | null>(null);

  // Ambil email user dari localStorage setelah login
  useEffect(() => {
    const email = localStorage.getItem("email");
    setUserEmail(email);
  }, []);

  // Fungsi Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    navigate("/login");
  };

  return (
    <nav
      style={{
        backgroundColor: "#007bff",
        padding: "10px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        color: "white",
      }}
    >
      {/* Bagian kiri: Brand */}
      <div>
        <Link
          to="/"
          style={{
            color: "white",
            fontSize: "22px",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          MyLibrary
        </Link>
      </div>

      {/* Bagian tengah: Menu navigasi */}
      <div>
        <Link
          to="/"
          style={{ color: "white", textDecoration: "none", marginRight: "15px" }}
        >
          Books
        </Link>
        <Link
          to="/transactions"
          style={{ color: "white", textDecoration: "none", marginRight: "15px" }}
        >
          Transactions
        </Link>
        <Link
          to="/add-book"
          style={{ color: "white", textDecoration: "none" }}
        >
          Add Book
        </Link>
      </div>

      {/* Bagian kanan: Email & tombol logout */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        {userEmail && (
          <span
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.2)",
              padding: "6px 10px",
              borderRadius: "5px",
              fontSize: "14px",
            }}
          >
            {userEmail}
          </span>
        )}
        <button
          onClick={handleLogout}
          style={{
            backgroundColor: "#dc3545",
            border: "none",
            color: "white",
            padding: "6px 12px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
