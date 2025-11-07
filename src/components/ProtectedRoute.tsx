// src/components/ProtectedRoute.tsx
import { Navigate } from "react-router-dom";
import { ReactNode } from "react";

// Definisikan tipe props dengan benar
interface ProtectedRouteProps {
  children: ReactNode;
}

// Komponen ProtectedRoute berfungsi untuk proteksi halaman
export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const token = localStorage.getItem("token");

  // Jika user sudah login (ada token), tampilkan halaman anaknya
  // Jika tidak, arahkan ke halaman login
  return token ? <>{children}</> : <Navigate to="/login" replace />;
}
