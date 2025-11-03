import React, { useState } from "react";
import LoginPage from "./LoginPage";
import HomePage from "./HomePage";

/**
 * Simple client-side "routing":
 * - shows LoginPage by default
 * - after submit, flips to HomePage passing a mock user
 * Replace with react-router + real auth later.
 */
export default function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (payload) => {
    // In a real app, you'd verify credentials via API, store tokens, etc.
    setUser({ email: payload?.email || "teacher@example.com" });
  };

  const handleStartGame = () => {
    alert("Prototype: Start Game wizard would open here.");
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }
  return <HomePage user={user} onStartGame={handleStartGame} onLogout={handleLogout} />;
}
