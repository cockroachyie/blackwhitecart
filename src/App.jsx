import React, {useState,useEffect,createContext,useContext} from 'react'
import './App.css'

const products=[
  {id:1,title:'Wireless Headphones',price:59.99,rating:4.5,image:'https://picsum.photos/seed/headphones/400/300',desc:'Comfortable over-ear Bluetooth headphones.'},
  {id:2,title:'Smartphone',price:399.99,rating:4.7,image:'https://picsum.photos/seed/phone/400/300',desc:'Sleek phone with great battery life.'},
  {id:3,title:'Running Shoes',price:89.99,rating:4.2,image:'https://picsum.photos/seed/shoes/400/300',desc:'Lightweight shoes for daily runs.'},
  {id:4,title:'Coffee Maker',price:129.99,rating:4.0,image:'https://picsum.photos/seed/coffee/400/300',desc:'Brew rich coffee at home.'},
  {id:5,title:'Gaming Keyboard',price:79.99,rating:4.6,image:'https://picsum.photos/seed/keyboard/400/300',desc:'Mechanical keyboard with RGB.'},
  {id:6,title:'Backpack',price:49.99,rating:4.3,image:'https://picsum.photos/seed/backpack/400/300',desc:'Durable backpack with laptop sleeve.'}
]

const CartContext=createContext()
function useCart(){return useContext(CartContext)}

function Header({onToggleCart,cartCount,onSearch}){
  const[query,setQuery]=useState('')
  useEffect(()=>{onSearch(query)},[query])
  return(
    <header className="header">
      <div className="header-inner">
        <h1 className="logo">mini.amazon</h1>
        <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products" className="search" />
        <button onClick={onToggleCart} className="cart-btn">Cart ({cartCount})</button>
      </div>
    </header>
  )
}

function ProductCard({p,onAdd}){
  return(
    <div className="product-card">
      <img src={p.image} alt={p.title} className="product-img" />
      <div className="product-info">
        <h3>{p.title}</h3>
        <p>{p.desc}</p>
        <div className="product-bottom">
          <div>
            <span className="price">₹{p.price.toFixed(2)}</span>
            <span className="rating">⭐{p.rating}</span>
          </div>
          <button onClick={()=>onAdd(p)} className="add-btn">Add</button>
        </div>
      </div>
    </div>
  )
}

function CartDrawer({open,onClose}){
  const{cart,remove,clear,total}=useCart()
  return(
    <div className={`cart-overlay ${open? 'show':''}`}>
      <div className="cart-content">
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button onClick={onClose} className="close-btn">X</button>
        </div>
        <div className="cart-items">
          {cart.length===0 && <div className="empty">Cart is empty</div>}
          {cart.map(item=>(
            <div key={item.id} className="cart-item">
              <img src={item.image} className="cart-img" />
              <div className="cart-details">
                <div>{item.title}</div>
                <div>Qty: {item.qty}</div>
                <div>₹{(item.price*item.qty).toFixed(2)}</div>
              </div>
              <button onClick={()=>remove(item.id)} className="remove-btn">Remove</button>
            </div>
          ))}
        </div>
        <div className="cart-footer">
          <div className="subtotal">Subtotal: ₹{total.toFixed(2)}</div>
          <div className="cart-actions">
            <button onClick={()=>alert('Checkout demo')} className="buy-btn">Proceed to Buy</button>
            <button onClick={clear} className="clear-btn">Clear</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function App(){
  const[cart,setCart]=useState(()=>{try{return JSON.parse(localStorage.getItem('mini:cart'))||[]}catch(e){return[]}})
  const[isOpen,setIsOpen]=useState(false)
  const[query,setQuery]=useState('')

  useEffect(()=>{localStorage.setItem('mini:cart',JSON.stringify(cart))},[cart])

  function add(p){
    setCart(prev=>{
      const found=prev.find(x=>x.id===p.id)
      if(found)return prev.map(x=>x.id===p.id?{...x,qty:x.qty+1}:x)
      return [...prev,{...p,qty:1}]
    })
  }
  function remove(id){setCart(prev=>prev.filter(x=>x.id!==id))}
  function clear(){setCart([])}
  const total=cart.reduce((s,i)=>s+i.price*i.qty,0)
  const value={cart,add,remove,clear,total}
  const filtered=products.filter(p=>p.title.toLowerCase().includes(query.toLowerCase())||p.desc.toLowerCase().includes(query.toLowerCase()))

  return(
    <CartContext.Provider value={value}>
      <div className="app">
        <Header onToggleCart={()=>setIsOpen(v=>!v)} cartCount={cart.reduce((s,i)=>s+i.qty,0)} onSearch={q=>setQuery(q)} />
        <main className="product-grid">
          {filtered.map(p=>(<ProductCard key={p.id} p={p} onAdd={add} />))}
        </main>
        <CartDrawer open={isOpen} onClose={()=>setIsOpen(false)} />
        <footer className="footer">Demo Amazon clone — customize as needed</footer>
      </div>
    </CartContext.Provider>
  )
}
