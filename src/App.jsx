import { useEffect, useMemo, useState } from "react";
import { BrowserRouter, Routes, Route, NavLink, useNavigate, useParams } from "react-router-dom";
import { ResponsiveContainer, LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

const API = null;
const money = (n) => Number(n || 0).toLocaleString("en-IN");
const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));

const cars = [
{id:1,brand:'Tesla',name:'Model S',price:8500000,cat:'Electric',fuel:'Electric',power:'670 HP',range:'634 km',img:'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=85'},
{id:2,brand:'BMW',name:'X5',price:9500000,cat:'SUV',fuel:'Petrol',power:'335 HP',range:'12 km/l',img:'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=85'},
{id:3,brand:'Audi',name:'A6',price:6500000,cat:'Sedan',fuel:'Petrol',power:'241 HP',range:'14 km/l',img:'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=85'},
{id:4,brand:'Porsche',name:'911 Carrera',price:18000000,cat:'Sports',fuel:'Petrol',power:'443 HP',range:'11 km/l',img:'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85'},
{id:5,brand:'Mercedes-Benz',name:'S-Class',price:17500000,cat:'Sedan',fuel:'Petrol',power:'429 HP',range:'13 km/l',img:'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1200&q=85'},
{id:6,brand:'Lamborghini',name:'Huracan',price:42000000,cat:'Sports',fuel:'Petrol',power:'631 HP',range:'8 km/l',img:'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=85'},
{id:7,brand:'Land Rover',name:'Range Rover Velar',price:9800000,cat:'SUV',fuel:'Diesel',power:'246 HP',range:'13 km/l',img:'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=85'},
{id:8,brand:'Tesla',name:'Model X',price:9800000,cat:'Electric',fuel:'Electric',power:'670 HP',range:'576 km',img:'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1200&q=85'},
{id:9,brand:'Ford',name:'Mustang GT',price:8500000,cat:'Sports',fuel:'Petrol',power:'480 HP',range:'9 km/l',img:'https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=1200&q=85'},
{id:10,brand:'BMW',name:'M4 Competition',price:14500000,cat:'Sports',fuel:'Petrol',power:'503 HP',range:'10 km/l',img:'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=85'},
{id:11,brand:'Kia',name:'EV6',price:6500000,cat:'Electric',fuel:'Electric',power:'320 HP',range:'528 km',img:'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=85'},
{id:12,brand:'Mahindra',name:'XUV700',price:2800000,cat:'SUV',fuel:'Petrol',power:'197 HP',range:'15 km/l',img:'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=85'},
{id:13,brand:'Toyota',name:'Fortuner',price:5200000,cat:'SUV',fuel:'Diesel',power:'201 HP',range:'14 km/l',img:'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=85'},
{id:14,brand:'Toyota',name:'Camry',price:4800000,cat:'Sedan',fuel:'Hybrid',power:'215 HP',range:'19 km/l',img:'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=85'},
{id:15,brand:'Honda',name:'City',price:1800000,cat:'Sedan',fuel:'Petrol',power:'119 HP',range:'17.8 km/l',img:'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=85'},
{id:16,brand:'Honda',name:'CR-V',price:3800000,cat:'SUV',fuel:'Petrol',power:'190 HP',range:'14 km/l',img:'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85'},
{id:17,brand:'Hyundai',name:'Creta',price:2200000,cat:'SUV',fuel:'Petrol',power:'158 HP',range:'17 km/l',img:'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1200&q=85'},
{id:18,brand:'Hyundai',name:'Ioniq 5',price:4600000,cat:'Electric',fuel:'Electric',power:'217 HP',range:'631 km',img:'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=85'},
{id:19,brand:'Hyundai',name:'Verna',price:1750000,cat:'Sedan',fuel:'Petrol',power:'158 HP',range:'20 km/l',img:'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=85'},
{id:20,brand:'Kia',name:'Seltos',price:2100000,cat:'SUV',fuel:'Petrol',power:'158 HP',range:'17 km/l',img:'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1200&q=85'},
{id:21,brand:'Mercedes-Benz',name:'C-Class',price:6100000,cat:'Sedan',fuel:'Petrol',power:'201 HP',range:'16 km/l',img:'https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=1200&q=85'},
{id:22,brand:'Mercedes-Benz',name:'GLC',price:7500000,cat:'SUV',fuel:'Petrol',power:'255 HP',range:'14 km/l',img:'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=85'},
{id:23,brand:'Audi',name:'Q7',price:9500000,cat:'SUV',fuel:'Petrol',power:'335 HP',range:'11 km/l',img:'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=85'},
{id:24,brand:'Audi',name:'RS5',price:11500000,cat:'Sports',fuel:'Petrol',power:'444 HP',range:'10 km/l',img:'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=85'},
{id:25,brand:'Porsche',name:'Cayenne',price:14500000,cat:'SUV',fuel:'Petrol',power:'348 HP',range:'10 km/l',img:'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=85'},
{id:26,brand:'Porsche',name:'Taycan',price:19000000,cat:'Electric',fuel:'Electric',power:'469 HP',range:'504 km',img:'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=85'},
{id:27,brand:'Ferrari',name:'Roma',price:39000000,cat:'Sports',fuel:'Petrol',power:'612 HP',range:'8 km/l',img:'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=85'},
{id:28,brand:'Ferrari',name:'296 GTB',price:51000000,cat:'Sports',fuel:'Hybrid',power:'819 HP',range:'7 km/l',img:'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85'},
{id:29,brand:'Lexus',name:'ES 300h',price:6500000,cat:'Sedan',fuel:'Hybrid',power:'215 HP',range:'22 km/l',img:'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1200&q=85'},
{id:30,brand:'Lexus',name:'RX 500h',price:10500000,cat:'SUV',fuel:'Hybrid',power:'366 HP',range:'17 km/l',img:'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=85'},
{id:31,brand:'Volvo',name:'XC60',price:7200000,cat:'SUV',fuel:'Hybrid',power:'455 HP',range:'18 km/l',img:'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=85'},
{id:32,brand:'Volvo',name:'EX30',price:4200000,cat:'Electric',fuel:'Electric',power:'272 HP',range:'476 km',img:'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1200&q=85'},
{id:33,brand:'Jaguar',name:'F-Pace',price:7800000,cat:'SUV',fuel:'Petrol',power:'246 HP',range:'12 km/l',img:'https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=1200&q=85'},
{id:34,brand:'Jaguar',name:'I-Pace',price:7200000,cat:'Electric',fuel:'Electric',power:'394 HP',range:'470 km',img:'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=85'},
{id:35,brand:'Tata',name:'Nexon EV',price:1800000,cat:'Electric',fuel:'Electric',power:'145 HP',range:'465 km',img:'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=85'},
{id:36,brand:'Tata',name:'Harrier',price:2600000,cat:'SUV',fuel:'Diesel',power:'168 HP',range:'16 km/l',img:'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=85'},
{id:37,brand:'Mahindra',name:'Scorpio-N',price:2500000,cat:'SUV',fuel:'Diesel',power:'172 HP',range:'15 km/l',img:'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=85'},
{id:38,brand:'Mahindra',name:'Thar',price:1900000,cat:'SUV',fuel:'Petrol',power:'150 HP',range:'13 km/l',img:'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=85'},
{id:39,brand:'MG',name:'ZS EV',price:2500000,cat:'Electric',fuel:'Electric',power:'174 HP',range:'461 km',img:'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=85'},
{id:40,brand:'BYD',name:'Seal',price:4600000,cat:'Electric',fuel:'Electric',power:'523 HP',range:'650 km',img:'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85'},
{id:41,brand:'BYD',name:'Atto 3',price:3400000,cat:'Electric',fuel:'Electric',power:'204 HP',range:'521 km',img:'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1200&q=85'},
{id:42,brand:'Volkswagen',name:'Tiguan',price:4200000,cat:'SUV',fuel:'Petrol',power:'187 HP',range:'13 km/l',img:'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=85'},
{id:43,brand:'Skoda',name:'Kodiaq',price:4700000,cat:'SUV',fuel:'Petrol',power:'188 HP',range:'14 km/l',img:'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=85'},
{id:44,brand:'Nissan',name:'X-Trail',price:4900000,cat:'SUV',fuel:'Petrol',power:'161 HP',range:'13 km/l',img:'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1200&q=85'},
{id:45,brand:'Jeep',name:'Meridian',price:3800000,cat:'SUV',fuel:'Diesel',power:'168 HP',range:'16 km/l',img:'https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=1200&q=85'},
{id:46,brand:'Renault',name:'Kiger',price:1100000,cat:'SUV',fuel:'Petrol',power:'99 HP',range:'18 km/l',img:'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=85'},
{id:47,brand:'Bentley',name:'Continental GT',price:65000000,cat:'Sports',fuel:'Petrol',power:'542 HP',range:'8 km/l',img:'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=85'},
{id:48,brand:'Rolls-Royce',name:'Ghost',price:85000000,cat:'Sedan',fuel:'Petrol',power:'563 HP',range:'7 km/l',img:'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=85'},
{id:49,brand:'Aston Martin',name:'Vantage',price:35000000,cat:'Sports',fuel:'Petrol',power:'656 HP',range:'8 km/l',img:'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=85'},
{id:50,brand:'Maserati',name:'Grecale',price:9500000,cat:'SUV',fuel:'Petrol',power:'296 HP',range:'12 km/l',img:'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=85'},
{id:51,brand:'Chevrolet',name:'Camaro SS',price:7200000,cat:'Sports',fuel:'Petrol',power:'455 HP',range:'9 km/l',img:'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85'}
];

