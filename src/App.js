import { useState, useRef, useEffect } from 'react';
import axios from './axios';
import OrderList from './pages/OrderList';
import Login from './components/Login';
import Register from './components/Register';
import CheckoutPage from './CheckoutPage';
import { scroller } from 'react-scroll';
import Cart from './components/Cart';
import { AnimatePresence, motion } from 'framer-motion';
import './index.css';
import { ShoppingCart, ChevronLeft, ChevronRight } from 'lucide-react';
import AdminPanel from './pages/AdminPanel';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Fade } from "react-awesome-reveal";
import AllCarsPage from './pages/AllCarsPage';
import CarCard from './components/CarCard';

function MainApp({
  user,
  setUser,
  onAddToCart,
  showLogin,
  showRegister,
  setShowLogin,
  setShowRegister,
  cars,
  setCars,
  setCart, 
  onUpdateCar
}) {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [index, setIndex] = useState(0);
  const totalCars = cars.length;
  const navigate = useNavigate();

  const location = useLocation();
  useEffect(() => {
    if (location.state?.scrollTo) {
      scroller.scrollTo(location.state.scrollTo, { duration: 600, smooth: true, offset: -70 });
      window.history.replaceState({}, document.title);
    }
  }, [location.state?.scrollTo]);

  const getWrappedIndex = (i) => (i + totalCars) % totalCars;

  const handleNext = () => {
    setIndex((prev) => getWrappedIndex(prev + 1));
  };

  const handlePrev = () => {
    setIndex((prev) => getWrappedIndex(prev - 1));
  };

  const visibleCars = [
    cars[getWrappedIndex(index)],
    cars[getWrappedIndex(index + 1)],
    cars[getWrappedIndex(index + 2)],
  ].filter(Boolean); 

  useEffect(() => {
    axios.get('http://localhost:8000/api/categories')
      .then(res => setCategories(res.data))
      .catch(err => console.error('Failed to fetch categories:', err));
  }, []);

  useEffect(() => {
    let url = 'http://localhost:8000/api/cars';
    if (selectedCategory) {
      url += `?category_id=${selectedCategory}`;
    }

    axios.get(url)
      .then(res => {
        const carArray = Array.isArray(res.data.data)
          ? res.data.data
          : res.data.data?.data;

        setCars(carArray || []);
      })
      .catch(err => console.error('Failed to fetch cars:', err));
  }, [selectedCategory, setCars]);

  const AuthContainer = (Component) => (
    <div className="p-6 max-w-md mx-auto mt-24 border rounded shadow bg-white">
      <Component
     onLogin={(user, token) => {
  setUser(user);
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
  axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  setShowLogin(false);
  setShowRegister(false);

 
  const savedUserCart = JSON.parse(localStorage.getItem(`cart_user_${user.id}`) || '[]');
  setCart(savedUserCart);
}}
onRegister={(user, token) => {
  setUser(user);
  localStorage.setItem('token', token);
  axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  setShowRegister(false);

  const savedUserCart = JSON.parse(localStorage.getItem(`cart_user_${user.id}`) || '[]');
  setCart(savedUserCart);
}}
        onSwitchToLogin={() => {
          setShowRegister(false);
          setShowLogin(true);
        }}
        onSwitchToRegister={() => {
          setShowLogin(false);
          setShowRegister(true);
        }}
      />
      <button onClick={() => { setShowLogin(false); setShowRegister(false); }} className="mt-4 text-indigo-600 hover:underline">
        Back to Home
      </button>
    </div>
  );

  return (
    <>
      {showLogin && AuthContainer(Login)}
      {showRegister && !showLogin && AuthContainer(Register)}

      {!showLogin && !showRegister && (
        <>
          <section
            id="home"
            className="w-full h-screen bg-center bg-cover flex items-center justify-center relative"
          >
            <img
              src="/car-home.jpg"
              alt="About Car"
              className="absolute inset-0 w-full h-full object-cover z-0"
            />
            <div className="absolute inset-0 bg-black bg-opacity-70 z-10"></div>

            {/* Centered Content */}
            <div className="relative z-10 text-center px-6 max-w-3xl">
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="text-white text-5xl md:text-6xl font-heavy tracking-wide mb-6"
              >
                Premium Cars for Every Journey
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="text-gray-300 text-base md:text-lg font-light leading-relaxed"
              >
                Discover luxury, comfort, and performance. Rent or buy your dream car today.
              </motion.p>
            </div>
          </section>

          <section
            id="services"
            style={{ backgroundColor: '#181818' }}
            className="w-full py-16 px-6 text-white"
          >
            <div className="max-w-5xl mx-auto text-center mb-4">
              <h2 className="text-4xl font-light mb-20 tracking-widest uppercase">
                Our Services
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-14">
                <div className="text-center">
                  <div className="text-5xl mb-6">🚗</div>
                  <h3 className="text-xl font-semibold mb-2">Car Sales</h3>
                  <p className="text-gray-300 text-base">
                    Luxury and affordable cars ready to drive. Your dream car is here.
                  </p>
                </div>

                <div className="text-center">
                  <div className="text-5xl mb-6">🔧</div>
                  <h3 className="text-xl font-semibold mb-2">Repair & Service</h3>
                  <p className="text-gray-300 text-base">
                    Expert maintenance and diagnostics to keep your car running smooth.
                  </p>
                </div>

                <div className="text-center">
                  <div className="text-5xl mb-6">💳</div>
                  <h3 className="text-xl font-semibold mb-2">Financing Options</h3>
                  <p className="text-gray-300 text-base">
                    Flexible car financing plans that fit your lifestyle and budget.
                  </p>
                </div>

                <div className="text-center">
                  <div className="text-5xl mb-6">📞</div>
                  <h3 className="text-xl font-semibold mb-2">Customer Support</h3>
                  <p className="text-gray-300 text-base">
                    Dedicated 24/7 assistance for any of your vehicle needs.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section
            id="browse"
            style={{ backgroundColor: '#111' }}
            className="py-20 px-6 text-white font-sans"
          >
            <div className="max-w-7xl mx-auto">
              {/* Title */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-5xl font-extralight text-center mb-12 tracking-widest uppercase"
              >
                Our Classic Collection
              </motion.h2>

              {/* Category Filters */}
              <div className="mb-4 flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`px-5 py-2 rounded-full text-xs uppercase tracking-widest border transition-all ${
                    !selectedCategory
                      ? 'bg-white text-black border-white'
                      : 'border-gray-600 text-gray-300 hover:bg-white hover:text-black'
                  }`}
                >
                  All
                </button>

                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-5 py-2 rounded-full text-xs uppercase tracking-widest border transition-all ${
                      selectedCategory === cat.id
                        ? 'bg-white text-black border-white'
                        : 'border-gray-600 text-gray-300 hover:bg-white hover:text-black'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

              {/* Featured Section */}
              <section
                className="bg-[#222] rounded-[30px] px-8 py-16 shadow-[0_8px_30px_rgba(0,0,0,0.5)]"
              >
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-4xl font-extralight text-center mb-16 tracking-widest uppercase text-white"
                >
                  Featured Cars
                </motion.h3>

                <div className="relative px-8">
                  {/* Navigation Buttons */}
                  <button
                    onClick={handlePrev}
                    className="absolute -left-10 top-1/2 transform -translate-y-1/2 z-20 bg-white text-black p-2 rounded-full hover:scale-110 transition"
                    aria-label="Previous"
                  >
                    <ChevronLeft />
                  </button>
                  <button
                    onClick={handleNext}
                    className="absolute -right-10 top-1/2 transform -translate-y-1/2 z-20 bg-white text-black p-2 rounded-full hover:scale-110 transition"
                    aria-label="Next"
                  >
                    <ChevronRight />
                  </button>

                  {/* Carousel Cards */}
                  <div className="flex justify-center items-center gap-8 overflow-visible">
                    {visibleCars.map((car, i) => {
                      const isCenter = i === 1;
                      const positionClass = isCenter
                        ? 'scale-105 blur-0 z-20 shadow-2xl'
                        : 'scale-90 blur-sm opacity-50 z-10';

                      return (
                        <motion.div
                          key={`${car.id}-${i}`}
                          className={`bg-[#222] rounded-2xl transition-transform duration-500 ease-in-out ${positionClass}`}
                          style={{ width: '320px' }}
                          whileHover={{
                            scale: 1.12,
                            zIndex: 30,
                            opacity: 1,
                            filter: 'blur(0)',
                          }}
                        >
                          <CarCard
                            car={car}
                            onAddToCart={onAddToCart}
                            user={user}
                            showLogin={setShowLogin}
                            showRegister={setShowRegister}
                          />
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* View All Button */}
                <div className="flex justify-center mt-14">
                  <button
                    onClick={() => navigate('/cars')}
                    className="px-12 py-4 border border-white text-white rounded-full tracking-widest text-sm hover:bg-white hover:text-black transition"
                  >
                    View Full Collection
                  </button>
                </div>
              </section>
            </div>
          </section>

          {/* About Section */}
          <section
            id="about"
            style={{ backgroundColor: '#1a1919ff' }}
            className="py-24 px-6 text-white font-sans"
          >
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <Fade direction="left" triggerOnce>
                <div className="text-center md:text-left">
                  <h2 className="text-5xl font-extrabold text-gray-300 mb-10">
                    About <span className="text-blue-300">CarRentBuy</span>
                  </h2>
                  <p className="text-lg text-gray-200 mb-6">
                    At <strong>CarRentBuy</strong>, we’re not just a car marketplace — we’re a movement. Renting or buying a car should feel just as smooth as driving it.
                  </p>
                  <p className="text-md text-gray-100 mb-6">
                    Whether it’s a road trip, a daily commute, or your dream ride — we make the process simple, beautiful, and trustworthy.
                  </p>
                  <button className="mt-6 px-6 py-3 bg-white text-black rounded-lg hover:bg-gray-200 transition">
                    Learn More
                  </button>
                </div>
              </Fade>
              <Fade direction="right" triggerOnce>
                <div className="flex justify-center">
                  <img
                    src="/car-about.jpg"
                    alt="About Car"
                    className="rounded-xl shadow-xl w-full h-auto max-w-lg"
                  />
                </div>
              </Fade>
            </div>
          </section>

          <footer className="bg-gray text-white text-center py-3 text-base" style={{ backgroundColor: '#111' }}>
            © 2025 CarRentBuy. All rights reserved.
          </footer>
        </>
      )}
    </>
  );
}

