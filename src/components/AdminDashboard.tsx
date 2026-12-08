import React, { useState } from 'react';
import {
  Lock,
  LogOut,
  LayoutDashboard,
  FileText,
  Wrench,
  Package,
  Calculator,
  Building2,
  BookOpen,
  Phone,
  Settings,
  Plus,
  Trash2,
  Edit3,
  CheckCircle2,
  X,
  ArrowRight,
  RotateCcw,
  Eye,
  EyeOff,
  Save,
  Inbox,
  MapPin,
  Sparkles,
  Search,
  ShieldCheck,
} from 'lucide-react';
import {
  useSiteData,
  ServiceDataItem,
  BranchItem,
  BlogPostItem,
  ProjectItem,
  TestimonialItem,
} from '../context/SiteDataContext.tsx';
import { CatalogProduct } from './ProductsShowcase.tsx';
import { HomePlastLogo } from './HomePlastLogo.tsx';

type AdminTab =
  | 'leads'
  | 'hero_about'
  | 'services'
  | 'products'
  | 'calculator'
  | 'projects'
  | 'blog'
  | 'contact'
  | 'settings';

export const AdminDashboard: React.FC = () => {
  const {
    siteData,
    leads,
    updateSiteData,
    resetSiteData,
    updateLeadStatus,
    deleteLead,
  } = useSiteData();

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('homeplast_admin_auth') === 'true';
    } catch {
      return false;
    }
  });
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('leads');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  // Product Editor Modal State
  const [editingProduct, setEditingProduct] = useState<CatalogProduct | null>(null);
  const [isNewProduct, setIsNewProduct] = useState(false);
  const [productSearch, setProductSearch] = useState('');
  const [sizesText, setSizesText] = useState('');
  const [specsText, setSpecsText] = useState('');

  // Service Editor Modal State
  const [editingService, setEditingService] = useState<ServiceDataItem | null>(null);
  const [isNewService, setIsNewService] = useState(false);
  const [serviceFeaturesText, setServiceFeaturesText] = useState('');
  const [serviceSpecsText, setServiceSpecsText] = useState('');

  // Blog Editor Modal State
  const [editingBlog, setEditingBlog] = useState<BlogPostItem | null>(null);
  const [isNewBlog, setIsNewBlog] = useState(false);
  const [blogContentText, setBlogContentText] = useState('');
  const [blogTipsText, setBlogTipsText] = useState('');

  // Branch Editor Modal State
  const [editingBranch, setEditingBranch] = useState<BranchItem | null>(null);
  const [isNewBranch, setIsNewBranch] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = passwordInput.trim();
    if (trimmed === '01060321464' || trimmed === siteData.adminPassword) {
      setIsAuthenticated(true);
      setLoginError('');
      try {
        sessionStorage.setItem('homeplast_admin_auth', 'true');
      } catch {
        // ignore
      }
    } else {
      setLoginError('كلمة المرور غير صحيحة. يرجى إدخال الرقم السري الصحيح للإدارة.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPasswordInput('');
    try {
      sessionStorage.removeItem('homeplast_admin_auth');
    } catch {
      // ignore
    }
  };

  const exitToWebsite = () => {
    window.location.hash = '';
  };

  // Product modal helpers
  const openProductEditor = (product?: CatalogProduct) => {
    if (product) {
      setEditingProduct({ ...product });
      setIsNewProduct(false);
      setSizesText(product.sizes.join('\n'));
      setSpecsText(
        Object.entries(product.specs)
          .map(([k, v]) => `${k}: ${v}`)
          .join('\n')
      );
    } else {
      const fresh: CatalogProduct = {
        id: `prod-${Date.now()}`,
        category: 'ppr',
        categoryTitle: 'مواسير ووصلات تغذية PP-R',
        name: '',
        code: 'HP-NEW-01',
        tagline: '',
        sizes: ['20 مم', '25 مم', '32 مم'],
        specs: { 'الضغط التشغيلي': '20 Bar', 'خامة التصنيع': 'بولي بروبيلين نقي' },
        durability: 'ضمان 25 عاماً',
        standard: 'DIN 8077 / EOS',
        colorBadge: 'bg-emerald-600 text-white',
      };
      setEditingProduct(fresh);
      setIsNewProduct(true);
      setSizesText(fresh.sizes.join('\n'));
      setSpecsText('الضغط التشغيلي: 20 Bar\nخامة التصنيع: بولي بروبيلين نقي');
    }
  };

  const saveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const parsedSizes = sizesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const parsedSpecs: { [key: string]: string } = {};
    specsText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .forEach((line) => {
        const idx = line.indexOf(':');
        if (idx !== -1) {
          const k = line.slice(0, idx).trim();
          const v = line.slice(idx + 1).trim();
          if (k) parsedSpecs[k] = v;
        } else {
          parsedSpecs[line] = 'معتمد';
        }
      });

    const categoryMap: Record<CatalogProduct['category'], { title: string; badge: string }> = {
      ppr: { title: 'مواسير ووصلات تغذية PP-R', badge: 'bg-emerald-600 text-white' },
      uv: { title: 'قطع وطبقة سوداء U.V', badge: 'bg-zinc-900 text-amber-400' },
      upvc: { title: 'مواسير ووصلات الصرف UP.V.C', badge: 'bg-blue-600 text-white' },
      pp_silent: { title: 'صرف P.P بجوان وصامت (رمادي)', badge: 'bg-slate-600 text-white' },
      orange_pph_pvc: { title: 'صرف برتقالي PPH & PVC وغرف تفتيش', badge: 'bg-orange-600 text-white' },
    };

    const updatedProd: CatalogProduct = {
      ...editingProduct,
      categoryTitle: categoryMap[editingProduct.category].title,
      colorBadge: categoryMap[editingProduct.category].badge,
      sizes: parsedSizes.length > 0 ? parsedSizes : ['مقاس قياسي'],
      specs: Object.keys(parsedSpecs).length > 0 ? parsedSpecs : { الجودة: 'معتمدة' },
    };

    updateSiteData((prev) => ({
      ...prev,
      products: isNewProduct
        ? [updatedProd, ...prev.products]
        : prev.products.map((p) => (p.id === updatedProd.id ? updatedProd : p)),
    }));

    setEditingProduct(null);
    showToast(isNewProduct ? 'تمت إضافة المنتج الجديد للكتالوج بنجاح' : 'تم حفظ تعديلات المنتج بنجاح');
  };

  const deleteProduct = (id: string) => {
    updateSiteData((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
    }));
    showToast('تم حذف المنتج من الكتالوج');
  };

  // Service modal helpers
  const openServiceEditor = (service?: ServiceDataItem) => {
    if (service) {
      setEditingService({ ...service });
      setIsNewService(false);
      setServiceFeaturesText(service.features.join('\n'));
      setServiceSpecsText(service.specs.map((s) => `${s.label}: ${s.value}`).join('\n'));
    } else {
      const nextNum = String(siteData.services.length + 1).padStart(2, '0');
      const fresh: ServiceDataItem = {
        id: `srv-${Date.now()}`,
        number: nextNum,
        title: '',
        shortDesc: '',
        fullDesc: '',
        iconName: 'Pipette',
        neonColor: 'cyan',
        features: ['ضمان مصنعي معتمد', 'مطابقة للمواصفات الألمانية والمصرية'],
        specs: [{ label: 'الضمان', value: '25 سنة' }],
      };
      setEditingService(fresh);
      setIsNewService(true);
      setServiceFeaturesText(fresh.features.join('\n'));
      setServiceSpecsText('الضمان: 25 سنة');
    }
  };

  const saveService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;

    const features = serviceFeaturesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const specs = serviceSpecsText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .map((line) => {
        const idx = line.indexOf(':');
        if (idx !== -1) {
          return { label: line.slice(0, idx).trim(), value: line.slice(idx + 1).trim() };
        }
        return { label: line, value: 'معتمد' };
      });

    const updated: ServiceDataItem = {
      ...editingService,
      features: features.length ? features : ['جودة معتمدة'],
      specs: specs.length ? specs : [{ label: 'الضمان', value: '25 سنة' }],
    };

    updateSiteData((prev) => ({
      ...prev,
      services: isNewService
        ? [...prev.services, updated]
        : prev.services.map((s) => (s.id === updated.id ? updated : s)),
    }));
    setEditingService(null);
    showToast('تم حفظ بيانات الخدمة بنجاح');
  };

  const deleteService = (id: string) => {
    updateSiteData((prev) => ({
      ...prev,
      services: prev.services.filter((s) => s.id !== id),
    }));
    showToast('تم حذف الخدمة');
  };

  // Blog modal helpers
  const openBlogEditor = (post?: BlogPostItem) => {
    if (post) {
      setEditingBlog({ ...post });
      setIsNewBlog(false);
      setBlogContentText(post.content.join('\n\n'));
      setBlogTipsText(post.tips.join('\n'));
    } else {
      const fresh: BlogPostItem = {
        id: `blog-${Date.now()}`,
        title: '',
        category: 'guide',
        categoryLabel: 'دليل هندسي',
        readTime: '4 دقائق',
        date: new Date().toLocaleDateString('ar-EG', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }),
        excerpt: '',
        content: ['اكتب فقرات المقال الهندسي هنا...'],
        tips: ['نصيحة هندسية من فريق هوم بلاست'],
      };
      setEditingBlog(fresh);
      setIsNewBlog(true);
      setBlogContentText(fresh.content.join('\n\n'));
      setBlogTipsText(fresh.tips.join('\n'));
    }
  };

  const saveBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBlog) return;

    const content = blogContentText
      .split('\n')
      .map((p) => p.trim())
      .filter(Boolean);
    const tips = blogTipsText
      .split('\n')
      .map((t) => t.trim())
      .filter(Boolean);

    const updated: BlogPostItem = {
      ...editingBlog,
      content: content.length ? content : [editingBlog.excerpt],
      tips: tips.length ? tips : ['التزم بمعايير الفحص الهيدروستاتيكي'],
    };

    updateSiteData((prev) => ({
      ...prev,
      blogPosts: isNewBlog
        ? [updated, ...prev.blogPosts]
        : prev.blogPosts.map((b) => (b.id === updated.id ? updated : b)),
    }));
    setEditingBlog(null);
    showToast('تم حفظ المقال في المدونة بنجاح');
  };

  const deleteBlog = (id: string) => {
    updateSiteData((prev) => ({
      ...prev,
      blogPosts: prev.blogPosts.filter((b) => b.id !== id),
    }));
    showToast('تم حذف المقال');
  };

  // Branch modal helpers
  const openBranchEditor = (branch?: BranchItem) => {
    if (branch) {
      setEditingBranch({ ...branch });
      setIsNewBranch(false);
    } else {
      setEditingBranch({
        id: `branch-${Date.now()}`,
        region: 'cairo',
        city: '',
        address: '',
        sub: '',
      });
      setIsNewBranch(true);
    }
  };

  const saveBranch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBranch) return;
    updateSiteData((prev) => ({
      ...prev,
      contact: {
        ...prev.contact,
        branches: isNewBranch
          ? [...prev.contact.branches, editingBranch]
          : prev.contact.branches.map((b) => (b.id === editingBranch.id ? editingBranch : b)),
      },
    }));
    setEditingBranch(null);
    showToast('تم حفظ بيانات الفرع بنجاح');
  };

  const deleteBranch = (id: string) => {
    updateSiteData((prev) => ({
      ...prev,
      contact: {
        ...prev.contact,
        branches: prev.contact.branches.filter((b) => b.id !== id),
      },
    }));
    showToast('تم حذف الفرع');
  };

  // Render Login Gate if not authenticated
  if (!isAuthenticated) {
    return (
      <div
        dir="rtl"
        className="min-h-screen bg-[#070f24] text-white font-['Cairo',sans-serif] flex items-center justify-center p-4 relative overflow-hidden"
      >
        <div className="absolute top-1/4 -right-32 w-96 h-96 bg-red-600/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-cyan-500/15 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative w-full max-w-md bg-[#0f1f44]/95 border border-cyan-500/30 rounded-3xl p-7 sm:p-9 shadow-[0_20px_60px_rgba(0,0,0,0.6)] text-right">
          <div className="flex flex-col items-center text-center mb-7">
            <HomePlastLogo size="md" withGlow className="mb-4" />
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-bold mb-2">
              <Lock className="w-3.5 h-3.5" />
              <span>بوابة الإدارة المركزية · Admin Panel</span>
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">
              لوحة تحكم إيجي بلاست (هوم بلاست ®)
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              أدخل كلمة مرور المسؤول للتحكم الكامل في محتوى الموقع والمنتجات والأسعار
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-2">
                الرقم السري للمسؤول (Password)
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  dir="ltr"
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    setLoginError('');
                  }}
                  placeholder="•••••••••••"
                  className="w-full px-4 py-3 rounded-xl bg-slate-950/90 border border-slate-700 text-white font-mono text-sm focus:outline-none focus:border-cyan-400 text-center tracking-widest"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1 cursor-pointer"
                  aria-label="إظهار أو إخفاء كلمة المرور"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {loginError && (
                <p className="text-xs text-red-400 font-semibold mt-2 bg-red-950/50 border border-red-500/30 rounded-lg p-2.5">
                  {loginError}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-red-600 via-rose-600 to-red-600 hover:from-red-500 shadow-[0_0_25px_rgba(239,68,68,0.4)] transition-all cursor-pointer active:scale-98"
            >
              تسجيل الدخول للوحة التحكم
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
            <button
              type="button"
              onClick={exitToWebsite}
              className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 font-semibold cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
              <span>العودة للموقع الرئيسي</span>
            </button>
            <span className="font-mono text-[11px]">www.egyplast.net#admin</span>
          </div>
        </div>
      </div>
    );
  }

  const sidebarItems: { id: AdminTab; label: string; icon: React.ElementType; badge?: number }[] = [
    {
      id: 'leads',
      label: 'الطلبات والرسائل',
      icon: Inbox,
      badge: leads.filter((l) => l.status === 'new').length || undefined,
    },
    { id: 'hero_about', label: 'الرئيسية ومن نحن', icon: FileText },
    { id: 'services', label: 'إدارة خدماتنا', icon: Wrench, badge: siteData.services.length },
    { id: 'products', label: 'كتالوج المنتجات', icon: Package, badge: siteData.products.length },
    { id: 'calculator', label: 'أسعار حاسبة التكلفة', icon: Calculator },
    { id: 'projects', label: 'المشاريع وآراء العملاء', icon: Building2 },
    { id: 'blog', label: 'إدارة المدونة', icon: BookOpen, badge: siteData.blogPosts.length },
    { id: 'contact', label: 'الاتصال والفروع', icon: Phone, badge: siteData.contact.branches.length },
    { id: 'settings', label: 'إعدادات النظام والأمان', icon: Settings },
  ];

  const filteredAdminProducts = siteData.products.filter(
    (p) =>
      productSearch.trim() === '' ||
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.code.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.categoryTitle.toLowerCase().includes(productSearch.toLowerCase())
  );

  return (
    <div dir="rtl" className="min-h-screen bg-slate-100 text-slate-900 font-['Cairo',sans-serif] flex flex-col">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl border border-cyan-500/40 flex items-center gap-2.5 text-xs font-bold animate-in fade-in slide-in-from-bottom-3">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Admin Header Bar */}
      <header className="bg-[#0b1736] text-white border-b border-slate-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <HomePlastLogo size="sm" withGlow />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-extrabold">لوحة تحكم هوم بلاست ®</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold">
                  متصل · Admin
                </span>
              </div>
              <span className="text-[11px] text-slate-400 block">
                تحكم فوري وشامل في جميع أقسام الموقع والمنتجات والأسعار
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={exitToWebsite}
              className="px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>معاينة الموقع مباشرة</span>
            </button>

            <button
              onClick={handleLogout}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-red-600 text-slate-200 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              title="تسجيل الخروج"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">خروج</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Sidebar Navigation (3 cols) */}
        <aside className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 p-3 shadow-xs lg:sticky lg:top-22">
          <div className="px-3 py-2 mb-2 border-b border-slate-100 flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-500">أقسام التحكم</span>
            <LayoutDashboard className="w-4 h-4 text-red-600" />
          </div>
          <nav className="space-y-1">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-all cursor-pointer ${
                    active
                      ? 'bg-red-600 text-white shadow-sm'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge !== undefined && (
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                        active ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Content Workspace (9 cols) */}
        <main className="lg:col-span-9 space-y-6">
          {/* TAB 1: LEADS & OVERVIEW */}
          {activeTab === 'leads' && (
            <div className="space-y-6">
              {/* Quick KPI Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
                  <span className="text-[11px] text-slate-500 block">إجمالي طلبات العملاء</span>
                  <span className="text-2xl font-extrabold text-red-600 font-mono">{leads.length}</span>
                  <span className="text-[10px] text-emerald-600 block mt-0.5">
                    {leads.filter((l) => l.status === 'new').length} طلبات جديدة
                  </span>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
                  <span className="text-[11px] text-slate-500 block">المنتجات بالكتالوج</span>
                  <span className="text-2xl font-extrabold text-cyan-600 font-mono">
                    {siteData.products.length}
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">5 تصنيفات معتمدة</span>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
                  <span className="text-[11px] text-slate-500 block">الفروع بالمحافظات</span>
                  <span className="text-2xl font-extrabold text-slate-900 font-mono">
                    {siteData.contact.branches.length}
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">+ المصنع والإدارة</span>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
                  <span className="text-[11px] text-slate-500 block">مقالات المدونة</span>
                  <span className="text-2xl font-extrabold text-emerald-600 font-mono">
                    {siteData.blogPosts.length}
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">أدلة وأبحاث</span>
                </div>
              </div>

              {/* Customer Leads List */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs">
                <div className="flex items-center justify-between mb-5 pb-4 border-b border-slate-100">
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900">
                      طلبات التسعير، المعاينات، ورسائل العملاء
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      أي طلب يرسله العميل من نموذج الاتصال أو الكتالوج أو حاسبة التكلفة يظهر هنا فوراً
                    </p>
                  </div>
                </div>

                {leads.length === 0 ? (
                  <div className="text-center py-12 text-slate-400 text-xs">
                    لا توجد طلبات مسجلة حالياً.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {leads.map((lead) => (
                      <div
                        key={lead.id}
                        className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                                lead.status === 'new'
                                  ? 'bg-red-100 text-red-700'
                                  : lead.status === 'contacted'
                                  ? 'bg-amber-100 text-amber-800'
                                  : 'bg-emerald-100 text-emerald-700'
                              }`}
                            >
                              {lead.status === 'new'
                                ? 'طلب جديد'
                                : lead.status === 'contacted'
                                ? 'جاري المتابعة'
                                : 'مكتمل'}
                            </span>
                            <span className="text-xs font-extrabold text-slate-900">
                              {lead.name}
                            </span>
                            <a
                              href={`tel:${lead.phone}`}
                              className="text-xs font-mono font-bold text-cyan-700 hover:underline"
                              dir="ltr"
                            >
                              {lead.phone}
                            </a>
                            {lead.city && (
                              <span className="text-[11px] text-slate-500">({lead.city})</span>
                            )}
                            <span className="text-[10px] text-slate-400 font-mono">
                              {lead.createdAt}
                            </span>
                          </div>
                          <h4 className="text-xs font-bold text-red-600">{lead.subject}</h4>
                          <p className="text-xs text-slate-600 leading-relaxed">{lead.details}</p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <select
                            value={lead.status}
                            onChange={(e) => {
                              updateLeadStatus(lead.id, e.target.value as any);
                              showToast('تم تحديث حالة الطلب');
                            }}
                            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold"
                          >
                            <option value="new">طلب جديد</option>
                            <option value="contacted">تم التواصل</option>
                            <option value="completed">مكتمل</option>
                          </select>
                          <a
                            href={`https://wa.me/2${lead.phone.replace(/^0/, '0')}?text=${encodeURIComponent(
                              `مرحباً ${lead.name}، نتواصل معك من إدارة مبيعات شركة إيجي بلاست (هوم بلاست) بخصوص: ${lead.subject}`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
                          >
                            رد واتساب
                          </a>
                          <button
                            onClick={() => {
                              deleteLead(lead.id);
                              showToast('تم حذف الطلب');
                            }}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                            title="حذف الطلب"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: HERO & ABOUT */}
          {activeTab === 'hero_about' && (
            <div className="space-y-6">
              {/* Hero Editor */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs">
                <div className="flex items-center justify-between mb-5 pb-3 border-b border-slate-100">
                  <div>
                    <h2 className="text-lg font-extrabold">تعديل الواجهة الرئيسية (Hero Section)</h2>
                    <p className="text-xs text-slate-500">تحكم في العناوين الرئيسية والوصف الترحيبي وعلامات الثقة</p>
                  </div>
                  <Sparkles className="w-5 h-5 text-cyan-600" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">الشارة العلوية (Tagline)</label>
                    <input
                      type="text"
                      value={siteData.hero.badgeTitle}
                      onChange={(e) =>
                        updateSiteData((prev) => ({
                          ...prev,
                          hero: { ...prev.hero, badgeTitle: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">نص الضمان بالشارة</label>
                    <input
                      type="text"
                      value={siteData.hero.badgeWarranty}
                      onChange={(e) =>
                        updateSiteData((prev) => ({
                          ...prev,
                          hero: { ...prev.hero, badgeWarranty: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">العنوان الرئيسي (الجزء الأول)</label>
                    <input
                      type="text"
                      value={siteData.hero.headlinePart1}
                      onChange={(e) =>
                        updateSiteData((prev) => ({
                          ...prev,
                          hero: { ...prev.hero, headlinePart1: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">العنوان الملون (Highlight)</label>
                    <input
                      type="text"
                      value={siteData.hero.headlineHighlight}
                      onChange={(e) =>
                        updateSiteData((prev) => ({
                          ...prev,
                          hero: { ...prev.hero, headlineHighlight: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold mb-1">العنوان الرئيسي (الجزء الأخير)</label>
                    <input
                      type="text"
                      value={siteData.hero.headlinePart2}
                      onChange={(e) =>
                        updateSiteData((prev) => ({
                          ...prev,
                          hero: { ...prev.hero, headlinePart2: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold mb-1">الوصف التعريفي تحت العنوان</label>
                    <textarea
                      rows={3}
                      value={siteData.hero.description}
                      onChange={(e) =>
                        updateSiteData((prev) => ({
                          ...prev,
                          hero: { ...prev.hero, description: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">علامة الثقة 1</label>
                    <input
                      type="text"
                      value={siteData.hero.trustMarker1}
                      onChange={(e) =>
                        updateSiteData((prev) => ({
                          ...prev,
                          hero: { ...prev.hero, trustMarker1: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">علامة الثقة 2</label>
                    <input
                      type="text"
                      value={siteData.hero.trustMarker2}
                      onChange={(e) =>
                        updateSiteData((prev) => ({
                          ...prev,
                          hero: { ...prev.hero, trustMarker2: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">علامة الثقة 3</label>
                    <input
                      type="text"
                      value={siteData.hero.trustMarker3}
                      onChange={(e) =>
                        updateSiteData((prev) => ({
                          ...prev,
                          hero: { ...prev.hero, trustMarker3: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">علامة الثقة 4</label>
                    <input
                      type="text"
                      value={siteData.hero.trustMarker4}
                      onChange={(e) =>
                        updateSiteData((prev) => ({
                          ...prev,
                          hero: { ...prev.hero, trustMarker4: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
                  <button
                    type="button"
                    onClick={() => showToast('تم حفظ تعديلات الواجهة الرئيسية تلقائياً')}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>تأكيد حفظ التعديلات</span>
                  </button>
                </div>
              </div>

              {/* About Section Editor */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs">
                <div className="mb-5 pb-3 border-b border-slate-100">
                  <h2 className="text-lg font-extrabold">تعديل قسم من نحن (About Section)</h2>
                  <p className="text-xs text-slate-500">
                    تعديل نبذة الشركة، الرؤية، المهمة، ومختبرات الجودة
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">الاسم الرسمي للشركة</label>
                    <input
                      type="text"
                      value={siteData.about.companyFullName}
                      onChange={(e) =>
                        updateSiteData((prev) => ({
                          ...prev,
                          about: { ...prev.about, companyFullName: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">سنة التأسيس</label>
                    <input
                      type="text"
                      value={siteData.about.foundedYear}
                      onChange={(e) =>
                        updateSiteData((prev) => ({
                          ...prev,
                          about: { ...prev.about, foundedYear: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">عنوان قسم من نحن</label>
                    <input
                      type="text"
                      value={siteData.about.headlinePart1}
                      onChange={(e) =>
                        updateSiteData((prev) => ({
                          ...prev,
                          about: { ...prev.about, headlinePart1: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">تكملة العنوان المميزة</label>
                    <input
                      type="text"
                      value={siteData.about.headlineHighlight}
                      onChange={(e) =>
                        updateSiteData((prev) => ({
                          ...prev,
                          about: { ...prev.about, headlineHighlight: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold mb-1">الفقرة التعريفية للمصنع</label>
                    <textarea
                      rows={2}
                      value={siteData.about.introParagraph}
                      onChange={(e) =>
                        updateSiteData((prev) => ({
                          ...prev,
                          about: { ...prev.about, introParagraph: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold mb-1">وصف مختبرات الفحص والرقابة</label>
                    <textarea
                      rows={2}
                      value={siteData.about.labDescription}
                      onChange={(e) =>
                        updateSiteData((prev) => ({
                          ...prev,
                          about: { ...prev.about, labDescription: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold mb-1">نص الرؤية (Our Vision)</label>
                    <textarea
                      rows={2}
                      value={siteData.about.visionDescription}
                      onChange={(e) =>
                        updateSiteData((prev) => ({
                          ...prev,
                          about: { ...prev.about, visionDescription: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
                  <button
                    type="button"
                    onClick={() => showToast('تم حفظ تعديلات قسم من نحن بنجاح')}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>تأكيد حفظ التعديلات</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SERVICES CRUD */}
          {activeTab === 'services' && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-lg font-extrabold">إدارة قسم خدماتنا ({siteData.services.length})</h2>
                  <p className="text-xs text-slate-500">إضافة، تعديل أو حذف الخدمات الهندسية المعروضة في الموقع</p>
                </div>
                <button
                  onClick={() => openServiceEditor()}
                  className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  <span>إضافة خدمة جديدة</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {siteData.services.map((srv) => (
                  <div
                    key={srv.id}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-mono font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded border border-red-200">
                          #{srv.number}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => openServiceEditor(srv)}
                            className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-cyan-600 cursor-pointer"
                            title="تعديل"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => deleteService(srv.id)}
                            className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-red-600 cursor-pointer"
                            title="حذف"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <h3 className="text-sm font-extrabold text-slate-900 mb-1">{srv.title}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed mb-3">{srv.shortDesc}</p>
                    </div>
                    <div className="text-[11px] text-slate-500 pt-2 border-t border-slate-200/80 flex items-center justify-between">
                      <span>{srv.features.length} مميزات فنية</span>
                      <span>{srv.specs.length} مواصفات قياسية</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: PRODUCTS CATALOG CRUD */}
          {activeTab === 'products' && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-lg font-extrabold">
                    إدارة كتالوج المنتجات ({siteData.products.length} منتج ونظام)
                  </h2>
                  <p className="text-xs text-slate-500">
                    إضافة منتجات جديدة أو تعديل المقاسات والأكواد والمواصفات في الكتالوج الرسمي
                  </p>
                </div>
                <button
                  onClick={() => openProductEditor()}
                  className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer self-start sm:self-auto shadow-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>إضافة منتج جديد للكتالوج</span>
                </button>
              </div>

              {/* Search Bar */}
              <div className="relative mb-5">
                <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  placeholder="ابحث في المنتجات بالاسم أو الكود أو التصنيف..."
                  className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div className="space-y-3">
                {filteredAdminProducts.map((prod) => (
                  <div
                    key={prod.id}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-slate-300 transition-all"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${prod.colorBadge}`}>
                          {prod.categoryTitle}
                        </span>
                        <span className="text-xs font-mono font-bold text-red-600">{prod.code}</span>
                        <span className="text-[11px] text-emerald-700 font-semibold">
                          ({prod.sizes.length} مقاسات)
                        </span>
                      </div>
                      <h3 className="text-sm font-extrabold text-slate-900">{prod.name}</h3>
                      <p className="text-xs text-slate-600">{prod.tagline}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => openProductEditor(prod)}
                        className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-cyan-500 text-slate-800 text-xs font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5 text-cyan-600" />
                        <span>تعديل</span>
                      </button>
                      <button
                        onClick={() => deleteProduct(prod.id)}
                        className="p-1.5 rounded-lg bg-white border border-slate-300 hover:border-red-500 text-slate-500 hover:text-red-600 cursor-pointer"
                        title="حذف المنتج"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: CALCULATOR PRICING SETTINGS (EGP) */}
          {activeTab === 'calculator' && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-6">
              <div className="pb-4 border-b border-slate-100">
                <h2 className="text-lg font-extrabold">
                  إعدادات أسعار ومعاملات حاسبة التكلفة (بالجنيه المصري ج.م)
                </h2>
                <p className="text-xs text-slate-500">
                  تحكم في تكلفة تأسيس الحمام والمطبخ والتكلفة الأساسية لكل نوع عقار ومعاملات باقات الجودة
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                  <label className="block text-xs font-bold mb-1">
                    تكلفة تأسيس دورة المياه الواحدة (جنيه مصري)
                  </label>
                  <input
                    type="number"
                    value={siteData.calculator.bathroomCostEgp}
                    onChange={(e) =>
                      updateSiteData((prev) => ({
                        ...prev,
                        calculator: {
                          ...prev.calculator,
                          bathroomCostEgp: Number(e.target.value) || 0,
                        },
                      }))
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-mono text-sm font-bold"
                  />
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                  <label className="block text-xs font-bold mb-1">
                    تكلفة تأسيس المطبخ الواحد (جنيه مصري)
                  </label>
                  <input
                    type="number"
                    value={siteData.calculator.kitchenCostEgp}
                    onChange={(e) =>
                      updateSiteData((prev) => ({
                        ...prev,
                        calculator: {
                          ...prev.calculator,
                          kitchenCostEgp: Number(e.target.value) || 0,
                        },
                      }))
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-mono text-sm font-bold"
                  />
                </div>
              </div>

              {/* Property Base Costs */}
              <div>
                <h3 className="text-sm font-extrabold mb-3">
                  التكلفة الأساسية والأمتار التقديرية حسب نوع العقار
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(
                    [
                      { key: 'apartment', label: 'شقة سكنية' },
                      { key: 'floor', label: 'دور مستقل' },
                      { key: 'villa', label: 'فيلا فاخرة' },
                      { key: 'commercial', label: 'مبنى تجاري' },
                    ] as const
                  ).map((prop) => {
                    const current = siteData.calculator.propertyMultipliers[prop.key];
                    return (
                      <div key={prop.key} className="p-4 rounded-xl border border-slate-200 space-y-2.5">
                        <span className="text-xs font-extrabold text-cyan-700 block">
                          {prop.label}
                        </span>
                        <div className="grid grid-cols-3 gap-2">
                          <div>
                            <label className="block text-[10px] text-slate-500 mb-1">
                              السعر الأساسي (ج.م)
                            </label>
                            <input
                              type="number"
                              value={current.baseCost}
                              onChange={(e) =>
                                updateSiteData((prev) => ({
                                  ...prev,
                                  calculator: {
                                    ...prev.calculator,
                                    propertyMultipliers: {
                                      ...prev.calculator.propertyMultipliers,
                                      [prop.key]: {
                                        ...current,
                                        baseCost: Number(e.target.value) || 0,
                                      },
                                    },
                                  },
                                }))
                              }
                              className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 font-mono text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] text-slate-500 mb-1">
                              أمتار PPR
                            </label>
                            <input
                              type="number"
                              value={current.pprMeters}
                              onChange={(e) =>
                                updateSiteData((prev) => ({
                                  ...prev,
                                  calculator: {
                                    ...prev.calculator,
                                    propertyMultipliers: {
                                      ...prev.calculator.propertyMultipliers,
                                      [prop.key]: {
                                        ...current,
                                        pprMeters: Number(e.target.value) || 0,
                                      },
                                    },
                                  },
                                }))
                              }
                              className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 font-mono text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] text-slate-500 mb-1">
                              أمتار الصرف
                            </label>
                            <input
                              type="number"
                              value={current.pvcMeters}
                              onChange={(e) =>
                                updateSiteData((prev) => ({
                                  ...prev,
                                  calculator: {
                                    ...prev.calculator,
                                    propertyMultipliers: {
                                      ...prev.calculator.propertyMultipliers,
                                      [prop.key]: {
                                        ...current,
                                        pvcMeters: Number(e.target.value) || 0,
                                      },
                                    },
                                  },
                                }))
                              }
                              className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 font-mono text-xs"
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Tier Multipliers */}
              <div>
                <h3 className="text-sm font-extrabold mb-3">باقات الجودة ومعامل السعر</h3>
                <div className="space-y-3">
                  {(['silver', 'gold', 'platinum'] as const).map((tierKey) => {
                    const t = siteData.calculator.tierMultipliers[tierKey];
                    return (
                      <div
                        key={tierKey}
                        className="p-4 rounded-xl border border-slate-200 grid grid-cols-1 sm:grid-cols-4 gap-3"
                      >
                        <div className="sm:col-span-2">
                          <label className="block text-[11px] font-bold mb-1">اسم الباقة</label>
                          <input
                            type="text"
                            value={t.label}
                            onChange={(e) =>
                              updateSiteData((prev) => ({
                                ...prev,
                                calculator: {
                                  ...prev.calculator,
                                  tierMultipliers: {
                                    ...prev.calculator.tierMultipliers,
                                    [tierKey]: { ...t, label: e.target.value },
                                  },
                                },
                              }))
                            }
                            className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold mb-1">معامل الضرب السعري</label>
                          <input
                            type="number"
                            step="0.05"
                            value={t.costFactor}
                            onChange={(e) =>
                              updateSiteData((prev) => ({
                                ...prev,
                                calculator: {
                                  ...prev.calculator,
                                  tierMultipliers: {
                                    ...prev.calculator.tierMultipliers,
                                    [tierKey]: { ...t, costFactor: Number(e.target.value) || 1 },
                                  },
                                },
                              }))
                            }
                            className="w-full px-3 py-1.5 rounded-lg border border-slate-300 font-mono text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold mb-1">مدة الضمان</label>
                          <input
                            type="text"
                            value={t.warranty}
                            onChange={(e) =>
                              updateSiteData((prev) => ({
                                ...prev,
                                calculator: {
                                  ...prev.calculator,
                                  tierMultipliers: {
                                    ...prev.calculator.tierMultipliers,
                                    [tierKey]: { ...t, warranty: e.target.value },
                                  },
                                },
                              }))
                            }
                            className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end">
                <button
                  type="button"
                  onClick={() => showToast('تم حفظ أسعار ومعاملات الحاسبة بنجاح')}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>حفظ إعدادات الحاسبة</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 6: PROJECTS & TESTIMONIALS */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              {/* Projects Section */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                  <div>
                    <h2 className="text-lg font-extrabold">سجل المشاريع الكبرى ({siteData.projects.length})</h2>
                    <p className="text-xs text-slate-500">تعديل أو إضافة مشاريع نفذتها شركة هوم بلاست</p>
                  </div>
                  <button
                    onClick={() => {
                      const newProj: ProjectItem = {
                        id: `proj-${Date.now()}`,
                        title: 'مشروع جديد',
                        category: 'مشاريع سكنية وتجارية',
                        location: 'مصر',
                        metric: '100 وحدة',
                        outcome: 'تشغيل معتمد 100% بضمان هوم بلاست',
                        scope: 'توريد مواسير ووصلات PP-R وشبكات الصرف الصامت.',
                        badge: 'ضمان 25 سنة',
                      };
                      updateSiteData((prev) => ({
                        ...prev,
                        projects: [newProj, ...prev.projects],
                      }));
                      showToast('تمت إضافة مشروع جديد، يمكنك تعديل بياناته الآن');
                    }}
                    className="px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>إضافة مشروع</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {siteData.projects.map((proj) => (
                    <div key={proj.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <input
                          type="text"
                          value={proj.title}
                          onChange={(e) =>
                            updateSiteData((prev) => ({
                              ...prev,
                              projects: prev.projects.map((p) =>
                                p.id === proj.id ? { ...p, title: e.target.value } : p
                              ),
                            }))
                          }
                          placeholder="اسم المشروع"
                          className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold"
                        />
                        <input
                          type="text"
                          value={proj.category}
                          onChange={(e) =>
                            updateSiteData((prev) => ({
                              ...prev,
                              projects: prev.projects.map((p) =>
                                p.id === proj.id ? { ...p, category: e.target.value } : p
                              ),
                            }))
                          }
                          placeholder="التصنيف"
                          className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                        />
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={proj.location}
                            onChange={(e) =>
                              updateSiteData((prev) => ({
                                ...prev,
                                projects: prev.projects.map((p) =>
                                  p.id === proj.id ? { ...p, location: e.target.value } : p
                                ),
                              }))
                            }
                            placeholder="الموقع / المدينة"
                            className="flex-1 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                          />
                          <button
                            onClick={() => {
                              updateSiteData((prev) => ({
                                ...prev,
                                projects: prev.projects.filter((p) => p.id !== proj.id),
                              }));
                              showToast('تم حذف المشروع');
                            }}
                            className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 border border-slate-200 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <textarea
                        rows={2}
                        value={proj.scope}
                        onChange={(e) =>
                          updateSiteData((prev) => ({
                            ...prev,
                            projects: prev.projects.map((p) =>
                              p.id === proj.id ? { ...p, scope: e.target.value } : p
                            ),
                          }))
                        }
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Testimonials Section */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                  <div>
                    <h2 className="text-lg font-extrabold">شهادات وآراء العملاء ({siteData.testimonials.length})</h2>
                    <p className="text-xs text-slate-500">إدارة التقييمات والشهادات المعروضة</p>
                  </div>
                  <button
                    onClick={() => {
                      const newTest: TestimonialItem = {
                        id: `test-${Date.now()}`,
                        quote: 'منتجات هوم بلاست تتميز بأعلى درجات المتانة والجودة والضمان الحقيقي.',
                        author: 'م. أحمد',
                        role: 'استشاري هندسي',
                        rating: 5,
                      };
                      updateSiteData((prev) => ({
                        ...prev,
                        testimonials: [newTest, ...prev.testimonials],
                      }));
                      showToast('تمت إضافة رأي عميل جديد');
                    }}
                    className="px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>إضافة رأي عميل</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {siteData.testimonials.map((test) => (
                    <div key={test.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <input
                          type="text"
                          value={test.author}
                          onChange={(e) =>
                            updateSiteData((prev) => ({
                              ...prev,
                              testimonials: prev.testimonials.map((t) =>
                                t.id === test.id ? { ...t, author: e.target.value } : t
                              ),
                            }))
                          }
                          placeholder="اسم العميل"
                          className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold"
                        />
                        <input
                          type="text"
                          value={test.role}
                          onChange={(e) =>
                            updateSiteData((prev) => ({
                              ...prev,
                              testimonials: prev.testimonials.map((t) =>
                                t.id === test.id ? { ...t, role: e.target.value } : t
                              ),
                            }))
                          }
                          placeholder="المسمى الوظيفي / الشركة"
                          className="flex-1 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                        />
                        <button
                          onClick={() => {
                            updateSiteData((prev) => ({
                              ...prev,
                              testimonials: prev.testimonials.filter((t) => t.id !== test.id),
                            }));
                            showToast('تم حذف الشهادة');
                          }}
                          className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 border border-slate-200 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        value={test.quote}
                        onChange={(e) =>
                          updateSiteData((prev) => ({
                            ...prev,
                            testimonials: prev.testimonials.map((t) =>
                              t.id === test.id ? { ...t, quote: e.target.value } : t
                            ),
                          }))
                        }
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: BLOG CRUD */}
          {activeTab === 'blog' && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-lg font-extrabold">إدارة المدونة الهندسية ({siteData.blogPosts.length})</h2>
                  <p className="text-xs text-slate-500">نشر مقالات جديدة أو تعديل المقالات والنصائح الفنية</p>
                </div>
                <button
                  onClick={() => openBlogEditor()}
                  className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  <span>إضافة مقال جديد</span>
                </button>
              </div>

              <div className="space-y-3">
                {siteData.blogPosts.map((post) => (
                  <div
                    key={post.id}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="px-2 py-0.5 rounded bg-red-100 text-red-700 font-bold text-[10px]">
                          {post.categoryLabel}
                        </span>
                        <span className="text-slate-400 text-[11px]">{post.date}</span>
                        <span className="text-slate-400 text-[11px]">· {post.readTime}</span>
                      </div>
                      <h3 className="text-sm font-extrabold text-slate-900">{post.title}</h3>
                      <p className="text-xs text-slate-600 line-clamp-1">{post.excerpt}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => openBlogEditor(post)}
                        className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5 text-cyan-600" />
                        <span>تعديل</span>
                      </button>
                      <button
                        onClick={() => deleteBlog(post.id)}
                        className="p-1.5 rounded-lg bg-white border border-slate-300 text-slate-500 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 8: CONTACT & BRANCHES */}
          {activeTab === 'contact' && (
            <div className="space-y-6">
              {/* Official Phones, Emails & Addresses */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs">
                <div className="mb-5 pb-3 border-b border-slate-100">
                  <h2 className="text-lg font-extrabold">بيانات الاتصال الرسمية والمصنع والإدارة</h2>
                  <p className="text-xs text-slate-500">
                    أي تعديل هنا ينعكس فوراً في أعلى الموقع، قسم اتصل بنا، الفوتر، وأزرار الواتساب
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">عنوان المصنع الرئيسي</label>
                    <input
                      type="text"
                      value={siteData.contact.factoryTitle}
                      onChange={(e) =>
                        updateSiteData((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, factoryTitle: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">تفاصيل موقع المصنع</label>
                    <input
                      type="text"
                      value={siteData.contact.factoryDesc}
                      onChange={(e) =>
                        updateSiteData((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, factoryDesc: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">عنوان المقر الإداري العام</label>
                    <input
                      type="text"
                      value={siteData.contact.hqTitle}
                      onChange={(e) =>
                        updateSiteData((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, hqTitle: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">تفاصيل المقر الإداري (بالإنجليزي)</label>
                    <input
                      type="text"
                      value={siteData.contact.hqDesc}
                      onChange={(e) =>
                        updateSiteData((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, hqDesc: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">هاتف المبيعات 1</label>
                    <input
                      type="text"
                      dir="ltr"
                      value={siteData.contact.salesPhone1}
                      onChange={(e) =>
                        updateSiteData((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, salesPhone1: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono text-right"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">هاتف المبيعات 2</label>
                    <input
                      type="text"
                      dir="ltr"
                      value={siteData.contact.salesPhone2}
                      onChange={(e) =>
                        updateSiteData((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, salesPhone2: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono text-right"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">بريد المبيعات الإلكتروني</label>
                    <input
                      type="text"
                      dir="ltr"
                      value={siteData.contact.salesEmail}
                      onChange={(e) =>
                        updateSiteData((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, salesEmail: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono text-right"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">هاتف إدارة التصدير (Export)</label>
                    <input
                      type="text"
                      dir="ltr"
                      value={siteData.contact.exportPhone}
                      onChange={(e) =>
                        updateSiteData((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, exportPhone: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono text-right"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">بريد التصدير الإلكتروني</label>
                    <input
                      type="text"
                      dir="ltr"
                      value={siteData.contact.exportEmail}
                      onChange={(e) =>
                        updateSiteData((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, exportEmail: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono text-right"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">رقم واتساب الرئيسي (بكود مصر 20)</label>
                    <input
                      type="text"
                      dir="ltr"
                      value={siteData.contact.whatsappMain}
                      onChange={(e) =>
                        updateSiteData((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, whatsappMain: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono text-right"
                    />
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
                  <button
                    type="button"
                    onClick={() => showToast('تم حفظ بيانات الاتصال الرسمية')}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>تأكيد حفظ بيانات الاتصال</span>
                  </button>
                </div>
              </div>

              {/* Branches CRUD */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs">
                <div className="flex items-center justify-between mb-5 pb-3 border-b border-slate-100">
                  <div>
                    <h2 className="text-lg font-extrabold">
                      إدارة فروع المحافظات ({siteData.contact.branches.length} فروع)
                    </h2>
                    <p className="text-xs text-slate-500">إضافة أو تعديل عناوين الفروع ومراكز التوزيع</p>
                  </div>
                  <button
                    onClick={() => openBranchEditor()}
                    className="px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>إضافة فرع جديد</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {siteData.contact.branches.map((branch) => (
                    <div
                      key={branch.id}
                      className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex items-start justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center gap-1.5 mb-1">
                          <MapPin className="w-3.5 h-3.5 text-red-600" />
                          <h4 className="text-xs font-extrabold text-slate-900">{branch.city}</h4>
                        </div>
                        <p className="text-xs text-slate-700">{branch.address}</p>
                        <span className="text-[10px] font-mono text-slate-400 block mt-0.5" dir="ltr">
                          {branch.sub}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => openBranchEditor(branch)}
                          className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-cyan-600 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => deleteBranch(branch.id)}
                          className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 9: SETTINGS & SECURITY */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs">
                <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-slate-100">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  <div>
                    <h2 className="text-lg font-extrabold">الأمان وكلمة مرور لوحة التحكم</h2>
                    <p className="text-xs text-slate-500">
                      الرابط المخصص للدخول: <span className="font-mono font-bold">www.egyplast.net#admin</span>
                    </p>
                  </div>
                </div>

                <div className="max-w-md space-y-3">
                  <label className="block text-xs font-bold">
                    كلمة المرور الحالية للوحة التحكم (الافتراضية: 01060321464)
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={siteData.adminPassword}
                    onChange={(e) =>
                      updateSiteData((prev) => ({
                        ...prev,
                        adminPassword: e.target.value.trim() || '01060321464',
                      }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-sm font-bold text-right"
                  />
                  <button
                    type="button"
                    onClick={() => showToast('تم تحديث كلمة مرور المسؤول بنجاح')}
                    className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
                  >
                    حفظ كلمة المرور
                  </button>
                </div>
              </div>

              {/* Factory Reset Section */}
              <div className="bg-white rounded-2xl border border-red-200 p-6 shadow-2xs">
                <h3 className="text-base font-extrabold text-red-600 mb-1">
                  استعادة البيانات الافتراضية للمصنع (Factory Reset)
                </h3>
                <p className="text-xs text-slate-600 mb-4">
                  في حال رغبتك في إلغاء كافة التعديلات وإرجاع الكتالوج والأسعار والبيانات إلى الوضع الأصلي المعتمد لشركة إيجي بلاست (هوم بلاست ®).
                </p>

                {!confirmResetOpen ? (
                  <button
                    type="button"
                    onClick={() => setConfirmResetOpen(true)}
                    className="px-4 py-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-300 text-xs font-bold flex items-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>استعادة كافة الإعدادات الافتراضية</span>
                  </button>
                ) : (
                  <div className="p-4 rounded-xl bg-red-50 border border-red-300 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-bold text-red-800">
                      هل أنت متأكد من استعادة البيانات الافتراضية؟
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          resetSiteData();
                          setConfirmResetOpen(false);
                          showToast('تمت استعادة البيانات الافتراضية للموقع بنجاح');
                        }}
                        className="px-4 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold cursor-pointer"
                      >
                        نعم، استعادة الآن
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmResetOpen(false)}
                        className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 text-xs font-semibold cursor-pointer"
                      >
                        إلغاء
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* MODAL: Product Add/Edit */}
      {editingProduct && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setEditingProduct(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-7 max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100">
              <h3 className="text-lg font-extrabold">
                {isNewProduct ? 'إضافة منتج جديد للكتالوج' : `تعديل: ${editingProduct.name}`}
              </h3>
              <button
                onClick={() => setEditingProduct(null)}
                className="p-1.5 rounded-lg bg-slate-100 text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={saveProduct} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">اسم المنتج / النظام *</label>
                  <input
                    type="text"
                    required
                    value={editingProduct.name}
                    onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                    placeholder="مثال: مواسير هوم بلاست تغذية PP-R"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">كود المنتج (Code) *</label>
                  <input
                    type="text"
                    required
                    value={editingProduct.code}
                    onChange={(e) => setEditingProduct({ ...editingProduct, code: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">القسم بالكتالوج *</label>
                  <select
                    value={editingProduct.category}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        category: e.target.value as CatalogProduct['category'],
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  >
                    <option value="ppr">تغذية PP-R خضراء</option>
                    <option value="uv">قطع سوداء U.V ضد الشمس</option>
                    <option value="upvc">صرف UP.V.C أبيض</option>
                    <option value="pp_silent">صرف P.P بجوان وصامت (رمادي)</option>
                    <option value="orange_pph_pvc">صرف برتقالي PPH & PVC وغرف تفتيش</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">فترة الضمان المعتمدة</label>
                  <input
                    type="text"
                    value={editingProduct.durability}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, durability: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">وصف مختصر للمنتج</label>
                <input
                  type="text"
                  required
                  value={editingProduct.tagline}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, tagline: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    المقاسات والأقطار المتوفرة (كل مقاس في سطر جديد)
                  </label>
                  <textarea
                    rows={5}
                    value={sizesText}
                    onChange={(e) => setSizesText(e.target.value)}
                    placeholder="20 مم&#10;25 مم&#10;32 مم"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    المواصفات الفنية (بصيغة المعيار: القيمة في كل سطر)
                  </label>
                  <textarea
                    rows={5}
                    value={specsText}
                    onChange={(e) => setSpecsText(e.target.value)}
                    placeholder="الضغط التشغيلي: 20 Bar&#10;خامة التصنيع: بولي بروبيلين نقي"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold cursor-pointer"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold cursor-pointer"
                >
                  حفظ المنتج في الكتالوج
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Service Add/Edit */}
      {editingService && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setEditingService(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-xl w-full p-6 max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <h3 className="text-base font-extrabold">
                {isNewService ? 'إضافة خدمة جديدة' : 'تعديل الخدمة'}
              </h3>
              <button
                onClick={() => setEditingService(null)}
                className="p-1.5 rounded-lg bg-slate-100 text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={saveService} className="space-y-3.5">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">رقم الخدمة</label>
                  <input
                    type="text"
                    value={editingService.number}
                    onChange={(e) =>
                      setEditingService({ ...editingService, number: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-bold mb-1">عنوان الخدمة *</label>
                  <input
                    type="text"
                    required
                    value={editingService.title}
                    onChange={(e) =>
                      setEditingService({ ...editingService, title: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">وصف مختصر (يظهر في البطاقة)</label>
                <textarea
                  rows={2}
                  required
                  value={editingService.shortDesc}
                  onChange={(e) =>
                    setEditingService({ ...editingService, shortDesc: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">التفاصيل الكاملة للخدمة</label>
                <textarea
                  rows={3}
                  required
                  value={editingService.fullDesc}
                  onChange={(e) =>
                    setEditingService({ ...editingService, fullDesc: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">المميزات (كل ميزة في سطر)</label>
                <textarea
                  rows={3}
                  value={serviceFeaturesText}
                  onChange={(e) => setServiceFeaturesText(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  المواصفات القياسية (بصيغة المعيار: القيمة في كل سطر)
                </label>
                <textarea
                  rows={3}
                  value={serviceSpecsText}
                  onChange={(e) => setServiceSpecsText(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingService(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold cursor-pointer"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-red-600 text-white text-xs font-bold cursor-pointer"
                >
                  حفظ الخدمة
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Blog Add/Edit */}
      {editingBlog && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setEditingBlog(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-xl w-full p-6 max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <h3 className="text-base font-extrabold">
                {isNewBlog ? 'نشر مقال هندسي جديد' : 'تعديل المقال'}
              </h3>
              <button
                onClick={() => setEditingBlog(null)}
                className="p-1.5 rounded-lg bg-slate-100 text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={saveBlog} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold mb-1">عنوان المقال *</label>
                <input
                  type="text"
                  required
                  value={editingBlog.title}
                  onChange={(e) => setEditingBlog({ ...editingBlog, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">التصنيف</label>
                  <select
                    value={editingBlog.category}
                    onChange={(e) =>
                      setEditingBlog({
                        ...editingBlog,
                        category: e.target.value as BlogPostItem['category'],
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  >
                    <option value="guide">أدلة هندسية</option>
                    <option value="pvc">الصرف الصامت</option>
                    <option value="quality">مختبرات وجودة</option>
                    <option value="ppr">تطبيقات PPH و PP-R</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">اسم التصنيف الظاهر</label>
                  <input
                    type="text"
                    value={editingBlog.categoryLabel}
                    onChange={(e) =>
                      setEditingBlog({ ...editingBlog, categoryLabel: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">تاريخ النشر</label>
                  <input
                    type="text"
                    value={editingBlog.date}
                    onChange={(e) => setEditingBlog({ ...editingBlog, date: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">ملخص المقال</label>
                <textarea
                  rows={2}
                  required
                  value={editingBlog.excerpt}
                  onChange={(e) => setEditingBlog({ ...editingBlog, excerpt: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  محتوى المقال (كل فقرة في سطر)
                </label>
                <textarea
                  rows={4}
                  value={blogContentText}
                  onChange={(e) => setBlogContentText(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  نصائح هندسية بأسفل المقال (كل نصيحة في سطر)
                </label>
                <textarea
                  rows={3}
                  value={blogTipsText}
                  onChange={(e) => setBlogTipsText(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingBlog(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold cursor-pointer"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-red-600 text-white text-xs font-bold cursor-pointer"
                >
                  حفظ المقال
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Branch Add/Edit */}
      {editingBranch && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setEditingBranch(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <h3 className="text-base font-extrabold">
                {isNewBranch ? 'إضافة فرع جديد' : 'تعديل بيانات الفرع'}
              </h3>
              <button
                onClick={() => setEditingBranch(null)}
                className="p-1.5 rounded-lg bg-slate-100 text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={saveBranch} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold mb-1">المحافظة / اسم الفرع *</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: القاهرة (Cairo)"
                  value={editingBranch.city}
                  onChange={(e) => setEditingBranch({ ...editingBranch, city: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">المنطقة الجغرافية</label>
                <select
                  value={editingBranch.region}
                  onChange={(e) =>
                    setEditingBranch({
                      ...editingBranch,
                      region: e.target.value as BranchItem['region'],
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                >
                  <option value="cairo">القاهرة والجيزة</option>
                  <option value="upper_egypt">الصعيد</option>
                  <option value="delta">الدلتا والقناة</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">العنوان التفصيلي بالعربية *</label>
                <input
                  type="text"
                  required
                  value={editingBranch.address}
                  onChange={(e) => setEditingBranch({ ...editingBranch, address: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">العنوان بالإنجليزية</label>
                <input
                  type="text"
                  dir="ltr"
                  value={editingBranch.sub}
                  onChange={(e) => setEditingBranch({ ...editingBranch, sub: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono text-right"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingBranch(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold cursor-pointer"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-red-600 text-white text-xs font-bold cursor-pointer"
                >
                  حفظ الفرع
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
