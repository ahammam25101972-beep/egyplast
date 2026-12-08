import React, { useState, useMemo } from 'react';
import {
  Pipette,
  CheckCircle2,
  Layers,
  Sparkles,
  Droplet,
  Send,
  X,
  Search,
  Download,
  ShieldCheck,
  Sun,
  VolumeX,
  Factory,
  SlidersHorizontal,
  ChevronRight,
  FileText,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext.tsx';
import { useSiteData } from '../context/SiteDataContext.tsx';

export interface CatalogProduct {
  id: string;
  category: 'ppr' | 'uv' | 'upvc' | 'pp_silent' | 'orange_pph_pvc';
  categoryTitle: string;
  name: string;
  code: string;
  tagline: string;
  sizes: string[];
  specs: { [key: string]: string };
  durability: string;
  standard: string;
  colorBadge: string;
  featured?: boolean;
}

export const ProductsShowcase: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<
    'all' | 'ppr' | 'uv' | 'upvc' | 'pp_silent' | 'orange_pph_pvc'
  >('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<CatalogProduct | null>(null);
  const [quoteSuccess, setQuoteSuccess] = useState(false);
  const [quoteForm, setQuoteForm] = useState({
    name: '',
    phone: '',
    selectedSize: '',
    quantity: '100',
    notes: '',
  });
  const { isNavy } = useTheme();
  const { siteData, addLead } = useSiteData();
  const products = siteData.products;

  const categories = [
    { id: 'all', label: 'كافة المنتجات' },
    { id: 'ppr', label: 'تغذية PP-R خضراء' },
    { id: 'uv', label: 'قطع سوداء U.V ضد الشمس' },
    { id: 'upvc', label: 'صرف UP.V.C أبيض' },
    { id: 'pp_silent', label: 'صرف P.P بجوان وصامت (رمادي)' },
    { id: 'orange_pph_pvc', label: 'صرف برتقالي PPH & PVC وغرف تفتيش' },
  ];

  // Filtering based on tab + search query
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === 'all' || product.category === activeCategory;
      const matchesSearch =
        searchQuery.trim() === '' ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.sizes.some((size) => size.includes(searchQuery));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery, products]);

  const handleSendQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedProduct) {
      addLead({
        type: 'product_quote',
        name: quoteForm.name,
        phone: quoteForm.phone,
        subject: `طلب تسعير منتج: ${selectedProduct.name} (${selectedProduct.code})`,
        details: `المقاس: ${quoteForm.selectedSize || 'كافة المقاسات'} | الكمية التقديرية: ${quoteForm.quantity}`,
      });
    }
    setQuoteSuccess(true);
    setTimeout(() => {
      setQuoteSuccess(false);
      setSelectedProduct(null);
    }, 2500);
  };

  return (
    <section
      id="products"
      className={`py-24 relative overflow-hidden transition-colors duration-300 border-t ${
        isNavy ? 'bg-[#0c1838] border-slate-800' : 'bg-slate-50 border-slate-200'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 text-right">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-red-500 tracking-wider mb-2">
              <Factory className="w-3.5 h-3.5" />
              <span>قائمة أسعار ومنتجات إيجي بلاست (هوم بلاست ®) المعتمدة</span>
            </div>
            
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight leading-tight ${
                isNavy ? 'text-white' : 'text-slate-900'
              }`}
            >
              كتالوج منتجات مواسير ووصلات{' '}
              <span className="bg-gradient-to-r from-red-600 via-rose-500 to-red-600 bg-clip-text text-transparent">
                إيجي بلاست للتجارة والصناعة
              </span>
            </h2>

            <p className={`mt-3 text-sm sm:text-base leading-relaxed ${isNavy ? 'text-slate-300' : 'text-slate-600'}`}>
              تصفح التشكيلة الكاملة المعتمدة لمصنعنا ببني سويف: أنظمة <strong>PP-R الخضراء</strong>، قطع <strong>U.V المقاومة للشمس</strong>، مواسير الصرف <strong>UP.V.C الأبيض</strong>، شبكات الصرف <strong>P.P بجوان وصامت (رمادي)</strong>، وصرف <strong>P.P.H & P.V.C البرتقالي</strong> وغرف التفتيش.
            </p>
          </div>

          {/* Quick PDF Price List Download Callout */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <a
              href="https://wa.me/201011116316?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%20%D9%87%D9%88%D9%85%20%D8%A8%D9%84%D8%A7%D8%B3%D8%AA%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%AD%D8%B5%D9%88%D9%84%20%D8%B9%D9%84%D9%89%20%D9%82%D8%A7%D8%A6%D9%85%D8%A9%20%D8%A3%D8%B3%D8%B9%D8%A7%D8%B1%20%D9%87%D9%88%D9%85%20%D8%A8%D9%84%D8%A7%D8%B3%D8%AA%20%D8%A7%D9%84%D9%85%D8%B9%D8%AA%D9%85%D8%AF%D8%A9%20PDF"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>طلب قائمة الأسعار المعتمدة (PDF)</span>
            </a>
          </div>
        </div>

        {/* Filter Controls Bar (Categories + Search Box) */}
        <div
          className={`p-4 rounded-2xl border mb-10 transition-colors ${
            isNavy ? 'bg-[#0f1f44] border-slate-700' : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-red-600 text-white font-bold shadow-xs scale-102'
                    : isNavy
                    ? 'bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800'
                    : 'bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input Bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث بالاسم أو المقاس أو الخامة (مثال: 110 مم، PN20، فايبر، U.V، صامت، مشترك، غرفة تفتيش)..."
              className={`w-full pr-10 pl-4 py-2.5 rounded-xl border text-xs focus:outline-none focus:border-red-500 text-right ${
                isNavy
                  ? 'bg-slate-900 border-slate-700 text-white placeholder-slate-500'
                  : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
              }`}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
              >
                مسح
              </button>
            )}
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs text-slate-500 mb-6 px-1">
          <span>
            عرض <strong>{filteredProducts.length}</strong> نظاماً ومنتجاً مطابقاً
          </span>
          <span className="font-mono">HOMEPLAST OFFICIAL CATALOG</span>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className={`group relative rounded-2xl border p-6 flex flex-col justify-between transition-all duration-300 hover:border-red-500 hover:shadow-lg ${
                isNavy
                  ? 'bg-[#0f1f44]/80 border-slate-700/60 shadow-sm'
                  : 'bg-white border-slate-200/90 shadow-xs'
              }`}
            >
              <div>
                {/* Header Tag & Category */}
                <div className="flex items-center justify-between text-xs mb-3">
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-md ${product.colorBadge}`}>
                    {product.categoryTitle}
                  </span>
                  <span className="text-[11px] font-mono font-bold text-red-500">
                    {product.code}
                  </span>
                </div>

                {/* Title & Tagline */}
                <h3
                  className={`text-base font-bold mb-2 leading-snug group-hover:text-red-600 transition-colors ${
                    isNavy ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {product.name}
                </h3>
                <p className={`text-xs mb-4 leading-relaxed line-clamp-2 ${isNavy ? 'text-slate-300' : 'text-slate-600'}`}>
                  {product.tagline}
                </p>

                {/* Available Sizes Showcase */}
                <div className={`p-3 rounded-xl border mb-4 text-xs ${isNavy ? 'bg-slate-900/70 border-white/5' : 'bg-slate-50 border-slate-200'}`}>
                  <span className="text-[11px] font-bold text-slate-500 block mb-1.5">
                    المقاسات والأقطار بالكتالوج:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {product.sizes.slice(0, 5).map((size, idx) => (
                      <span
                        key={idx}
                        className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                          isNavy ? 'bg-slate-800 text-slate-200 border-slate-700' : 'bg-white text-slate-800 border-slate-200'
                        }`}
                      >
                        {size}
                      </span>
                    ))}
                    {product.sizes.length > 5 && (
                      <span className="text-[10px] text-red-500 font-bold self-center px-1">
                        +{product.sizes.length - 5} مقاسات أخرى
                      </span>
                    )}
                  </div>
                </div>

                {/* Key Technical Specs */}
                <div className={`space-y-1.5 py-2.5 border-t mb-5 text-xs ${isNavy ? 'border-white/5' : 'border-slate-100'}`}>
                  {Object.entries(product.specs).slice(0, 2).map(([k, v], idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <span className="text-slate-500 text-[11px]">{k}:</span>
                      <span className={`font-semibold text-[11px] ${isNavy ? 'text-slate-200' : 'text-slate-800'}`}>
                        {v}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 dark:border-white/5 flex items-center gap-2">
                <button
                  onClick={() => setSelectedProduct(product)}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    isNavy
                      ? 'bg-slate-800 hover:bg-red-600 text-white border-slate-700 hover:border-red-500'
                      : 'bg-slate-100 hover:bg-red-600 hover:text-white text-slate-800 border-slate-200 hover:border-red-600'
                  }`}
                >
                  <span>كافة المقاسات والتسعير</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>

                <a
                  href={`https://wa.me/201011116316?text=${encodeURIComponent(`مرحباً هوم بلاست، أود الاستفسار عن أسعار وكميات: ${product.name} (كود ${product.code})`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-500 transition-colors shadow-xs"
                  title="طلب تسعير واتساب مباشر"
                >
                  <Send className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Catalog Banner / Customer Support Assurance */}
        <div
          className={`mt-14 p-6 sm:p-8 rounded-3xl border flex flex-col md:flex-row items-center justify-between gap-6 text-right transition-colors ${
            isNavy
              ? 'bg-gradient-to-r from-[#0f1f44] to-[#07132e] border-red-500/30 text-white'
              : 'bg-gradient-to-r from-red-50 to-white border-red-200 text-slate-900 shadow-sm'
          }`}
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-red-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-extrabold mb-1">
                توريد مباشر من مصنع هوم بلاست ببني سويف لجميع محافظات مصر
              </h4>
              <p className={`text-xs ${isNavy ? 'text-slate-300' : 'text-slate-600'}`}>
                أسعار جملة وتخفيضات خاصة للمشروعات وشركات المقاولات وتجار التجزئة مع ضمان مصنعي معتمد.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <a
              href="tel:01011116316"
              className="flex-1 md:flex-none px-5 py-3 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 transition-colors text-center"
            >
              اتصال بالمبيعات: 01011116316
            </a>
            <a
              href="tel:01066693585"
              className="flex-1 md:flex-none px-5 py-3 rounded-xl text-xs font-bold text-white bg-red-600 hover:bg-red-500 transition-colors text-center shadow-xs"
            >
              إدارة التصدير: 01066693585
            </a>
          </div>
        </div>

      </div>

      {/* Product Detail & Rapid Quote Modal */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className={`relative w-full max-w-2xl rounded-3xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto text-right border ${
              isNavy
                ? 'bg-[#0f1f44] border-red-500/40 text-white shadow-[0_0_50px_rgba(239,68,68,0.25)]'
                : 'bg-white border-slate-300 text-slate-900 shadow-2xl'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProduct(null)}
              className={`absolute top-5 left-5 p-2 rounded-xl transition-colors cursor-pointer ${
                isNavy ? 'bg-slate-800 text-slate-400 hover:text-white' : 'bg-slate-100 text-slate-600 hover:text-slate-900'
              }`}
              aria-label="إغلاق"
            >
              <X className="w-5 h-5" />
            </button>

            {quoteSuccess ? (
              <div className="py-10 text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-500 mb-4 shadow-md">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h4 className="text-xl font-bold mb-2">تم إرسال طلب عرض السعر بنجاح!</h4>
                <p className={`text-xs max-w-sm ${isNavy ? 'text-slate-300' : 'text-slate-600'}`}>
                  سيقوم مسؤول المبيعات في شركة إيجي بلاست (هوم بلاست) بالتواصل معك على رقم هاتفك ({quoteForm.phone}) مع جدول الأسعار المعتمد وقائمة الخصومات.
                </p>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-md inline-block mb-2 ${selectedProduct.colorBadge}`}>
                    {selectedProduct.categoryTitle}
                  </span>
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl sm:text-2xl font-extrabold">
                      {selectedProduct.name}
                    </h3>
                    <span className="font-mono text-xs font-bold text-red-500 px-2 py-1 rounded border border-red-500/20">
                      {selectedProduct.code}
                    </span>
                  </div>
                  <p className={`text-xs mt-2 ${isNavy ? 'text-slate-300' : 'text-slate-600'}`}>
                    {selectedProduct.tagline}
                  </p>
                </div>

                {/* Sizes Table from Official Catalog */}
                <div className="mb-6">
                  <h4 className="text-xs font-bold text-red-500 mb-2.5 flex items-center gap-1.5">
                    <Layers className="w-4 h-4" />
                    <span>المقاسات والأقطار المعتمدة بالكتالوج الرسمي:</span>
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {selectedProduct.sizes.map((size, idx) => (
                      <div
                        key={idx}
                        className={`p-2.5 rounded-xl border text-xs font-mono font-semibold flex items-center justify-between ${
                          isNavy ? 'bg-slate-900 border-slate-700 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      >
                        <span>{size}</span>
                        <span className="text-[10px] text-emerald-500 font-bold">متوفر</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technical Specifications */}
                <div className="mb-6">
                  <h4 className="text-xs font-bold text-slate-400 mb-2">المواصفات الفنية والجودة:</h4>
                  <div className={`p-4 rounded-xl border space-y-2 text-xs ${isNavy ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    {Object.entries(selectedProduct.specs).map(([key, value], idx) => (
                      <div key={idx} className="flex items-center justify-between">
                        <span className="text-slate-500">{key}:</span>
                        <span className="font-semibold">{value}</span>
                      </div>
                    ))}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-white/5">
                      <span className="text-slate-500">مدة الضمان المصنعي:</span>
                      <span className="font-bold text-emerald-500">{selectedProduct.durability}</span>
                    </div>
                  </div>
                </div>

                {/* Instant Quotation Form */}
                <form onSubmit={handleSendQuote} className="space-y-3.5 pt-4 border-t border-slate-200 dark:border-white/10">
                  <span className="text-xs font-bold block mb-1">
                    طلب تسعير مباشر من المصنع لهذا البند:
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold mb-1">الاسم الكريم / الشركة</label>
                      <input
                        type="text"
                        required
                        placeholder="مثال: م. أحمد"
                        value={quoteForm.name}
                        onChange={(e) => setQuoteForm({ ...quoteForm, name: e.target.value })}
                        className={`w-full px-3 py-2 rounded-lg border text-xs focus:outline-none focus:border-red-500 ${
                          isNavy ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                        }`}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold mb-1">رقم الهاتف / واتساب</label>
                      <input
                        type="tel"
                        required
                        placeholder="01XXXXXXXXX"
                        dir="ltr"
                        value={quoteForm.phone}
                        onChange={(e) => setQuoteForm({ ...quoteForm, phone: e.target.value })}
                        className={`w-full px-3 py-2 rounded-lg border text-xs focus:outline-none focus:border-red-500 text-right ${
                          isNavy ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold mb-1">المقاس المطلوب</label>
                      <select
                        value={quoteForm.selectedSize}
                        onChange={(e) => setQuoteForm({ ...quoteForm, selectedSize: e.target.value })}
                        className={`w-full px-3 py-2 rounded-lg border text-xs focus:outline-none focus:border-red-500 ${
                          isNavy ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                        }`}
                      >
                        <option value="">اختر المقاس...</option>
                        {selectedProduct.sizes.map((s, idx) => (
                          <option key={idx} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold mb-1">الكمية التقديرية</label>
                      <input
                        type="text"
                        placeholder="مثال: 50 ماسورة أو 100 كوع"
                        value={quoteForm.quantity}
                        onChange={(e) => setQuoteForm({ ...quoteForm, quantity: e.target.value })}
                        className={`w-full px-3 py-2 rounded-lg border text-xs focus:outline-none focus:border-red-500 ${
                          isNavy ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-3">
                    <a
                      href={`https://wa.me/201011116316?text=${encodeURIComponent(
                        `مرحباً إيجي بلاست - هوم بلاست، أطلب تسعير لمنتج: ${selectedProduct.name} كود: ${selectedProduct.code} بالمقاس: ${quoteForm.selectedSize || 'كافة المقاسات'}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-xl text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-300 hover:bg-emerald-100 transition-colors flex items-center gap-1.5"
                    >
                      <span>تسعير واتساب فوري</span>
                    </a>

                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-red-600 hover:bg-red-500 shadow-md transition-all cursor-pointer"
                    >
                      إرسال للمبيعات
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
