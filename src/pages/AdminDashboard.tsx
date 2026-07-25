import React, { useState } from 'react';
import {
  ShieldAlert,
  BarChart3,
  Package,
  Boxes,
  ShoppingBag,
  Truck,
  Users,
  MessageSquare,
  Bell,
  Download,
  FileText,
  Plus,
  Edit,
  Trash2,
  CheckCircle2,
  X,
  Search,
  Filter,
  RefreshCw,
  Send,
  Crown
} from 'lucide-react';
import { Product, Order, SupportTicket, DeliveryPartner, AdminUser, AuditLog } from '../types';
import { SupabaseService } from '../lib/supabaseClient';
import { StoreService } from '../lib/storage';

interface AdminDashboardProps {
  products: Product[];
  onNavigate: (path: string) => void;
  onRefreshProducts: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  products,
  onNavigate,
  onRefreshProducts
}) => {
  const [currentRole, setCurrentRole] = useState<AdminUser['role']>('Super Admin');
  const [activeTab, setActiveTab] = useState<
    'analytics' | 'products' | 'inventory' | 'orders' | 'delivery' | 'support' | 'customers' | 'notifications' | 'audit'
  >('analytics');

  // Data
  const [orders, setOrders] = useState<Order[]>(() => StoreService.getOrders());
  const [tickets, setTickets] = useState<SupportTicket[]>(() => SupabaseService.getTickets());
  const [partners, setPartners] = useState<DeliveryPartner[]>(() => SupabaseService.getDeliveryPartners());
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => SupabaseService.getAuditLogs());

  // Product Edit Modal
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [prodName, setProdName] = useState('');
  const [prodCategory, setProdCategory] = useState<any>('chicken');
  const [prodPrice, setProdPrice] = useState(299);
  const [prodStock, setProdStock] = useState(50);
  const [prodBoneType, setProdBoneType] = useState<any>('Boneless');

  // Broadcast Notification
  const [notifTitle, setNotifTitle] = useState('');
  const [notifMsg, setNotifMsg] = useState('');
  const [notifSuccess, setNotifSuccess] = useState(false);

  // Filter
  const [orderSearch, setOrderSearch] = useState('');

  const handleOpenProductModal = (prod?: Product) => {
    if (prod) {
      setEditingProduct(prod);
      setProdName(prod.name);
      setProdCategory(prod.category);
      setProdPrice(prod.basePrice);
      setProdStock(prod.stockQuantity);
      setProdBoneType(prod.boneType);
    } else {
      setEditingProduct(null);
      setProdName('');
      setProdCategory('chicken');
      setProdPrice(299);
      setProdStock(50);
      setProdBoneType('Boneless');
    }
    setShowProductModal(true);
  };

  const handleSaveProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName) return;

    if (editingProduct) {
      const updated = products.map((p) =>
        p.id === editingProduct.id
          ? {
              ...p,
              name: prodName,
              category: prodCategory,
              basePrice: prodPrice,
              stockQuantity: prodStock,
              boneType: prodBoneType
            }
          : p
      );
      StoreService.saveProducts(updated);
      SupabaseService.addAuditLog('Admin Staff', currentRole, 'Update Product', 'Product', editingProduct.id, `Updated ${prodName}`);
    } else {
      const newProd: Product = {
        id: `prod-${Date.now()}`,
        name: prodName,
        category: prodCategory,
        subcategory: 'Fresh Cut',
        basePrice: prodPrice,
        originalPrice: Math.round(prodPrice * 1.2),
        discountPercentage: 15,
        rating: 4.8,
        reviewCount: 1,
        weightOptions: [{ label: '500g Pack', weightGrams: 500, price: prodPrice, originalPrice: Math.round(prodPrice * 1.2), servings: '2-3 Persons' }],
        image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&q=80&w=800',
        galleryImages: ['https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&q=80&w=800'],
        shortDescription: 'Farm fresh antibiotic-free cut',
        description: 'Trimmed and hygienic cold-chain packed protein cut.',
        boneType: prodBoneType,
        freshnessGrade: '100% Antibiotic-Free',
        isBestSeller: false,
        isFlashOffer: false,
        stockStatus: 'In Stock',
        stockQuantity: prodStock,
        prepTimeMinutes: 15,
        storageInstructions: 'Keep chilled between 0-4°C.',
        nutrition: { protein: '22g', calories: '165 kcal', fat: '3.6g', carbs: '0g' },
        reviews: []
      };
      StoreService.saveProducts([newProd, ...products]);
      SupabaseService.addAuditLog('Admin Staff', currentRole, 'Create Product', 'Product', newProd.id, `Created ${prodName}`);
    }

    onRefreshProducts();
    setShowProductModal(false);
  };

  const handleUpdateOrderStatus = (orderId: string, nextStatus: Order['status']) => {
    const updated = StoreService.updateOrderStatus(orderId, nextStatus);
    setOrders(updated);
    SupabaseService.addAuditLog('Dispatch Desk', currentRole, 'Update Order Status', 'Order', orderId, `Set status to ${nextStatus}`);
  };

  const handleAssignDeliveryPartner = (orderId: string, partnerName: string) => {
    const updated = StoreService.assignDeliveryPartner(orderId, partnerName);
    setOrders(updated);
    SupabaseService.addAuditLog('Dispatch Desk', currentRole, 'Assign Delivery Partner', 'Order', orderId, `Assigned ${partnerName}`);
  };

  const handleSendBroadcastNotification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifTitle || !notifMsg) return;

    SupabaseService.pushNotification({
      title: notifTitle,
      message: notifMsg,
      type: 'flash_sale',
      deepLink: '/offers'
    });

    setNotifSuccess(true);
    setNotifTitle('');
    setNotifMsg('');
    setTimeout(() => setNotifSuccess(false), 3000);
    SupabaseService.addAuditLog('Marketing', currentRole, 'Broadcast Push Notification', 'Notification', 'global', notifTitle);
  };

  const handleExportCSV = (reportName: string) => {
    const csvContent = "data:text/csv;charset=utf-8,ID,Date,Amount,Status\n1,2026-07-25,1250,Delivered\n2,2026-07-25,890,Out for Delivery";
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${reportName}_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // KPIs
  const totalRevenue = orders.reduce((acc, o) => acc + o.totalAmount, 0);
  const activeOrdersCount = orders.filter((o) => o.status !== 'Delivered' && o.status !== 'Cancelled').length;
  const lowStockProducts = products.filter((p) => p.stockQuantity < 20);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Admin Top Header & Role Switcher */}
      <div className="bg-[#0B1A10] border border-emerald-800 rounded-3xl p-6 text-white flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-[#0F7B3A] text-white">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-bold text-emerald-400 uppercase tracking-widest">iGO CENTRAL COMMAND</div>
            <h1 className="text-2xl font-black">Control Center & Multi-Role Portal</h1>
          </div>
        </div>

        {/* Role Selector */}
        <div className="flex items-center gap-2 bg-black/60 border border-emerald-900 p-2 rounded-2xl text-xs">
          <span className="text-neutral-400 font-bold px-2">Role:</span>
          <select
            value={currentRole}
            onChange={(e: any) => setCurrentRole(e.target.value)}
            className="bg-emerald-950 border border-emerald-800 text-white font-black px-3 py-1.5 rounded-xl focus:outline-none cursor-pointer"
          >
            <option value="Super Admin">Super Admin</option>
            <option value="Admin">Admin</option>
            <option value="Manager">Store Manager</option>
            <option value="Inventory Staff">Inventory Staff</option>
            <option value="Support Staff">Support Staff</option>
            <option value="Delivery Manager">Delivery Manager</option>
          </select>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-emerald-900 pb-2 text-xs font-bold">
        {[
          { id: 'analytics', label: 'Overview & KPIs', icon: BarChart3 },
          { id: 'products', label: 'Catalog CRUD', icon: Package },
          { id: 'inventory', label: 'Cold Stock Inventory', icon: Boxes },
          { id: 'orders', label: 'Live Orders Desk', icon: ShoppingBag },
          { id: 'delivery', label: 'Rider Fleet Tracker', icon: Truck },
          { id: 'support', label: 'Customer Helpdesk', icon: MessageSquare },
          { id: 'notifications', label: 'Push Broadcast', icon: Bell },
          { id: 'audit', label: 'Audit Log', icon: FileText }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-full transition cursor-pointer flex items-center gap-2 whitespace-nowrap ${
                isActive ? 'bg-[#0F7B3A] text-white shadow-lg' : 'bg-[#0B1A10] text-neutral-400 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" /> {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: ANALYTICS & KPIS */}
      {activeTab === 'analytics' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#0B1A10] border border-emerald-900 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="text-xs text-neutral-400 font-bold uppercase">Total Revenue Today</div>
              <div className="text-3xl font-black text-emerald-400">₹{totalRevenue}</div>
              <div className="text-[10px] text-emerald-300 font-semibold">+18.4% vs yesterday</div>
            </div>

            <div className="bg-[#0B1A10] border border-emerald-900 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="text-xs text-neutral-400 font-bold uppercase">Active Live Orders</div>
              <div className="text-3xl font-black text-white">{activeOrdersCount}</div>
              <div className="text-[10px] text-amber-300 font-semibold">Avg 22-min dispatch</div>
            </div>

            <div className="bg-[#0B1A10] border border-emerald-900 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="text-xs text-neutral-400 font-bold uppercase">Low Stock Alerts</div>
              <div className="text-3xl font-black text-red-400">{lowStockProducts.length} items</div>
              <div className="text-[10px] text-red-300 font-semibold">Under 20 units threshold</div>
            </div>

            <div className="bg-[#0B1A10] border border-emerald-900 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="text-xs text-neutral-400 font-bold uppercase">Active Fleet Riders</div>
              <div className="text-3xl font-black text-emerald-400">{partners.length} On Duty</div>
              <div className="text-[10px] text-emerald-300 font-semibold">0-4°C thermal bag verified</div>
            </div>
          </div>

          {/* Download CSV Buttons */}
          <div className="bg-[#0B1A10] border border-emerald-900 rounded-3xl p-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-white text-base">Export Business Intelligence Reports</h3>
              <p className="text-xs text-neutral-400">Download formatted CSV reports for accounting & inventory audits.</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleExportCSV('Sales_Report')}
                className="bg-emerald-900 hover:bg-emerald-800 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" /> Export Sales CSV
              </button>
              <button
                onClick={() => handleExportCSV('Inventory_Report')}
                className="bg-emerald-900 hover:bg-emerald-800 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" /> Export Inventory CSV
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CATALOG CRUD */}
      {activeTab === 'products' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-white">Product Catalog Management</h2>
            <button
              onClick={() => handleOpenProductModal()}
              className="bg-[#0F7B3A] hover:bg-emerald-500 text-white font-bold px-4 py-2 rounded-xl text-xs uppercase tracking-wider flex items-center gap-1"
            >
              <Plus className="w-4 h-4" /> Add New Cut
            </button>
          </div>

          <div className="bg-[#0B1A10] border border-emerald-900 rounded-3xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-neutral-300">
                <thead className="bg-[#07140B] text-neutral-400 uppercase text-[10px] border-b border-emerald-900 font-bold">
                  <tr>
                    <th className="p-4">Product Cut</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Base Price</th>
                    <th className="p-4">Stock</th>
                    <th className="p-4">Bone Type</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-900/60">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-black/40">
                      <td className="p-4 font-bold text-white flex items-center gap-3">
                        <img src={p.image} alt={p.name} referrerPolicy="no-referrer" className="w-10 h-10 rounded-xl object-cover" />
                        <span>{p.name}</span>
                      </td>
                      <td className="p-4 uppercase">{p.category}</td>
                      <td className="p-4 font-bold text-emerald-400">₹{p.basePrice}</td>
                      <td className="p-4 font-mono">{p.stockQuantity} units</td>
                      <td className="p-4">{p.boneType}</td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => handleOpenProductModal(p)}
                          className="p-2 text-emerald-400 hover:text-white"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: INVENTORY MANAGEMENT */}
      {activeTab === 'inventory' && (
        <div className="space-y-6">
          <h2 className="text-xl font-black text-white">Cold Chain Stock Monitoring</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <div key={p.id} className="bg-[#0B1A10] border border-emerald-900 rounded-2xl p-4 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-white">{p.name}</div>
                  <div className="text-[10px] text-neutral-400">{p.category} • {p.boneType}</div>
                  <div className={`mt-2 font-mono font-bold ${p.stockQuantity < 20 ? 'text-red-400' : 'text-emerald-400'}`}>
                    Stock: {p.stockQuantity} packs
                  </div>
                </div>
                <button
                  onClick={() => {
                    const updated = products.map((prod) => prod.id === p.id ? { ...prod, stockQuantity: prod.stockQuantity + 50 } : prod);
                    StoreService.saveProducts(updated);
                    onRefreshProducts();
                  }}
                  className="bg-emerald-900 hover:bg-emerald-800 text-white font-bold px-3 py-1.5 rounded-xl text-[11px]"
                >
                  + Restock 50
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: LIVE ORDERS DESK */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-white">Live Customer Orders Dispatch</h2>
            <div className="relative">
              <input
                type="text"
                placeholder="Search Order Number..."
                value={orderSearch}
                onChange={(e) => setOrderSearch(e.target.value)}
                className="bg-black border border-emerald-800 text-xs text-white rounded-xl px-8 py-2 focus:outline-none"
              />
              <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-2.5 top-2.5" />
            </div>
          </div>

          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-[#0B1A10] border border-emerald-900 rounded-3xl p-6 space-y-4 text-xs shadow-xl">
                <div className="flex items-center justify-between border-b border-emerald-900 pb-3">
                  <div>
                    <span className="font-bold text-white text-sm">{order.orderNumber}</span>
                    <span className="text-neutral-400 ml-3">{order.createdAt}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-neutral-400">Status:</span>
                    <select
                      value={order.status}
                      onChange={(e: any) => handleUpdateOrderStatus(order.id, e.target.value)}
                      className="bg-black border border-emerald-800 text-emerald-400 font-bold px-3 py-1 rounded-xl focus:outline-none cursor-pointer"
                    >
                      <option value="Placed">Placed</option>
                      <option value="Accepted">Accepted</option>
                      <option value="Packing">Packing</option>
                      <option value="Out for Delivery">Out for Delivery</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>

                {/* Dispatch Partner Selector */}
                <div className="flex items-center justify-between bg-black/40 p-3 rounded-2xl border border-emerald-950">
                  <span className="text-neutral-300">Rider Partner Assigned:</span>
                  <select
                    value={order.deliveryPartnerName || ''}
                    onChange={(e) => handleAssignDeliveryPartner(order.id, e.target.value)}
                    className="bg-emerald-950 border border-emerald-800 text-white font-bold px-3 py-1 rounded-xl cursor-pointer"
                  >
                    <option value="">-- Assign Rider --</option>
                    {partners.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name} ({p.vehicleNumber})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: RIDER FLEET TRACKER */}
      {activeTab === 'delivery' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {partners.map((p) => (
            <div key={p.id} className="bg-[#0B1A10] border border-emerald-900 rounded-3xl p-6 space-y-3 shadow-xl text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white text-base">{p.name}</span>
                <span className="bg-emerald-950 border border-emerald-800 text-emerald-300 px-2.5 py-0.5 rounded-full font-bold">
                  ★ {p.rating}
                </span>
              </div>
              <div className="text-neutral-300">Vehicle: <strong className="text-white">{p.vehicleNumber}</strong></div>
              <div className="text-neutral-300">Phone: <strong className="text-white">{p.phone}</strong></div>
              <div className="text-neutral-300">Total Deliveries Today: <strong className="text-emerald-400">{p.totalDeliveriesCompleted}</strong></div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 6: PUSH BROADCAST */}
      {activeTab === 'notifications' && (
        <div className="bg-[#0B1A10] border border-emerald-900 rounded-3xl p-8 max-w-xl mx-auto space-y-6">
          <h2 className="text-xl font-black text-white">Broadcast Instant Push Notification</h2>
          {notifSuccess && (
            <div className="bg-emerald-950 border border-emerald-600 text-emerald-300 p-3 rounded-xl text-xs">
              ✓ Notification broadcasted successfully to all active app sessions!
            </div>
          )}

          <form onSubmit={handleSendBroadcastNotification} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-neutral-300 mb-1">Title</label>
              <input
                type="text"
                placeholder="e.g. 🔥 Flash Sale: 20% Off Boneless Chicken"
                value={notifTitle}
                onChange={(e) => setNotifTitle(e.target.value)}
                className="w-full bg-black border border-emerald-800 rounded-xl p-3 text-white focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-neutral-300 mb-1">Message Body</label>
              <textarea
                placeholder="Enter alert message details..."
                value={notifMsg}
                onChange={(e) => setNotifMsg(e.target.value)}
                className="w-full bg-black border border-emerald-800 rounded-xl p-3 text-white focus:outline-none"
                rows={3}
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#0F7B3A] hover:bg-emerald-500 text-white font-bold py-3 rounded-xl uppercase tracking-wider"
            >
              Broadcast Push Alert
            </button>
          </form>
        </div>
      )}

      {/* TAB 7: AUDIT LOG */}
      {activeTab === 'audit' && (
        <div className="bg-[#0B1A10] border border-emerald-900 rounded-3xl p-6 space-y-4 shadow-xl">
          <h2 className="text-xl font-black text-white">System Audit & Action Logs</h2>
          <div className="space-y-2">
            {auditLogs.map((log) => (
              <div key={log.id} className="p-3 rounded-2xl bg-black/40 border border-emerald-950 text-xs flex justify-between items-center">
                <div>
                  <div className="font-bold text-white">{log.action} — <span className="text-emerald-400">{log.details}</span></div>
                  <div className="text-[10px] text-neutral-500">{log.performedBy} ({log.role}) • {log.timestamp}</div>
                </div>
                <span className="font-mono text-[10px] text-neutral-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-900">
                  {log.entityId}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Product Add/Edit Modal */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0B1A10] border border-emerald-800 rounded-3xl max-w-md w-full p-6 text-white space-y-4">
            <h3 className="text-lg font-bold">{editingProduct ? 'Edit Product Cut' : 'Add New Fresh Cut'}</h3>
            <form onSubmit={handleSaveProductSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-neutral-300 mb-1">Product Title</label>
                <input
                  type="text"
                  value={prodName}
                  onChange={(e) => setProdName(e.target.value)}
                  className="w-full bg-black border border-emerald-800 rounded-xl p-3 text-white focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-neutral-300 mb-1">Category</label>
                <select
                  value={prodCategory}
                  onChange={(e: any) => setProdCategory(e.target.value)}
                  className="w-full bg-black border border-emerald-800 rounded-xl p-3 text-white focus:outline-none"
                >
                  <option value="chicken">Chicken</option>
                  <option value="mutton">Mutton</option>
                  <option value="fish">Fish & Seafood</option>
                  <option value="dry-fish">Dry Fish</option>
                  <option value="eggs">Eggs</option>
                  <option value="ready-to-cook">Ready to Cook</option>
                  <option value="combo-packs">Combo Packs</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-neutral-300 mb-1">Price (₹)</label>
                  <input
                    type="number"
                    value={prodPrice}
                    onChange={(e) => setProdPrice(Number(e.target.value))}
                    className="w-full bg-black border border-emerald-800 rounded-xl p-3 text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-neutral-300 mb-1">Stock Units</label>
                  <input
                    type="number"
                    value={prodStock}
                    onChange={(e) => setProdStock(Number(e.target.value))}
                    className="w-full bg-black border border-emerald-800 rounded-xl p-3 text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-neutral-300 mb-1">Bone Prep Type</label>
                <select
                  value={prodBoneType}
                  onChange={(e: any) => setProdBoneType(e.target.value)}
                  className="w-full bg-black border border-emerald-800 rounded-xl p-3 text-white focus:outline-none"
                >
                  <option value="Boneless">Boneless</option>
                  <option value="With Bone">With Bone</option>
                  <option value="Cleaned & Gutted">Cleaned & Gutted</option>
                  <option value="Farm Eggs">Farm Eggs</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button type="button" onClick={() => setShowProductModal(false)} className="px-4 py-2 text-neutral-400">
                  Cancel
                </button>
                <button type="submit" className="bg-[#0F7B3A] hover:bg-emerald-500 text-white font-bold px-5 py-2.5 rounded-xl uppercase">
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
