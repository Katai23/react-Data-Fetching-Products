import "./App.css";
import { useEffect, useState} from "react";
import axios from "axios" ;
 
function App() {
  const [products,setProducts] = useState ([]);
  const loadProducts = () => {
    axios.get("http://localhost:4001/products").then((res) => {
      setProducts(res.data.data);

    });
  };
  useEffect(() => {
    loadProducts();
  }, []);
  const deleteProduct = (id) => {
    axios
      .delete(`http://localhost:4001/products/${id}`)
      .then(() => {
        setProducts((prev) => prev.filter((item) => item.id !== id));

      })
      .catch((err) => console.error(err));
  };
  return (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
      </div>
      <div className="product-list">
        {products.map((item)=> (
        <div className="product" key={item.id}>
          <div className="product-preview">
            <img
              src="https://via.placeholder.com/350/350"
              alt="some product"
              width="350"
              height="350"
            />
          </div>
          <div className="product-detail">
            <h1>Product name: {item.name}</h1>
            <h2>Product price:{item.price} Baht</h2>
            <p>Product description:{ item.description}</p>
          </div>

          <button className="delete-button"
          onClick={() => deleteProduct(item.id)}
          >x
          </button>
        </div>
        ))}   
      </div>
    </div>
  );
}

export default App;
