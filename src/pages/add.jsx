import { useState } from "react";

function AddProducts() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [rating, setRating] = useState("");
  const [product, setProduct] = useState(null);

  const addProduct = () => {
    if (!title || !price || !rating) {
      alert("!!");
      return;
    }

    fetch("https://dummyjson.com/products/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: title,
        price: parseFloat(price),
        rating: parseFloat(rating),
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setProduct(data);
        setTitle("");
        setPrice("");
        setRating("");
      })
      .catch((err) => console.error("Error:", err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>New product</h2>
      <div style={{ marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <div style={{ marginBottom: "10px" }}>
        <input
          type="number"
          placeholder="price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
      </div>
      <div style={{ marginBottom: "10px" }}>
        <input
          type="number"
          step="0.1"
          placeholder="Rating"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        />
      </div>
      <button onClick={addProduct}>Shine baraa nemeh</button>

      {product && (
        <div style={{ marginTop: "20px" }}>
          <h3>Baraa:</h3>
          <pre>{JSON.stringify(product, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default AddProducts;
