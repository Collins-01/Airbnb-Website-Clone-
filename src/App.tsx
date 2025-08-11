
import './App.css'
import HomepageSearch from './layouts/homepage-search/homepage-search'
import ListingsSection from './layouts/listings/listings-section'
import Navbar from './layouts/nav/navbar'
import { listings } from './models/listing-model'

function App() {


  return (
    <>
      <Navbar />
      <HomepageSearch />
      <ListingsSection listings={listings} name='Popular Homes in Texas' />
    </>
  )
}

export default App
