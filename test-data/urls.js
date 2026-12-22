// Relative paths are resolved against BASE_URL (from .env).
export const urls = {
  login: '/',
  products: '/inventory.html',
  cart: '/cart.html',
  checkoutInfo: '/checkout-step-one.html',
  checkoutOverview: '/checkout-step-two.html',
  checkoutComplete: '/checkout-complete.html',
};

// US-11: Dynamic Catalog submenu options (TC-112 to TC-114).
export const dynamicCatalogOptions = [
  { id: 'TC-112', name: 'Lazy Load', path: '/dynamic-catalog-lazy-load.html' },
  { id: 'TC-113', name: 'Spinner', path: '/dynamic-catalog-spinner.html' },
  { id: 'TC-114', name: 'Slider', path: '/dynamic-catalog-slider.html' },
];

export const externalUrls = {
  about: 'https://saucelabs.com/',
};
