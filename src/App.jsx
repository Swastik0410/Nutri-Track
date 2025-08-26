import { useEffect, useMemo, useState } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";

/* =========================
   Shared UI
========================= */
function Navbar() {
  const location = useLocation();
  const isActive = (path) =>
    location.pathname === path ? "text-green-400" : "text-green-500";

  return (
   <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200 shadow-sm">
  <div className="max-w-full mx-2.5 px-1 py-1 flex items-center justify-between">
    
    {/* Logo + Title */}
    <div className="flex items-center gap-1">
      
      <h1 className="m-0 text-2xl font-semibold text-green-600">Nutri-Track</h1>
    </div>

    {/* Nav Links */}
    <div className="flex items-end  gap-6 text-sm font-semibold">
      <Link className={`${isActive("/")} hover:text-green-400 text-xl transition-colors`} to="/">Home</Link>
      
      <Link className={`${isActive("/contact")} hover:text-green-400 text-xl transition-colors`} to="/contact">Contact</Link>
      <Link className={`${isActive("/tracker")} hover:text-green-400 text-xl transition-colors`} to="/tracker">Tracker</Link>
    </div>
  </div>
</nav>

  );
}

function PageShell({ children }) {
  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-gray-100 to-blue-50 text-gray-800">
      {children}
      <footer className="text-center py-6 bg-white border-t text-gray-600">
        © {new Date().getFullYear()}Nutri-Track. All rights reserved.
      </footer>
    </div>
  );
}

/* =========================
   Landing
========================= */
function Landing() {
  return (
    <>
      {/* Hero */}
      <section
        id="home"
        className="text-white text-center px-5 py-24 sm:py-28"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1546069901-ba9599a7e63c)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="max-w-4xl mx-auto animate-fade-in">
          <h2 className="text-3xl sm:text-5xl font-bold mb-4">Track Your Calories Effortlessly</h2>
          <p className="text-base sm:text-lg text-white/90 mb-6">
            Stay healthy and monitor your diet daily with our simple and intuitive calorie tracking tool.
          </p>
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <Link
              to="/tracker"
              className="px-5 py-3 rounded-md text-white font-semibold bg-green-600 hover:bg-green-700 active:scale-95 transition-transform shadow"
            >
              Get Started
            </Link>
            <button
              onClick={() => alert(" Coming to Play Store soon...")}
              className="px-5 py-3 rounded-md text-white font-semibold bg-green-600 hover:bg-green-700 active:scale-95 transition-transform shadow"
            >
              Coming to Playstore Soon...
            </button>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-16 px-5">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-3xl font-semibold mb-4 text-green-600">About</h3>
          <p className="text-gray-600 leading-7">
            The Nutri-Track app is designed to help you monitor your daily calorie intake and maintain a healthy
            lifestyle. Whether you're looking to lose weight, gain muscle, or simply stay on track with your nutrition
            goals, this app makes it easy.
          </p>
        </div>
      </section>
    </>
  );
}

