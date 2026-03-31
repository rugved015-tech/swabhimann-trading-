import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  ShoppingCart,
  Heart,
  Bell,
  Store,
  Package,
  Star,
  MessageCircle,
  BarChart3,
  Menu,
  X,
  ChevronRight,
  Filter,
  Wallet,
  Tag,
  GraduationCap,
  UserCircle2,
} from "lucide-react";

const categories = [
  "Art related",
  "Fabric",
  "Stitching",
  "Embroidery",
  "Fabric painting",
  "Cake & chocolate baking",
  "Molds",
  "Lippan art",
  "Nail art",
  "Parlour related",
];

const vendors = [
  {
    id: 1,
    name: "ThreadBloom",
    bio: "Embroidery, fabric and stitching essentials for creators and workshops.",
    rating: 4.8,
  },
  {
    id: 2,
    name: "LippanAura",
    bio: "Mirrors, clay, decorative bases and loose lippan materials for detailed craft work.",
    rating: 4.7,
  },
  {
    id: 3,
    name: "BakeNest",
    bio: "Cake, chocolate, mold and baking materials for home bakers, classes and businesses.",
    rating: 4.9,
  },
];

const products = [
  {
    id: 101,
    name: "Silk Embroidery Thread Reel",
    category: "Embroidery",
    type: "Raw Material",
    price: 89,
    rating: 4.8,
    vendorId: 1,
    badge: "Best Seller",
    low: true,
    desc: "Smooth finish silk thread reel suitable for hand embroidery, detailing and decorative stitching.",
    details: ["Length: 100 meters", "Finish: Soft sheen", "Use: Hand embroidery and thread work"],
    bulk: "Buy 10 or more reels and save more",
  },
  {
    id: 102,
    name: "Cotton Fabric Meter Roll",
    category: "Fabric",
    type: "Raw Material",
    price: 149,
    rating: 4.6,
    vendorId: 1,
    badge: "Popular",
    low: false,
    desc: "Breathable cotton fabric sold by the meter for stitching, practice work and craft projects.",
    details: ["Width: 44 inches", "Unit: Per meter", "Use: Apparel, craft and workshop use"],
    bulk: "Discount available on 20+ meters",
  },
  {
    id: 103,
    name: "Lippan Mirror Assorted Pack",
    category: "Lippan art",
    type: "Raw Material",
    price: 259,
    rating: 4.7,
    vendorId: 2,
    badge: "Trending",
    low: true,
    desc: "Round and geometric decorative mirrors for lippan art, wall panels and festive designs.",
    details: ["Pieces: Mixed sizes", "Finish: Reflective glass", "Use: Lippan and décor work"],
    bulk: "Bulk rates available for workshop orders",
  },
  {
    id: 104,
    name: "Decorative Clay Compound",
    category: "Art related",
    type: "Raw Material",
    price: 199,
    rating: 4.5,
    vendorId: 2,
    badge: "In Demand",
    low: false,
    desc: "Ready-to-use clay compound for texture work, lippan borders and artistic decorative surfaces.",
    details: ["Weight: 500g", "Texture: Smooth blend", "Use: Surface work and design outlines"],
    bulk: "Special pricing above 15 units",
  },
  {
    id: 105,
    name: "Silicone Chocolate Mold",
    category: "Molds",
    type: "Raw Material",
    price: 299,
    rating: 4.9,
    vendorId: 3,
    badge: "Top Rated",
    low: true,
    desc: "Flexible silicone mold for chocolate, fondant and small dessert shaping with easy release.",
    details: ["Material: Food-grade silicone", "Reusable: Yes", "Use: Chocolates and dessert shaping"],
    bulk: "Buy 12 or more for better pricing",
  },
  {
    id: 106,
    name: "Cake Decorating Nozzle Set",
    category: "Cake & chocolate baking",
    type: "Kit",
    price: 899,
    rating: 4.8,
    vendorId: 3,
    badge: "New Arrival",
    low: false,
    desc: "Multi-piece decorating set with nozzles and piping tools for cake finishing and bakery classes.",
    details: ["Pieces: 18", "Material: Stainless steel and food-safe plastic", "Use: Frosting and decorative piping"],
    bulk: "Cart discounts available on larger orders",
  },
  {
    id: 107,
    name: "Nail Art Brush Set",
    category: "Nail art",
    type: "Kit",
    price: 499,
    rating: 4.6,
    vendorId: 3,
    badge: "Seller Pick",
    low: false,
    desc: "Fine brush assortment for salon detailing, beginner practice and nail art design work.",
    details: ["Pieces: 7", "Use: Lining and detailing", "Suitable for: Beginner and professional use"],
    bulk: "Bulk pricing available for salon orders",
  },
];

const courses = [
  {
    id: 1,
    name: "Embroidery Basics Workshop",
    reward: "Get a coupon for your next order",
    price: 1499,
  },
  {
    id: 2,
    name: "Lippan Art Masterclass",
    reward: "Use the earned coupon on materials or another course",
    price: 1999,
  },
  {
    id: 3,
    name: "Cake Decoration Course",
    reward: "Course completion unlocks a customer-only coupon",
    price: 2499,
  },
];

