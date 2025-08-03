import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import Header from './ecommerce/header';
import HeroCarousel from './ecommerce/hero_image';
import CategoryIcons from './ecommerce/catageory';
import PopularProductSection from './ecommerce/popular_product';
import BannerSection from './ecommerce/banners';
import FooterSection from './ecommerce/footer';
import Login from './ecommerce/Login';
import HelpCenter from './ecommerce/help center';
import FashionSection from './ecommerce/ProductListing';
import Register from './ecommerce/Register';
import Dashboard from './Dashboard/Dashboard';


function App() {
  return (
    <Router>
      <Header />
      <Routes>
        {/* Home */}
        <Route
          path="/"
          element={
            <>
              <HeroCarousel />
              <CategoryIcons />
              <PopularProductSection />
              <BannerSection />
              <FooterSection />
            </>
          }
        />
        <Route path="/fashion/:subcategory" element={<FashionSection />} />

        {/* Static Pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/help center" element={<HelpCenter />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />



      </Routes>
    </Router>
  );
}

export default App;