const navItems = [
  ["/", "Dashboard", "grid-1x2"],
  ["/cars", "Cars", "car-front"],
  ["/ai-recommend", "AI Match", "stars"],
  ["/garage", "Garage", "speedometer2"],
  ["/service", "Service", "tools"],
  ["/finance", "Finance", "cash-stack"],
  ["/bookings", "Bookings", "calendar-check"],
  ["/notifications", "Alerts", "bell"],
  ["/support", "Yash AI", "robot"],
];

function Layout({ user, setUser, children }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("ymUser");
    setUser(null);
    navigate("/login");
  };
  return (
    <div className="app">
      <header className="topbar">
        <div className="brand" onClick={() => navigate("/")}>
          <span className="brand-logo"><i className="bi bi-car-front-fill" /></span>
          <span><b>YASH MOTORS</b><small>ULTIMATE MOBILITY</small></span>
        </div>
        <button className="hamb" onClick={() => setOpen(!open)}><i className="bi bi-list" /></button>
        <nav className={open ? "open" : ""}>
          {navItems.map(([path, label, icon]) => (
            <NavLink key={path} to={path} onClick={() => setOpen(false)} className={({isActive}) => isActive ? "active" : ""}>
              <i className={"bi bi-" + icon} /> {label}
            </NavLink>
          ))}
          <NavLink to="/safety"><i className="bi bi-shield-check" /> Safety</NavLink>
          {user?.role === "admin" && <NavLink to="/admin"><i className="bi bi-bar-chart" /> Admin</NavLink>}
          {user ? (
            <>
              <NavLink to="/profile"><i className="bi bi-person-circle" /> {user.name}</NavLink>
              <button className="logout" onClick={logout}>Logout</button>
            </>
          ) : <NavLink to="/login">Login</NavLink>}
        </nav>
      </header>
      {children}
      <footer>
        <div><b>YASH MOTORS</b><span>AI-powered automotive super-app</span></div>
        <small>© 2026 Yash Motors • React Frontend</small>
      </footer>
    </div>
  );
}

