import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div
      style={{
        height: "100vh",
        padding: "20px",
        backgroundColor: "#232323",
        color: "white",
      }}
    >
      <h1 style={{ fontSize: "48px", marginBottom: "20px" }}>Homepage</h1>
      <ul style={{ listStyle: "none", padding: "0" }}>
        <li style={{ marginBottom: "10px" }}>
          <Link
            to="/menu"
            style={{ color: "#87CEFA", textDecoration: "none" }}
          >
            Home
          </Link>
        </li>
        <li style={{ marginBottom: "10px" }}>
          <Link
            to="/navigation"
            style={{ color: "#87CEFA", textDecoration: "none" }}
          >
            Navigation
          </Link>
        </li>
        <li style={{ marginBottom: "10px" }}>
          <Link
            to="/search"
            style={{ color: "#87CEFA", textDecoration: "none" }}
          >
            Search
          </Link>
        </li>
        <li style={{ marginBottom: "10px" }}>
          <Link
            to="/about"
            style={{ color: "#87CEFA", textDecoration: "none" }}
          >
            About
          </Link>
        </li>
        <li style={{ marginBottom: "10px" }}>
          <Link
            to="/stores"
            style={{ color: "#87CEFA", textDecoration: "none" }}
          >
            Stores
          </Link>
        </li>
        <li style={{ marginBottom: "10px" }}>
          <Link to="/blog" style={{ color: "#87CEFA", textDecoration: "none" }}>
            Blog
          </Link>
        </li>
        <li style={{ marginBottom: "10px" }}>
          <Link
            to="/blogpost"
            style={{ color: "#87CEFA", textDecoration: "none" }}
          >
            BlogPost
          </Link>
        </li>
        <li style={{ marginBottom: "10px" }}>
          <Link
            to="/Listing"
            style={{ color: "#87CEFA", textDecoration: "none" }}
          >
            Listing
          </Link>
        </li>
        <li style={{ marginBottom: "10px" }}>
          <Link
            to="/productdetail"
            style={{ color: "#87CEFA", textDecoration: "none" }}
          >
            ProductDetail
          </Link>
        </li>
        <li style={{ marginBottom: "10px" }}>
          <Link to="/cart" style={{ color: "#87CEFA", textDecoration: "none" }}>
            Cart
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Home;
