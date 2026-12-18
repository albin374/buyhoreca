import { useCallback, useEffect, useState } from 'react';
import {
  LayoutDashboard,
  FolderTree,
  Package,
  ShoppingBag,
  MessageSquareQuote,
  Award,
  Tag,
  LogOut,
  ExternalLink,
  Plus,
  Trash2,
  Search,
  RefreshCw,
  Menu,
  X,
  Upload,
} from 'lucide-react';
import { adminApi, getStoredToken, setStoredToken } from './adminApi';
import AdminLogin from './AdminLogin';
import './AdminDashboard.css';

const SIDEBAR_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', Icon: LayoutDashboard },
  { id: 'categories', label: 'Categories', Icon: FolderTree },
  { id: 'products', label: 'Products', Icon: Package },
  { id: 'orders', label: 'Orders', Icon: ShoppingBag },
  { id: 'enquiries', label: 'Enquiries & Quotes', Icon: MessageSquareQuote },
  { id: 'brands', label: 'Brands', Icon: Award },
  { id: 'promos', label: 'Promo Codes', Icon: Tag },
];

export default function AdminDashboard({ onBackToStore }) {
  const [admin, setAdmin] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [metrics, setMetrics] = useState(null);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [quotes, setQuotes] = useState([]);
  const [brands, setBrands] = useState([]);
  const [content, setContent] = useState(null);

  const [loadingData, setLoadingData] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [productSearch, setProductSearch] = useState('');

  // Modal states for separate add forms
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showProductModal, setShowProductModal] = useState(false);
  const [showBrandModal, setShowBrandModal] = useState(false);

  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryImage, setNewCategoryImage] = useState('');
  const [newCategorySubInput, setNewCategorySubInput] = useState('');
  const [newCategorySubs, setNewCategorySubs] = useState([]);

  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'Kitchen Equipment',
    sku: '',
    price: '',
    stock: '10',
    image: '',
  });

  const [newBrandName, setNewBrandName] = useState('');
  const [newBrandLogo, setNewBrandLogo] = useState('');

  const notify = (msg) => {
    setStatusMsg(msg);
    window.setTimeout(() => setStatusMsg(''), 2500);
  };

  const loadAllData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [dashRes, catRes, prodRes, ordRes, quoteRes, brandRes, contentRes] =
        await Promise.all([
          adminApi.getDashboard(),
          adminApi.getCategories(),
          adminApi.getProducts(),
          adminApi.getOrders(),
          adminApi.getQuotes(),
          adminApi.getBrands(),
          adminApi.getContent(),
        ]);

      setMetrics(dashRes.metrics);
      setCategories(catRes.categories || []);
      setProducts(prodRes.products || []);
      setOrders(ordRes.orders || []);
      setQuotes(quoteRes.quotes || []);
      setBrands(brandRes.brands || []);
      setContent(contentRes.content || null);
    } catch (err) {
      if (err.status === 401) {
        setStoredToken(null);
        setAdmin(null);
      }
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    const token = getStoredToken();
    if (!token) {
      setCheckingAuth(false);
      return;
    }

    adminApi
      .me()
      .then((res) => {
        setAdmin(res.admin);
      })
      .catch(() => {
        setStoredToken(null);
      })
      .finally(() => {
        setCheckingAuth(false);
      });
  }, []);

  useEffect(() => {
    if (admin) {
      loadAllData();
    }
  }, [admin, loadAllData]);

  const handleLogout = () => {
    setStoredToken(null);
    setAdmin(null);
  };

  const handleImageFileChange = (e, onLoaded) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onLoaded(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddSubcategoryItem = () => {
    const trimmed = newCategorySubInput.trim();
    if (!trimmed) return;
    if (!newCategorySubs.includes(trimmed)) {
      setNewCategorySubs((prev) => [...prev, trimmed]);
    }
    setNewCategorySubInput('');
  };

  const handleRemoveSubcategoryItem = (sub) => {
    setNewCategorySubs((prev) => prev.filter((item) => item !== sub));
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;
    const pendingSub = newCategorySubInput.trim();
    const finalSubs =
      pendingSub && !newCategorySubs.includes(pendingSub)
        ? [...newCategorySubs, pendingSub]
        : newCategorySubs;
    const res = await adminApi.createCategory({
      name: newCategoryName,
      image: newCategoryImage,
      subcategories: finalSubs,
    });
    setCategories((prev) => [...prev, res.category]);
    setNewCategoryName('');
    setNewCategoryImage('');
    setNewCategorySubInput('');
    setNewCategorySubs([]);
    setShowCategoryModal(false);
    notify('Category added');
  };

  const handleDeleteCategory = async (id) => {
    await adminApi.deleteCategory(id);
    setCategories((prev) => prev.filter((c) => c.id !== id));
    notify('Category deleted');
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.sku || !newProduct.price) return;
    const res = await adminApi.createProduct({
      ...newProduct,
      price: Number(newProduct.price),
      stock: Number(newProduct.stock || 0),
    });
    setProducts((prev) => [res.product, ...prev]);
    setNewProduct({
      name: '',
      category: 'Kitchen Equipment',
      sku: '',
      price: '',
      stock: '10',
      image: '',
    });
    setShowProductModal(false);
    notify('Product added');
  };

  const handleDeleteProduct = async (id) => {
    await adminApi.deleteProduct(id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    notify('Product deleted');
  };

  const handleOrderStatus = async (id, status) => {
    const res = await adminApi.updateOrderStatus(id, status);
    setOrders((prev) => prev.map((o) => (o.id === id ? res.order : o)));
    notify(`Order ${id} updated to ${status}`);
  };

  const handleQuoteStatus = async (id, status) => {
    const res = await adminApi.updateQuote(id, { status });
    setQuotes((prev) => prev.map((q) => (q.id === id ? res.quote : q)));
    notify(`Enquiry updated to ${status}`);
  };

  const handleDeleteQuote = async (id) => {
    await adminApi.deleteQuote(id);
    setQuotes((prev) => prev.filter((q) => q.id !== id));
    notify('Enquiry deleted');
  };

  const handleAddBrand = async (e) => {
    e.preventDefault();
    if (!newBrandName.trim()) return;
    const res = await adminApi.createBrand({
      name: newBrandName,
      logo: newBrandLogo || '/images/Brands/logo.avif',
    });
    setBrands((prev) => [...prev, res.brand]);
    setNewBrandName('');
    setNewBrandLogo('');
    setShowBrandModal(false);
    notify('Brand added');
  };

  const handleDeleteBrand = async (id) => {
    await adminApi.deleteBrand(id);
    setBrands((prev) => prev.filter((b) => b.id !== id));
    notify('Brand deleted');
  };

  if (checkingAuth) {
    return (
      <div className="admin-loading-screen">
        <span>Loading Admin Portal...</span>
      </div>
    );
  }

  if (!admin) {
    return (
      <AdminLogin
        onSuccess={(loggedInAdmin) => setAdmin(loggedInAdmin)}
        onBackToStore={onBackToStore}
      />
    );
  }

  const filteredProducts = products.filter((p) => {
    if (!productSearch.trim()) return true;
    const q = productSearch.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="admin-shell">
      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'is-open' : ''}`}>
        <div className="admin-sidebar-header">
          <div className="admin-brand">
            <img
              src="/images/buyhoreca-logo-header.png"
              alt="BuyHoReCa"
              className="admin-brand-logo"
            />
            <div className="admin-brand-sub">Admin Panel</div>
          </div>
          <button
            type="button"
            className="admin-sidebar-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="admin-nav" aria-label="Admin navigation">
          {SIDEBAR_ITEMS.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              className={`admin-nav-item ${activeTab === id ? 'is-active' : ''}`}
              onClick={() => {
                setActiveTab(id);
                setSidebarOpen(false);
              }}
            >
              <Icon size={18} strokeWidth={1.9} />
              <span>{label}</span>
              {id === 'enquiries' && quotes.some((q) => q.status === 'pending') && (
                <span className="admin-nav-badge">
                  {quotes.filter((q) => q.status === 'pending').length}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          <div className="admin-user-chip">
            <div className="admin-user-avatar">
              {admin.name?.charAt(0) || 'A'}
            </div>
            <div className="admin-user-info">
              <div className="admin-user-name">{admin.name}</div>
              <div className="admin-user-email">{admin.email}</div>
            </div>
          </div>

          <button
            type="button"
            className="admin-footer-btn"
            onClick={onBackToStore}
          >
            <ExternalLink size={15} />
            <span>View Storefront</span>
          </button>

          <button
            type="button"
            className="admin-footer-btn is-logout"
            onClick={handleLogout}
          >
            <LogOut size={15} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              type="button"
              className="admin-menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <Menu size={20} />
            </button>
            <h1 className="admin-page-title">
              {SIDEBAR_ITEMS.find((i) => i.id === activeTab)?.label}
            </h1>
          </div>

          <div className="admin-topbar-right">
            {statusMsg && <span className="admin-toast">{statusMsg}</span>}
            <button
              type="button"
              className="admin-btn-outline"
              onClick={loadAllData}
              disabled={loadingData}
            >
              <RefreshCw size={14} className={loadingData ? 'spin' : ''} />
              <span>Refresh</span>
            </button>
          </div>
        </header>

        <div className="admin-content">
          {/* 1. DASHBOARD */}
          {activeTab === 'dashboard' && (
            <>
              <div className="admin-stats-grid">
                <div className="admin-stat-card">
                  <span className="admin-stat-label">Main Categories</span>
                  <strong className="admin-stat-value">
                    {metrics?.totalCategories ?? categories.length}
                  </strong>
                  <span className="admin-stat-sub">
                    {metrics?.totalSubcategories ?? 0} subcategories
                  </span>
                </div>
                <div className="admin-stat-card">
                  <span className="admin-stat-label">Products</span>
                  <strong className="admin-stat-value">
                    {metrics?.totalProducts ?? products.length}
                  </strong>
                  <span className="admin-stat-sub">
                    {metrics?.lowStockProducts ?? 0} low stock
                  </span>
                </div>
                <div className="admin-stat-card">
                  <span className="admin-stat-label">Orders</span>
                  <strong className="admin-stat-value">
                    {metrics?.totalOrders ?? orders.length}
                  </strong>
                  <span className="admin-stat-sub">Active HoReCa orders</span>
                </div>
                <div className="admin-stat-card">
                  <span className="admin-stat-label">Pending Enquiries</span>
                  <strong className="admin-stat-value">
                    {metrics?.pendingQuotes ?? 0}
                  </strong>
                  <span className="admin-stat-sub">
                    {metrics?.totalQuotes ?? quotes.length} total quotes
                  </span>
                </div>
              </div>

              <div className="admin-two-col">
                <section className="admin-panel">
                  <div className="admin-panel-head">
                    <h2>Recent Orders</h2>
                    <button
                      type="button"
                      className="admin-link-btn"
                      onClick={() => setActiveTab('orders')}
                    >
                      View all
                    </button>
                  </div>
                  <div className="admin-table-wrap">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Order ID</th>
                          <th>Customer</th>
                          <th>Total</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.slice(0, 5).map((ord) => (
                          <tr key={ord.id}>
                            <td className="mono">{ord.id}</td>
                            <td>{ord.customerName}</td>
                            <td>AED {ord.totalAed?.toLocaleString()}</td>
                            <td>
                              <span className={`status-pill is-${ord.status}`}>
                                {ord.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                <section className="admin-panel">
                  <div className="admin-panel-head">
                    <h2>Recent Enquiries &amp; Quotes</h2>
                    <button
                      type="button"
                      className="admin-link-btn"
                      onClick={() => setActiveTab('enquiries')}
                    >
                      View all
                    </button>
                  </div>
                  <div className="admin-table-wrap">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Company</th>
                          <th>Contact</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {quotes.slice(0, 5).map((q) => (
                          <tr key={q.id}>
                            <td>{q.companyName}</td>
                            <td>{q.contactName}</td>
                            <td>
                              <span className={`status-pill is-${q.status}`}>
                                {q.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              </div>
            </>
          )}

          {/* 2. CATEGORIES */}
          {activeTab === 'categories' && (
            <section className="admin-panel">
              <div className="admin-panel-head">
                <h2>All Categories ({categories.length})</h2>
                <button
                  type="button"
                  className="admin-btn-primary"
                  onClick={() => setShowCategoryModal(true)}
                >
                  <Plus size={16} />
                  <span>Add Category</span>
                </button>
              </div>

              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Arabic</th>
                      <th>Subcategories</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {categories.map((cat) => (
                      <tr key={cat.id}>
                        <td className="mono">{cat.id}</td>
                        <td><strong>{cat.name}</strong></td>
                        <td>{cat.nameAr || '—'}</td>
                        <td>
                          <div className="subcat-chips">
                            {(cat.subcategories || []).map((s) => (
                              <span key={s} className="subcat-chip">
                                {s}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="admin-icon-danger"
                            onClick={() => handleDeleteCategory(cat.id)}
                            aria-label={`Delete ${cat.name}`}
                          >
                            <Trash2 size={15} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* 3. PRODUCTS */}
          {activeTab === 'products' && (
            <section className="admin-panel">
              <div className="admin-panel-head">
                <h2>Catalog ({filteredProducts.length})</h2>
                <div className="admin-panel-actions">
                  <div className="admin-search-box">
                    <Search size={15} />
                    <input
                      type="search"
                      placeholder="Search name, SKU, category..."
                      value={productSearch}
                      onChange={(e) => setProductSearch(e.target.value)}
                    />
                  </div>
                  <button
                    type="button"
                    className="admin-btn-primary"
                    onClick={() => setShowProductModal(true)}
                  >
                    <Plus size={16} />
                    <span>Add Product</span>
                  </button>
                </div>
              </div>

              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>SKU</th>
                      <th>Product</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((prod) => (
                      <tr key={prod.id}>
                        <td className="mono">{prod.sku}</td>
                        <td><strong>{prod.name}</strong></td>
                        <td>{prod.category}</td>
                        <td>AED {Number(prod.price).toLocaleString()}</td>
                        <td>
                          <span
                            className={`status-pill ${
                              (prod.stock ?? 0) < 10 ? 'is-pending' : 'is-delivered'
                            }`}
                          >
                            {prod.stock ?? 0} in stock
                          </span>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="admin-icon-danger"
                            onClick={() => handleDeleteProduct(prod.id)}
                            aria-label={`Delete ${prod.name}`}
                          >
                            <Trash2 size={15} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* 4. ORDERS */}
          {activeTab === 'orders' && (
            <section className="admin-panel">
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Email</th>
                      <th>Items</th>
                      <th>Total</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((ord) => (
                      <tr key={ord.id}>
                        <td className="mono">{ord.id}</td>
                        <td><strong>{ord.customerName}</strong></td>
                        <td>{ord.email}</td>
                        <td>{ord.itemsCount} items</td>
                        <td>AED {ord.totalAed?.toLocaleString()}</td>
                        <td>
                          <select
                            className="admin-status-select"
                            value={ord.status}
                            onChange={(e) =>
                              handleOrderStatus(ord.id, e.target.value)
                            }
                          >
                            <option value="pending">Pending</option>
                            <option value="processing">Processing</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* 5. ENQUIRIES / QUOTES */}
          {activeTab === 'enquiries' && (
            <section className="admin-panel">
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Company</th>
                      <th>Contact</th>
                      <th>Items Requested</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {quotes.map((q) => (
                      <tr key={q.id}>
                        <td>
                          <strong>{q.companyName}</strong>
                          <div className="admin-muted">{q.email}</div>
                        </td>
                        <td>
                          <div>{q.contactName}</div>
                          <div className="admin-muted">{q.phone}</div>
                        </td>
                        <td>
                          <div>{q.itemsSummary}</div>
                          {q.notes && <div className="admin-muted">{q.notes}</div>}
                        </td>
                        <td>
                          <select
                            className="admin-status-select"
                            value={q.status}
                            onChange={(e) =>
                              handleQuoteStatus(q.id, e.target.value)
                            }
                          >
                            <option value="pending">Pending</option>
                            <option value="reviewed">Reviewed</option>
                            <option value="quoted">Quoted</option>
                            <option value="closed">Closed</option>
                          </select>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="admin-icon-danger"
                            onClick={() => handleDeleteQuote(q.id)}
                            aria-label={`Delete enquiry from ${q.companyName}`}
                          >
                            <Trash2 size={15} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* 6. BRANDS */}
          {activeTab === 'brands' && (
            <section className="admin-panel">
              <div className="admin-panel-head">
                <h2>All Brands ({brands.length})</h2>
                <button
                  type="button"
                  className="admin-btn-primary"
                  onClick={() => setShowBrandModal(true)}
                >
                  <Plus size={16} />
                  <span>Add Brand</span>
                </button>
              </div>

              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Brand</th>
                      <th>Logo Path</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {brands.map((brand) => (
                      <tr key={brand.id}>
                        <td><strong>{brand.name}</strong></td>
                        <td className="mono">{brand.logo}</td>
                        <td>
                          <button
                            type="button"
                            className="admin-icon-danger"
                            onClick={() => handleDeleteBrand(brand.id)}
                            aria-label={`Delete ${brand.name}`}
                          >
                            <Trash2 size={15} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* 7. PROMO CODES */}
          {activeTab === 'promos' && (
            <section className="admin-panel">
              <div className="admin-panel-head">
                <h2>Active Storefront Promo Codes</h2>
              </div>
              <div className="admin-promo-grid">
                {(content?.promoCodes || []).map((promo) => (
                  <div key={promo.id} className="admin-promo-card">
                    <span className="admin-promo-label">{promo.label}</span>
                    <h3>{promo.title}</h3>
                    <div className="admin-promo-code">{promo.code}</div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Separate Modal Form: Add Category */}
      {showCategoryModal && (
        <div
          className="admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-add-category-title"
        >
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h2 id="modal-add-category-title">Add New Category</h2>
              <button
                type="button"
                className="admin-modal-close"
                onClick={() => setShowCategoryModal(false)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAddCategory} className="admin-modal-form">
              <label className="admin-field">
                <span>Category Name *</span>
                <input
                  type="text"
                  className="admin-modal-input"
                  placeholder="e.g. GLASSWARE"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  required
                />
              </label>

              <div className="admin-field">
                <span>Category Image</span>
                <label className="admin-upload-box">
                  <input
                    type="file"
                    accept="image/*"
                    className="admin-upload-input"
                    onChange={(e) => handleImageFileChange(e, setNewCategoryImage)}
                  />
                  {newCategoryImage ? (
                    <div className="admin-upload-preview">
                      <img src={newCategoryImage} alt="Category preview" />
                      <span>Click to change image</span>
                    </div>
                  ) : (
                    <div className="admin-upload-placeholder">
                      <Upload size={18} />
                      <span>Click to upload category image</span>
                    </div>
                  )}
                </label>
              </div>

              <div className="admin-field">
                <span>Subcategories</span>
                <div className="admin-sub-builder">
                  <input
                    type="text"
                    className="admin-modal-input"
                    placeholder="e.g. FLATWARE"
                    value={newCategorySubInput}
                    onChange={(e) => setNewCategorySubInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddSubcategoryItem();
                      }
                    }}
                  />
                  <button
                    type="button"
                    className="admin-btn-outline"
                    onClick={handleAddSubcategoryItem}
                  >
                    <Plus size={15} />
                    <span>Add</span>
                  </button>
                </div>

                {newCategorySubs.length > 0 && (
                  <div className="admin-sub-list">
                    {newCategorySubs.map((sub) => (
                      <span key={sub} className="admin-sub-tag">
                        <span>{sub}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveSubcategoryItem(sub)}
                          aria-label={`Remove ${sub}`}
                        >
                          <X size={12} />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="admin-field">
                <span>Product Image</span>
                <label className="admin-upload-box">
                  <input
                    type="file"
                    accept="image/*"
                    className="admin-upload-input"
                    onChange={(e) =>
                      handleImageFileChange(e, (url) =>
                        setNewProduct((p) => ({ ...p, image: url }))
                      )
                    }
                  />
                  {newProduct.image ? (
                    <div className="admin-upload-preview">
                      <img src={newProduct.image} alt="Product preview" />
                      <span>Click to change image</span>
                    </div>
                  ) : (
                    <div className="admin-upload-placeholder">
                      <Upload size={18} />
                      <span>Click to upload product image</span>
                    </div>
                  )}
                </label>
              </div>

              <div className="admin-modal-actions">
                <button
                  type="button"
                  className="admin-btn-outline"
                  onClick={() => setShowCategoryModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="admin-btn-primary">
                  <Plus size={16} />
                  <span>Save Category</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Separate Modal Form: Add Product */}
      {showProductModal && (
        <div
          className="admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-add-product-title"
        >
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h2 id="modal-add-product-title">Add New Product</h2>
              <button
                type="button"
                className="admin-modal-close"
                onClick={() => setShowProductModal(false)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAddProduct} className="admin-modal-form">
              <label className="admin-field">
                <span>Product Name *</span>
                <input
                  type="text"
                  className="admin-modal-input"
                  placeholder="e.g. Commercial Convection Oven"
                  value={newProduct.name}
                  onChange={(e) =>
                    setNewProduct((p) => ({ ...p, name: e.target.value }))
                  }
                  required
                />
              </label>

              <div className="admin-modal-row">
                <label className="admin-field">
                  <span>Category *</span>
                  <input
                    type="text"
                    className="admin-modal-input"
                    value={newProduct.category}
                    onChange={(e) =>
                      setNewProduct((p) => ({ ...p, category: e.target.value }))
                    }
                    required
                  />
                </label>

                <label className="admin-field">
                  <span>SKU *</span>
                  <input
                    type="text"
                    className="admin-modal-input"
                    placeholder="e.g. KE-4025"
                    value={newProduct.sku}
                    onChange={(e) =>
                      setNewProduct((p) => ({ ...p, sku: e.target.value }))
                    }
                    required
                  />
                </label>
              </div>

              <div className="admin-modal-row">
                <label className="admin-field">
                  <span>Price (AED) *</span>
                  <input
                    type="number"
                    className="admin-modal-input"
                    placeholder="0.00"
                    value={newProduct.price}
                    onChange={(e) =>
                      setNewProduct((p) => ({ ...p, price: e.target.value }))
                    }
                    required
                  />
                </label>

                <label className="admin-field">
                  <span>Stock</span>
                  <input
                    type="number"
                    className="admin-modal-input"
                    value={newProduct.stock}
                    onChange={(e) =>
                      setNewProduct((p) => ({ ...p, stock: e.target.value }))
                    }
                  />
                </label>
              </div>

              <div className="admin-field">
                <span>Product Image</span>
                <label className="admin-upload-box">
                  <input
                    type="file"
                    accept="image/*"
                    className="admin-upload-input"
                    onChange={(e) =>
                      handleImageFileChange(e, (url) =>
                        setNewProduct((p) => ({ ...p, image: url }))
                      )
                    }
                  />
                  {newProduct.image ? (
                    <div className="admin-upload-preview">
                      <img src={newProduct.image} alt="Product preview" />
                      <span>Click to change image</span>
                    </div>
                  ) : (
                    <div className="admin-upload-placeholder">
                      <Upload size={18} />
                      <span>Click to upload product image</span>
                    </div>
                  )}
                </label>
              </div>

              <div className="admin-modal-actions">
                <button
                  type="button"
                  className="admin-btn-outline"
                  onClick={() => setShowProductModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="admin-btn-primary">
                  <Plus size={16} />
                  <span>Save Product</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Separate Modal Form: Add Brand */}
      {showBrandModal && (
        <div
          className="admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-add-brand-title"
        >
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h2 id="modal-add-brand-title">Add New Brand</h2>
              <button
                type="button"
                className="admin-modal-close"
                onClick={() => setShowBrandModal(false)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAddBrand} className="admin-modal-form">
              <label className="admin-field">
                <span>Brand Name *</span>
                <input
                  type="text"
                  className="admin-modal-input"
                  placeholder="e.g. Cambro"
                  value={newBrandName}
                  onChange={(e) => setNewBrandName(e.target.value)}
                  required
                />
              </label>

              <div className="admin-field">
                <span>Brand Logo</span>
                <label className="admin-upload-box">
                  <input
                    type="file"
                    accept="image/*"
                    className="admin-upload-input"
                    onChange={(e) => handleImageFileChange(e, setNewBrandLogo)}
                  />
                  {newBrandLogo ? (
                    <div className="admin-upload-preview">
                      <img src={newBrandLogo} alt="Brand logo preview" />
                      <span>Click to change logo</span>
                    </div>
                  ) : (
                    <div className="admin-upload-placeholder">
                      <Upload size={18} />
                      <span>Click to upload brand logo</span>
                    </div>
                  )}
                </label>
              </div>

              <div className="admin-field">
                <span>Product Image</span>
                <label className="admin-upload-box">
                  <input
                    type="file"
                    accept="image/*"
                    className="admin-upload-input"
                    onChange={(e) =>
                      handleImageFileChange(e, (url) =>
                        setNewProduct((p) => ({ ...p, image: url }))
                      )
                    }
                  />
                  {newProduct.image ? (
                    <div className="admin-upload-preview">
                      <img src={newProduct.image} alt="Product preview" />
                      <span>Click to change image</span>
                    </div>
                  ) : (
                    <div className="admin-upload-placeholder">
                      <Upload size={18} />
                      <span>Click to upload product image</span>
                    </div>
                  )}
                </label>
              </div>

              <div className="admin-modal-actions">
                <button
                  type="button"
                  className="admin-btn-outline"
                  onClick={() => setShowBrandModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="admin-btn-primary">
                  <Plus size={16} />
                  <span>Save Brand</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
