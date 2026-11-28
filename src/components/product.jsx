import React from 'react'

export default function Product(props) {
  return (
    <div className='product-card'>
        <div className='product-image'>{props.image}</div>
        <h2 className='product-name'>{props.name}</h2>
        <p className='product-description'>{props.description}</p>
        <p className='product-price'>${props.price}</p>
        <button className='product-button'>Add to Cart</button>
    </div>
  )
}
