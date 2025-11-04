import React from 'react'
import ProductList from './components/ProductList'
import ProductForm from './components/ProductForm'
export default function App(){
  return (
    <div style={{padding:20,fontFamily:'Arial'}}>
      <h1>Inventory Management</h1>
      <ProductForm />
      <hr />
      <ProductList />
    </div>
  )
}


// import React, { useState, useEffect } from 'react';
// import './style.css';

// export default function App() {
//   const [products, setProducts] = useState([]);
//   const [form, setForm] = useState({ sku: '', name: '', price: 0 });

//   useEffect(() => {
//     fetch('/api/products')
//       .then(res => res.json())
//       .then(data => setProducts(data));
//   }, []);

//   const handleAdd = async () => {
//     if (!form.sku || !form.name) return alert('Please fill all fields!');
//     await fetch('/api/add', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(form)
//     });
//     setForm({ sku: '', name: '', price: 0 });
//     const data = await (await fetch('/api/products')).json();
//     setProducts(data);
//   };

//   const handleUpdate = async (sku, delta) => {
//     await fetch(`/api/update/${sku}`, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ delta })
//     });
//     const data = await (await fetch('/api/products')).json();
//     setProducts(data);
//   };

//   return (
//     <div className="container">
//       <h1>📦 Inventory Management</h1>

//       <div className="form-card">
//         <input
//           placeholder="SKU"
//           value={form.sku}
//           onChange={e => setForm({ ...form, sku: e.target.value })}
//         />
//         <input
//           placeholder="Product Name"
//           value={form.name}
//           onChange={e => setForm({ ...form, name: e.target.value })}
//         />
//         <input
//           type="number"
//           placeholder="Price"
//           value={form.price}
//           onChange={e => setForm({ ...form, price: parseFloat(e.target.value) })}
//         />
//         <button onClick={handleAdd}>➕ Add Product</button>
//       </div>

//       <h2>📋 Product List</h2>
//       <table>
//         <thead>
//           <tr>
//             <th>SKU</th>
//             <th>Name</th>
//             <th>Qty</th>
//             <th>Price</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {products.length === 0 ? (
//             <tr><td colSpan="5">No products found</td></tr>
//           ) : (
//             products.map(p => (
//               <tr key={p.sku}>
//                 <td>{p.sku}</td>
//                 <td>{p.name}</td>
//                 <td>{p.qty}</td>
//                 <td>₹{p.price}</td>
//                 <td>
//                   <button className="plus" onClick={() => handleUpdate(p.sku, +1)}>+1</button>
//                   <button className="minus" onClick={() => handleUpdate(p.sku, -1)}>-1</button>
//                 </td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }
