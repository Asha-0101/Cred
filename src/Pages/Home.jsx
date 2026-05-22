import React from 'react'
import Cover from '../Routes/Cover'
import Text from '../Routes/Text'
import Credmember from '../Routes/Credmember'
import Creditcard from '../Routes/Creditcard'
import Upgrade from '../Routes/Upgrade'
import Faver from '../Routes/Faver'
import Data from '../Routes/Data'
import Rating from '../Routes/Rating'
import Final from '../Routes/Final'
import Faqs from '../Routes/Faqs'
import Footer from '../Routes/Footer'


const Home = () => {
  return (
    <div>
      <Cover />
      <Text />
      <Credmember />
      <Creditcard />
      <Upgrade />
      <Faver />
      <Data />
      <Rating />
      <Final />
      <Faqs />
      <Footer />
    </div>
  )
}

export default Home