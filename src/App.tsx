/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Search, 
  ShoppingCart, 
  User, 
  Menu, 
  X, 
  Trash2,
  Zap, 
  Cpu, 
  Activity, 
  Plug, 
  BellRing, 
  Headphones, 
  Truck, 
  ShieldCheck, 
  Settings,
  Facebook,
  Twitter,
  Mail,
  MapPin,
  Box,
  Construction,
  Factory,
  Building2,
  HardHat,
  ChevronLeft,
  LayoutGrid,
  LayoutDashboard,
  ChevronDown,
  Instagram,
  Linkedin,
  Clock,
  ArrowLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Constants & Data ---

const CATEGORIES = [
  { id: 'plc', name: 'أجهزة الـ PLC والشاشات', icon: Cpu },
  { id: 'motors', name: 'المحركات والمغيرات (Inverters)', icon: Settings },
  { id: 'protection', name: 'أجهزة الحماية والتحكم', icon: ShieldCheck },
  { id: 'cables', name: 'الأسلاك والكابلات الصناعية', icon: Plug },
  { id: 'monitoring', name: 'أنظمة التحذير والمراقبة', icon: BellRing },
  { id: 'pneumatic', name: 'النيوماتيك والأنظمة الهيدروليكية', icon: Activity },
  { id: 'sensors', name: 'الحساسات والمفاتيح', icon: Zap },
];

const BRANDS = [
  { name: 'Siemens', icon: Factory },
  { name: 'Schneider', icon: Construction },
  { name: 'ABB', icon: Zap },
  { name: 'Pepperl+Fuchs', icon: Cpu },
  { name: 'ifm', icon: Activity },
  { name: 'SMC', icon: Settings },
];

const PRODUCTS = [
  { id: 1, name: 'مزدوج حراري (Thermocouple) للغلايات', category: 'monitoring', icon: BellRing, color: 'text-orange-600', brand: 'ABB' },
  { id: 2, name: 'وحدة تحكم PLC S7-1500 متطورة', category: 'plc', icon: Cpu, color: 'text-blue-700', brand: 'Siemens' },
  { id: 3, name: 'إنفرتر شمسي هجين 10 كيلو وات', category: 'motors', icon: Zap, color: 'text-yellow-600', brand: 'Schneider' },
  { id: 4, name: 'كابل طاقة مسلح 35 مم - سويدي', category: 'cables', icon: Plug, color: 'text-green-700', brand: 'Elsewedy' },
  { id: 5, name: 'قاطع تيار أوتوماتيكي 100 أمبير', category: 'protection', icon: ShieldCheck, color: 'text-red-700', brand: 'ABB' },
  { id: 6, name: 'حساس تقاربي (Proximity Sensor)', category: 'sensors', icon: Zap, color: 'text-blue-500', brand: 'Pepperl+Fuchs' },
  { id: 7, name: 'موتور 20 حصان كفاءة عالية IE3', category: 'motors', icon: Settings, color: 'text-slate-700', brand: 'WEG' },
  { id: 8, name: 'بستم هواء (Cylinder) صناعي ماركة SMC', category: 'pneumatic', icon: Activity, color: 'text-cyan-600', brand: 'SMC' },
  { id: 9, name: 'شاشة تشغيل HMI مقاس 10 بوصة', category: 'plc', icon: LayoutDashboard, color: 'text-slate-900', brand: 'Siemens' },
  { id: 10, name: 'فلو سويتش (Flow Switch) للسوائل', category: 'sensors', icon: Activity, color: 'text-indigo-600', brand: 'ifm' },
];

const SERVICES = [
  { id: 1, title: 'توريد وتركيب', desc: 'بواسطة نخبة من المهندسين', icon: HardHat },
  { id: 2, title: 'دعم فني متخصص', desc: 'حلول ذكية لمشاكل الإنتاج', icon: Headphones },
  { id: 3, title: 'شحن لجميع المحافظات', desc: 'توصيل خلال 48 ساعة', icon: Truck },
  { id: 4, title: 'قطع غيار أصلية', desc: 'ضمان استرداد الأموال', icon: ShieldCheck },
];

