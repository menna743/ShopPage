import axios from "axios";
import { use, useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function ProudectPage() {
  const param =useParams();
  let  id = param.productId;
  const [product, setProduct] = useState([]);

  useEffect(()=>{
    let url = `https://fakestoreapi.com/products/${id}`;
    axios.get(url)
    .then((res)=>{
      let theProduct = res.data;
      setProduct(theProduct);
    })
    .catch()

  } ,[])
  return (
    <div>
        <h1>Product Name :{product.title}</h1>
        <img src={product.image} alt={product.title} />
        <p>Price :{product.price}</p>
    </div>
  )
}
