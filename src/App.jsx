import { BrowserRouter , Routes , Route , Link } from 'react-router-dom';
import Header from './pages/home/components/header';
import Acceuile from './pages/home/Acceuile';
import Footer from './pages/home/components/footer';
import Contact from './pages/contact/Contact';
import About from './pages/propos/About';
import Boutique from './pages/boutique/Boutique';
import Wishlist from './pages/wishlist/Wishlist';

export default function App(){
  return(
    <div>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Acceuile/>} />
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/propos' element={<About/>}/>
          <Route path='/boutique' element={<Boutique/>}/>
          <Route path='/wishlist' element={<Wishlist/>}/>
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  )
}