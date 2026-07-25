import React, { useState } from 'react';
import {
  User,
  ShoppingBag,
  Crown,
  Wallet,
  Gift,
  Tag,
  Repeat,
  MapPin,
  Clock,
  Printer,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  XCircle,
  Pause,
  Play,
  Copy,
  Check,
  Plus,
  Trash2,
  Shield,
  Phone,
  Mail
} from 'lucide-react';
import { StoreService } from '../lib/storage';
import { SupabaseService } from '../lib/supabaseClient';
import { Order, UserSubscription, RewardTransaction, WalletTransaction } from '../types';

interface UserAccountPageProps {
  onNavigate: (path: string) => void;
  onSelectOrderForTracking?: (order: Order) => void;
}

export const UserAccountPage: React.FC<UserAccountPageProps> = ({
  onNavigate,
  onSelectOrderForTracking
}) => {
  const [activeTab, setActiveTab] = useState<
    'orders' | 'profile' | 'rewards' | 'wallet' | 'referral' | 'coupons' | 'subscriptions'
  >('orders');

  const [userProfile, setUserProfile] = useState(() => StoreService.getUserProfile());
  const [orders, setOrders] = useState<Order[]>(() => StoreService.getOrders());
  const [subscriptions, setSubscriptions] = useState<UserSubscription[]>(() => SupabaseService.getSubscriptions());
  const [rewardHistory] = useState<RewardTransaction[]>(() => SupabaseService.getRewardHistory());
  const [walletHistory] = useState<WalletTransaction[]>(() => SupabaseService.getWalletHistory());

  // Addresses
  const [showAddAddressModal, setShowAddAddressModal] = useState(false);
  const [newAddrLabel, setNewAddrLabel] = useState<'Home' | 'Work' | 'Other'>('Home');
  const [newAddrStreet, setNewAddrStreet] = useState('');
  const [newAddrPincode, setNewAddrPincode] = useState('560038');
  const [newAddrCity, setNewAddrCity] = useState('Bengaluru');

  // Copied alert
  const [copiedCode, setCopiedCode] = useState(false);

  // Selected Order for Modal Detail / Print Invoice
  const [selectedOrderForInvoice, setSelectedOrderForInvoice] = useState<Order | null>(null);

  const handleCopyReferral = () => {
    navigator.clipboard.writeText(userProfile.referralCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleToggleSub = (subId: string, currentStatus: string) => {
    const nextStatus = currentStatus === 'Active' ? 'Paused' : 'Active';
    const updated = SupabaseService.updateSubscriptionStatus(subId, nextStatus);
    setSubscriptions(updated);
  };

  const handleCancelOrder = (orderId: string) => {
    const updated = StoreService.updateOrderStatus(orderId, 'Cancelled');
    setOrders(updated);
  };

  const handleAddAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddrStreet) return;
    const newAdd = {
      id: `addr-${Date.now()}`,
      label: newAddrLabel,
      fullAddress: `${newAddrStreet}, ${newAddrCity}`,
      pincode: newAddrPincode,
      isDefault: false
    };
    const updatedProfile = {
      ...userProfile,
      savedAddresses: [...userProfile.savedAddresses, newAdd]
    };
    setUserProfile(updatedProfile);
    StoreService.saveUserProfile(updatedProfile);
    setShowAddAddressModal(false);
    setNewAddrStreet('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Account Top Summary Card */}
      <div className="bg-gradient-to-r from-emerald-950 via-[#0B1A10] to-black border border-emerald-800 rounded-3xl p-6 sm:p-8 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#0F7B3A] to-black border-2 border-emerald-400 flex items-center justify-center font-black text-white text-2xl shadow-xl">
            {userProfile.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black">{userProfile.name}</h1>
              <span className="bg-amber-400 text-black text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase flex items-center gap-1">
                <Crown className="w-3 h-3 fill-black" /> {userProfile.membershipTier} Member
              </span>
            </div>
            <div className="text-xs text-neutral-300 mt-1 flex items-center gap-3">
              <span className="flex items-center gap-1"><Mail className="w-3 h-3 text-emerald-400" /> {userProfile.email}</span>
              <span>•</span>
              <span className="flex items-center gap-1"><Phone className="w-3 h-3 text-emerald-400" /> {userProfile.phone}</span>
            </div>
          </div>
        </div>

        {/* Quick Stats & Logout */}
        <div className="flex items-center gap-4 bg-black/50 border border-emerald-900/80 p-4 rounded-2xl">
          <div className="text-center px-2">
            <div className="text-xs text-neutral-400 font-bold uppercase">Reward Points</div>
            <div className="text-lg font-black text-amber-400">{userProfile.rewardPoints} pts</div>
          </div>
          <div className="h-8 w-px bg-emerald-900" />
          <div className="text-center px-2">
            <div className="text-xs text-neutral-400 font-bold uppercase">Wallet Balance</div>
            <div className="text-lg font-black text-emerald-400">₹{userProfile.walletBalance}</div>
          </div>
          <div className="h-8 w-px bg-emerald-900" />
          <button
            onClick={() => {
              StoreService.setLoggedIn(false);
              onNavigate('/');
            }}
            className="text-xs text-neutral-400 hover:text-red-400 font-bold px-2 py-1 transition cursor-pointer"
            title="Log Out"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-emerald-900 pb-2 text-xs font-bold">
        {[
          { id: 'orders', label: 'My Orders', icon: ShoppingBag },
          { id: 'subscriptions', label: 'Recurring Subscriptions', icon: Repeat },
          { id: 'rewards', label: 'Rewards & Tier', icon: Crown },
          { id: 'wallet', label: 'iGO Wallet', icon: Wallet },
          { id: 'referral', label: 'Refer & Earn', icon: Gift },
          { id: 'coupons', label: 'Coupons & Vouchers', icon: Tag },
          { id: 'profile', label: 'Profile & Addresses', icon: User }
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

      {/* TAB 1: MY ORDERS */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-white">Order History & Live Status</h2>
            <span className="text-xs text-neutral-400">{orders.length} total orders</span>
          </div>

          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-[#0B1A10] border border-emerald-900/80 rounded-3xl p-6 space-y-4 shadow-xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-emerald-900/80 text-xs">
                  <div>
                    <span className="font-bold text-white text-sm">{order.orderNumber}</span>
                    <span className="text-neutral-400 ml-3">Ordered on {order.createdAt}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full font-bold ${
                      order.status === 'Delivered' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' :
                      order.status === 'Out for Delivery' ? 'bg-amber-950 text-amber-300 border border-amber-800' :
                      'bg-emerald-900 text-white'
                    }`}>
                      {order.status}
                    </span>
                    <button
                      onClick={() => onSelectOrderForTracking && onSelectOrderForTracking(order)}
                      className="bg-emerald-900 hover:bg-emerald-800 text-white font-bold px-3 py-1 rounded-full transition"
                    >
                      Track Order
                    </button>
                  </div>
                </div>

                {/* Items Summary */}
                <div className="space-y-2">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs text-neutral-300">
                      <div className="flex items-center gap-3">
                        <img src={item.productImage} alt={item.productName} referrerPolicy="no-referrer" className="w-10 h-10 rounded-xl object-cover bg-black" />
                        <div>
                          <div className="font-bold text-white">{item.productName}</div>
                          <div className="text-[10px] text-neutral-400">{item.weightLabel} • Qty: {item.quantity}</div>
                        </div>
                      </div>
                      <div className="font-bold text-white">₹{item.price * item.quantity}</div>
                    </div>
                  ))}
                </div>

                {/* Footer Controls */}
                <div className="pt-4 border-t border-emerald-900/80 flex items-center justify-between text-xs">
                  <div className="font-bold text-white text-sm">
                    Total Amount: <span className="text-emerald-400">₹{order.totalAmount}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedOrderForInvoice(order)}
                      className="px-3 py-1.5 rounded-xl border border-emerald-800 text-neutral-300 hover:text-white hover:border-emerald-600 transition flex items-center gap-1"
                    >
                      <Printer className="w-3.5 h-3.5" /> Print Invoice
                    </button>
                    {order.status !== 'Delivered' && order.status !== 'Cancelled' && (
                      <button
                        onClick={() => handleCancelOrder(order.id)}
                        className="px-3 py-1.5 rounded-xl border border-red-800 text-red-300 hover:bg-red-950 transition"
                      >
                        Cancel Order
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: RECURRING SUBSCRIPTIONS */}
      {activeTab === 'subscriptions' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-white">Recurring Gym & Fresh Protein Subscriptions</h2>
            <button onClick={() => onNavigate('/subscriptions')} className="bg-[#0F7B3A] text-white px-4 py-2 rounded-xl text-xs font-bold">
              + Browse Subscription Plans
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {subscriptions.map((sub) => (
              <div key={sub.id} className="bg-[#0B1A10] border border-emerald-900 rounded-3xl p-6 space-y-4 shadow-xl">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                      sub.status === 'Active' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : 'bg-amber-950 text-amber-300'
                    }`}>
                      {sub.status}
                    </span>
                    <h3 className="font-bold text-white text-base mt-2">{sub.planTitle}</h3>
                    <p className="text-xs text-neutral-400 mt-1">{sub.itemsSummary}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-black text-emerald-400">₹{sub.pricePerDelivery}</div>
                    <div className="text-[10px] text-neutral-400">Per {sub.frequency} delivery</div>
                  </div>
                </div>

                <div className="bg-black/40 border border-emerald-950 rounded-2xl p-3 text-xs space-y-1">
                  <div className="flex justify-between text-neutral-300">
                    <span>Next Scheduled Dispatch:</span>
                    <strong className="text-emerald-400 font-mono">{sub.nextDeliveryDate}</strong>
                  </div>
                  <div className="flex justify-between text-neutral-300">
                    <span>Time Slot:</span>
                    <strong className="text-white">{sub.deliverySlot}</strong>
                  </div>
                  <div className="flex justify-between text-neutral-300">
                    <span>Deliveries Completed:</span>
                    <strong className="text-white">{sub.deliveriesCompleted} cycles</strong>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <button
                    onClick={() => handleToggleSub(sub.id, sub.status)}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold uppercase transition flex items-center justify-center gap-1 ${
                      sub.status === 'Active'
                        ? 'bg-amber-900/80 hover:bg-amber-800 text-amber-200'
                        : 'bg-[#0F7B3A] hover:bg-emerald-500 text-white'
                    }`}
                  >
                    {sub.status === 'Active' ? <><Pause className="w-3.5 h-3.5" /> Pause Plan</> : <><Play className="w-3.5 h-3.5" /> Resume Plan</>}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: REWARDS & TIER */}
      {activeTab === 'rewards' && (
        <div className="space-y-6">
          <div className="bg-[#0B1A10] border border-amber-500/40 rounded-3xl p-8 space-y-4">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <Crown className="w-4 h-4 fill-amber-400" /> iGO GOLD MEMBER
            </div>
            <h2 className="text-2xl font-black text-white">Your Reward Ledger ({userProfile.rewardPoints} Points)</h2>
            <p className="text-xs text-neutral-300">Earn 10 points for every ₹100 spent. Redeem points directly at checkout for discounts.</p>
          </div>

          <div className="bg-[#0B1A10] border border-emerald-900 rounded-3xl p-6 space-y-4">
            <h3 className="font-bold text-white text-sm">Points Activity History</h3>
            <div className="space-y-2">
              {rewardHistory.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between p-3 rounded-2xl bg-black/40 border border-emerald-950 text-xs">
                  <div>
                    <div className="font-bold text-white">{tx.description}</div>
                    <div className="text-[10px] text-neutral-500 font-mono">{tx.date}</div>
                  </div>
                  <div className={`font-black text-sm ${tx.type === 'Earned' ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {tx.type === 'Earned' ? '+' : '-'}{tx.points} pts
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: WALLET */}
      {activeTab === 'wallet' && (
        <div className="space-y-6">
          <div className="bg-[#0B1A10] border border-emerald-800 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="text-xs text-emerald-400 font-bold uppercase">iGO Cash Balance</div>
              <div className="text-4xl font-black text-white mt-1">₹{userProfile.walletBalance}</div>
              <p className="text-xs text-neutral-400 mt-2">Instant checkout refunds & cashback earnings store here.</p>
            </div>
            <button className="bg-[#0F7B3A] hover:bg-emerald-500 text-white font-bold px-6 py-3 rounded-2xl text-xs uppercase tracking-wider">
              + Add Money to Wallet
            </button>
          </div>

          <div className="bg-[#0B1A10] border border-emerald-900 rounded-3xl p-6 space-y-4">
            <h3 className="font-bold text-white text-sm">Wallet Statement</h3>
            <div className="space-y-2">
              {walletHistory.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between p-3 rounded-2xl bg-black/40 border border-emerald-950 text-xs">
                  <div>
                    <div className="font-bold text-white">{tx.description}</div>
                    <div className="text-[10px] text-neutral-500 font-mono">{tx.date}</div>
                  </div>
                  <div className={`font-black text-sm ${tx.type === 'Credit' ? 'text-emerald-400' : 'text-red-400'}`}>
                    {tx.type === 'Credit' ? '+' : '-'}₹{tx.amount}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: REFERRAL PROGRAM */}
      {activeTab === 'referral' && (
        <div className="bg-[#0B1A10] border border-emerald-900 rounded-3xl p-8 max-w-2xl mx-auto space-y-6 text-center">
          <div className="w-16 h-16 rounded-3xl bg-[#0F7B3A] flex items-center justify-center mx-auto text-white shadow-xl">
            <Gift className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black text-white">Give ₹150, Get ₹150 Protein Coupon</h2>
          <p className="text-xs text-neutral-300 leading-relaxed max-w-md mx-auto">
            Share your unique referral code with gym partners and friends. When they complete their first order, both of you get ₹150 off!
          </p>

          <div className="bg-black border border-emerald-800 rounded-2xl p-4 flex items-center justify-between max-w-md mx-auto">
            <span className="font-mono font-black text-emerald-400 text-lg tracking-widest">{userProfile.referralCode}</span>
            <button
              onClick={handleCopyReferral}
              className="bg-emerald-900 hover:bg-emerald-800 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1"
            >
              {copiedCode ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copiedCode ? 'Copied' : 'Copy Code'}</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB 6: COUPONS */}
      {activeTab === 'coupons' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { code: 'FRESH100', desc: 'Flat ₹100 Off on your first organic chicken or mutton order', min: 499 },
            { code: 'GYMPRO', desc: '15% Extra Cashback on boneless chicken & egg packs', min: 799 },
            { code: 'SEAFOOD20', desc: 'Flat 20% Off on Wild Prawns and Atlantic Salmon steaks', min: 999 }
          ].map((c) => (
            <div key={c.code} className="bg-[#0B1A10] border border-emerald-800/80 rounded-3xl p-6 flex flex-col justify-between space-y-4 shadow-xl">
              <div className="flex items-center justify-between">
                <span className="font-mono font-black text-amber-400 bg-amber-950 border border-amber-800 px-3 py-1 rounded-xl text-sm">
                  {c.code}
                </span>
                <span className="text-[10px] text-emerald-400 font-bold bg-emerald-950 border border-emerald-800 px-2.5 py-0.5 rounded-full">
                  Min Order ₹{c.min}
                </span>
              </div>
              <p className="text-xs text-neutral-300">{c.desc}</p>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(c.code);
                  alert(`Copied code ${c.code} to clipboard!`);
                }}
                className="w-full bg-emerald-900 hover:bg-emerald-800 text-white font-bold py-2.5 rounded-xl text-xs uppercase"
              >
                Copy Promo Code
              </button>
            </div>
          ))}
        </div>
      )}

      {/* TAB 7: PROFILE & ADDRESSES */}
      {activeTab === 'profile' && (
        <div className="space-y-8">
          <div className="bg-[#0B1A10] border border-emerald-900 rounded-3xl p-6 space-y-4">
            <h3 className="font-bold text-white text-base">Saved Delivery Addresses</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {userProfile.savedAddresses.map((addr) => (
                <div key={addr.id} className="p-4 rounded-2xl bg-black/40 border border-emerald-900 text-xs space-y-2">
                  <div className="flex items-center justify-between font-bold text-white">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-emerald-400" /> {addr.label}</span>
                    {addr.isDefault && <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded-full">Default</span>}
                  </div>
                  <p className="text-neutral-300 leading-relaxed">{addr.fullAddress} - {addr.pincode}</p>
                </div>
              ))}
            </div>
            <button
              onClick={() => setShowAddAddressModal(true)}
              className="bg-[#0F7B3A] hover:bg-emerald-500 text-white font-bold px-4 py-2.5 rounded-xl text-xs uppercase"
            >
              + Add New Delivery Address
            </button>
          </div>
        </div>
      )}

      {/* Add Address Modal */}
      {showAddAddressModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0B1A10] border border-emerald-800 rounded-3xl max-w-md w-full p-6 text-white space-y-4">
            <h3 className="text-lg font-bold">Add Delivery Address</h3>
            <form onSubmit={handleAddAddressSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-neutral-300 mb-1">Address Label</label>
                <div className="flex gap-2">
                  {(['Home', 'Work', 'Other'] as const).map((lbl) => (
                    <button
                      key={lbl}
                      type="button"
                      onClick={() => setNewAddrLabel(lbl)}
                      className={`flex-1 py-2 rounded-xl font-bold border transition ${
                        newAddrLabel === lbl ? 'bg-emerald-900 border-emerald-400 text-white' : 'bg-black border-emerald-900 text-neutral-400'
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-neutral-300 mb-1">House / Flat / Street Name</label>
                <input
                  type="text"
                  placeholder="e.g. #402, Green Valley Apartments, 12th Main Rd"
                  value={newAddrStreet}
                  onChange={(e) => setNewAddrStreet(e.target.value)}
                  className="w-full bg-black border border-emerald-800 rounded-xl p-3 text-white focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-neutral-300 mb-1">Pincode</label>
                <input
                  type="text"
                  value={newAddrPincode}
                  onChange={(e) => setNewAddrPincode(e.target.value)}
                  className="w-full bg-black border border-emerald-800 rounded-xl p-3 text-white focus:outline-none"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button type="button" onClick={() => setShowAddAddressModal(false)} className="px-4 py-2 text-neutral-400">
                  Cancel
                </button>
                <button type="submit" className="bg-[#0F7B3A] hover:bg-emerald-500 text-white font-bold px-5 py-2.5 rounded-xl uppercase">
                  Save Address
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Print Invoice Modal */}
      {selectedOrderForInvoice && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white text-black rounded-3xl max-w-lg w-full p-8 space-y-6 shadow-2xl relative">
            <button
              onClick={() => setSelectedOrderForInvoice(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black font-bold"
            >
              ✕
            </button>
            <div className="border-b pb-4 flex justify-between items-start">
              <div>
                <div className="font-black text-xl text-emerald-800">iGO PROTEIN CUTS</div>
                <div className="text-[10px] text-gray-500 uppercase">Farm Fresh Cold-Chain Express</div>
              </div>
              <div className="text-right text-xs">
                <div className="font-bold">{selectedOrderForInvoice.orderNumber}</div>
                <div className="text-gray-500">{selectedOrderForInvoice.createdAt}</div>
              </div>
            </div>

            <div className="text-xs space-y-2">
              <div className="font-bold">Items:</div>
              {selectedOrderForInvoice.items.map((it, idx) => (
                <div key={idx} className="flex justify-between border-b pb-1">
                  <span>{it.productName} ({it.weightLabel}) x{it.quantity}</span>
                  <span className="font-bold">₹{it.price * it.quantity}</span>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 text-right text-sm font-black">
              Total Amount Paid: ₹{selectedOrderForInvoice.totalAmount}
            </div>

            <button
              onClick={() => {
                window.print();
              }}
              className="w-full bg-emerald-800 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl text-xs uppercase"
            >
              Print Official Receipt PDF
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
