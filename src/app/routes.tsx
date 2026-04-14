import { createBrowserRouter } from 'react-router';
import { RootLayout } from './components/layout/RootLayout';
import { Home } from './pages/Home';
import { ProductListing } from './pages/ProductListing';
import { ProductDetail } from './pages/ProductDetail';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { Profile } from './pages/Profile';
import { OrderHistory } from './pages/OrderHistory';
import { Wishlist } from './pages/Wishlist';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: 'products', Component: ProductListing },
      { path: 'product/:id', Component: ProductDetail },
      { path: 'cart', Component: Cart },
      { path: 'checkout', Component: Checkout },
      { path: 'wishlist', Component: Wishlist },
      { path: 'about', Component: About },
      { path: 'contact', Component: Contact },
      {
        path: 'profile',
        Component: Profile,
        children: [
          { path: 'orders', Component: OrderHistory },
        ],
      },
    ],
  },
  { path: 'login', Component: Login },
  { path: 'signup', Component: Signup },
]);
