import { useEffect, useState } from "react";
import { createRoot } from 'react-dom/client';

function DotnetApp1() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
//  const my_port="8080"; //for DOCKER
  const my_port="5000"; //for DOCKER-compose.yml
//  const my_port="5070"; //for Development -non docker

  useEffect(() => {
    fetch("http://localhost:"+my_port+"/api/Products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const addProduct = () => {
    fetch("http://localhost:"+my_port+"/api/Products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, price })
    })
    .then(res => res.json())
    .then(newProduct => {
      setProducts([...products, newProduct]);
    });
  };

  return (
    <div>
      <h2>Products</h2>

      <input
        placeholder="Name"
        onChange={e => setName(e.target.value)}
      />
      <input
        placeholder="Price"
        onChange={e => setPrice(e.target.value)}
      />
      <button onClick={addProduct}>Add</button>

      <ul>
        {products.map(p => (
          <li key={p.id}>
            {p.name} - ${p.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <DotnetApp1 />
);