function Dashboard({ user }) {
  const navigate = useNavigate();
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">INTELLIGENT AUTOMOTIVE ECOSYSTEM</span>
          <h1>Your car.<br /><em>Your world.</em></h1>
          <p>Discover, compare, buy, finance, service and manage your vehicle from one premium digital experience.</p>
          <div className="actions">
            <button className="primary" onClick={() => navigate("/cars")}>Explore 50+ Cars <i className="bi bi-arrow-right" /></button>
            <button className="secondary" onClick={() => navigate("/ai-recommend")}>Find My Perfect Car</button>
          </div>
        </div>
      </section>
      <main className="page">
        <div className="welcome">
          <div><span className="eyebrow">PERSONAL COMMAND CENTER</span><h2>{user ? `Good evening, ${user.name.split(" ")[0]} 👋` : "Welcome to Yash Motors"}</h2><p>Your automotive journey, intelligently organized.</p></div>
          <button className="primary small" onClick={() => navigate("/garage")}>Open My Garage</button>
        </div>
        <div className="stats">
          <Stat title="Bookings" value="18" sub="2 upcoming" icon="calendar-check" />
          <Stat title="Saved Cars" value="7" sub="3 new matches" icon="heart-fill" />
          <Stat title="My Vehicles" value="1" sub="92% health" icon="car-front-fill" />
          <Stat title="Reward Points" value="2,450" sub="550 to Gold" icon="stars" />
        </div>
        <div className="feature-grid">
          <FeatureCard icon="stars" title="AI Car Match" text="Get recommendations based on budget, family size and driving style." to="/ai-recommend" />
          <FeatureCard icon="fuel-pump" title="Fuel & Mileage" text="Track fuel cost, efficiency and monthly driving spend." to="/fuel" />
          <FeatureCard icon="receipt" title="Ownership Cost" text="See the real 5-year cost before buying a car." to="/ownership" />
          <FeatureCard icon="ev-front" title="EV Dashboard" text="Battery health, range and charging insights." to="/ev" />
          <FeatureCard icon="geo-alt" title="Dealer & Charging Map" text="Find showrooms, service centers and charging points." to="/dealers" />
          <FeatureCard icon="shield-check" title="Document Vault" text="RC, insurance, PUC and warranty in one place." to="/documents" />
        </div>
        <section className="section">
          <div className="panel-head"><div><span className="eyebrow">POPULAR</span><h2>Top picks</h2></div><button className="text-btn" onClick={() => navigate("/cars")}>View all 50 cars →</button></div>
          <div className="car-row">{cars.slice(0, 4).map(c => <CarCard key={c.id} car={c} />)}</div>
        </section>
      </main>
    </>
  );
}

function Stat({ title, value, sub, icon }) {
  return <div className="stat glass"><i className={"bi bi-" + icon} /><small>{title}</small><b>{value}</b><span>{sub}</span></div>;
}
function FeatureCard({icon,title,text,to}) {
  const navigate=useNavigate();
  return <div className="feature-card glass" onClick={()=>navigate(to)}><div className="feature-icon"><i className={"bi bi-"+icon}/></div><h4>{title}</h4><p>{text}</p><i className="bi bi-arrow-up-right feature-arrow"/></div>;
}

function CarsPage({ wishlist, setWishlist, compare, setCompare }) {
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("all");
  const [category, setCategory] = useState("all");
  const [fuel, setFuel] = useState("all");
  const [max, setMax] = useState("");
  const [sort, setSort] = useState("default");
  const brands = useMemo(() => [...new Set(cars.map(c => c.brand))].sort(), []);
  const list = useMemo(() => {
    let result = cars.filter(c =>
      (brand === "all" || c.brand === brand) &&
      (category === "all" || c.cat === category) &&
      (fuel === "all" || c.fuel === fuel) &&
      c.name.toLowerCase().includes(query.toLowerCase()) &&
      c.price <= (max || Infinity)
    );
    if (sort === "low") result.sort((a,b)=>a.price-b.price);
    if (sort === "high") result.sort((a,b)=>b.price-a.price);
    return result;
  }, [query, brand, category, fuel, max, sort]);
  const toggleCompare = (id) => setCompare(v => v.includes(id) ? v.filter(x=>x!==id) : v.length < 3 ? [...v,id] : v);
  return (
    <main className="page">
      <div className="page-title"><div><span className="eyebrow">SMART SHOWROOM</span><h2>51 Cars • 30 Brands</h2><p>Premium, performance, EV, family and luxury vehicles.</p></div><span className="badge">{compare.length}/3 comparing</span></div>
      <div className="brand-strip glass">{brands.map(b=><button className={brand===b?"brand-chip selected":"brand-chip"} onClick={()=>setBrand(b)} key={b}>{b}</button>)}</div>
      <div className="filters glass">
        <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="🔎 Search model..." />
        <select value={brand} onChange={e=>setBrand(e.target.value)}><option value="all">All brands</option>{brands.map(b=><option key={b}>{b}</option>)}</select>
        <select value={category} onChange={e=>setCategory(e.target.value)}><option value="all">All categories</option><option>SUV</option><option>Sedan</option><option>Sports</option><option>Electric</option></select>
        <select value={fuel} onChange={e=>setFuel(e.target.value)}><option value="all">All powertrains</option><option>Petrol</option><option>Diesel</option><option>Electric</option><option>Hybrid</option></select>
        <input type="number" value={max} onChange={e=>setMax(e.target.value)} placeholder="Max budget ₹" />
        <select value={sort} onChange={e=>setSort(e.target.value)}><option value="default">Sort</option><option value="low">Price low → high</option><option value="high">Price high → low</option></select>
      </div>
      <div className="result-count">{list.length} vehicles found</div>
      <div className="car-grid">{list.map(c => <CarCard key={c.id} car={c} wishlist={wishlist} setWishlist={setWishlist} compared={compare.includes(c.id)} onCompare={()=>toggleCompare(c.id)} />)}</div>
      {compare.length > 0 && <div className="compare-float glass"><b>{compare.length} selected</b><span>Comparison ready</span><button className="primary small" onClick={()=>location.href="/compare"}>Compare</button></div>}
    </main>
  );
}

function CarCard({ car, wishlist=[], setWishlist, compared, onCompare }) {
  const navigate=useNavigate(), saved=wishlist.includes?.(car.id);
  return <article className="car-card">
    <div className="car-img"><img src={car.img} alt={car.name}/><span>{car.brand} • {car.cat}</span>{setWishlist&&<button className="heart" onClick={()=>setWishlist(v=>saved?v.filter(x=>x!==car.id):[...v,car.id])}><i className={"bi "+(saved?"bi-heart-fill":"bi-heart")}/></button>}</div>
    <div className="car-info"><small>{car.fuel} • {car.power}</small><h4>{car.brand} {car.name}</h4><strong>₹{money(car.price)}</strong><div className="specs"><span>⚡ {car.power}</span><span>◉ {car.range}</span></div><div className="row-actions"><button className="primary small" onClick={()=>navigate("/cars/"+car.id)}>Details</button>{onCompare&&<button className={compared?"secondary small selected":"secondary small"} onClick={onCompare}>{compared?"✓ Added":"Compare"}</button>}</div></div>
  </article>;
}

