import React from 'react'
import Image from 'next/image';

async function page({params}) {
  console.log("param", params);
  const res = await fetch('https://dummyjson.com/products');
  const {products} = await res.json();
  const product = products.find((p)=>p.id === Number(params.id));
  if(!product) {
    return <h1> Product not found.</h1>
  }
  return (
    <div className='flex items-center w-5xl mx-auto py-5'>
        <div className='mx-auto w-3xl text-center '>
          <Image src={product.thumbnail} width={700} height={450} alt={product.title}/>
        </div>
        <div className="product-details flex flex-col">
          <h1 className=' text-xl'>{product.title}</h1>
        <p>{product.description}</p>
        <span className='text-red-400'>$ {product.price}</span>
        <button className='bg-blue-600 text-white px-6 py-2 mt-6'>BUY NOW</button>
        </div>

    </div>
  )
}

export default page