const allOrders = [
  {
    id: "SWA-1001",
    customer: "Aarav Shah",
    items: ["Silk Embroidery Thread Reel", "Cotton Fabric Meter Roll"],
    vendor: "ThreadBloom",
    total: 948,
    status: "Packed",
    address: "Pune, Maharashtra",
  },
  {
    id: "SWA-1002",
    customer: "Mira Joshi",
    items: ["Lippan Mirror Assorted Pack"],
    vendor: "LippanAura",
    total: 259,
    status: "Accepted by Vendor",
    address: "Mumbai, Maharashtra",
  },
  {
    id: "SWA-1003",
    customer: "Rhea Patil",
    items: ["Silicone Chocolate Mold", "Cake Decorating Nozzle Set"],
    vendor: "BakeNest",
    total: 1198,
    status: "Out for Delivery",
    address: "Nagpur, Maharashtra",
  },
  {
    id: "SWA-1004",
    customer: "Rhea Patil",
    items: ["Nail Art Brush Set"],
    vendor: "BakeNest",
    total: 499,
    status: "Delivered",
    address: "Nagpur, Maharashtra",
  },
];

const customerOrdersByUser = {
  customer: [
    {
      id: "SWA-1003",
      items: ["Silicone Chocolate Mold", "Cake Decorating Nozzle Set"],
      vendor: "BakeNest",
      total: 1198,
      status: "Out for Delivery",
    },
    {
      id: "SWA-1007",
      items: ["Lippan Mirror Assorted Pack"],
      vendor: "LippanAura",
      total: 259,
      status: "Delivered",
    },
  ],
};

const customerCoupons = [
  { id: 1, code: "COURSE100", value: "₹100 off", use: "Applicable on products or courses", expiry: "Valid till 30 June 2026" },
  { id: 2, code: "LEARN10", value: "10% off", use: "Minimum order applies", expiry: "Valid till 15 July 2026" },
];

const statusColors = {
  "Order Placed": "bg-stone-100 text-stone-700",
  "Accepted by Vendor": "bg-orange-100 text-orange-800",
  Packed: "bg-amber-100 text-amber-800",
  Shipped: "bg-blue-100 text-blue-800",
  "Out for Delivery": "bg-violet-100 text-violet-800",
  Delivered: "bg-green-100 text-green-800",
  Cancelled: "bg-red-100 text-red-800",
};

function rupee(n) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}

function Card({ children, className = "" }) {
  return <div className={`rounded-3xl border border-stone-200 bg-white shadow-sm ${className}`}>{children}</div>;
}

function SectionTitle({ eyebrow, title, right }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <div>
        <div className="text-xs font-semibold uppercase tracking-[0.25em] text-stone-500">{eyebrow}</div>
        <h2 className="mt-2 text-2xl font-bold text-stone-900 md:text-3xl">{title}</h2>
      </div>
      {right}
    </div>
  );
}

function getTopProducts(orderList) {
  const counts = {};
  orderList.forEach((order) => {
    order.items.forEach((item) => {
      counts[item] = (counts[item] || 0) + 1;
    });
  });
  return Object.entries(counts)
    .map(([name, sold]) => ({ name, sold }))
    .sort((a, b) => b.sold - a.sold);
}

function getVendorStats() {
  return vendors.map((vendor) => {
    const vendorOrders = allOrders.filter((order) => order.vendor === vendor.name);
    const totalSales = vendorOrders.reduce((sum, order) => sum + order.total, 0);
    return {
      name: vendor.name,
      totalSales,
      totalOrders: vendorOrders.length,
      products: products.filter((p) => p.vendorId === vendor.id).length,
    };
  }).sort((a, b) => b.totalSales - a.totalSales);
}