// --- Main Component ---

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isCategoriesDropdownOpen, setIsCategoriesDropdownOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<typeof PRODUCTS[0] | null>(null);
  const [selectedPage, setSelectedPage] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState<Array<{ product: typeof PRODUCTS[0], quantity: number }>>([]);

  // Filter Logic
  const filteredProducts = selectedCategory === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === selectedCategory);

  const getCategoryName = (id: string) => CATEGORIES.find(c => c.id === id)?.name || 'المنتجات المميزة';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [selectedProduct, selectedPage]);

  const handleProductClick = (product: typeof PRODUCTS[0]) => {
    setSelectedPage(null);
    setSelectedProduct(product);
  };

  const handleBackToHome = () => {
    setSelectedProduct(null);
    setSelectedPage(null);
  };

  const handleCategoryClick = (categoryId: string) => {
    setSelectedProduct(null);
    setSelectedPage(null);
    setSelectedCategory(categoryId);
    setSidebarOpen(false);
    setIsCategoriesDropdownOpen(false);
    
    setTimeout(() => {
      const element = document.getElementById('products');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handlePageClick = (pageId: string) => {
    setSelectedProduct(null);
    setSelectedPage(pageId);
    setSidebarOpen(false);
  };

  const addToCart = (product: typeof PRODUCTS[0]) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const cartTotal = cartItems.reduce((acc, current) => acc + current.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans" dir="rtl">
      
      {/* Main Header */}
      <header className="bg-white sticky top-0 z-[60] shadow-md">
        {/* Row 1: Logo & Search */}
        <div className="container mx-auto px-6 py-4 flex items-center justify-between gap-6 md:gap-12 text-right">
          <div className="flex items-center gap-4">
             <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 hover:bg-gray-100 rounded-lg">
               <Menu size={24} />
             </button>
             <div className="flex flex-col cursor-pointer" onClick={() => setSelectedCategory('all')}>
               <h1 className="text-2xl font-black text-slate-900 leading-none tracking-tighter">دار الهندسة</h1>
               <span className="text-[10px] font-black text-red-600 uppercase tracking-widest text-right">Advanced Systems</span>
             </div>
          </div>

          <div className="flex-1 max-w-2xl relative hidden sm:block group">
            <div className="relative flex items-center h-12 bg-slate-50 rounded-full border border-slate-100 transition-all duration-500 focus-within:bg-white focus-within:border-red-500 focus-within:shadow-[0_0_0_4px_rgba(239,68,68,0.1)] group-hover:border-slate-200 overflow-hidden">
              <div className="pr-5 pointer-events-none">
                <Search size={18} className="text-slate-400 group-focus-within:text-red-500 transition-colors duration-300" />
              </div>
              <input 
                type="text" 
                placeholder="ابحث عن المنتجات، الماركات العالمية أو الموديلات..."
                className="flex-1 h-full bg-transparent border-none text-[13px] focus:ring-0 outline-none pr-3 text-slate-800 placeholder:text-slate-400 font-semibold"
              />
              <div className="h-full p-1 pl-1">
                <button className="h-full bg-red-600 text-white px-8 rounded-full font-black text-[11px] hover:bg-slate-900 transition-all active:scale-95 cursor-pointer uppercase tracking-widest shadow-sm shadow-red-600/20">
                  بحث
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <div 
              onClick={() => handlePageClick('account')}
              className="flex items-center gap-3 group cursor-pointer hidden md:flex"
            >
              <div className="p-2.5 bg-slate-50 border border-slate-100 rounded-full group-hover:bg-white group-hover:border-red-500 group-hover:shadow-[0_0_15px_rgba(239,68,68,0.15)] transition-all duration-300 text-right">
                <User size={18} className="text-slate-600 group-hover:text-red-600 transition-colors" />
              </div>
              <div className="flex flex-col text-right">
                <span className="text-[9px] text-slate-400 font-black uppercase tracking-tighter">مرحباً بك</span>
                <span className="text-[11px] font-black text-slate-900 group-hover:text-red-600 transition-colors">حسابي</span>
              </div>
            </div>

            <div className="h-8 w-[1px] bg-slate-100 hidden md:block"></div>

            <div 
              onClick={() => handlePageClick('cart')}
              className="relative p-2.5 bg-slate-50 border border-slate-100 rounded-full cursor-pointer hover:bg-white hover:border-red-500 hover:shadow-[0_0_15px_rgba(239,68,68,0.15)] transition-all duration-300 group"
            >
              <ShoppingCart size={20} className="text-slate-600 group-hover:text-red-600 transition-colors" />
              {cartTotal > 0 && (
                <span className="absolute -top-1 -left-1 bg-red-600 text-white text-[8px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-lg shadow-red-600/30 group-hover:scale-110 transition-transform">
                  {cartTotal}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Row 2: Nav Items */}
        <div className="bg-slate-900 text-white hidden lg:block">
          <div className="container mx-auto px-6 h-12 flex items-center gap-8">
            <div className="relative h-full">
              <button 
                onMouseEnter={() => setIsCategoriesDropdownOpen(true)}
                onMouseLeave={() => setIsCategoriesDropdownOpen(false)}
                className="h-full bg-red-600 px-8 flex items-center gap-3 font-black text-xs uppercase tracking-wider hover:bg-red-700 transition-colors"
              >
                <Menu size={16} />
                <span>تسوق حسب القسم</span>
                <ChevronDown size={14} className={`transition-transform ${isCategoriesDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isCategoriesDropdownOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    onMouseEnter={() => setIsCategoriesDropdownOpen(true)}
                    onMouseLeave={() => setIsCategoriesDropdownOpen(false)}
                    className="absolute top-full right-0 w-72 bg-white text-slate-900 shadow-2xl border-x border-b border-gray-100 py-2 z-50 rounded-b-xl"
                  >
                    {CATEGORIES.map((cat) => (
                      <button 
                        key={cat.id}
                        onClick={() => handleCategoryClick(cat.id)}
                        className="w-full flex items-center gap-4 px-6 py-3 hover:bg-gray-50 text-sm font-bold text-slate-700 hover:text-red-600 transition-all text-right group"
                      >
                        <cat.icon size={18} className="text-gray-400 group-hover:text-red-600" />
                        <span>{cat.name}</span>
                        <ChevronLeft size={14} className="mr-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <nav className="flex items-center gap-8 text-xs font-black uppercase tracking-widest leading-6">
              <a href="#" onClick={(e) => { e.preventDefault(); handleBackToHome(); }} className="hover:text-red-500 transition-colors">الرئيسية</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handlePageClick('brands'); }} className="hover:text-red-500 transition-colors">الماركات</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handlePageClick('offers'); }} className="hover:text-red-500 transition-colors">العروض الأسبوعية</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handlePageClick('projects'); }} className="hover:text-red-500 transition-colors">المشاريع المنفذة</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handlePageClick('about'); }} className="hover:text-red-500 transition-colors">من نحن</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Sidebar Mobile */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[100]"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[300px] bg-white z-[101] flex flex-col shadow-2xl"
            >
              <div className="p-6 bg-slate-900 text-white flex items-center justify-between">
                <span className="font-black">القائمة الرئيسية</span>
                <button onClick={() => setSidebarOpen(false)} className="p-2 hover:bg-white/10 rounded-full"><X /></button>
              </div>
              <div className="flex-1 overflow-y-auto">
                <div className="p-4 border-b border-gray-100 bg-gray-50 font-black text-xs text-red-600 uppercase tracking-widest text-right">الأقسام</div>
                {CATEGORIES.map((cat) => (
                  <button 
                    key={cat.id}
                    onClick={() => handleCategoryClick(cat.id)}
                    className={`w-full flex items-center gap-4 px-6 py-4 border-b border-gray-50 text-sm font-bold text-slate-700 hover:bg-red-50 hover:text-red-600 transition-all text-right`}
                  >
                    <cat.icon size={20} />
                    <span>{cat.name}</span>
                  </button>
                ))}
                
                <div className="p-4 border-b border-gray-100 bg-gray-50 font-black text-xs text-slate-900 uppercase tracking-widest text-right mt-4">صفحات الشركة</div>
                {[
                  { id: 'brands', name: 'الماركات العالميه' },
                  { id: 'offers', name: 'العروض الأسبوعية' },
                  { id: 'projects', name: 'المشاريع المنفذة' },
                  { id: 'about', name: 'من نحن' },
                ].map((page) => (
                  <button 
                    key={page.id}
                    onClick={() => handlePageClick(page.id)}
                    className="w-full flex items-center gap-4 px-6 py-4 border-b border-gray-50 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all text-right"
                  >
                    <span>{page.name}</span>
                  </button>
                ))}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <main className="flex-grow">
        
        {selectedPage ? (
          <div className="container mx-auto px-6 py-20 text-right">
             <div className="flex items-center gap-2 mb-12 text-xs font-bold text-gray-400">
               <span className="hover:text-red-600 cursor-pointer transition-colors" onClick={handleBackToHome}>الرئيسية</span>
               <ChevronLeft size={10} />
               <span className="text-slate-900">
                 {selectedPage === 'about' && 'عن دار الهندسة'}
                 {selectedPage === 'terms' && 'شروط الاستخدام'}
                 {selectedPage === 'privacy' && 'سياسة الخصوصية'}
                 {selectedPage === 'partners' && 'شركاء النجاح'}
                 {selectedPage === 'contact' && 'تواصل معنا'}
                 {selectedPage === 'account' && 'حسابي'}
                 {selectedPage === 'cart' && 'سلة المشتريات'}
                 {selectedPage === 'brands' && 'الماركات العالمية'}
                 {selectedPage === 'offers' && 'العروض الأسبوعية'}
                 {selectedPage === 'projects' && 'المشاريع المنفذة'}
               </span>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl mx-auto"
            >
              <h2 className="text-4xl font-black text-slate-900 mb-8 border-r-8 border-red-600 pr-6 uppercase tracking-tighter">
                {selectedPage === 'about' && 'عن دار الهندسة للأنظمة المتطورة'}
                {selectedPage === 'terms' && 'شروط وأحكام الاستخدام'}
                {selectedPage === 'privacy' && 'سياسة الخصوصية وحماية البيانات'}
                {selectedPage === 'partners' && 'شركاء النجاح والتعاون المشترك'}
                {selectedPage === 'contact' && 'تواصل مع الخبراء'}
                {selectedPage === 'account' && 'تسجيل الدخول إلى حسابك'}
                {selectedPage === 'cart' && 'سلة المشتريات الخاصة بك'}
                {selectedPage === 'brands' && 'شركاؤنا من الماركات العالمية'}
                {selectedPage === 'offers' && 'أقوى العروض والخصومات الأسبوعية'}
                {selectedPage === 'projects' && 'سجل المشاريع الهندسية المنفذة'}
              </h2>

              <div className="bg-white p-10 md:p-16 rounded-3xl shadow-xl border border-gray-100 leading-loose text-gray-600 font-bold space-y-6">
                 {selectedPage === 'brands' && (
                   <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                     {BRANDS.map((brand, i) => (
                       <div key={i} className="flex flex-col items-center justify-center p-10 bg-gray-50 rounded-3xl border border-gray-100 hover:border-red-600 transition-all group cursor-pointer hover:shadow-xl hover:shadow-red-600/5">
                         <brand.icon size={60} className="text-gray-400 group-hover:text-red-600 mb-6 transition-colors" />
                         <span className="font-black text-slate-900 text-lg">{brand.name}</span>
                         <span className="text-[10px] text-gray-400 font-bold mt-2 uppercase tracking-widest">Authorized Partner</span>
                       </div>
                     ))}
                   </div>
                 )}

                 {selectedPage === 'offers' && (
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {[1, 2, 3, 4].map((n) => (
                        <div key={n} className="relative overflow-hidden group rounded-3xl border border-gray-100 bg-gray-50 p-8 flex items-center gap-8">
                           <div className="absolute top-4 right-4 bg-red-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter shadow-lg shadow-red-600/30">خصم 25%</div>
                           <div className="w-32 h-32 bg-white rounded-2xl flex items-center justify-center p-6 border border-gray-100 group-hover:scale-110 transition-transform">
                              <Zap size={50} className="text-red-600" />
                           </div>
                           <div>
                              <h5 className="text-xl font-black text-slate-900 mb-2">عرض المجموعة الكاملة</h5>
                              <p className="text-sm text-gray-500 mb-4 font-bold">باقة متكاملة من أجهزة التحكم والوقاية الهندسية بأسعار خاصة جداً.</p>
                              <button className="text-red-600 font-black text-xs uppercase tracking-widest hover:underline">اكتشف العروض</button>
                           </div>
                        </div>
                      ))}
                   </div>
                 )}

                 {selectedPage === 'projects' && (
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      {[
                        { title: 'مشروع محطة توليد الكهرباء', location: 'العاصمة الإدارية', desc: 'توريد وتركيب لوحات التحكم الذكية ونظام المراقبة عن بعد.' },
                        { title: 'تطوير مصنع الكيماويات', location: 'مدينة السادس من أكتوبر', desc: 'تحديث أنظمة القيادة والمحركات لخطوط الإنتاج الرئيسية.' },
                        { title: 'مجمع الصناعات الحديثة', location: 'بورسعيد', desc: 'توريد قطع غيار PLC والحماية لشبكة التوزيع الداخلية.' },
                        { title: 'مركز البيانات الوطني', location: 'التجمع الخامس', desc: 'تصميم وتنفيذ نظام الحماية المتقدم من تذبذب التيار.' }
                      ].map((project, i) => (
                        <div key={i} className="group cursor-pointer">
                           <div className="relative aspect-video bg-gray-100 rounded-3xl mb-6 overflow-hidden flex items-center justify-center border border-gray-100">
                              <LayoutGrid size={60} className="text-gray-200" />
                              <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                 <button className="bg-white text-slate-900 px-8 py-3 rounded-full font-black text-xs uppercase tracking-widest">عرض التفاصيل</button>
                              </div>
                           </div>
                           <span className="text-[10px] font-black text-red-600 uppercase tracking-widest mb-1 block">{project.location}</span>
                           <h5 className="text-2xl font-black text-slate-900 mb-2 tracking-tighter">{project.title}</h5>
                           <p className="text-sm text-gray-500 font-bold leading-relaxed">{project.desc}</p>
                        </div>
                      ))}
                   </div>
                 )}

                 {selectedPage === 'account' && (
                   <div className="max-w-md mx-auto py-10">
                      <div className="text-center mb-10">
                        <div className="inline-flex p-5 bg-red-50 text-red-600 rounded-3xl mb-4">
                           <User size={40} />
                        </div>
                        <p className="text-slate-500">سجل دخولك لمتابعة طلباتك والحصول على عروض حصرية.</p>
                      </div>
                      <form className="space-y-4">
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-black text-gray-400">البريد الإلكتروني</label>
                          <input type="email" placeholder="example@domain.com" className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:border-red-600 outline-none transition-all font-bold" />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-black text-gray-400">كلمة المرور</label>
                          <input type="password" placeholder="••••••••" className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:border-red-600 outline-none transition-all font-bold" />
                        </div>
                        <button type="button" className="w-full py-4 bg-red-600 text-white rounded-xl font-black hover:bg-slate-900 transition-all shadow-xl active:scale-95">دخول</button>
                        <div className="text-center pt-4">
                          <span className="text-xs text-gray-400">ليس لديك حساب؟</span>
                          <button type="button" className="text-xs text-red-600 font-black mr-2 hover:underline">إنشاء حساب جديد</button>
                        </div>
                      </form>
                   </div>
                 )}

                 {selectedPage === 'cart' && (
                   <div className="space-y-8">
                     {cartItems.length === 0 ? (
                       <div className="text-center py-20">
                          <ShoppingCart size={80} className="mx-auto text-gray-100 mb-6" />
                          <p className="text-gray-400 text-lg mb-8">سلة المشتريات فارغة حالياً.</p>
                          <button 
                            onClick={handleBackToHome}
                            className="bg-red-600 text-white px-10 py-4 rounded-xl font-black hover:bg-slate-900 transition-all shadow-xl active:scale-95"
                          >
                            ابدأ التسوق الآن
                          </button>
                       </div>
                     ) : (
                       <>
                         <div className="space-y-4">
                           {cartItems.map((item, idx) => (
                             <div key={idx} className="flex items-center gap-6 p-6 bg-gray-50 rounded-2xl border border-gray-100 group">
                                <div className="w-20 h-20 bg-white rounded-xl border border-gray-200 flex items-center justify-center p-4">
                                   <item.product.icon size={30} className={item.product.color} />
                                </div>
                                <div className="flex-1">
                                   <span className="text-[10px] text-gray-400 font-black uppercase">{item.product.brand}</span>
                                   <h5 className="font-black text-slate-900">{item.product.name}</h5>
                                   <p className="text-xs text-gray-500 mt-1">الكمية: {item.quantity}</p>
                                </div>
                                <button 
                                  onClick={() => removeFromCart(item.product.id)}
                                  className="p-3 text-gray-300 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                                >
                                  <Trash2 size={20} />
                                </button>
                             </div>
                           ))}
                         </div>
                         <div className="pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-6">
                            <div className="text-right">
                               <span className="text-sm font-bold text-gray-400 block mb-1">إجمالي المنتجات</span>
                               <span className="text-3xl font-black text-slate-900">{cartTotal} منتج</span>
                            </div>
                            <button className="w-full sm:w-auto px-12 py-5 bg-red-600 text-white rounded-2xl font-black hover:bg-slate-900 transition-all shadow-xl shadow-red-600/20 active:scale-95">
                               إتمام الطلب
                            </button>
                         </div>
                       </>
                     )}
                   </div>
                 )}

                 {selectedPage === 'about' && (
                   <>
                     <p>تعتبر شركة دار الهندسة للأنظمة المتطورة من الشركات الرائدة في مجال الحلول الهندسية المتكاملة وتوريد قطع الغيار الصناعية في السوق المصري والإقليمي.</p>
                     <p>نحن نتخصص في تقديم أحدث تقنيات التحكم الآلي (PLC)، أنظمة القيادة والمحركات، وأجهزة الحماية والتحكم، مع التركيز التام على الجودة الأصلية والدعم الفني المتخصص.</p>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 pt-12 border-t border-gray-100">
                       <div>
                         <h5 className="text-slate-900 font-black mb-4">رؤيتنا</h5>
                         <p className="text-sm">أن نكون الشريك الهندس الأول لجميع القلاع الصناعية، مساهمين في تعزيز الإنتاجية والكفاءة من خلال التكنولوجيا والابتكار.</p>
                       </div>
                       <div>
                         <h5 className="text-slate-900 font-black mb-4">مهمتنا</h5>
                         <p className="text-sm">توفير أجود الخامات وقطع الغيار العالمية بأسعار تنافسية، مع تقديم دعم فني لا ينقطع يضمن استمرارية أعمال عملائنا.</p>
                       </div>
                     </div>
                   </>
                 )}

                 {selectedPage === 'contact' && (
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                      <div className="space-y-8">
                        <div className="flex items-center gap-6">
                          <div className="p-4 bg-red-50 text-red-600 rounded-2xl">
                             <Phone size={24} />
                          </div>
                          <div>
                            <span className="block text-[10px] text-gray-400 font-black uppercase">اتصل بنا</span>
                            <span className="text-lg font-black text-slate-900 tracking-widest">01xxxxxxxxx</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="p-4 bg-red-50 text-red-600 rounded-2xl">
                             <Mail size={24} />
                          </div>
                          <div>
                            <span className="block text-[10px] text-gray-400 font-black uppercase">البريد الإلكتروني</span>
                            <span className="text-lg font-black text-slate-900">sales@daralhandasa.com</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="p-4 bg-red-50 text-red-600 rounded-2xl">
                             <MapPin size={24} />
                          </div>
                          <div>
                            <span className="block text-[10px] text-gray-400 font-black uppercase">المقر الرئيسي</span>
                            <span className="text-sm font-black text-slate-900">خدماتنا تغطي جميع المناطق الصناعية في جمهورية مصر العربية</span>
                          </div>
                        </div>
                      </div>

                      <form className="space-y-4">
                        <input type="text" placeholder="الاسم بالكامل" className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:border-red-600 outline-none transition-all font-bold" />
                        <input type="email" placeholder="البريد الإلكتروني" className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:border-red-600 outline-none transition-all font-bold" />
                        <textarea placeholder="كيف يمكننا مساعدتك؟" rows={4} className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:border-red-600 outline-none transition-all font-bold resize-none"></textarea>
                        <button className="w-full py-4 bg-slate-900 text-white rounded-xl font-black hover:bg-red-600 transition-all shadow-xl active:scale-95">إرسال الرسالة</button>
                      </form>
                   </div>
                 )}

                 {selectedPage === 'terms' && (
                   <div className="space-y-8">
                     <section>
                       <h5 className="text-xl font-black text-slate-900 mb-4">1. مقدمة</h5>
                       <p>باستخدامك لموقع دار الهندسة للأنظمة المتطورة، فإنك توافق على الالتزام بالشروط والأحكام التالية. يرجى قراءتها بعناية قبل إتمام أي عملية شراء أو طلب تسعيرة.</p>
                     </section>
                     <section>
                       <h5 className="text-xl font-black text-slate-900 mb-4">2. حقوق الملكية</h5>
                       <p>جميع العلامات التجارية والشعارات والمحتوى المعروض على هذا الموقع هي ملك لشركة دار الهندسة أو شركات التصنيع العالمية التي نمثلها (مثل Siemens, Schneider, ABB). لا يجوز استخدامها دون إذن كتابي مسبق.</p>
                     </section>
                     <section>
                       <h5 className="text-xl font-black text-slate-900 mb-4">3. الضمان والصيانة</h5>
                       <p>تخضع جميع قطع الغيار والأنظمة المباعة لضمان المورد الأصلي. تلتزم دار الهندسة بتسهيل عمليات الصيانة والإرجاع في حالة وجود عيوب صناعية واضحة، وفقاً لسياسة كل منتج على حدة.</p>
                     </section>
                   </div>
                 )}

                 {selectedPage === 'privacy' && (
                   <div className="space-y-8">
                     <section>
                       <h5 className="text-xl font-black text-slate-900 mb-4">حماية بياناتك</h5>
                       <p>في دار الهندسة، نأخذ خصوصيتك على محمل الجد. البيانات التي يتم جمعها (الاسم، البريد الإلكتروني، رقم الهاتف) تُستخدم فقط لغرض التواصل المهني وتزويدك بعروض الأسعار والحلول الهندسية التي تطلبها.</p>
                     </section>
                     <section>
                       <h5 className="text-xl font-black text-slate-900 mb-4">مشاركة المعلومات</h5>
                       <p>نحن لا نقوم ببيع أو مشاركة بيانات عملائنا مع أي جهات خارجية لأغراض تسويقية. يتم الاحتفاط بالبيانات في قواعد بيانات مؤمنة لضمان استمرارية الدعم الفني لمشروعاتكم.</p>
                     </section>
                   </div>
                 )}

                 {selectedPage === 'partners' && (
                   <div className="grid grid-cols-2 md:grid-cols-3 gap-8 p-8">
                     {BRANDS.map((brand, i) => (
                       <div key={i} className="flex flex-col items-center justify-center p-8 bg-gray-50 rounded-2xl border border-gray-100 hover:border-red-600 transition-all group">
                         <brand.icon size={48} className="text-gray-400 group-hover:text-red-600 mb-4 transition-colors" />
                         <span className="font-black text-slate-900">{brand.name}</span>
                         <span className="text-[10px] text-gray-400 font-bold mt-2">شريك معتمد</span>
                       </div>
                     ))}
                   </div>
                 )}
              </div>
            </motion.div>
          </div>
        ) : selectedProduct ? (
          <div className="container mx-auto px-6 py-12">
            {/* Breadcrumb Pattern */}
            <div className="flex items-center gap-2 mb-8 text-xs font-bold text-gray-400">
               <span className="hover:text-red-600 cursor-pointer transition-colors" onClick={handleBackToHome}>الرئيسية</span>
               <ChevronLeft size={10} />
               <span className="hover:text-red-600 cursor-pointer transition-colors" onClick={() => handleCategoryClick(selectedProduct.category)}>{getCategoryName(selectedProduct.category)}</span>
               <ChevronLeft size={10} />
               <span className="text-slate-900">{selectedProduct.name}</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
               {/* Product Image Section */}
               <motion.div 
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 className="space-y-6"
               >
                 <div className="aspect-square bg-white rounded-3xl border border-gray-100 shadow-sm flex items-center justify-center p-20 relative overflow-hidden group">
                    <selectedProduct.icon size={250} className={`${selectedProduct.color} group-hover:scale-110 transition-transform duration-700`} />
                    <div className="absolute top-6 left-6 bg-red-600 text-white px-4 py-2 rounded-xl text-xs font-black shadow-lg">جديد</div>
                 </div>
                 <div className="grid grid-cols-4 gap-4">
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="aspect-square bg-white rounded-xl border border-gray-100 shadow-sm flex items-center justify-center text-gray-200">
                        <selectedProduct.icon size={30} className="opacity-20" />
                      </div>
                    ))}
                 </div>
               </motion.div>

               {/* Product Info Section */}
               <motion.div 
                 initial={{ opacity: 0, x: -20 }}
                 animate={{ opacity: 1, x: 0 }}
                 className="flex flex-col text-right"
               >
                  <div className="flex items-center gap-4 mb-4">
                    <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-full text-[10px] font-black">{selectedProduct.brand}</span>
                    <span className="px-3 py-1 bg-red-50 text-red-600 rounded-full text-[10px] font-black">كود المنتج: #{selectedProduct.id}</span>
                  </div>
                  <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight mb-8">{selectedProduct.name}</h2>
                  
                  <div className="p-6 bg-slate-900 text-white rounded-2xl mb-8 flex items-center justify-between shadow-2xl relative overflow-hidden">
                    <div className="relative z-10 flex flex-col">
                      <span className="text-[10px] font-bold text-slate-400 mb-1 uppercase tracking-widest">الحالة</span>
                      <span className="text-sm font-black text-green-400">متوفر في المخزون الرئيسي</span>
                    </div>
                    <div className="absolute right-0 top-0 opacity-10 -mr-10 -mt-10">
                      <Settings size={150} className="animate-spin-slow" />
                    </div>
                  </div>

                  <p className="text-gray-500 font-bold leading-relaxed mb-10 text-lg">
                    {selectedProduct.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                    {selectedProduct.specs.map((item: any, i: number) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                         <span className="text-xs font-black text-gray-400">{item.key}</span>
                         <span className="text-sm font-black text-slate-900">{item.value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-col sm:flex-row gap-4 pt-10 border-t border-gray-100">
                    <button 
                      onClick={() => addToCart(selectedProduct)}
                      className="flex-1 bg-red-600 hover:bg-slate-900 text-white py-5 rounded-2xl font-black text-sm transition-all shadow-xl shadow-red-600/20 active:scale-95 flex items-center justify-center gap-4"
                    >
                      <ShoppingCart size={20} />
                      <span>إضافة إلى السلة</span>
                    </button>
                    <button className="px-10 border-2 border-slate-900 text-slate-900 py-5 rounded-2xl font-black text-sm hover:bg-slate-900 hover:text-white transition-all active:scale-95">
                      طلب تسعيرة خاصة
                    </button>
                  </div>
               </motion.div>
            </div>
          </div>
        ) : (
          <>
            {/* Banner Section - EPEMall Style */}
            <section className="relative h-[300px] md:h-[450px] bg-slate-100 overflow-hidden">
              <div className="container mx-auto px-6 h-full flex items-center">
                <div className="w-full md:w-1/2 relative z-10 text-right">
                   <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-start translate-x-2"
                   >
                     <span className="text-red-600 font-black text-xs mb-4 uppercase tracking-[0.3em] border-r-4 border-red-600 pr-3">خبراء الحلول الهندسية المتكاملة</span>
                     <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight mb-6">
                        دار الهندسة <br />
                        للأنظمة <span className="text-red-600">المتطورة</span>
                     </h2>
                     <p className="text-slate-500 font-bold mb-8 max-w-md">
                       نقدم أحدث التقنيات الصناعية وقطع غيار الكهرباء بأسعار تنافسية وضمان حقيقي لتعزيز إنتاجيتك.
                     </p>
                     <button className="bg-red-600 hover:bg-slate-900 text-white px-10 py-4 rounded-lg font-black text-sm transition-all shadow-xl shadow-red-600/20 active:scale-95 cursor-pointer uppercase tracking-widest">
                       ابدأ التسوق
                     </button>
                   </motion.div>
                </div>
              </div>
            </section>

            {/* Brands Bar */}
            <section className="bg-white py-8 border-b border-gray-100 overflow-hidden">
               <div className="container mx-auto px-6">
                  <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
                    {BRANDS.map((brand, i) => (
                      <div key={i} className="flex items-center gap-3 group cursor-pointer">
                        <brand.icon size={24} className="group-hover:text-red-600 transition-colors" />
                        <span className="text-lg font-black uppercase tracking-tighter">{brand.name}</span>
                      </div>
                    ))}
                  </div>
               </div>
            </section>

            {/* Product Grid Section */}
            <section id="products" className="py-16 px-6">
              <div className="container mx-auto">
                <div className="flex items-center justify-between mb-10 border-b-2 border-gray-100 pb-4 text-right">
                   <div className="flex items-center gap-4">
                      <div className="w-2 h-8 bg-red-600 rounded-full" />
                      <h3 className="text-2xl font-black text-slate-900">
                        {getCategoryName(selectedCategory)}
                      </h3>
                   </div>
                   <div className="flex gap-2">
                     <button className="p-2 border border-gray-200 rounded-lg hover:border-red-600 hover:text-red-600 transition-all"><ChevronLeft size={18} /></button>
                     <button className="p-2 border border-gray-200 rounded-lg hover:border-red-600 hover:text-red-600 transition-all"><ChevronLeft size={18} className="rotate-180" /></button>
                   </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-8">
                  {filteredProducts.map((p) => (
                    <motion.div
                      key={p.id}
                      whileHover={{ y: -5 }}
                      onClick={() => handleProductClick(p)}
                      className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm hover:shadow-xl transition-all flex flex-col group h-full text-right cursor-pointer"
                    >
                      <div className="relative aspect-square bg-gray-100 rounded-lg mb-4 flex items-center justify-center group-hover:bg-slate-900 transition-colors duration-500">
                        <p.icon size={60} className={`${p.color} transition-all duration-500 group-hover:text-white group-hover:scale-110`} />
                        <div className="absolute top-2 left-2 bg-white/90 backdrop-blur px-2 py-0.5 rounded text-[8px] font-black text-slate-900 border border-gray-200">
                          {p.brand}
                        </div>
                      </div>
                      <div className="mb-2 text-[10px] text-gray-400 font-bold uppercase tracking-widest text-right">{p.brand}</div>
                      <h4 className="text-xs md:text-sm font-black text-slate-800 text-right leading-relaxed h-[40px] line-clamp-2 mb-4 group-hover:text-red-600 transition-colors">
                        {p.name}
                      </h4>
                      <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
                         <span className="text-[10px] font-black text-gray-500">#P00{p.id}</span>
                         <button 
                           onClick={(e) => { e.stopPropagation(); addToCart(p); }}
                           className="p-2 bg-red-600 text-white rounded-lg hover:bg-slate-900 transition-colors shadow-lg active:scale-90 cursor-pointer"
                         >
                           <ShoppingCart size={16} />
                         </button>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {filteredProducts.length === 0 && (
                  <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-200">
                    <Box size={60} className="mx-auto text-gray-200 mb-4" />
                    <p className="text-gray-400 font-bold">عذراً، لا توجد نتائج مطابقة لاختيارك حالياً.</p>
                  </div>
                )}
              </div>
            </section>
          </>
        )}

        {/* Services / Why Us */}
        <section className="bg-slate-900 py-16 text-white border-y border-white/5">
           <div className="container mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {SERVICES.map((s) => (
                <div key={s.id} className="flex items-start gap-5 p-6 group hover:bg-white/5 rounded-2xl transition-all border border-transparent hover:border-white/5 text-right">
                   <div className="p-4 bg-red-600 text-white rounded-2xl group-hover:rotate-6 transition-transform">
                     <s.icon size={24} />
                   </div>
                   <div className="flex flex-col">
                     <h5 className="font-black text-sm mb-1 uppercase tracking-wider">{s.title}</h5>
                     <p className="text-[11px] text-slate-400 font-medium leading-relaxed">{s.desc}</p>
                   </div>
                </div>
              ))}
           </div>
        </section>
      </main>

      {/* Footer - Full Structure */}
      <footer className="bg-slate-950 text-slate-500 pt-20 pb-10 px-6 border-t border-white/5">
        <div className="container mx-auto text-right">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="flex flex-col gap-6 text-right">
              <div className="flex flex-col">
                <span className="text-3xl font-black text-white">دار الهندسة</span>
                <span className="text-[10px] font-black text-red-600 uppercase tracking-widest mt-1">Advanced Engineering Systems</span>
              </div>
              <p className="text-[11px] font-bold leading-relaxed opacity-60">
                الشريك الاستراتيجي لقطاع الصناعة والطاقة، نوفر حلولاً متكاملة بدعم فني مستمر لضمان استمرارية عجلة الإنتاج.
              </p>
              <div className="flex gap-4">
                 {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                   <a key={idx} href="#" className="w-10 h-10 bg-slate-900 border border-white/5 rounded-xl flex items-center justify-center hover:bg-red-600 hover:text-white transition-all">
                     <Icon size={18} />
                   </a>
                 ))}
              </div>
            </div>

            <div>
              <h6 className="text-white font-black text-sm uppercase tracking-widest mb-8 border-r-4 border-red-600 pr-3">قوائم الشراء</h6>
              <ul className="flex flex-col gap-4 text-xs font-bold">
                {CATEGORIES.slice(0, 5).map(c => (
                  <li key={c.id} onClick={() => setSelectedCategory(c.id)} className="hover:text-red-500 cursor-pointer transition-colors flex items-center gap-2">
                    <ChevronLeft size={12} className="text-red-600" />
                    <span>{c.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h6 className="text-white font-black text-sm uppercase tracking-widest mb-8 border-r-4 border-red-600 pr-3">معلومات الشركة</h6>
              <ul className="flex flex-col gap-4 text-xs font-bold">
                <li onClick={() => handlePageClick('about')} className="hover:text-red-500 cursor-pointer transition-colors">عن دار الهندسة</li>
                <li onClick={() => handlePageClick('terms')} className="hover:text-red-500 cursor-pointer transition-colors">شروط الاستخدام</li>
                <li onClick={() => handlePageClick('privacy')} className="hover:text-red-500 cursor-pointer transition-colors">سياسة الخصوصية</li>
                <li onClick={() => handlePageClick('partners')} className="hover:text-red-500 cursor-pointer transition-colors">شركاء النجاح</li>
                <li onClick={() => handlePageClick('contact')} className="hover:text-red-500 cursor-pointer transition-colors">تواصل معنا</li>
              </ul>
            </div>

            <div>
              <h6 className="text-white font-black text-sm uppercase tracking-widest mb-8 border-r-4 border-red-600 pr-3">تواصل معنا</h6>
              <ul className="flex flex-col gap-6 text-[11px] font-bold">
                <li className="flex items-start gap-4">
                  <MapPin size={20} className="text-red-600 shrink-0" />
                  <span className="opacity-80">خدماتنا متوفرة لجميع المناطق والمنشآت الصناعية</span>
                </li>
                <li className="flex items-center gap-4">
                  <Phone size={20} className="text-red-600 shrink-0" />
                  <span className="text-base text-white tracking-widest">01xxxxxxxxx</span>
                </li>
                <li className="flex items-center gap-4">
                  <Mail size={20} className="text-red-600 shrink-0" />
                  <span className="opacity-80">sales@daralhandasa.com</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-black uppercase tracking-widest opacity-40">
            <span>© 2024 دار الهندسة للأنظمة المتطورة. جميع الحقوق محفوظة</span>
            <div className="flex gap-4">
              <span className="border border-white/10 px-2 py-1 rounded">MASTER CARD</span>
              <span className="border border-white/10 px-2 py-1 rounded">VISA</span>
              <span className="border border-white/10 px-2 py-1 rounded">E-PAYMENT</span>
            </div>
          </div>
        </div>
      </footer>


      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@200..1000&display=swap');
        
        body {
          font-family: 'Cairo', sans-serif;
          scroll-behavior: smooth;
          text-align: right;
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #f1f1f1; }
        ::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: #dc2626; }

        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }

        .container {
          margin-left: auto;
          margin-right: auto;
        }
      `}</style>
    </div>
  );
}