function CarDetails({cart,setCart}) {
  const {id}=useParams(), car=cars.find(c=>c.id===Number(id)), [booked,setBooked]=useState(false);
  if(!car) return <main className="page"><h2>Vehicle not found</h2></main>;
  return <main className="page"><button className="back" onClick={()=>history.back()}>← Back</button><div className="details"><img src={car.img} alt={car.name}/><div><span className="eyebrow">{car.brand} • {car.cat} • PREMIUM EDITION</span><h1>{car.name}</h1><h2 className="orange">₹{money(car.price)}</h2><p className="lead">A premium vehicle experience with advanced comfort, performance and safety.</p><div className="detail-grid">{[["Powertrain",car.fuel],["Power",car.power],["Range / Mileage",car.range],["Safety","5 Star"],["Warranty","3 Years"],["Delivery","7–14 Days"]].map(([a,b])=><div className="detail-spec" key={a}><small>{a}</small><b>{b}</b></div>)}</div><button className="primary wide" onClick={()=>{setCart([...cart,car]);setBooked(true)}}>{booked?"Booking Added ✓":"Book Test Drive / Buy"}</button></div></div></main>;
}

function Garage() {
  const [vehicle,setVehicle]=useState(read("ymVehicle",{name:"BMW X5",reg:"TN 45 AB 2026",mileage:"18,420 km"})),[modal,setModal]=useState(false);
  return <main className="page"><div className="page-title"><div><span className="eyebrow">DIGITAL GARAGE</span><h2>My vehicle</h2><p>Health, documents, maintenance and ownership.</p></div><button className="primary small" onClick={()=>setModal(true)}>+ Add vehicle</button></div><div className="garage-top glass"><div className="vehicle-avatar"><i className="bi bi-car-front-fill"/></div><div><span className="good">● HEALTHY</span><h2>{vehicle.name}</h2><p>{vehicle.reg} • {vehicle.mileage}</p></div><div className="health-score"><b>92%</b><small>Health score</small></div></div><div className="stats"><Stat title="Next Service" value="12 Sep" sub="32 days" icon="tools"/><Stat title="Insurance" value="18 days" sub="Renewal" icon="shield-check"/><Stat title="Mileage" value={vehicle.mileage} sub="Updated today" icon="speedometer2"/><Stat title="Warranty" value="Active" sub="May 2028" icon="award"/></div><div className="two"><div className="glass panel"><div className="panel-head"><h4>Vehicle health</h4><button className="text-btn" onClick={()=>location.href="/health"}>Full scan →</button></div><HealthBars/></div><div className="glass panel"><h4>Documents</h4>{["RC Certificate","Insurance Policy","PUC Certificate","Warranty Card"].map(x=><div className="doc" key={x}><i className="bi bi-file-earmark-text"/><span>{x}<small>Verified</small></span><button onClick={()=>location.href="/documents"}>View</button></div>)}</div></div>{modal&&<VehicleModal close={()=>setModal(false)} save={v=>{setVehicle(v);write("ymVehicle",v);setModal(false)}}/>}</main>;
}
function HealthBars(){return <div className="health-bars">{[["Engine",98],["Battery",94],["Tyres",90],["Brakes",91],["Fluids",96]].map(([x,v])=><div key={x}><span>{x}<b>{v}%</b></span><div className="bar"><i style={{width:v+"%"}}/></div></div>)}</div>}
function VehicleModal({close,save}){const[n,setN]=useState(""),[r,setR]=useState(""),[m,setM]=useState("");return <div className="modal"><div className="modal-card glass"><button className="close" onClick={close}>×</button><h3>Add vehicle</h3><input placeholder="Car model" value={n} onChange={e=>setN(e.target.value)}/><input placeholder="Registration" value={r} onChange={e=>setR(e.target.value)}/><input placeholder="Mileage" value={m} onChange={e=>setM(e.target.value)}/><button className="primary wide" onClick={()=>save({name:n||"My Car",reg:r||"Not added",mileage:m||"0 km"})}>Save Vehicle</button></div></div>}

function Service(){const[done,setDone]=useState(false);return <main className="page"><span className="eyebrow">SERVICE CENTER</span><h2>Smart vehicle care</h2><div className="two"><div className="glass panel"><h3>Book service</h3><select><option>BMW X5 — My Garage</option></select><div className="package-grid">{[["Essential","₹4,999"],["Premium","₹9,999"],["Complete Care","₹14,999"]].map(([a,b])=><div className="package" key={a}><i className="bi bi-tools"/><h5>{a}</h5><b>{b}</b><small>Inspection • diagnostics • service</small></div>)}</div><input type="date"/><select><option>Chennai Premium Center</option><option>Coimbatore Service Hub</option><option>Madurai Service Hub</option></select><button className="primary wide" onClick={()=>setDone(true)}>{done?"Service Booked ✓":"Confirm Service"}</button></div><div className="glass panel"><h3>Service timeline</h3>{["Booking confirmed","Vehicle inspection","Service completion","Vehicle delivery"].map((x,i)=><div className="progress-step" key={x}><b>{i===0?"✓":i+1}</b><span>{x}<small>{i===0?"12 Sep • 10:30 AM":"Pending"}</small></span></div>)}</div></div></main>}

function Finance(){const[emi,setEmi]=useState(0),calc=e=>{e.preventDefault();const f=new FormData(e.currentTarget),p=+f.get("p"),r=+f.get("r")/1200,n=+f.get("n");setEmi(Math.round(p*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1)||0))};return <main className="page"><span className="eyebrow">FINANCE CENTER</span><h2>Smart financing</h2><div className="two"><form className="glass panel" onSubmit={calc}><h3>EMI planner</h3><input name="p" type="number" placeholder="Loan amount" required/><input name="r" type="number" step=".1" placeholder="Interest rate %" required/><input name="n" type="number" placeholder="Tenure months" required/><button className="primary wide">Calculate EMI</button><div className="emi"><small>Monthly EMI</small><b>₹{money(emi)}</b></div></form><div className="glass panel"><i className="bi bi-graph-up-arrow big"/><h3>Finance readiness</h3><div className="meter"><span style={{width:"82%"}}/></div><h4>82% ready</h4>{["Identity documents","Income proof","Bank statements","Down payment"].map((x,i)=><p key={x}><i className={"bi "+(i<3?"bi-check-circle-fill":"bi-circle")}/> {x}</p>)}</div></div></main>}

