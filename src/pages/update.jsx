import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

function Updateproducts() {
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [rating, setRating] = useState("");
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setTitle(data.title);
        setPrice(data.price);
        setRating(data.rating);
        setProduct(data);
      });
  }, [id]);

  const updateproducts = () => {
    if (!title || !price || !rating) {
      alert("!!");
      return;
    }

    fetch(`https://dummyjson.com/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: title,
        price: parseFloat(price),
        rating: parseFloat(rating),
      }),
    })
      .then(res => res.json())
      .then(data => {
        console.log(data);
        setProduct(data);
      })
      .catch(err => console.error("Error:", err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Update product</h2>
      <div style={{ marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
      </div>
      <div style={{ marginBottom: "10px" }}>
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={e => setPrice(e.target.value)}
        />
      </div>
      <div style={{ marginBottom: "10px" }}>
        <input
          type="number"
          step="0.1"
          placeholder="Rating"
          value={rating}
          onChange={e => setRating(e.target.value)}
        />
      </div>
      <button onClick={updateproducts}>Zasah baraa</button>

      {product && (
        <div style={{ marginTop: "20px" }}>
          <h3>Baraa:</h3>
          <pre>{JSON.stringify(product, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default Updateproducts;