function Navbar({ view, setView, mobileOpen, setMobileOpen, role, setRole }) {
  const publicLinks = ["Home", "Shop", "Vendors", "Courses", "About", "Contact"];
  const roleLinks = {
    customer: [{ key: "Customer", label: "My Account" }],
    vendor: [{ key: "Vendor", label: "Vendor Dashboard" }],
    admin: [{ key: "Admin", label: "Admin Dashboard" }],
  };

  const links = [...publicLinks.map((x) => ({ key: x, label: x })), ...(role ? roleLinks[role] : [])];

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/70 bg-[rgba(255,250,245,0.92)] backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
        <button className="flex items-center gap-3 text-left" onClick={() => setView("Home")}>
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-stone-900 text-amber-50 shadow-sm">
            <Store className="h-5 w-5" />
          </div>
          <div>
            <div className="text-lg font-black tracking-tight text-stone-900">Swabhimann Trading</div>
            <div className="text-xs text-stone-500">Creative supplies marketplace</div>
          </div>
        </button>

        <nav className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <button
              key={link.key}
              onClick={() => setView(link.key)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${view === link.key ? "bg-stone-900 text-white" : "text-stone-700 hover:bg-stone-200/70"}`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <button className="rounded-full p-2 hover:bg-stone-200/70"><Search className="h-5 w-5 text-stone-700" /></button>
          <button className="rounded-full p-2 hover:bg-stone-200/70"><Heart className="h-5 w-5 text-stone-700" /></button>
          <button className="rounded-full p-2 hover:bg-stone-200/70"><Bell className="h-5 w-5 text-stone-700" /></button>
          <div className="flex items-center gap-2 rounded-full border border-stone-200 bg-white px-2 py-1">
            <button onClick={() => { setRole(null); setView("Home"); }} className={`rounded-full px-3 py-2 text-xs font-semibold ${role === null ? "bg-stone-900 text-white" : "text-stone-600"}`}>Guest</button>
            <button onClick={() => { setRole("customer"); setView("Customer"); }} className={`rounded-full px-3 py-2 text-xs font-semibold ${role === "customer" ? "bg-stone-900 text-white" : "text-stone-600"}`}>Customer</button>
            <button onClick={() => { setRole("vendor"); setView("Vendor"); }} className={`rounded-full px-3 py-2 text-xs font-semibold ${role === "vendor" ? "bg-stone-900 text-white" : "text-stone-600"}`}>Vendor</button>
            <button onClick={() => { setRole("admin"); setView("Admin"); }} className={`rounded-full px-3 py-2 text-xs font-semibold ${role === "admin" ? "bg-stone-900 text-white" : "text-stone-600"}`}>Admin</button>
          </div>
        </div>

        <button className="rounded-xl p-2 md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-stone-200 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-2">
            {links.map((link) => (
              <button
                key={link.key}
                onClick={() => {
                  setView(link.key);
                  setMobileOpen(false);
                }}
                className={`rounded-2xl px-4 py-3 text-left text-sm font-medium ${view === link.key ? "bg-stone-900 text-white" : "bg-stone-100 text-stone-800"}`}
              >
                {link.label}
              </button>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2 rounded-2xl bg-stone-50 p-2">
              <button onClick={() => { setRole(null); setView("Home"); setMobileOpen(false); }} className="rounded-2xl bg-white px-3 py-3 text-sm font-semibold text-stone-700">Guest</button>
              <button onClick={() => { setRole("customer"); setView("Customer"); setMobileOpen(false); }} className="rounded-2xl bg-white px-3 py-3 text-sm font-semibold text-stone-700">Customer</button>
              <button onClick={() => { setRole("vendor"); setView("Vendor"); setMobileOpen(false); }} className="rounded-2xl bg-white px-3 py-3 text-sm font-semibold text-stone-700">Vendor</button>
              <button onClick={() => { setRole("admin"); setView("Admin"); setMobileOpen(false); }} className="rounded-2xl bg-white px-3 py-3 text-sm font-semibold text-stone-700">Admin</button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero({ setView }) {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-stone-200 bg-gradient-to-br from-amber-50 via-orange-50 to-stone-100 p-8 md:p-12">
      <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-orange-200/40 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 h-40 w-40 rounded-full bg-yellow-200/40 blur-3xl" />
      <div className="relative grid items-center gap-10 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-black leading-tight tracking-tight text-stone-900 md:text-6xl">
            Loose materials, curated kits and trusted creative supplies.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-stone-600 md:text-lg">
            Shop fabric, embroidery, lippan art, molds, baking materials, parlour essentials and more through a warm marketplace built for creators, learners and growing businesses.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button onClick={() => setView("Shop")} className="rounded-full bg-stone-900 px-6 py-3 font-semibold text-white shadow-sm">Start shopping</button>
            <button onClick={() => setView("Courses")} className="rounded-full border border-stone-300 bg-white px-6 py-3 font-semibold text-stone-800">Explore courses</button>
          </div>
        </div>
        <Card className="overflow-hidden">
          <div className="grid gap-4 p-5 md:p-6">
            <div className="rounded-3xl bg-stone-50 p-5">
              <div className="text-sm font-semibold uppercase tracking-[0.25em] text-stone-500">What you can shop</div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-stone-700">
                {[
                  "Loose raw materials",
                  "Fabric and stitching",
                  "Lippan art supplies",
                  "Molds and baking tools",
                  "Nail art items",
                  "Parlour products",
                ].map((item) => (
                  <div key={item} className="rounded-2xl bg-white p-3">{item}</div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl bg-amber-50 p-5">
              <div className="flex items-start gap-3">
                <GraduationCap className="mt-0.5 h-5 w-5 text-stone-700" />
                <div>
                  <div className="font-semibold text-stone-900">Learn and save more</div>
                  <div className="mt-2 text-sm leading-6 text-stone-600">
                    Purchase a course from the platform and unlock a coupon that can be used on future course purchases or product orders.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}

function HomeView({ setView, setSelectedCategory, setSelectedProductId }) {
  return (
    <div className="space-y-12">
      <Hero setView={setView} />

      <section>
        <SectionTitle eyebrow="Categories" title="Shop by creative category" right={<button onClick={() => setView("Shop")} className="text-sm font-semibold text-orange-700">View all</button>} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((category) => (
            <motion.button
              whileHover={{ y: -4 }}
              key={category}
              onClick={() => {
                setSelectedCategory(category);
                setView("Shop");
              }}
              className="rounded-3xl border border-stone-200 bg-white p-5 text-left shadow-sm"
            >
              <div className="mb-8 inline-flex rounded-2xl bg-amber-100 p-3 text-orange-700">
                <Package className="h-5 w-5" />
              </div>
              <div className="font-semibold text-stone-900">{category}</div>
              <div className="mt-2 text-sm text-stone-500">Curated materials and supplies</div>
            </motion.button>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle eyebrow="Popular now" title="Trending products" />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {products.slice(0, 6).map((product) => (
            <Card key={product.id} className="overflow-hidden">
              <div className="h-44 bg-gradient-to-br from-orange-100 via-amber-50 to-stone-100" />
              <div className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700">{product.badge}</span>
                    <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-stone-700">{product.type}</span>
                  </div>
                  <span className="flex items-center gap-1 text-sm font-semibold text-stone-700"><Star className="h-4 w-4 fill-current text-amber-500" /> {product.rating}</span>
                </div>
                <div className="mt-3 text-lg font-bold text-stone-900">{product.name}</div>
                <div className="mt-1 text-sm text-stone-500">{vendors.find((v) => v.id === product.vendorId)?.name} • {product.category}</div>
                <p className="mt-3 text-sm leading-6 text-stone-600">{product.desc}</p>
                {product.low && <div className="mt-3 text-sm font-medium text-stone-800">Only a few left — selling fast</div>}
                <div className="mt-3 text-sm text-stone-500">{product.bulk}</div>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <div className="text-xl font-bold text-stone-900">{rupee(product.price)}</div>
                  <div className="flex gap-2">
                    <button className="rounded-full border border-stone-300 px-4 py-2 text-sm font-semibold text-stone-800">Add to cart</button>
                    <button onClick={() => { setSelectedProductId(product.id); setView("Product"); }} className="rounded-full bg-stone-900 px-4 py-2 text-sm font-semibold text-white">View details</button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle eyebrow="Featured brands" title="Trusted storefronts" />
        <div className="grid gap-4 md:grid-cols-3">
          {vendors.map((vendor) => (
            <Card key={vendor.id} className="p-5">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-stone-900 text-amber-50">
                <Store className="h-6 w-6" />
              </div>
              <div className="mt-4 text-xl font-bold text-stone-900">{vendor.name}</div>
              <p className="mt-2 text-sm leading-6 text-stone-600">{vendor.bio}</p>
              <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-stone-700"><Star className="h-4 w-4 fill-current text-amber-500" /> {vendor.rating}</div>
              <button onClick={() => setView("Vendors")} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-orange-700">Visit storefront <ChevronRight className="h-4 w-4" /></button>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

function ShopView({ selectedCategory, setSelectedCategory, setSelectedProductId, setView, selectedType, setSelectedType }) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = !selectedCategory || p.category === selectedCategory;
      const matchesQuery = p.name.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase());
      const matchesType = !selectedType || p.type === selectedType;
      return matchesCategory && matchesQuery && matchesType;
    });
  }, [query, selectedCategory, selectedType]);

  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm">
        <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <div className="text-sm uppercase tracking-[0.25em] text-stone-500">Marketplace</div>
            <h1 className="mt-2 text-3xl font-black text-stone-900">Shop creative materials</h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 rounded-full border border-stone-300 px-4 py-2">
              <Search className="h-4 w-4 text-stone-500" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products..." className="bg-transparent text-sm outline-none" />
            </div>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <div className="mr-2 inline-flex items-center gap-2 rounded-full bg-stone-100 px-4 py-2 text-sm font-medium text-stone-700"><Filter className="h-4 w-4" /> Filters</div>
          <button onClick={() => setSelectedCategory("")} className={`rounded-full px-4 py-2 text-sm font-medium ${!selectedCategory ? "bg-stone-900 text-white" : "bg-stone-100 text-stone-700"}`}>All categories</button>
          {categories.map((category) => (
            <button key={category} onClick={() => setSelectedCategory(category)} className={`rounded-full px-4 py-2 text-sm font-medium ${selectedCategory === category ? "bg-stone-900 text-white" : "bg-stone-100 text-stone-700"}`}>{category}</button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button onClick={() => setSelectedType("")} className={`rounded-full px-4 py-2 text-sm font-medium ${!selectedType ? "bg-stone-900 text-white" : "bg-stone-100 text-stone-700"}`}>All types</button>
          <button onClick={() => setSelectedType("Raw Material")} className={`rounded-full px-4 py-2 text-sm font-medium ${selectedType === "Raw Material" ? "bg-stone-900 text-white" : "bg-stone-100 text-stone-700"}`}>Raw Materials</button>
          <button onClick={() => setSelectedType("Kit")} className={`rounded-full px-4 py-2 text-sm font-medium ${selectedType === "Kit" ? "bg-stone-900 text-white" : "bg-stone-100 text-stone-700"}`}>Kits</button>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((product) => (
          <Card key={product.id} className="overflow-hidden">
            <div className="h-44 bg-gradient-to-br from-orange-100 via-amber-50 to-stone-100" />
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-stone-700">{product.type}</span>
                    <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700">{product.badge}</span>
                  </div>
                  <div className="mt-3 text-lg font-bold text-stone-900">{product.name}</div>
                  <div className="mt-1 text-sm text-stone-500">{product.category} • {vendors.find((v) => v.id === product.vendorId)?.name}</div>
                </div>
                <button className="rounded-full p-2 hover:bg-stone-100"><Heart className="h-4 w-4 text-stone-600" /></button>
              </div>
              <p className="mt-3 text-sm leading-6 text-stone-600">{product.desc}</p>
              <div className="mt-4 flex items-center justify-between text-sm text-stone-500">
                <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-current text-amber-500" /> {product.rating}</span>
                <span>{product.bulk}</span>
              </div>
              {product.low && <div className="mt-3 text-sm font-medium text-stone-800">Only a few left — selling fast</div>}
              <div className="mt-4 flex items-center justify-between gap-2">
                <div className="text-xl font-bold text-stone-900">{rupee(product.price)}</div>
                <div className="flex gap-2">
                  <button className="rounded-full border border-stone-300 px-4 py-2 text-sm font-semibold text-stone-800">Add to cart</button>
                  <button onClick={() => { setSelectedProductId(product.id); setView("Product"); }} className="rounded-full bg-stone-900 px-4 py-2 text-sm font-semibold text-white">View details</button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function ProductDetailView({ productId }) {
  const product = products.find((p) => p.id === productId) || products[0];
  const vendor = vendors.find((v) => v.id === product.vendorId);
  const related = products.filter((p) => p.id !== product.id && (p.category === product.category || p.vendorId === product.vendorId)).slice(0, 3);

  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Card className="overflow-hidden">
          <div className="h-[420px] bg-gradient-to-br from-orange-100 via-amber-50 to-stone-100" />
        </Card>
        <Card className="p-6">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-stone-700">{product.type}</span>
            <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700">{product.category}</span>
          </div>
          <h1 className="mt-4 text-3xl font-black text-stone-900">{product.name}</h1>
          <div className="mt-3 flex items-center gap-2 text-sm font-medium text-stone-600">
            <Star className="h-4 w-4 fill-current text-amber-500" /> {product.rating} rating
            <span>•</span>
            <span>{vendor?.name}</span>
          </div>
          <div className="mt-5 text-3xl font-black text-stone-900">{rupee(product.price)}</div>
          {product.low && <div className="mt-3 rounded-2xl bg-amber-50 px-4 py-3 text-sm font-medium text-stone-800">Only a few left — selling fast</div>}
          <p className="mt-5 text-base leading-7 text-stone-600">{product.desc}</p>
          <div className="mt-6 space-y-3 rounded-3xl bg-stone-50 p-5">
            <div className="text-sm font-semibold uppercase tracking-[0.22em] text-stone-500">Product details</div>
            {product.details.map((detail) => (
              <div key={detail} className="text-sm text-stone-700">{detail}</div>
            ))}
          </div>
          <div className="mt-5 rounded-3xl border border-stone-200 p-5">
            <div className="text-sm font-semibold uppercase tracking-[0.22em] text-stone-500">Offers and quantity discounts</div>
            <div className="mt-3 text-sm text-stone-700">{product.bulk}</div>
            <div className="mt-2 text-sm text-stone-700">Spend above ₹999 to unlock cart-level savings. Higher discounts apply on larger cart values.</div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="rounded-full border border-stone-300 px-5 py-3 font-semibold text-stone-800">Add to cart</button>
            <button className="rounded-full bg-stone-900 px-5 py-3 font-semibold text-white">Buy now</button>
          </div>
        </Card>
      </div>

      <section>
        <SectionTitle eyebrow="More like this" title="Recommendations" />
        <div className="grid gap-4 md:grid-cols-3">
          {related.map((item) => (
            <Card key={item.id} className="overflow-hidden">
              <div className="h-36 bg-gradient-to-br from-orange-100 via-amber-50 to-stone-100" />
              <div className="p-5">
                <div className="text-lg font-bold text-stone-900">{item.name}</div>
                <div className="mt-1 text-sm text-stone-500">{vendors.find((v) => v.id === item.vendorId)?.name}</div>
                <div className="mt-4 flex items-center justify-between">
                  <div className="font-bold text-stone-900">{rupee(item.price)}</div>
                  <button className="rounded-full bg-stone-900 px-4 py-2 text-sm font-semibold text-white">View</button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

function VendorsView() {
  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm">
        <div className="text-sm uppercase tracking-[0.25em] text-stone-500">Brands</div>
        <h1 className="mt-2 text-3xl font-black text-stone-900">Vendor storefronts</h1>
        <p className="mt-3 max-w-3xl text-stone-600">Explore suppliers across embroidery, fabric, lippan art, baking, molds and beauty categories.</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {vendors.map((vendor) => (
          <Card key={vendor.id} className="overflow-hidden">
            <div className="h-32 bg-gradient-to-r from-orange-200 via-amber-100 to-stone-100" />
            <div className="p-5">
              <div className="-mt-12 grid h-20 w-20 place-items-center rounded-3xl border-4 border-white bg-stone-900 text-amber-50 shadow-sm">
                <Store className="h-8 w-8" />
              </div>
              <div className="mt-4 flex items-center justify-between gap-4">
                <div className="text-xl font-bold text-stone-900">{vendor.name}</div>
                <div className="text-sm font-semibold text-stone-600">{products.filter((p) => p.vendorId === vendor.id).length} products</div>
              </div>
              <p className="mt-3 text-sm leading-6 text-stone-600">{vendor.bio}</p>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="flex items-center gap-1 font-semibold text-stone-700"><Star className="h-4 w-4 fill-current text-amber-500" /> {vendor.rating}</span>
                <span className="text-stone-500">Multi-category seller</span>
              </div>
              <div className="mt-5 grid gap-2">
                {products.filter((p) => p.vendorId === vendor.id).slice(0, 2).map((p) => (
                  <div key={p.id} className="rounded-2xl bg-stone-50 p-3 text-sm text-stone-700">{p.name} — {rupee(p.price)}</div>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function CoursesView() {
  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm">
        <div className="text-sm uppercase tracking-[0.25em] text-stone-500">Courses</div>
        <h1 className="mt-2 text-3xl font-black text-stone-900">Learn with Swabhimann</h1>
        <p className="mt-3 max-w-3xl text-stone-600">Buy a course and unlock a coupon that can be used on another course or on products across the store.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {courses.map((course) => (
          <Card key={course.id} className="p-5">
            <div className="rounded-2xl bg-amber-50 p-3 text-stone-700 w-fit"><GraduationCap className="h-5 w-5" /></div>
            <div className="mt-4 text-xl font-bold text-stone-900">{course.name}</div>
            <div className="mt-3 text-sm leading-6 text-stone-600">{course.reward}</div>
            <div className="mt-4 text-xl font-bold text-stone-900">{rupee(course.price)}</div>
            <button className="mt-5 rounded-full bg-stone-900 px-5 py-3 text-sm font-semibold text-white">Enroll now</button>
          </Card>
        ))}
      </div>
    </div>
  );
}

function CustomerDashboard({ role }) {
  const orders = role === "customer" ? customerOrdersByUser.customer : [];
  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-sm uppercase tracking-[0.25em] text-stone-500">Customer Dashboard</div>
            <h1 className="mt-2 text-3xl font-black text-stone-900">Welcome back, Rugved</h1>
            <p className="mt-2 text-stone-600">This account view is private and only shows the logged-in customer&apos;s own information.</p>
          </div>
          <button className="rounded-full bg-stone-900 px-5 py-3 text-sm font-semibold text-white">Track orders</button>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        {[
          ["Wishlist", "12 items", Heart],
          ["Orders", `${orders.length} total`, ShoppingCart],
          ["Notifications", "3 new", Bell],
          ["Messages", "2 unread", MessageCircle],
        ].map(([title, value, Icon]) => (
          <Card key={title} className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-stone-500">{title}</div>
                <div className="mt-1 text-2xl font-bold text-stone-900">{value}</div>
              </div>
              <div className="rounded-2xl bg-orange-100 p-3 text-orange-700"><Icon className="h-5 w-5" /></div>
            </div>
          </Card>
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <Card className="p-5">
          <SectionTitle eyebrow="My orders" title="Recent purchases" />
          <div className="space-y-3">
            {orders.map((order) => (
              <div key={order.id} className="rounded-2xl border border-stone-200 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="font-semibold text-stone-900">{order.id}</div>
                    <div className="text-sm text-stone-500">{order.items.join(", ")}</div>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusColors[order.status]}`}>{order.status}</span>
                </div>
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="text-stone-500">Vendor: {order.vendor}</span>
                  <span className="font-semibold text-stone-900">{rupee(order.total)}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <div className="space-y-5">
          <Card className="p-5">
            <SectionTitle eyebrow="Suggestions" title="Recommendations" />
            <div className="space-y-3">
              {products.slice(0, 3).map((p) => (
                <div key={p.id} className="rounded-2xl bg-stone-50 p-4">
                  <div className="font-semibold text-stone-900">{p.name}</div>
                  <div className="mt-1 text-sm text-stone-500">Recommended from your recent browsing and purchases</div>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-5">
            <SectionTitle eyebrow="Rewards" title="My coupons" />
            <div className="space-y-3">
              {customerCoupons.map((coupon) => (
                <div key={coupon.id} className="rounded-2xl border border-stone-200 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="font-semibold text-stone-900">{coupon.code}</div>
                    <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-stone-700">{coupon.value}</span>
                  </div>
                  <div className="mt-2 text-sm text-stone-600">{coupon.use}</div>
                  <div className="mt-1 text-xs text-stone-500">{coupon.expiry}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function VendorDashboard() {
  const vendorName = "BakeNest";
  const vendorOrders = allOrders.filter((o) => o.vendor === vendorName);
  const vendorProducts = products.filter((p) => p.vendorId === 3);
  const revenue = vendorOrders.reduce((a, b) => a + b.total, 0);

  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-sm uppercase tracking-[0.25em] text-stone-500">Vendor Dashboard</div>
            <h1 className="mt-2 text-3xl font-black text-stone-900">{vendorName} Store Panel</h1>
            <p className="mt-2 text-stone-600">Manage products, track order updates and handle store operations for your own storefront only.</p>
          </div>
          <button className="rounded-full bg-stone-900 px-5 py-3 text-sm font-semibold text-white">Add product</button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {[
          ["Total Sales", rupee(revenue), BarChart3],
          ["Orders", `${vendorOrders.length}`, ShoppingCart],
          ["Products", `${vendorProducts.length}`, Package],
          ["Messages", "4 unread", MessageCircle],
        ].map(([title, value, Icon]) => (
          <Card key={title} className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-stone-500">{title}</div>
                <div className="mt-1 text-2xl font-bold text-stone-900">{value}</div>
              </div>
              <div className="rounded-2xl bg-orange-100 p-3 text-orange-700"><Icon className="h-5 w-5" /></div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        <Card className="p-5">
          <SectionTitle eyebrow="Incoming orders" title="Orders for this vendor only" />
          <div className="space-y-3">
            {vendorOrders.map((order) => (
              <div key={order.id} className="rounded-2xl border border-stone-200 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="font-semibold text-stone-900">{order.id}</div>
                    <div className="text-sm text-stone-500">Deliver to {order.address}</div>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusColors[order.status]}`}>{order.status}</span>
                </div>
                <div className="mt-3 text-sm text-stone-600">{order.items.join(", ")}</div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["Accepted by Vendor", "Packed", "Shipped", "Out for Delivery", "Delivered"].map((s) => (
                    <button key={s} className="rounded-full bg-stone-100 px-3 py-2 text-xs font-semibold text-stone-700">{s}</button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-5">
          <Card className="p-5">
            <SectionTitle eyebrow="Storefront" title="Your public brand profile" />
            <div className="rounded-3xl bg-gradient-to-br from-orange-100 via-amber-50 to-stone-100 p-4">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-stone-900 text-amber-50"><Store className="h-6 w-6" /></div>
              <div className="mt-4 text-xl font-bold text-stone-900">BakeNest</div>
              <div className="mt-1 text-sm text-stone-600">Cake, chocolate and mold supplies for home bakers and classes.</div>
              <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-stone-700"><Star className="h-4 w-4 fill-current text-amber-500" /> 4.9</div>
            </div>
          </Card>

          <Card className="p-5">
            <SectionTitle eyebrow="Product list" title="Current products" />
            <div className="space-y-3">
              {vendorProducts.map((p) => (
                <div key={p.id} className="rounded-2xl bg-stone-50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="font-semibold text-stone-900">{p.name}</div>
                      <div className="mt-1 text-sm text-stone-500">{p.type} • {p.category}</div>
                    </div>
                    <div className="text-sm font-bold text-stone-900">{rupee(p.price)}</div>
                  </div>
                  {p.low && <div className="mt-2 text-sm font-medium text-stone-800">Only a few left — selling fast</div>}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function AdminDashboard() {
  const gross = allOrders.reduce((a, b) => a + b.total, 0);
  const vendorStats = getVendorStats();
  const topProducts = getTopProducts(allOrders);
  const categoryStats = categories.map((category) => ({
    category,
    count: products.filter((p) => p.category === category).length,
  })).filter((x) => x.count > 0).sort((a, b) => b.count - a.count);

  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm">
        <div className="text-sm uppercase tracking-[0.25em] text-stone-500">Admin Dashboard</div>
        <h1 className="mt-2 text-3xl font-black text-stone-900">Platform overview</h1>
        <p className="mt-2 max-w-3xl text-stone-600">Monitor orders, review vendor performance, check product trends and manage overall marketplace activity.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {[
          ["Gross Revenue", rupee(gross), BarChart3],
          ["Total Orders", `${allOrders.length}`, ShoppingCart],
          ["Vendors", `${vendors.length}`, Store],
          ["Products", `${products.length}`, Package],
        ].map(([title, value, Icon]) => (
          <Card key={title} className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-stone-500">{title}</div>
                <div className="mt-1 text-2xl font-bold text-stone-900">{value}</div>
              </div>
              <div className="rounded-2xl bg-orange-100 p-3 text-orange-700"><Icon className="h-5 w-5" /></div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        <Card className="p-5">
          <SectionTitle eyebrow="All orders" title="Platform-wide order management" />
          <div className="space-y-3">
            {allOrders.map((order) => (
              <div key={order.id} className="rounded-2xl border border-stone-200 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="font-semibold text-stone-900">{order.id}</div>
                    <div className="text-sm text-stone-500">{order.customer} • {order.vendor} • {order.address}</div>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusColors[order.status]}`}>{order.status}</span>
                </div>
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="text-stone-600">{order.items.join(", ")}</span>
                  <span className="font-semibold text-stone-900">{rupee(order.total)}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-5">
          <Card className="p-5">
            <SectionTitle eyebrow="Vendor approvals" title="Pending applications" />
            <div className="space-y-3">
              {["MittiCraft Studio", "GlowNails Supply"].map((name) => (
                <div key={name} className="rounded-2xl bg-stone-50 p-4">
                  <div className="font-semibold text-stone-900">{name}</div>
                  <div className="mt-1 text-sm text-stone-500">Awaiting admin review</div>
                  <div className="mt-3 flex gap-2">
                    <button className="rounded-full bg-stone-900 px-4 py-2 text-xs font-semibold text-white">Approve</button>
                    <button className="rounded-full bg-stone-200 px-4 py-2 text-xs font-semibold text-stone-700">Reject</button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <SectionTitle eyebrow="Controls" title="Admin tools" />
            <div className="grid gap-2 text-sm text-stone-700">
              {[
                "Manage vendors and ban accounts",
                "Remove products and edit categories",
                "Create coupons and offers",
                "Monitor support and messages",
              ].map((item) => (
                <div key={item} className="rounded-2xl bg-stone-50 p-3">{item}</div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="p-5">
          <SectionTitle eyebrow="Analytics" title="Vendor analysis" />
          <div className="space-y-3">
            {vendorStats.map((vendor) => (
              <div key={vendor.name} className="rounded-2xl bg-stone-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="font-semibold text-stone-900">{vendor.name}</div>
                  <div className="text-sm font-bold text-stone-900">{rupee(vendor.totalSales)}</div>
                </div>
                <div className="mt-2 text-sm text-stone-500">{vendor.totalOrders} orders • {vendor.products} listed products</div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <SectionTitle eyebrow="Analytics" title="Top sold products" />
          <div className="space-y-3">
            {topProducts.map((product) => (
              <div key={product.name} className="rounded-2xl bg-stone-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="font-semibold text-stone-900">{product.name}</div>
                  <div className="text-sm font-bold text-stone-900">Sold {product.sold}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <SectionTitle eyebrow="Analytics" title="Category activity" />
          <div className="space-y-3">
            {categoryStats.slice(0, 6).map((item) => (
              <div key={item.category} className="rounded-2xl bg-stone-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="font-semibold text-stone-900">{item.category}</div>
                  <div className="text-sm font-bold text-stone-900">{item.count} products</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function InfoPage({ title, description }) {
  return (
    <Card className="p-8">
      <div className="text-sm uppercase tracking-[0.25em] text-stone-500">Information</div>
      <h1 className="mt-2 text-3xl font-black text-stone-900">{title}</h1>
      <p className="mt-4 max-w-3xl leading-7 text-stone-600">{description}</p>
    </Card>
  );
}

function ProtectedView({ allowed, children, title }) {
  if (!allowed) {
    return (
      <Card className="p-8">
        <div className="flex items-start gap-4">
          <div className="rounded-2xl bg-stone-100 p-3 text-stone-700"><UserCircle2 className="h-6 w-6" /></div>
          <div>
            <h1 className="text-2xl font-black text-stone-900">{title}</h1>
            <p className="mt-2 max-w-2xl leading-7 text-stone-600">This area is protected and only visible to the correct logged-in user role.</p>
          </div>
        </div>
      </Card>
    );
  }
  return children;
}

export default function SwabhimannTradingDemo() {
  const [view, setView] = useState("Home");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedProductId, setSelectedProductId] = useState(101);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [role, setRole] = useState(null);

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#fffaf5_0%,#fff7ef_50%,#fffdf9_100%)] text-stone-800">
      <Navbar view={view} setView={setView} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} role={role} setRole={setRole} />
      <main className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-10">
        {view === "Home" && <HomeView setView={setView} setSelectedCategory={setSelectedCategory} setSelectedProductId={setSelectedProductId} />}
        {view === "Shop" && (
          <ShopView
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            setSelectedProductId={setSelectedProductId}
            setView={setView}
            selectedType={selectedType}
            setSelectedType={setSelectedType}
          />
        )}
        {view === "Product" && <ProductDetailView productId={selectedProductId} />}
        {view === "Vendors" && <VendorsView />}
        {view === "Courses" && <CoursesView />}
        {view === "About" && <InfoPage title="About Swabhimann Trading" description="Swabhimann Trading is a creative marketplace built to connect customers with vendors selling materials for embroidery, fabric work, lippan art, molds, baking, beauty and related categories. The platform also supports learning through courses and customer reward coupons." />}
        {view === "Contact" && <InfoPage title="Contact" description="Use this section for business inquiries, support requests, vendor onboarding questions and customer help. In a full version, this page would include forms, support channels and follow-up status updates." />}
        {view === "Customer" && (
          <ProtectedView allowed={role === "customer"} title="Customer Account">
            <CustomerDashboard role={role} />
          </ProtectedView>
        )}
        {view === "Vendor" && (
          <ProtectedView allowed={role === "vendor"} title="Vendor Dashboard">
            <VendorDashboard />
          </ProtectedView>
        )}
        {view === "Admin" && (
          <ProtectedView allowed={role === "admin"} title="Admin Dashboard">
            <AdminDashboard />
          </ProtectedView>
        )}
      </main>
      <footer className="border-t border-stone-200 bg-white/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-stone-500 md:flex-row md:items-center md:justify-between md:px-6">
          <div>
            <div className="font-bold text-stone-900">Swabhimann Trading</div>
            <div>Warm marketplace demo for art, baking, beauty and handmade supply vendors.</div>
          </div>
          <div className="flex flex-wrap gap-3">
            <span className="rounded-full bg-stone-100 px-4 py-2">Creative marketplace</span>
            <span className="rounded-full bg-stone-100 px-4 py-2">Courses and coupons</span>
            <span className="rounded-full bg-stone-100 px-4 py-2">Vendor storefronts</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
