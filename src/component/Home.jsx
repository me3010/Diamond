import React from 'react'
import Homesub1 from './Homesub1'
import Homesub2 from './Homesub2'
import Homesub3 from './Homesub3'
import Homesub4 from './Homesub4'
const Home = ( {addToCart ,orderaddes}) => {
  return (
    
    <>
    <Homesub1/>
    <Homesub2/>
    <Homesub3  addToCart={addToCart}  orderaddes={orderaddes}/>
        <Homesub4/>

      </>
  )
}

export default React.memo(Home)  