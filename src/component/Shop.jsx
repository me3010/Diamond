import React from 'react'
import Proinfo from './Proinfo'
import { NavLink } from 'react-router-dom'
import { useState } from 'react'
import { useRef } from 'react'
import { useEffect } from 'react'
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

const Shop = (  {addToCart,orderaddes}) => {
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
    const [show, setshow] = useState(false);
    const timer = useRef(null);
      const handleCartClick = () => {
      setshow(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setshow(false),1000);
    };
  
    const sor=Proinfo.slice( 16,32)
  const[Catg,setCatg]=useState(" ")
 const filterpro = Proinfo.filter(e => {
   if (Catg.trim() === "") {
    return sor.includes(e); 
  }
   return e.catg === Catg;
});
  
useEffect(()=>{
  const observerOptions={
    root:null,
    rootMargin:"0px 0px -50px 0px ",
    threshold:.1

  }

  const observe = new IntersectionObserver((ens)=>{
    ens.forEach((e)=>{
if(e.isIntersecting)
   e.target.classList.add("is-visible")
  else
       e.target.classList.remove("is-visible")

    })
  },observerOptions)

   const ele=  document.querySelectorAll(".proanimated")
   ele.forEach((e)=> observe.observe(e))
   return   ()=> observe.disconnect()
},[filterpro])
  return (
    <div className='    pt-5   pb-4  '>
      <div className=' d-flex  justify-content-between      mx-auto pt-5  mt-5  ' style={{ width:"93%" }}>
<div className=' mt-4 fs-5 nm'>
  <NavLink  className="  text-decoration-none  text-black n  " to={"/"}>Home</NavLink>/<NavLink  className="  text-decoration-none  text-black n  "  to={"/shop"}> Shop</NavLink>
</div>
<select class="form-select w-auto text-center  text-light av text-capitalize   bg-dark  "  value= {Catg!==" " ?   Catg.catg:"sort"    } onChange={(e)=>setCatg(e.target.value)} aria-label="Default select example">
  <option  value=  {Catg  }
> sort </option>
  <option value="low price">low price</option>
  <option value="high price">high price</option>
 </select>

      </div>

      <div class="row row-cols-1  row-cols-md-2 row-cols-lg-4 g-4 mt-4  container m-auto xs  position-relative" >
        {filterpro.map((e )=>(
           <div class="col proanimated" key={e.id}
        >
    <div className="card position-relative   shadow-sm border-0">
                     <div className="    text-center   position-relative rounded-2">  
                        <img
                       className="rounded-2"
                         src={e.url}
                         alt={e.n}
                          style={{ height: "290px", width:"100%" }}
                       />
                      </div>
                     <div className="card-body">
                       <NavLink  to={ `/shop/${e.id}`} className="  text-capitalize  text-dark d-inline-block  position-relative z-3  text-center w-100 ff  text-decoration-none n mt-2   fs-3 "  >{e.n}</NavLink>
                          <h5 className="   d-inline-block w-100 text-end nm mt-2  ">{e.price}JD</h5>
                         
                      </div>

                      <div className='    w-100 h-100 xx   position-absolute  rounded-2         'style={{  backgroundColor:"#81858b29" }}>
  
                   <button className=" btn btn-lg px-5 fs-6 n5 border-0   text-light   btn-9 position-relative     w-auto       text-uppercase  d-inline-block   " 
                   style={{  left:"17%"  }} 
                        onClick={( ) => {
                          handleCartClick();
                          handle(e);
                        }}
                      > add  to cart</button >  
                       
                      </div>
                   </div>
  </div>
        ))
  
}
     </div>

  {show && (
        <div className="modal fade show d-block  " style={{   zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content  ">
              <div className="modal-body text-center ">
                <DotLottieReact
                  src="https://lottie.host/70019e8d-69a7-447e-8180-00bd2de2c4d1/n01B4CNZDE.lottie"
                  autoplay
                  loop
                  style={{ width: "150px", height: "150px", margin: "0 auto" }}
                />
                <h3 className="mt-3 fw-bold">Product added to cart!</h3>
              </div>
            </div>
          </div>
        </div>
      )}
      
  

      
    </div>
  )
}

export default React.memo( Shop) 