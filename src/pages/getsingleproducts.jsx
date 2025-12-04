import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function getsingleproducts() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data))
      .catch(err => console.log(err));
  }, [id]);

  if (!product) return <h2>...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{product.title}</h1>
      <img 
        src={product.thumbnail} 
        alt={product.title}
        style={{ width: "300px", borderRadius: "10px" }}
      />
      <p>{product.description}</p>
      <p>Price: ${product.price}</p>
      <p>Rating: {product.rating}</p>
    </div>
  );
}