function AIRecommend(){
 const [budget,setBudget]=useState(5000000),[type,setType]=useState("SUV"),[fuel,setFuel]=useState("all"),[power,setPower]=useState("balanced"),[submitted,setSubmitted]=useState(false);
 const matches=useMemo(()=>cars.filter(c=>(type==="all"||c.cat===type||type==="Family"&&c.cat==="SUV")&&(fuel==="all"||c.fuel===fuel)&&c.price<=budget).slice(0,6),[budget,type,fuel]);
 return <main className="page"><div className="page-title"><div><span className="eyebrow">YASH AI MATCH</span><h2>Find your perfect car</h2><p>Tell us what matters. We'll create a shortlist.</p></div><span className="badge">AI SCORE</span></div><div className="ai-form glass"><label>Maximum budget <b>₹{money(budget)}</b><input type="range" min="1000000" max="85000000" step="500000" value={budget} onChange={e=>setBudget(e.target.value)}/></label><div className="choice-row"><label>Use case<select value={type} onChange={e=>setType(e.target.value)}><option>SUV</option><option>Sedan</option><option>Sports</option><option>Electric</option><option>Family</option><option>all</option></select></label><label>Powertrain<select value={fuel} onChange={e=>setFuel(e.target.value)}><option value="all">Any</option><option>Petrol</option><option>Diesel</option><option>Electric</option><option>Hybrid</option></select></label><label>Priority<select value={power} onChange={e=>setPower(e.target.value)}><option>balanced</option><option>comfort</option><option>performance</option><option>economy</option></select></label></div><button className="primary" onClick={()=>setSubmitted(true)}>Generate AI Shortlist ✨</button></div>{submitted&&<section className="section"><div className="panel-head"><h3>Your matches</h3><span className="good">{matches.length} strong matches</span></div><div className="car-grid">{matches.map(c=><CarCard key={c.id} car={c}/>)}</div></section>}</main>;
}

function Fuel(){const[distance,setDistance]=useState(1200),[litres,setLitres]=useState(100),[price,setPrice]=useState(102);const efficiency=(distance/litres).toFixed(1),cost=litres*price;return <main className="page"><span className="eyebrow">FUEL INTELLIGENCE</span><h2>Fuel & mileage tracker</h2><div className="stats"><Stat title="Efficiency" value={efficiency+" km/l"} sub="Current period" icon="speedometer2"/><Stat title="Fuel spend" value={"₹"+money(cost)} sub="This period" icon="fuel-pump"/><Stat title="Distance" value={distance+" km"} sub="Tracked" icon="signpost"/><Stat title="Fuel price" value={"₹"+price+"/L"} sub="Entered value" icon="currency-rupee"/></div><div className="two"><div className="glass panel"><h3>Log a fuel period</h3><label>Distance (km)<input type="number" value={distance} onChange={e=>setDistance(+e.target.value)}/></label><label>Fuel used (L)<input type="number" value={litres} onChange={e=>setLitres(+e.target.value)}/></label><label>Price per litre<input type="number" value={price} onChange={e=>setPrice(+e.target.value)}/></label></div><div className="glass panel"><h3>Efficiency insight</h3><div className="big-number">{efficiency} <small>km/l</small></div><p className="muted">Improve tyre pressure, smooth acceleration and regular service to reduce running cost.</p><div className="tip"><i className="bi bi-lightbulb"/> Estimated annual fuel cost: ₹{money(cost*12)}</div></div></div></main>}

function Ownership(){const[price,setPrice]=useState(9500000),[years,setYears]=useState(5),[fuel,setFuel]=useState(140000),[service,setService]=useState(65000);const total=price+210000+years*(+fuel)+years*(+service)+95000;return <main className="page"><span className="eyebrow">TOTAL COST OF OWNERSHIP</span><h2>Know the real cost before buying</h2><div className="two"><div className="glass panel"><h3>Ownership planner</h3><label>Vehicle price<input type="number" value={price} onChange={e=>setPrice(+e.target.value)}/></label><label>Ownership years<input type="number" value={years} onChange={e=>setYears(+e.target.value)}/></label><label>Fuel / year<input type="number" value={fuel} onChange={e=>setFuel(+e.target.value)}/></label><label>Service / year<input type="number" value={service} onChange={e=>setService(+e.target.value)}/></label></div><div className="glass panel ownership-result"><small>Estimated total</small><b>₹{money(total)}</b>{[["Purchase",price],["Insurance",210000],["Fuel",years*fuel],["Service",years*service],["Tax & fees",95000]].map(([a,b])=><div key={a}><span>{a}</span><span>₹{money(b)}</span></div>)}</div></div></main>}

function EV(){const[battery,setBattery]=useState(87),[range,setRange]=useState(542);return <main className="page"><span className="eyebrow">EV COMMAND CENTER</span><h2>Electric vehicle dashboard</h2><div className="stats"><Stat title="Battery" value={battery+"%"} sub="Healthy" icon="battery-charging"/><Stat title="Estimated range" value={range+" km"} sub="Current charge" icon="ev-front"/><Stat title="Charge cost" value="₹680" sub="Last session" icon="lightning-charge"/><Stat title="Battery health" value="96%" sub="Excellent" icon="shield-check"/></div><div className="two"><div className="glass panel"><h3>Battery simulation</h3><input type="range" min="0" max="100" value={battery} onChange={e=>setBattery(+e.target.value)}/><div className="battery"><div style={{width:battery+"%"}}/></div><h1 className="orange">{battery}%</h1><p className="muted">Estimated range adjusts with charge level.</p></div><div className="glass panel"><h3>Charging history</h3>{["Today • 7:42 AM • 68%","08 Aug • 6:20 PM • 82%","04 Aug • 8:10 AM • 74%"].map(x=><div className="activity" key={x}><span>{x}</span><i className="bi bi-check-circle-fill good"/></div>)}</div></div></main>}

