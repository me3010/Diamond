 import { useState } from 'react'
 import { useEffect } from 'react'
import './App.css'
import { BrowserRouter as Router,  Routes,   Route   } from 'react-router-dom'
import Home from './component/Home'
import OurTeam from './component/OurTeam'
import Shop from './component/Shop'
import Acc from './component/Acc'
import Login from './component/Login'
import Header from './component/Header'
import Shoproinfo from './component/Shoproinfo'
import Footer from './component/Footer'
  import Moveup from './component/Moveup'
  import Loader from './component/Loader'
  import Check from './component/Check'
import Nopage from './component/Nopage'

  function App() {
    const [loading, setLoading] = useState(true);
           const[isorder, setisorder] = useState(false)
    
 useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);
 const [cart, setCart] = useState(() => {
  const save = localStorage.getItem("cart");
  
   if (save && save !== "undefined") {
    try {
      return JSON.parse(save);
    } catch (error) {
      console.error( "error", error);
      return [];  
    }
  }
  
  return [];  
});

// const [cart, setCart] = useState(() => {
//   const save = localStorage.getItem("cart");
  
//    return save? JSON.parse(save):[]
// });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const [order, setorder] = useState(() => {
     return  JSON.parse(localStorage.getItem("order"))||[];
  });

  useEffect(() => {
    localStorage.setItem("order", JSON.stringify(order));
  }, [order]);

 const addToCart = (product) => {
  setCart((prev) => {
    const exists = prev.find((item) => item.id === product.id);

    if (exists) {
       return prev.map((item) =>
        item.id === product.id
          ? { ...item, qty: item.qty + (product.qty || 1) }  
          : item
      );
    }


    return [...prev, { ...product, qty: product.qty || 1 }];  
  });
  


 };
 const orderaddes = (product) => {
  setorder((prev) => {
    const exists = prev.find((item) => item.id === product.id);

    if (exists) {
       return prev.map((item) =>
        item.id === product.id
          ? { ...item, qty: item.qty + (product.qty || 1) }  
          : item
      );
    }


    return [...prev, { ...product, qty: product.qty || 1 }];  
  });
  

  
 };
 const allq=cart.reduce((acc,cur)=> acc+cur.qty,0)

    if (loading) {
    return <Loader />;
  }

  return (
    <>
    <Router>
<Header carlen={allq} setCart={setCart}  cart={cart}      />
       <Routes>
<Route path='/'  element={<Home addToCart={addToCart}  orderaddes={orderaddes}/>  }   />
<Route path='/team'  element={<OurTeam/>  } />
<Route path='/shop'  element={<Shop  addToCart={addToCart}  orderaddes={orderaddes} />  } />
<Route path='/account'  element={<Acc  order={order} isorder={isorder}    />  } />
<Route path='/login'  element={<Login/>  } />
<Route path='/check'  element={<Check  setisorder={setisorder} setCart={setCart}   cart={cart}   setorder={setorder}   />  } />
 

<Route path='/shop/:id'  element={<Shoproinfo addToCart={addToCart} orderaddes={orderaddes}/>  } />
 <Route path='*'  element={ <Nopage/> } />


       </Routes>
        <Moveup/>
               <Footer/>

    </Router>
     </>
  )
}

export default App
