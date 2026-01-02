import React, { useState , useEffect } from 'react'

const Product = () => {
    const [count, setCount] = useState(1);
const [products, setProducts] = useState([])
useEffect(() => {
    fetch(`https://dummyjson.com/products/${count}`)
        .then(res => res.json())
        .then(data => setProducts(data));
}, [count]);
function handleNextClick() {
    setCount(prevCount => prevCount + 1);
  }
function handlePrevClick() {
    setCount(prevCount => prevCount - 1);
  }

  return (
    <section className='productData'>
      <div className='product-card' key={products.id || count}>
        <div className='products'>
          <img src={products?.images?.[0] || products?.thumbnail || ''} alt={products?.title || 'product'} />
          <div className='product-info'>
            <h2 className='product-title'>{products?.title}</h2>
            <h3 className='product-price'>${products?.price}</h3>
            <p className='product-desc'>{products?.description}</p>
            <p className='product-meta'>Brand: {products?.brand} • {products?.category}</p>
          </div>
        </div>
        <button className='next-btn' onClick={handleNextClick}>NEXT</button>
        <button className='next-btn' onClick={handlePrevClick}> PREVIOUS</button>
      </div>
    </section>
  )
}

export default Product