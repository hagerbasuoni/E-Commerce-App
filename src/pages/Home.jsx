import React from "react";
import { Link } from "react-router-dom";
export default function Home() {
  const styles = {
    container: {
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      color: "#333",
      lineHeight: "1.6",
    },
    hero: {
      backgroundColor: "#f4f4f4",
      padding: "80px 20px",
      textAlign: "center",
      marginBottom: "40px",
      borderRadius: "12px",
      margin: "20px",
    },
    heroTitle: {
      fontSize: "2.5rem",
      color: "#2c3e50",
      marginBottom: "20px",
    },
    heroText: {
      fontSize: "1.2rem",
      color: "#555",
      marginBottom: "30px",
      maxWidth: "600px",
      margin: "0 auto 30px",
    },
    heroBtn: {
      backgroundColor: "#2ecc71",
      color: "#fff",
      padding: "12px 30px",
      textDecoration: "none",
      borderRadius: "25px",
      fontWeight: "bold",
      transition: "background 0.3s",
    },
    sectionTitle: {
      textAlign: "center",
      fontSize: "2rem",
      marginBottom: "30px",
      color: "#2c3e50",
    },
    features: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "20px",
      padding: "0 20px",
      marginBottom: "50px",
    },
    featureCard: {
      padding: "30px",
      textAlign: "center",
      backgroundColor: "#fff",
      border: "1px solid #eee",
      borderRadius: "8px",
      boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
    },
    icon: {
      fontSize: "3rem",
      marginBottom: "15px",
      display: "block",
    },
    categories: {
      display: "flex",
      justifyContent: "center",
      flexWrap: "wrap",
      gap: "15px",
      padding: "0 20px 60px",
    },
    catTag: {
      padding: "10px 25px",
      backgroundColor: "#34495e",
      color: "#fff",
      borderRadius: "20px",
      fontSize: "0.9rem",
      cursor: "pointer",
    },
  };
  return (
    <div style={styles.container}>
      <header style={styles.hero}>
        <h1 style={styles.heroTitle}>Welcome to Our Store</h1>
        <p style={styles.heroText}>
          Discover curated collections and premium products designed just for
          you. Quality meets elegance in every piece.
        </p>
        <Link to="/shop" style={styles.heroBtn}>
          Shop Now
        </Link>
      </header>
      <section>
        <h2 style={styles.sectionTitle}>Why Choose Us?</h2>
        <div style={styles.features}>
          <div style={styles.featureCard}>
            <span style={styles.icon}>🚀</span>
            <h3>Fast Delivery</h3>
            <p>Free shipping on all orders over $50.00.</p>
          </div>
          <div style={styles.featureCard}>
            <span style={styles.icon}>🛡️</span>
            <h3>Secure Payment</h3>
            <p>100% secure payment processing for your safety.</p>
          </div>
          <div style={styles.featureCard}>
            <span style={styles.icon}>💎</span>
            <h3>Premium Quality</h3>
            <p>Only the best materials for our valued customers.</p>
          </div>
        </div>
      </section>
      <section>
        <h2 style={styles.sectionTitle}>Browse Categories</h2>
        <div style={styles.categories}>
          <div style={styles.catTag}>Electronics</div>
          <div style={styles.catTag}>Jewelery</div>
          <div style={styles.catTag}>Men's Clothing</div>
          <div style={styles.catTag}>Women's Clothing</div>
        </div>
      </section>
    </div>
  );
}
