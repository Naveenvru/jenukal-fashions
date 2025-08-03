import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import { CartProvider, LanguageProvider } from './context/AppContext';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Common/Navbar';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import SellPage from './pages/SellPage';
import SellItemPage from './pages/SellItemPage';
import ProfilePage from './pages/ProfilePage';
import FashionPage from './pages/FashionPage';
import ElectronicsPage from './pages/ElectronicsPage';
import HomeGardenPage from './pages/HomeGardenPage';
import Toast from './components/Common/Toast';
import './assets/styles/main.css';

function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <CartProvider>
          <Router>
            <div className="app">
              <Navbar />
              <Switch>
                <Route path="/" exact component={HomePage} />
                <Route path="/products" component={ProductsPage} />
                <Route path="/cart" component={CartPage} />
                <Route path="/checkout" component={CheckoutPage} />
                <Route path="/sell" exact component={SellPage} />
                <Route path="/sell/:productId" component={SellItemPage} />
                <Route path="/profile" component={ProfilePage} />
                <Route path="/fashion" component={FashionPage} />
                <Route path="/electronics" component={ElectronicsPage} />
                <Route path="/home-garden" component={HomeGardenPage} />
              </Switch>
              <Toast />
            </div>
          </Router>
        </CartProvider>
      </LanguageProvider>
    </AuthProvider>
  );
}

export default App;