function Health(){return <main className="page"><span className="eyebrow">VEHICLE DIAGNOSTICS</span><h2>Smart health scan</h2><div className="health-dashboard glass"><div className="health-score-big">93%<small>EXCELLENT</small></div><HealthBars/><button className="primary" onClick={()=>alert("Diagnostic scan complete. No critical issues detected.")}>Run full scan</button></div><div className="two"><div className="glass panel"><h4>Recommendations</h4>{["Rotate tyres in 1,200 km","Check brake pads at next service","Battery condition is excellent"].map(x=><p key={x}>✓ {x}</p>)}</div><div className="glass panel"><h4>Service advisor</h4><p className="muted">Describe a symptom to get a frontend diagnostic suggestion.</p><button className="secondary wide" onClick={()=>location.href="/diagnostics"}>Open diagnostics</button></div></div></main>}

function Diagnostics(){const[problem,setProblem]=useState("Clicking sound while turning");const answers={ "Clicking sound while turning":["CV joint","Steering component","Suspension"],"Car vibrates at high speed":["Wheel balancing","Tyre wear","Alignment"],"Battery drains quickly":["Battery health","Parasitic load","Charging system"]};return <main className="page narrow"><span className="eyebrow">SERVICE ADVISOR</span><h2>Quick diagnostics</h2><div className="glass panel"><select value={problem} onChange={e=>setProblem(e.target.value)}><option>Clicking sound while turning</option><option>Car vibrates at high speed</option><option>Battery drains quickly</option></select><h4>Possible causes</h4>{answers[problem].map((x,i)=><div className="diagnosis" key={x}><span>{i+1}</span>{x}<small>Inspection recommended</small></div>)}<button className="primary wide" onClick={()=>location.href="/service"}>Book Inspection</button></div></main>}

function Dealers(){return <main className="page"><span className="eyebrow">SMART LOCATOR</span><h2>Dealers, service & charging</h2><div className="map-ui glass"><div className="map-center"><i className="bi bi-geo-alt-fill"/></div><div className="map-overlay"><input placeholder="Search Chennai, Trichy, Coimbatore..." /><button className="primary small">Near me</button></div></div><div className="dealer-grid">{["Yash Motors Chennai Premium Center","Yash Motors Trichy Showroom","Yash Motors Coimbatore Service Hub","Yash EV Charging Lounge"].map((x,i)=><div className="glass panel dealer" key={x}><i className={"bi "+(i===3?"bi-lightning-charge":"bi-building")}/><h4>{x}</h4><p>Open today • 9:00 AM – 8:00 PM</p><span>4.{7+i}/5 • {i+2}.{"2"} km away</span><button className="secondary small">View location</button></div>)}</div></main>}

function Documents(){const docs=["RC Certificate","Insurance Policy","PUC Certificate","Warranty Card","Purchase Invoice"];return <main className="page narrow"><span className="eyebrow">DIGITAL DOCUMENT VAULT</span><h2>Your documents</h2><div className="document-grid">{docs.map((x,i)=><div className="glass panel doc-card" key={x}><div className="doc-icon"><i className="bi bi-file-earmark-text"/></div><h4>{x}</h4><span className="good">● Verified</span><p>Updated {i+1} months ago</p><button className="secondary wide">View document</button></div>)}</div></main>}

function Bookings(){const bookings=read("ymBookings",[]);return <main className="page"><div className="page-title"><div><span className="eyebrow">BOOKING CENTER</span><h2>My bookings</h2><p>Test drives, purchases and service appointments.</p></div><button className="primary small" onClick={()=>location.href="/cars"}>Book a car</button></div><div className="booking-list">{[...bookings,{id:"YM-2026-10452",type:"Test Drive",vehicle:"Porsche 911 Carrera",date:"14 Sep 2026 • 4:00 PM",status:"Confirmed"},{id:"YM-2026-10431",type:"Service",vehicle:"BMW X5",date:"12 Sep 2026 • 10:30 AM",status:"Confirmed"}].map((b,i)=><div className="glass booking" key={b.id+i}><div className="booking-id">{b.id}</div><div><span>{b.type}</span><h4>{b.vehicle}</h4><p>{b.date}</p></div><b className="good">{b.status}</b><button className="secondary small">Track</button></div>)}</div></main>}

function Delivery(){const steps=["Booking confirmed","Documents verified","Payment completed","Vehicle preparation","Registration","Delivery"];return <main className="page narrow"><span className="eyebrow">DELIVERY TRACKER</span><h2>Vehicle delivery</h2><div className="glass delivery"><div className="delivery-head"><b>YM-2026-10452</b><span className="good">ETA 18 Sep 2026</span></div>{steps.map((x,i)=><div className={"delivery-step "+(i<4?"done":"")} key={x}><div>{i<4?"✓":i+1}</div><span><b>{x}</b><small>{i<4?"Completed":"Upcoming"}</small></span></div>)}</div></main>}

function Rewards(){return <main className="page narrow"><span className="eyebrow">YASH REWARDS</span><h2>Drive. Earn. Enjoy.</h2><div className="reward-card"><span>GOLD PROGRESS</span><h1>2,450</h1><p>Reward points</p><div className="progress"><i style={{width:"82%"}}/></div><small>550 points to Gold Elite</small></div><div className="stats"><Stat title="Service points" value="+450" sub="This year" icon="tools"/><Stat title="Referral points" value="+800" sub="3 referrals" icon="people"/><Stat title="Review points" value="+200" sub="4 reviews" icon="star"/></div><div className="glass panel"><h4>Ways to earn</h4>{["Book a service • +100 points","Complete a test drive • +150 points","Refer a friend • +300 points","Submit a verified review • +50 points"].map(x=><div className="activity" key={x}>{x}<span className="orange">Earn</span></div>)}</div></main>}

function AutoHub(){return <main className="page"><span className="eyebrow">AUTO HUB</span><h2>Automotive knowledge</h2><div className="article-grid">{[["EV Buying Guide","How to choose an electric car for your daily commute.","ev-front"],["5-Year Ownership","The hidden costs you should calculate before buying.","calculator"],["Tyre Care","Five simple checks that improve safety and efficiency.","circle"],["Road Trip Checklist","Prepare your vehicle before a long-distance drive.","map"],["Insurance Guide","Understand renewals, coverage and claims.","shield-check"],["New Car Tech","Explore modern driver-assistance and connected features.","cpu"]].map(([a,b,i])=><article className="glass article"><i className={"bi bi-"+i}/><span>GUIDE</span><h4>{a}</h4><p>{b}</p><button className="text-btn">Read article →</button></article>)}</div></main>}

