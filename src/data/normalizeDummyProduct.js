// DummyJSON is a sample-data API. The multiplier only scales its sample prices
// to look sensible in this INR demo storefront; it is not a live exchange rate.
const INR_DEMO_PRICE_MULTIPLIER = 85;

const categoryGroups = {
  Electronics: ['laptops', 'smartphones', 'mobile-accessories', 'tablets'],
  Fashion: [
    'mens-shirts', 'mens-shoes', 'mens-watches', 'womens-dresses',
    'womens-shoes', 'womens-watches', 'womens-jewellery', 'tops', 'sunglasses'
  ],
  'Home & Living': ['furniture', 'home-decoration', 'kitchen-accessories', 'groceries'],
  Accessories: [
    'beauty', 'fragrances', 'skin-care', 'sports-accessories',
    'womens-bags', 'motorcycle', 'vehicle'
  ]
};

const categoryBySlug = Object.entries(categoryGroups).reduce((map, [label, slugs]) => {
  slugs.forEach(slug => { map[slug] = label; });
  return map;
}, {});

export function normalizeDummyProduct(item) {
  const price = Math.max(0, Math.round(Number(item.price || 0) * INR_DEMO_PRICE_MULTIPLIER));
  const discount = Math.max(0, Number(item.discountPercentage || 0));
  const oldPrice = discount > 0 && discount < 95
    ? Math.round(price / (1 - discount / 100))
    : null;
  const image = item.thumbnail || item.images?.[0] || '';
  const rating = Number(item.rating || 0);

  return {
    id: `dummy-${item.id}`,
    sourceId: Number(item.id),
    source: 'dummyjson',
    name: item.title || 'Untitled product',
    category: categoryBySlug[item.category] || 'Accessories',
    subcategory: item.category || 'other',
    price,
    oldPrice,
    rating: Number(rating.toFixed(1)),
    reviews: Array.isArray(item.reviews) ? item.reviews.length : Number(item.reviews || 0),
    tag: discount >= 20 ? 'Great deal' : Number(item.stock || 0) <= 5 ? 'Low stock' : 'Everyday pick',
    image,
    images: Array.isArray(item.images) ? item.images : [image].filter(Boolean),
    color: item.brand || 'Assorted',
    colors: item.brand ? [item.brand] : ['Assorted'],
    brand: item.brand || 'Unbranded',
    description: item.description || 'A sample catalogue product for the ShopSphere demo store.',
    stock: Number(item.stock || 0),
    sku: item.sku || ''
  };
}
