import React from 'react'
import { NavLink } from 'react-router-dom'
import Proinfo from './Proinfo';
import { useParams } from 'react-router-dom';
import { useState,useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

 const Shoproinfo = (  {addToCart,orderaddes}) => {
  const x=useNavigate()

  const [product,setProduct]=useState(null)
  const {id}= useParams()
  useEffect(()=>{
    const found= Proinfo.find((e)=>e.id=== Number(id))
    if(found)
      setProduct(found)
    else
      x("*")
x
    
  },[id,x])
  const handle = (product) => {
  addToCart({
    id: product.id,
    url: product.url,
    price: product.price,
    des: product.desc,
    qty: 1,
    name:product.n,
    catg:product.catg
  });
  orderaddes({
    id: product.id,
    url: product.url,
    price: product.price,
    des: product.desc,
    qty: 1,
    name:product.n,
    catg:product.catg
  });
};
  return (
       <div className='    py-5 mb-3    '>
      <div className=' d-flex   flex-column      mx-auto pt-5  mt-5   ' style={{ width:"71%" }}>
 
{product ?( 
  <div className=' mt-5 mb-2 fs-6 py-2 nm'>
  <NavLink  className="  text-decoration-none  text-black n13   " to={"/"}>Home</NavLink>/<NavLink  className=" n13 text-decoration-none  text-black n  "  to={"/shop"}> Shop</NavLink>/ 
  <span>{product.n }</span>
   <div  className="card my-3  shadow-sm " >
  <div  className="row g-0">
    <div  className="col-md-5"  style={{ perspective:"2000px" }}>
      <img src={product.url}    width={"100%"} height={460} className=" go  rounded-start"  style={{  transformStyle: "preserve-3d ", }} alt="..."/>
    </div>
    <div  className="col-md-7">
      <div  className="card-body py-5">
        <h2  className="card-title">{product.n }</h2>
        <p  className="card-text my-5 nm">{product.price } JD</p>
        <p  className="card-text">{product.desc }</p>
         <button className=" btn btn-xl px-5 fs-6 n5 border-0 text-light  mt-4 py-3  btn-9 position-relative           d-inline-block   " 
                         onClick={(  ) => {
                           handle(product);
                        }}
                      > Add To Cart</button >  
      </div>
    </div>
  </div>
</div></div>

 )  :(<p>no found</p>) }
 
</div>
</div>

  )
}

export default React.memo(Shoproinfo)  