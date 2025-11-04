import React, {useEffect, useState} from 'react'
export default function ProductList(){
  const [products,setProducts] = useState([])

  async function load(){
    const r = await fetch('/api/products')
    const data = await r.json()
    setProducts(data)
  }

  useEffect(()=>{
    load()
    const h = ()=> load()
    window.addEventListener('product-updated', h)
    return ()=> window.removeEventListener('product-updated', h)
  },[])

  async function adjust(p, change){
    const reason = prompt('Reason for change') || ''
    await fetch(`/api/products/${p.id}/stock`, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({change,reason})})
    load()
  }

  return (
    <div>
      <h2>Products</h2>
      <table border='1' cellPadding='6'>
        <thead><tr><th>SKU</th><th>Name</th><th>Qty</th><th>Price</th><th>Actions</th></tr></thead>
        <tbody>
          {products.map(p=> (
            <tr key={p.id}>
              <td>{p.sku}</td>
              <td>{p.name}</td>
              <td>{p.quantity}</td>
              <td>{p.price}</td>
              <td>
                <button onClick={()=>adjust(p, +1)}>+1</button>
                <button onClick={()=>adjust(p, -1)}>-1</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
