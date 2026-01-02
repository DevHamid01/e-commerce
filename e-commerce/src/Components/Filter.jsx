import React from 'react'

const Filter = () => {
  return (
    <div className='filter'>
        <div>
            <h5>All products</h5>
            <h5>Men</h5>
            <h5>Women</h5>
        </div>
        <div>
            <h5>Sort by</h5>
            <select>
                <option value="latest">Latest</option>
                <option value="lowest">Lowest Price</option>
                <option value="highest">Highest Price</option>
            </select>
        </div>
    </div>
  )
}

export default Filter