function Emergency(){return <main className="page narrow"><span className="eyebrow">24×7 ROAD ASSISTANCE</span><h2>Emergency help</h2><div className="sos glass"><div className="sos-circle">SOS</div><h3>Need immediate assistance?</h3><p>Use the options below to get help with your vehicle.</p><button className="sos-btn" onClick={()=>alert("SOS request started in demo mode.")}>Request SOS</button></div><div className="emergency-grid">{["Roadside Assistance","Flat Tyre","Battery Dead","Fuel Delivery","Towing","Accident Assistance"].map((x,i)=><div className="glass panel" key={x}><i className={"bi bi-"+["life-preserver","circle","battery-half","fuel-pump","truck","shield-exclamation"][i]}/><h4>{x}</h4><button className="secondary small">Request</button></div>)}</div></main>}

function Payments(){return <main className="page narrow"><span className="eyebrow">PAYMENT CENTER</span><h2>Payments & invoices</h2><div className="payment-summary glass"><span>Total paid this year</span><b>₹4,85,720</b><small>12 transactions</small></div><div className="payment-list">{["₹9,999 • Premium Service • 12 Jun 2026","₹2,50,000 • Vehicle Booking • 05 Jun 2026","₹45,000 • Insurance • 02 May 2026","₹1,80,000 • Finance Processing • 20 Apr 2026"].map(x=><div className="glass payment" key={x}><i className="bi bi-receipt"/><span>{x}<small>Paid successfully</small></span><button className="text-btn">Invoice</button></div>)}</div></main>}

function Analytics(){const data=[{m:"Jan",spend:18},{m:"Feb",spend:21},{m:"Mar",spend:17},{m:"Apr",spend:24},{m:"May",spend:19},{m:"Jun",spend:27}];return <main className="page"><span className="eyebrow">PERSONAL ANALYTICS</span><h2>My automotive analytics</h2><div className="stats"><Stat title="Monthly spend" value="₹18,420" sub="↓ 8% vs last month" icon="graph-down"/><Stat title="Fuel" value="₹8,200" sub="45% of spend" icon="fuel-pump"/><Stat title="Service" value="₹4,500" sub="24% of spend" icon="tools"/><Stat title="Efficiency" value="14.8 km/l" sub="↑ 6% improvement" icon="speedometer2"/></div><div className="glass panel"><h4>Monthly ownership spend (₹ thousands)</h4><ResponsiveContainer width="100%" height={330}><BarChart data={data}><CartesianGrid stroke="#ffffff12"/><XAxis dataKey="m" stroke="#8994a8"/><YAxis stroke="#8994a8"/><Tooltip/><Bar dataKey="spend" fill="#ffb347" radius={[6,6,0,0]}/></BarChart></ResponsiveContainer></div></main>}

function Safety(){return <main className="page"><span className="eyebrow">SAFETY CENTER</span><h2>Drive safer</h2><div className="safety-grid">{[["Vehicle Safety","5 Star","Your saved vehicles meet the premium safety baseline.","shield-check"],["Emergency Contacts","3","Family and assistance contacts are ready.","telephone"],["Roadside Assistance","24×7","One-tap help for breakdowns and incidents.","life-preserver"],["Insurance","Valid","Your current policy is active.","file-earmark-check"]].map(([a,b,c,i])=><div className="glass panel safety-card" key={a}><i className={"bi bi-"+i}/><span>{a}</span><h2>{b}</h2><p>{c}</p></div>)}</div><div className="glass panel"><h4>Accident checklist</h4>{["Move to a safe location if possible","Contact emergency services when necessary","Document the scene safely","Notify your insurer","Request roadside assistance"].map(x=><p key={x}>✓ {x}</p>)}</div></main>}

function Support(){const[messages,setMessages]=useState([{from:"ai",text:"Hi! I’m Yash AI. Ask me about cars, EMI, service, EVs or ownership."}]),[q,setQ]=useState("");const send=()=>{if(!q.trim())return;const question=q;setQ("");const lower=question.toLowerCase();let reply=lower.includes("budget")?"Tell me your budget, body type and fuel preference. I can create a shortlist.":lower.includes("emi")?"Open Finance to calculate your exact monthly EMI.":lower.includes("service")?"I recommend checking Service Center for booking and Diagnostics for symptoms.":"I can help you explore cars, compare models, estimate ownership cost and manage your garage.";setMessages(x=>[...x,{from:"user",text:question},{from:"ai",text:reply}])};return <main className="page narrow"><span className="eyebrow">YASH AI</span><h2>Personal automotive assistant</h2><div className="ai-shell glass"><div className="ai-head"><div className="ai-orb"><i className="bi bi-robot"/></div><div><b>Yash AI Assistant</b><small>Online • Automotive support</small></div></div><div className="chat-history">{messages.map((m,i)=><div className={"bubble "+m.from} key={i}>{m.text}</div>)}</div><div className="chat-input"><input value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Ask anything about cars..."/><button className="primary" onClick={send}><i className="bi bi-send"/></button></div></div></main>}

function Compare({compare}){const selected=cars.filter(c=>compare.includes(c.id));return <main className="page"><span className="eyebrow">SIDE-BY-SIDE</span><h2>Compare vehicles</h2>{selected.length?<div className="table-box glass"><table><thead><tr><th>Feature</th>{selected.map(c=><th key={c.id}>{c.brand} {c.name}</th>)}</tr></thead><tbody>{[["Price",...selected.map(c=>"₹"+money(c.price))],["Category",...selected.map(c=>c.cat)],["Powertrain",...selected.map(c=>c.fuel)],["Power",...selected.map(c=>c.power)],["Range / Mileage",...selected.map(c=>c.range)],["Safety",...selected.map(()=>"5 Star")]].map(r=><tr key={r[0]}>{r.map((x,i)=><td key={i}>{i?<span>{x}</span>:<b>{x}</b>}</td>)}</tr>)}</tbody></table></div>:<div className="empty glass">Select up to three cars from the showroom.</div>}</main>}

function Profile({user}){return <main className="page narrow"><span className="eyebrow">ACCOUNT CENTER</span><h2>My profile</h2><div className="profile glass"><div className="avatar">{user?.name?.[0]||"Y"}</div><h3>{user?.name||"Yash Customer"}</h3><p>{user?.email||"customer@yashmotors.com"}</p><div className="profile-grid"><div><b>18</b><small>Bookings</small></div><div><b>7</b><small>Saved Cars</small></div><div><b>2,450</b><small>Points</small></div></div><button className="primary wide" onClick={()=>location.href="/settings"}>Account Settings</button></div></main>}

function Settings(){const[dark,setDark]=useState(read("ymDark",true)),[accent,setAccent]=useState(read("ymAccent","orange"));useEffect(()=>{document.documentElement.dataset.theme=dark?"dark":"light";document.documentElement.dataset.accent=accent;write("ymDark",dark);write("ymAccent",accent)},[dark,accent]);return <main className="page narrow"><span className="eyebrow">PERSONALIZATION</span><h2>Settings</h2><div className="glass panel settings"><label>Appearance<select value={dark?"dark":"light"} onChange={e=>setDark(e.target.value==="dark")}><option value="dark">Dark</option><option value="light">Light</option></select></label><label>Accent<select value={accent} onChange={e=>setAccent(e.target.value)}><option value="orange">Sunset Orange</option><option value="blue">Electric Blue</option><option value="green">Emerald Green</option></select></label><label className="toggle">Push notifications <input type="checkbox" defaultChecked/></label><label className="toggle">Service reminders <input type="checkbox" defaultChecked/></label><label className="toggle">Price-drop alerts <input type="checkbox" defaultChecked/></label></div></main>}

function Login({setUser}){const navigate=useNavigate(),[name,setName]=useState(""),[email,setEmail]=useState("");return <section className="login"><div className="login-card glass"><div className="brand center"><span className="brand-logo"><i className="bi bi-car-front-fill"/></span><span><b>YASH MOTORS</b><small>ULTIMATE MOBILITY</small></span></div><h2>Enter your world</h2><p>Frontend demo authentication — no backend required.</p><input placeholder="Full name" value={name} onChange={e=>setName(e.target.value)}/><input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)}/><input type="password" placeholder="Password"/><button className="primary wide" onClick={()=>{const u={name:name||"Yash Customer",email:email||"customer@yashmotors.com",role:email?.includes("admin")?"admin":"user"};write("ymUser",u);setUser(u);navigate("/")}}>Continue securely</button><small>Tip: use an email containing “admin” to preview the Admin Dashboard.</small></div></section>}

