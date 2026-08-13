/**
 * Centralised test data for Glamistry automation suite.
 * Credentials are read from environment variables — never hardcoded here.
 */

export const TestUsers = {
  regularUser: {
    email: process.env.TEST_USER_EMAIL ?? 'testuser@example.com',
    password: process.env.TEST_USER_PASSWORD ?? 'TestPassword1',
    displayName: 'Test User',
  },
  adminUser: {
    email: process.env.TEST_ADMIN_EMAIL ?? 'testadmin@example.com',
    password: process.env.TEST_ADMIN_PASSWORD ?? 'AdminPassword1',
    displayName: 'Test Admin',
  },
} as const;

export const TestRegistration = {
  /** Generates a unique email to avoid duplicate account errors across runs */
  uniqueEmail: () => `qa_test_${Date.now()}@mailinator.com`,
  validName: 'QA Test User',
  validPassword: 'SecurePass1',
  shortName: 'J',           // 1 char — boundary invalid
  minName: 'Jo',            // 2 chars — boundary valid
  longName: 'A'.repeat(51), // 51 chars — boundary invalid
  nameWithNumbers: 'User123',
  weakPassword: 'short',    // < 8 chars
  noUpperPassword: 'lowercase1',
  noNumberPassword: 'NoNumbers',
  validPhone: '+2348012345678',
  shortPhone: '+23480',
};

export const TestProduct = {
  searchTerm: process.env.TEST_PRODUCT_SEARCH_TERM ?? 'Gown',
  invalidSearch: 'zzzznonexistent99999',
  specialCharSearch: '!@#$%^&*()',
  knownProductId: process.env.TEST_PRODUCT_ID ?? '',

  /** Product form data for admin add-product tests */
  newProduct: {
    name: `QA Test Product ${Date.now()}`,
    price: '15000',
    category: 'Gown',
    stockQuantity: '10',
    color: 'Red',
    description: 'A QA-generated test product. Safe to delete.',
    imageUrl: 'https://i.ibb.co/4ZD9M44S/c54960cc-3981-499e-a25c-261f09ce8d47.jpg',
  },

  invalidProduct: {
    name: '',
    price: '0',
    negativePrice: '-100',
    badImageUrl: 'not-a-valid-url',
  },
};

export const TestAddress = {
  valid: {
    fullName: 'Amaka Okafor',
    phone: '08012345678',
    address: '12 Admiralty Way, Lekki Phase 1',
    city: 'Lagos',
    state: 'Lagos',
    zipCode: '100001',
    country: 'Nigeria',
  },
  missingCity: {
    fullName: 'Test User',
    phone: '08012345678',
    address: '12 Test Street',
    city: '',
    state: 'Lagos',
  },
  whitespaceOnly: {
    fullName: '   ',
    phone: '08012345678',
    address: '12 Test Street',
    city: 'Lagos',
    state: 'Lagos',
  },
};

export const Routes = {
  home: '/',
  login: '/login',
  register: '/register',
  products: '/products',
  cart: '/cart',
  checkout: '/checkout',
  orders: '/orders',
  wishlist: '/wishlist',
  dashboard: '/dashboard',
  settings: '/settings',
  admin: '/admin',
  adminProducts: '/admin/products',
  adminOrders: '/admin/orders',
} as const;

export const ExpectedText = {
  loginSuccess: 'Successfully logged in!',
  registerSuccess: 'Account created successfully!',
  logoutConfirm: 'Sign In',
  addToCartSuccess: 'added to cart',
  cartEmpty: 'Your cart is empty',
  noProducts: 'No products found',
  ordersEmpty: 'No orders yet',
  wishlistEmpty: 'Your wishlist is empty',
  unauthorisedOrder: "You don't have permission to view this order",
  orderCancelled: 'Order cancelled successfully',
} as const;