const Navbar = ({ user, cart, handleLogout, setShowCartDrawer, showMainLinks, setShowLogin, setShowRegister }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const scrollToSection = (section) => {
    scroller.scrollTo(section, {
      duration: 600,
      smooth: true,
      offset: -70,
    });
  };

  const handleNavClick = (section) => {
    if (location.pathname === '/') {
      scrollToSection(section);
    } else {
      
      navigate('/', { state: { scrollTo: section } });
    }
  };

  return (
    <nav style={{ backgroundColor: '#1c1c1c' }} className="fixed top-0 w-full z-50 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <div
          className="text-2xl font-semibold tracking-wider cursor-pointer"
          onClick={() => navigate('/')}
        >
          CarRentBuy
        </div>

        {/* Links */}
        <ul className="hidden md:flex space-x-12 text-sm tracking-wide">
          {showMainLinks && (
            <>
              <li>
                <button
                  onClick={() => handleNavClick('home')}
                  className="cursor-pointer hover:text-gray-300 transition bg-transparent border-none"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('services')}
                  className="cursor-pointer hover:text-gray-300 transition bg-transparent border-none"
                >
                  Browse
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('about')}
                  className="cursor-pointer hover:text-gray-300 transition bg-transparent border-none"
                >
                  About
                </button>
              </li>
            </>
          )}
        </ul>

        {/* User and Cart Buttons */}
        <div className="flex items-center space-x-6 text-sm relative">
          {user ? (
            <>
              {/* Username as dropdown toggle */}
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen((open) => !open)}
                  className="hidden md:block cursor-pointer hover:text-black transition select-none"
                >
                  {user.name} ▼
                </button>

               {dropdownOpen && (
  <div
    className="absolute right-0 mt-2 w-40 rounded shadow-lg py-2 z-30 text-sm bg-white text-black"
  >
    <button
      onClick={() => {
        navigate('/orders');
        setDropdownOpen(false);
      }}
      className="block w-full text-left px-4 py-2 hover:bg-gray-200"
    >
      My Orders
    </button>

    <button
      onClick={() => {
        handleLogout();
        setDropdownOpen(false);
      }}
      className="block w-full text-left px-4 py-2 hover:bg-gray-200"
    >
      Logout
    </button>

    {user?.role === 'admin' && (
      <button
        onClick={() => {
          navigate('/admin');
          setDropdownOpen(false);
        }}
        className="block w-full text-left px-4 py-2 hover:bg-gray-200"
      >
        Admin Panel
      </button>
    )}
  </div>
)}
              </div>
            </>
          ) : (
            <>
              <button onClick={() => setShowLogin(true)} className="hover:text-gray-300 transition">
                Login
              </button>
              <button onClick={() => setShowRegister(true)} className="hover:text-gray-300 transition">
                Register
              </button>
            </>
          )}
  <button
            onClick={() => {
              setShowCartDrawer(true);
              console.log("Opening cart...");
            }}
            aria-label="Shopping Cart"
            className="relative"
          >
            <ShoppingCart size={22} />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default function App() {
  const [initialLoadComplete, setInitialLoadComplete] = useState(false);
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [showCartDrawer, setShowCartDrawer] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [cars, setCars] = useState([]);
  const [isUserLoading, setIsUserLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const showMainLinks = location.pathname === '/' || location.pathname === '/cars';
 const [cartLoaded, setCartLoaded] = useState(false);


 const onRemoveFromCart = (id) => {
  setCart(prev => prev.filter(car => car.id !== id));
};

useEffect(() => {
  const token = localStorage.getItem('token');
  const storedUser = localStorage.getItem('user');

  if (token && storedUser) {
    const parsedUser = JSON.parse(storedUser);
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    setUser(parsedUser);

    const savedUserCart = JSON.parse(localStorage.getItem(`cart_user_${parsedUser.id}`) || '[]');
    setCart(savedUserCart);
  } else {
    const guestCart = JSON.parse(localStorage.getItem('cart_guest') || '[]');
    setCart(guestCart);
  }

  setIsUserLoading(false);
  setInitialLoadComplete(true);
  setCartLoaded(true); 
}, []);

useEffect(() => {
  if (!initialLoadComplete || isUserLoading || !cartLoaded) return;

  if (user && user.id) {
    localStorage.setItem(`cart_user_${user.id}`, JSON.stringify(cart));
    localStorage.removeItem('cart_guest');
  } else {
    localStorage.setItem('cart_guest', JSON.stringify(cart));
  }

  console.log(`Saved cart for ${user ? 'user ' + user.id : 'guest'}:`, cart);
}, [cart, user, initialLoadComplete, cartLoaded]);


const handleLogout = () => {
  if (user && user.id) {
    // Save current user's cart before logout
    localStorage.setItem(`cart_user_${user.id}`, JSON.stringify(cart));
  }

  localStorage.removeItem('token');
  localStorage.removeItem('user');
  delete axios.defaults.headers.common['Authorization'];
  setUser(null);

  // Load guest cart on logout instead of emptying
  const guestCart = JSON.parse(localStorage.getItem('cart_guest') || '[]');
  setCart(guestCart);

  navigate('/');
};

const onAddToCart = (car) => {
  setCart((prevCart) => {
    const exists = prevCart.find(item => item.id === car.id);
    if (exists) return prevCart;
    return [...prevCart, car];
  });
};

  const onUpdateCar = (updatedCar) => {
    setCars((prev) =>
      prev.map((car) => (car.id === updatedCar.id ? updatedCar : car))
    );
  };

  return (
    <>
      <Navbar
        user={user}
        setUser={setUser}
        cart={cart}    
        setCart={setCart}
        handleLogout={handleLogout}
        setShowCartDrawer={setShowCartDrawer}
        showMainLinks={showMainLinks}
        setShowLogin={setShowLogin}
        setShowRegister={setShowRegister}
      />
<Cart
  cart={cart}
  onAddToCart={onAddToCart}
  onRemove={onRemoveFromCart}
  show={showCartDrawer}
  setShow={setShowCartDrawer}
  user={user}
  setShowLogin={setShowLogin}
  setShowRegister={setShowRegister}
/>

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <MainApp
                user={user}
                setUser={setUser}
                cart={cart}
                setCart={setCart}
                onAddToCart={onAddToCart}
                showCartDrawer={showCartDrawer}
                setShowCartDrawer={setShowCartDrawer}
                showLogin={showLogin}
                showRegister={showRegister}
                setShowLogin={setShowLogin}
                setShowRegister={setShowRegister}
                cars={cars}
                setCars={setCars}
                onUpdateCar={onUpdateCar}
              />
            }
          />

          <Route
            path="/cars"
            element={
              <AllCarsPage
                cars={cars}
                setCars={setCars}
                onAddToCart={onAddToCart}
                user={user}
                showLogin={setShowLogin}
                showRegister={setShowRegister}
              />
            }
          />
          <Route
  path="/orders"
  element={<OrderList user={user} />}
/>
          <Route
            path="/checkout"
            element={
              <CheckoutPage
                user={user}
                cart={cart}
                setCart={setCart}
                setShowLogin={setShowLogin}
                setShowRegister={setShowRegister}
                onSuccess={() => setCart([])}
              />
            }
          />
          {user?.role === 'admin' && (
            <Route
              path="/admin"
              element={
                <AdminPanel
                  user={user}
                  setUser={setUser}
                  cars={cars}
                  setCars={setCars}
                  onUpdateCar={onUpdateCar}
                />
              }
            />
          )}
        </Routes>
      </AnimatePresence>
    </>
  );
}