function Admin(){const data=[{m:"Jan",v:18},{m:"Feb",v:25},{m:"Mar",v:32},{m:"Apr",v:29},{m:"May",v:41},{m:"Jun",v:48}];return <main className="page"><div className="page-title"><div><span className="eyebrow">CONTROL CENTER</span><h2>Admin dashboard</h2><p>Inventory, users, bookings and business analytics.</p></div><span className="good">● SYSTEM ONLINE</span></div><div className="stats"><Stat title="Revenue" value="₹4.8Cr" sub="+18.4%" icon="graph-up"/><Stat title="Users" value="2,845" sub="+12%" icon="people"/><Stat title="Bookings" value="438" sub="+21%" icon="calendar-check"/><Stat title="Inventory" value="156" sub="50 featured" icon="car-front"/></div><div className="admin-grid"><div className="glass panel"><h4>Booking trend</h4><ResponsiveContainer width="100%" height={300}><LineChart data={data}><CartesianGrid stroke="#ffffff12"/><XAxis dataKey="m" stroke="#8994a8"/><YAxis stroke="#8994a8"/><Tooltip/><Line type="monotone" dataKey="v" stroke="#ffb347" strokeWidth={3}/></LineChart></ResponsiveContainer></div><div className="glass panel"><h4>Quick actions</h4>{["Add vehicle","Manage bookings","Manage users","Review service tickets","Create promotion","Export analytics"].map(x=><button className="admin-action" key={x}>{x}<i className="bi bi-arrow-right"/></button>)}</div></div></main>}

function App(){
  const [user,setUser]=useState(()=>read("ymUser",null));
  const [wishlist,setWishlist]=useState(()=>read("ymWishlist",[]));
  const [compare,setCompare]=useState([]);
  const [cart,setCart]=useState(()=>read("ymCart",[]));
  useEffect(()=>write("ymWishlist",wishlist),[wishlist]);
  useEffect(()=>write("ymCart",cart),[cart]);
  return <BrowserRouter><Layout user={user} setUser={setUser}><Routes>
    <Route path="/" element={<Dashboard user={user}/>}/>
    <Route path="/login" element={<Login setUser={setUser}/>}/>
    <Route path="/cars" element={<CarsPage wishlist={wishlist} setWishlist={setWishlist} compare={compare} setCompare={setCompare}/>}/>
    <Route path="/cars/:id" element={<CarDetails cart={cart} setCart={setCart}/>}/>
    <Route path="/compare" element={<Compare compare={compare}/>}/>
    <Route path="/ai-recommend" element={<AIRecommend/>}/>
    <Route path="/garage" element={<Garage/>}/>
    <Route path="/health" element={<Health/>}/>
    <Route path="/diagnostics" element={<Diagnostics/>}/>
    <Route path="/fuel" element={<Fuel/>}/>
    <Route path="/ownership" element={<Ownership/>}/>
    <Route path="/ev" element={<EV/>}/>
    <Route path="/service" element={<Service/>}/>
    <Route path="/finance" element={<Finance/>}/>
    <Route path="/dealers" element={<Dealers/>}/>
    <Route path="/documents" element={<Documents/>}/>
    <Route path="/bookings" element={<Bookings/>}/>
    <Route path="/delivery" element={<Delivery/>}/>
    <Route path="/rewards" element={<Rewards/>}/>
    <Route path="/autohub" element={<AutoHub/>}/>
    <Route path="/emergency" element={<Emergency/>}/>
    <Route path="/payments" element={<Payments/>}/>
    <Route path="/analytics" element={<Analytics/>}/>
    <Route path="/safety" element={<Safety/>}/>
    <Route path="/support" element={<Support/>}/>
    <Route path="/profile" element={<Profile user={user}/>}/>
    <Route path="/settings" element={<Settings/>}/>
    <Route path="/admin" element={<Admin/>}/>
  </Routes></Layout></BrowserRouter>;
}
export default App;
