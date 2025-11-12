import React, { useEffect, useState } from 'react'

const Home = () => {
    const [products,setProducts] = useState([])
    useEffect(()=>{
        fetch("https://dummyjson.com/products").then(res => res.json()).then(data => setProducts(data.products))
    })
    console.log(products)
  return (
    <div>
      <h2 className='lead'>Products</h2>
      <div className="row">
        {products.map((product) => (
          <div className="col-md-4 mb-4" key={product.id}>
            <div className="card">
              <img src={product.thumbnail} className="card-img-top" alt={product.title} />
              <div className="card-body">
                <h5 className="card-title">{product.title}</h5>
                <p className="card-text">{product.description.substring(0, 100)}...</p>
                <p className="card-text"><strong>Price: ${product.price}</strong></p>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}

export default Home
