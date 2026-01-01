"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <nav className="flex justify-between p-4 border-b">
      <Link href="/" className="font-bold">
        Furniture Store
      </Link>

      <div className="flex items-center gap-4">
        {user ? (
          <>
            <span>Hello, {user.name}</span>

            <Link href="/cart" className="underline">
              Cart
            </Link>

            <button onClick={logout} className="underline">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/login">Login</Link>
            <Link href="/signup">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
}
