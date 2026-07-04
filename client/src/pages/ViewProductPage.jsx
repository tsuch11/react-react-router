import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function ViewProductPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  const getProduct = async () => {
    const result = await axios(`http://localhost:4001/products/${productId}`);
    setProduct(result.data.data);
  };

  useEffect(() => {
    getProduct();
  }, [productId]);

  return (
    <div>
      <h1>View Product Page</h1>
      <div className="view-product-container">
        <h2>Name : {product?.name}</h2>
        <p>{product?.price} THB</p>
        <p>{product?.description}</p>
      </div>
      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewProductPage;
