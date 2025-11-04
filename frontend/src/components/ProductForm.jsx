import React, {useState} from 'react'
export default function ProductForm(){
  const [sku,setSku]=useState('')
  const [name,setName]=useState('')
  const [price,setPrice]=useState(0)

  async function create(e){
    e.preventDefault()
    const r = await fetch('/api/products', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({sku,name,price})})
    if(r.ok){ setSku(''); setName(''); setPrice(0); window.dispatchEvent(new Event('product-updated')) }
  }

  return (
    <form onSubmit={create} style={{marginBottom:20}}>
      <div><input placeholder='SKU' value={sku} onChange={e=>setSku(e.target.value)} required/></div>
      <div><input placeholder='Name' value={name} onChange={e=>setName(e.target.value)} required/></div>
      <div><input placeholder='Price' type='number' value={price} onChange={e=>setPrice(e.target.value)} /></div>
      <button type='submit'>Add Product</button>
    </form>
  )
}
