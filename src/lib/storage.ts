import { Product, Order, FranchiseLead, Coupon, UserProfile, CartItem } from '../types';
import { INITIAL_PRODUCTS, INITIAL_COUPONS, DEFAULT_USER_PROFILE } from '../data/mockData';

const PRODUCTS_KEY = 'protein_cuts_products_v1';
const ORDERS_KEY = 'protein_cuts_orders_v1';
const CART_KEY = 'protein_cuts_cart_v1';
const LEADS_KEY = 'protein_cuts_leads_v1';
const COUPONS_KEY = 'protein_cuts_coupons_v1';
const USER_KEY = 'protein_cuts_user_v1';
const WISHLIST_KEY = 'protein_cuts_wishlist_v1';

export class StoreService {
  // PRODUCTS
  static getProducts(): Product[] {
    try {
      const data = localStorage.getItem(PRODUCTS_KEY);
      if (data) return JSON.parse(data);
    } catch {
      // fallback
    }
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(INITIAL_PRODUCTS));
    return INITIAL_PRODUCTS;
  }

  static saveProducts(products: Product[]): void {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
    window.dispatchEvent(new Event('protein_cuts_products_updated'));
  }

  static updateProduct(product: Product): Product[] {
    const products = this.getProducts();
    const idx = products.findIndex((p) => p.id === product.id);
    if (idx >= 0) {
      products[idx] = product;
    } else {
      products.unshift(product);
    }
    this.saveProducts(products);
    return products;
  }

  static deleteProduct(productId: string): Product[] {
    const products = this.getProducts().filter((p) => p.id !== productId);
    this.saveProducts(products);
    return products;
  }

  // ORDERS
  static getOrders(): Order[] {
    try {
      const data = localStorage.getItem(ORDERS_KEY);
      if (data) return JSON.parse(data);
    } catch {
      // fallback
    }
    return [
      {
        id: 'ord-1001',
        orderNumber: 'PC-2026-9812',
        createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
        customerName: 'Anand Kumar',
        customerEmail: 'anand@example.com',
        customerPhone: '+91 98765 43210',
        shippingAddress: DEFAULT_USER_PROFILE.addresses[0],
        items: [
          {
            product: INITIAL_PRODUCTS[0],
            selectedWeight: INITIAL_PRODUCTS[0].weightOptions[0],
            quantity: 1
          },
          {
            product: INITIAL_PRODUCTS[1],
            selectedWeight: INITIAL_PRODUCTS[1].weightOptions[0],
            quantity: 2
          }
        ],
        subtotal: 687,
        discountAmount: 100,
        deliveryFee: 0,
        tax: 30,
        totalAmount: 617,
        paymentMethod: 'UPI',
        paymentStatus: 'Paid',
        status: 'Out for Express Delivery',
        deliverySlot: 'Express 30 Mins',
        trackingStep: 3,
        driverDetails: {
          name: 'Ramesh Rider',
          phone: '+91 91234 56789',
          vehicleNo: 'KA-01-EV-4092',
          rating: 4.9,
          otp: '4892'
        }
      }
    ];
  }

  static saveOrders(orders: Order[]): void {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    window.dispatchEvent(new Event('protein_cuts_orders_updated'));
  }

  static placeOrder(newOrder: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'trackingStep'>): Order {
    const orders = this.getOrders();
    const orderNum = `PC-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const fullOrder: Order = {
      ...newOrder,
      id: `ord-${Date.now()}`,
      orderNumber: orderNum,
      createdAt: new Date().toISOString(),
      trackingStep: 1,
      driverDetails: {
        name: 'Suresh Express',
        phone: '+91 98888 77777',
        vehicleNo: 'KA-05-EV-1029',
        rating: 4.95,
        otp: `${Math.floor(1000 + Math.random() * 9000)}`
      }
    };
    orders.unshift(fullOrder);
    this.saveOrders(orders);

    // Sync via server API if possible
    try {
      fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fullOrder)
      }).catch(() => {});
    } catch {
      // server sync optional fallback
    }

    return fullOrder;
  }

  static updateOrderStatus(orderId: string, status: Order['status']): Order[] {
    const orders = this.getOrders();
    const idx = orders.findIndex((o) => o.id === orderId);
    if (idx >= 0) {
      orders[idx].status = status;
      if (status === 'Placed') orders[idx].trackingStep = 1;
      if (status === 'Freshly Cut') orders[idx].trackingStep = 2;
      if (status === 'Quality Passed') orders[idx].trackingStep = 2;
      if (status === 'Out for Express Delivery') orders[idx].trackingStep = 3;
      if (status === 'Delivered') orders[idx].trackingStep = 4;
      this.saveOrders(orders);
    }
    return orders;
  }

  // FRANCHISE LEADS
  static getLeads(): FranchiseLead[] {
    try {
      const data = localStorage.getItem(LEADS_KEY);
      if (data) return JSON.parse(data);
    } catch {
      // fallback
    }
    return [
      {
        id: 'f-1',
        fullName: 'Rajesh Malhotra',
        email: 'rajesh@retailgroup.in',
        phone: '+91 98200 11223',
        city: 'Hyderabad',
        state: 'Telangana',
        budget: '₹25 Lakhs - ₹35 Lakhs',
        preferredLocation: 'Gachibowli Main Road',
        experience: '5+ years Food & Grocery Franchisee',
        createdAt: new Date().toISOString(),
        status: 'In Discussion'
      }
    ];
  }

  static addLead(lead: Omit<FranchiseLead, 'id' | 'createdAt' | 'status'>): FranchiseLead {
    const leads = this.getLeads();
    const newLead: FranchiseLead = {
      ...lead,
      id: `f-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'New'
    };
    leads.unshift(newLead);
    localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
    window.dispatchEvent(new Event('protein_cuts_leads_updated'));
    return newLead;
  }

  // CART
  static getCart(): CartItem[] {
    try {
      const data = localStorage.getItem(CART_KEY);
      if (data) return JSON.parse(data);
    } catch {
      // fallback
    }
    return [];
  }

  static saveCart(cart: CartItem[]): void {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    window.dispatchEvent(new Event('protein_cuts_cart_updated'));
  }

  // WISHLIST
  static getWishlist(): string[] {
    try {
      const data = localStorage.getItem(WISHLIST_KEY);
      if (data) return JSON.parse(data);
    } catch {
      // fallback
    }
    return ['chk-01', 'fsh-01'];
  }

  static toggleWishlist(productId: string): string[] {
    let list = this.getWishlist();
    if (list.includes(productId)) {
      list = list.filter((id) => id !== productId);
    } else {
      list.push(productId);
    }
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event('protein_cuts_wishlist_updated'));
    return list;
  }

  // USER PROFILE
  static isLoggedIn(): boolean {
    return localStorage.getItem('protein_cuts_is_logged_in') === 'true';
  }

  static setLoggedIn(status: boolean): void {
    localStorage.setItem('protein_cuts_is_logged_in', status ? 'true' : 'false');
    window.dispatchEvent(new Event('protein_cuts_user_updated'));
  }

  static getUserProfile(): UserProfile {
    try {
      const data = localStorage.getItem(USER_KEY);
      if (data) return JSON.parse(data);
    } catch {
      // fallback
    }
    localStorage.setItem(USER_KEY, JSON.stringify(DEFAULT_USER_PROFILE));
    return DEFAULT_USER_PROFILE;
  }

  static assignDeliveryPartner(orderId: string, partnerName: string): Order[] {
    const orders = this.getOrders();
    const idx = orders.findIndex((o) => o.id === orderId);
    if (idx >= 0) {
      orders[idx].deliveryPartnerName = partnerName;
      if (!orders[idx].driverDetails) {
        orders[idx].driverDetails = {
          name: partnerName,
          phone: '+91 98000 11122',
          vehicleNo: 'KA-01-EV-3001',
          rating: 4.9,
          otp: '1234'
        };
      } else {
        orders[idx].driverDetails.name = partnerName;
      }
      this.saveOrders(orders);
    }
    return orders;
  }

  static saveUserProfile(profile: UserProfile): void {
    localStorage.setItem(USER_KEY, JSON.stringify(profile));
    window.dispatchEvent(new Event('protein_cuts_user_updated'));
  }

  static updateUserProfile(profile: UserProfile): void {
    this.saveUserProfile(profile);
  }

  // COUPONS
  static getCoupons(): Coupon[] {
    try {
      const data = localStorage.getItem(COUPONS_KEY);
      if (data) return JSON.parse(data);
    } catch {
      // fallback
    }
    localStorage.setItem(COUPONS_KEY, JSON.stringify(INITIAL_COUPONS));
    return INITIAL_COUPONS;
  }
}