/* =========================
   Tracker
========================= */
function Tracker() {
  // ≈100 preset foods (per serving unless noted). Values are approximate.
  const presetFoods = useMemo(
    () => [
      // Fruits (20)
      { label: "Apple (95 cal)", value: 95 },
      { label: "Banana (105 cal)", value: 105 },
      { label: "Mango (180 cal)", value: 180 },
      { label: "Orange (62 cal)", value: 62 },
      { label: "Papaya (120 cal)", value: 120 },
      { label: "Watermelon (85 cal)", value: 85 },
      { label: "Grapes (70 cal)", value: 70 },
      { label: "Pineapple (82 cal)", value: 82 },
      { label: "Strawberries (50 cal)", value: 50 },
      { label: "Guava (68 cal)", value: 68 },
      { label: "Pomegranate (120 cal)", value: 120 },
      { label: "Kiwi (42 cal)", value: 42 },
      { label: "Blueberries (57 cal)", value: 57 },
      { label: "Pear (100 cal)", value: 100 },
      { label: "Peach (59 cal)", value: 59 },
      { label: "Muskmelon (60 cal)", value: 60 },
      { label: "Dates (66 cal)", value: 66 },
      { label: "Fig (74 cal)", value: 74 },
      { label: "Coconut water (45 cal)", value: 45 },
      { label: "Lemon (17 cal)", value: 17 },

      // Vegetables / sides (18)
      { label: "Cucumber (16 cal)", value: 16 },
      { label: "Tomato (22 cal)", value: 22 },
      { label: "Onion (40 cal)", value: 40 },
      { label: "Carrot (41 cal)", value: 41 },
      { label: "Beetroot (43 cal)", value: 43 },
      { label: "Spinach (23 cal)", value: 23 },
      { label: "Broccoli (55 cal)", value: 55 },
      { label: "Cauliflower (50 cal)", value: 50 },
      { label: "Green Peas (80 cal)", value: 80 },
      { label: "Corn (96 cal)", value: 96 },
      { label: "Mixed Veg Sabzi (150 cal)", value: 150 },
      { label: "Bhindi Masala (170 cal)", value: 170 },
      { label: "Baingan Bharta (200 cal)", value: 200 },
      { label: "Aloo Gobi (220 cal)", value: 220 },
      { label: "Palak Paneer (280 cal)", value: 280 },
      { label: "Matar Paneer (320 cal)", value: 320 },
      { label: "Paneer Bhurji (300 cal)", value: 300 },
      { label: "Chana Masala (260 cal)", value: 260 },

      // Indian staples (24)
      { label: "Chapati (230 cal)", value: 230 },
      { label: "Paratha (280 cal)", value: 280 },
      { label: "Butter Naan (300 cal)", value: 300 },
      { label: "Tandoori Roti (180 cal)", value: 180 },
      { label: "Poori (150 cal)", value: 150 },
      { label: "Plain Dosa (150 cal)", value: 150 },
      { label: "Masala Dosa (400 cal)", value: 400 },
      { label: "Idli (60 cal)", value: 60 },
      { label: "Vada (190 cal)", value: 190 },
      { label: "Upma (180 cal)", value: 180 },
      { label: "Uttapam (250 cal)", value: 250 },
      { label: "Pongal (250 cal)", value: 250 },
      { label: "Rice Bowl (150 cal)", value: 150 },
      { label: "Jeera Rice (220 cal)", value: 220 },
      { label: "Pulao (250 cal)", value: 250 },
      { label: "Biryani (350 cal)", value: 350 },
      { label: "Curd Rice (210 cal)", value: 210 },
      { label: "Lemon Rice (240 cal)", value: 240 },
      { label: "Khichdi (220 cal)", value: 220 },
      { label: "Plain Dal (200 cal)", value: 200 },
      { label: "Dal Tadka (260 cal)", value: 260 },
      { label: "Rajma (240 cal)", value: 240 },
      { label: "Chole (250 cal)", value: 250 },
      { label: "Sambar (120 cal)", value: 120 },

      // Snacks / street food (18)
      { label: "Samosa (250 cal)", value: 250 },
      { label: "Pakora (150 cal)", value: 150 },
      { label: "Pav Bhaji (400 cal)", value: 400 },
      { label: "Bhel Puri (180 cal)", value: 180 },
      { label: "Sev Puri (220 cal)", value: 220 },
      { label: "Vada Pav (300 cal)", value: 300 },
      { label: "Poha (120 cal)", value: 120 },
      { label: "Kachori (200 cal)", value: 200 },
      { label: "Dabeli (320 cal)", value: 320 },
      { label: "Dahi Puri (190 cal)", value: 190 },
      { label: "Aloo Tikki (220 cal)", value: 220 },
      { label: "Chole Bhature (600 cal)", value: 600 },
      { label: "Egg Roll (320 cal)", value: 320 },
      { label: "Paneer Roll (380 cal)", value: 380 },
      { label: "Chicken Roll (420 cal)", value: 420 },
      { label: "Momos (6 pcs) (280 cal)", value: 280 },
      { label: "Kathi Roll (450 cal)", value: 450 },
      { label: "Maggi (1 pack) (350 cal)", value: 350 },

      // Sweets / desserts (14)
      { label: "Gulab Jamun (150 cal)", value: 150 },
      { label: "Rasgulla (120 cal)", value: 120 },
      { label: "Jalebi (150 cal)", value: 150 },
      { label: "Kheer (250 cal)", value: 250 },
      { label: "Ladoo (200 cal)", value: 200 },
      { label: "Barfi (180 cal)", value: 180 },
      { label: "Halwa (350 cal)", value: 350 },
      { label: "Shrikhand (250 cal)", value: 250 },
      { label: "Kulfi (220 cal)", value: 220 },
      { label: "Ice Cream (210 cal)", value: 210 },
      { label: "Sandesh (140 cal)", value: 140 },
      { label: "Mysore Pak (260 cal)", value: 260 },
      { label: "Puran Poli (300 cal)", value: 300 },
      { label: "Chikki (180 cal)", value: 180 },

      // Western mains / fast food (16)
      { label: "Pizza Slice (285 cal)", value: 285 },
      { label: "Burger (354 cal)", value: 354 },
      { label: "Cheeseburger (450 cal)", value: 450 },
      { label: "Grilled Sandwich (250 cal)", value: 250 },
      { label: "Paneer Sandwich (320 cal)", value: 320 },
      { label: "Club Sandwich (400 cal)", value: 400 },
      { label: "French Fries (365 cal)", value: 365 },
      { label: "Pasta (220 cal)", value: 220 },
      { label: "White Sauce Pasta (360 cal)", value: 360 },
      { label: "Red Sauce Pasta (300 cal)", value: 300 },
      { label: "Garlic Bread (180 cal)", value: 180 },
      { label: "Hot Dog (290 cal)", value: 290 },
      { label: "Fried Chicken (320 cal)", value: 320 },
      { label: "Chicken Breast (250 cal)", value: 250 },
      { label: "Omelette (2 eggs) (180 cal)", value: 180 },
      { label: "Scrambled Eggs (200 cal)", value: 200 },

      // Beverages (12)
      { label: "Milk (150 cal)", value: 150 },
      { label: "Lassi (250 cal)", value: 250 },
      { label: "Mango Lassi (300 cal)", value: 300 },
      { label: "Buttermilk (Chaas) (80 cal)", value: 80 },
      { label: "Tea with Sugar (100 cal)", value: 100 },
      { label: "Coffee with Milk (120 cal)", value: 120 },
      { label: "Cold Drink (150 cal)", value: 150 },
      { label: "Fresh Juice (110 cal)", value: 110 },
      { label: "Smoothie (200 cal)", value: 200 },
      { label: "Protein Shake (200 cal)", value: 200 },
      { label: "Beer (154 cal)", value: 154 },
      { label: "Whisky (250 cal)", value: 250 },

      // Catch-all
      { label: "Other (Custom food)", value: "other" },
    ],
    []
  );

  const [selected, setSelected] = useState("");
  const [quantity, setQuantity] = useState(1); // servings/pieces for preset items
  const [items, setItems] = useState(() => {
    const raw = localStorage.getItem("calorie_items");
    return raw ? JSON.parse(raw) : [];
  });

  const total = useMemo(() => items.reduce((sum, it) => sum + it.calories, 0), [items]);

  useEffect(() => {
    localStorage.setItem("calorie_items", JSON.stringify(items));
  }, [items]);

  // Custom food (per 100g) section
  const [customName, setCustomName] = useState("");
  const [customPer100, setCustomPer100] = useState("");
  const [customQty, setCustomQty] = useState("");

  const isOther = selected === "other";

  const addItem = () => {
    if (isOther) {
      const per100 = Number(customPer100);
      const qty = Number(customQty);
      const calories = (per100 * qty) / 100;

      if (!customName || !per100 || !qty) {
        alert("Please fill all fields for custom food!");
        return;
      }

      setItems((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          label: `${customName} x${qty}g`,
          calories: Number(calories.toFixed(2)),
        },
      ]);
      setCustomName("");
      setCustomPer100("");
      setCustomQty("");
      setSelected("");
      return;
    }

    if (!selected) return;
    const option = presetFoods.find((f) => String(f.value) === String(selected));
    if (!option) return;

    const qty = Number(quantity) || 1;
    const calories = Number(option.value) * qty;

    setItems((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        label: `${option.label.split("(")[0]} x${qty}`,
        calories,
      },
    ]);
    setSelected("");
    setQuantity(1);
  };

  const removeItem = (id) => setItems((prev) => prev.filter((i) => i.id !== id));
  const clearAll = () => setItems([]);

  return (
    <section
      className="min-h-[calc(100vh-120px)] flex items-center justify-center px-4"
      style={{
        backgroundImage: "url(https://images.unsplash.com/photo-1546069901-ba9599a7e63c)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="w-full max-w-xl bg-black/70 text-white p-8 rounded-2xl shadow-2xl animate-slide-up">
        <h1 className="text-3xl font-bold text-green-500 mb-5 text-center">Calorie Tracker</h1>

        {/* Food & Quantity */}
        <div className="flex gap-2 mb-3">
          <select
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
            className="flex-1 bg-neutral-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="">-- Select Food --</option>

            {/* Optional: category-ish grouping by order above */}
            <optgroup label="Fruits">
              {presetFoods.slice(0, 20).map((f) => (
                <option key={f.label} value={f.value} className="bg-white text-gray-900">
                  {f.label}
                </option>
              ))}
            </optgroup>
            <optgroup label="Vegetables & Sides">
              {presetFoods.slice(20, 38).map((f) => (
                <option key={f.label} value={f.value} className="bg-white text-gray-900">
                  {f.label}
                </option>
              ))}
            </optgroup>
            <optgroup label="Indian Staples">
              {presetFoods.slice(38, 62).map((f) => (
                <option key={f.label} value={f.value} className="bg-white text-gray-900">
                  {f.label}
                </option>
              ))}
            </optgroup>
            <optgroup label="Snacks & Street Food">
              {presetFoods.slice(62, 80).map((f) => (
                <option key={f.label} value={f.value} className="bg-white text-gray-900">
                  {f.label}
                </option>
              ))}
            </optgroup>
            <optgroup label="Sweets & Desserts">
              {presetFoods.slice(80, 94).map((f) => (
                <option key={f.label} value={f.value} className="bg-white text-gray-900">
                  {f.label}
                </option>
              ))}
            </optgroup>
            <optgroup label="Western / Fast Food / Eggs">
              {presetFoods.slice(94, 110).map((f) => (
                <option key={f.label} value={f.value} className="bg-white text-gray-900">
                  {f.label}
                </option>
              ))}
            </optgroup>
            <optgroup label="Beverages">
              {presetFoods.slice(110, 122).map((f) => (
                <option key={f.label} value={f.value} className="bg-white text-gray-900">
                  {f.label}
                </option>
              ))}
            </optgroup>

            {/* The last item is "Other" */}
            <option value="other" className="bg-white text-gray-900">
              Other (Custom food)
            </option>
          </select>

          {!isOther && (
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-24 bg-neutral-800 text-white rounded-lg px-3 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          )}
        </div>

        {/* Custom fields (per 100g) */}
        {isOther && (
          <div className="space-y-3 mb-2">
            <input
              type="text"
              placeholder="Enter food name"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              className="w-full bg-neutral-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="number"
              placeholder="Enter calories per 100g"
              value={customPer100}
              onChange={(e) => setCustomPer100(e.target.value)}
              className="w-full bg-neutral-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="number"
              placeholder="Enter quantity (in grams)"
              value={customQty}
              onChange={(e) => setCustomQty(e.target.value)}
              className="w-full bg-neutral-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        )}

        <button
          onClick={addItem}
          className="w-full mt-1 bg-green-600 hover:bg-green-700 rounded-lg px-4 py-3 font-semibold text-white active:scale-95 transition"
        >
          Add
        </button>

        {/* List */}
        <ul className="list-none p-0 mt-5 space-y-2 max-h-56 overflow-y-auto text-left">
          {items.map((it) => (
            <li
              key={it.id}
              className="bg-black/50 rounded-lg px-4 py-2 flex items-center justify-between"
            >
              <span className="text-base">{it.label}</span>
              <div className="flex items-center gap-3">
                <span className="font-semibold">{it.calories} cal</span>
                <button
                  onClick={() => removeItem(it.id)}
                  className="text-xs px-2 py-1 rounded bg-white/10 hover:bg-white/20"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
          {items.length === 0 && (
            <li className="text-center text-white/70">No items yet — add something above.</li>
          )}
        </ul>

        {/* Total */}
        <div className="mt-5 font-bold text-lg text-yellow-300 text-center">
          Total Calories: <span>{total.toFixed(2)}</span> cal
        </div>

        {/* Actions */}
        {items.length > 0 && (
          <div className="mt-4 flex justify-end">
            <button
              onClick={clearAll}
              className="text-sm underline text-white/80 hover:text-white"
            >
              Clear all
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* =========================
   Contact
========================= */
function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const submit = () => {
    if (name && email && message) {
      alert(`Thank you for reaching out, ${name}! We will get back to you shortly.`);
      setName("");
      setEmail("");
      setMessage("");
    } else {
      alert("Please fill out all fields.");
    }
  };

  return (
    <section className="py-14 px-5">
      <div className="max-w-3xl mx-auto text-center">
        <h3 className="text-3xl font-semibold mb-6 text-green-600">Contact Us</h3>
        <p className="text-gray-600 mb-8">
          If you have any questions or need assistance, feel free to reach out to us. We’d love to hear from you!
        </p>
        <div className="text-left bg-white border rounded-2xl p-6 shadow">
          <div className="grid gap-4">
            <input
              className="w-full border rounded-lg px-4 py-3"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="email"
              className="w-full border rounded-lg px-4 py-3"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <textarea
              rows={4}
              className="w-full border rounded-lg px-4 py-3"
              placeholder="Your Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button
              onClick={submit}
              className="self-start bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg px-5 py-3"
            >
              Send Message
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================
   App Root
========================= */
export default function App() {
  return (
   <>
      <style>{`
        /* Simple keyframes to mirror your HTML animations */
        @keyframes fade-in { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slide-up { from { transform: translateY(50px); opacity: 0 } to { transform: translateY(0); opacity: 1 } }
        .animate-fade-in { animation: fade-in 2s ease-in-out both }
        .animate-slide-up { animation: slide-up 1s ease-out both }
      `}</style>
      <PageShell>
        <Navbar />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/tracker" element={<Tracker />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </PageShell>
    </>
  );
}
