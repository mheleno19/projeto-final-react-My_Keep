import React from "react";

function Header({ contagem }) {
  return (
    <header style={styles.header}>
      <h1>📒 My Keep</h1>
      <span style={styles.badge}>{contagem} notas</span>
    </header>
  );
}

// Estilos inline simples para este componente
const styles = {
  header: {
    backgroundColor: "#fbbc04", // Amarelo "Keep"
    padding: "15px 30px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    color: "#202124",
  },
  badge: {
    backgroundColor: "#fff",
    padding: "5px 10px",
    borderRadius: "15px",
    fontSize: "0.9rem",
    fontWeight: "bold",
  },
};

export default Header;
