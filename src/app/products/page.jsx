import React from 'react'
import Link from 'next/link'
import Products from './Products'


export default async function Page() {
    const res = await fetch('https://dummyjson.com/products', {cache: "no-store"})
    const products = await res.json()
  return (
    <div>
       <Products products={products.products}/>
    </div>
  )
}
