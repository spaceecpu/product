import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function GetAllProducts() {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 10;

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = products.slice(indexOfFirstProduct, indexOfLastProduct);

  const totalPages = Math.ceil(products.length / productsPerPage);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Products ({products.length})</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, minmax(220px, 5fr))",
          gap: "15px",
        }}
      >
        {currentProducts.map((p) => (
          <Link
            to={`/product/${p.id}`}
            key={p.id}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "10px",
                background: "#fff",
                textAlign: "center",
              }}
            >
              <img
                src={p.thumbnail}
                alt={p.title}
                style={{
                  width: "100%",
                  height: "150px",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />
              <h3 style={{ fontSize: "16px" }}>{p.title}</h3>
              <p>${p.price}</p>
              <p>Rating: {p.rating}</p>
            </div>
          </Link>
        ))}
      </div>

      <div style={{ marginTop: "20px", textAlign: "center" }}>
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index + 1}
            onClick={() => setCurrentPage(index + 1)}
            style={{
              margin: "0 5px",
              padding: "5px 10px",
              background: currentPage === index + 1 ? "#007bff" : "#fff",
              color: currentPage === index + 1 ? "#fff" : "#000",
              border: "1px solid #007bff",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

export default GetAllProducts;
