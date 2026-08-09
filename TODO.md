# Make Category Filtering Applicable

## Steps
- [x] 1. `frontend/src/js/modules/products.js`: Add `applyCategoryBySlug(slug)` helper to resolve slug → category id and apply filter.
- [x] 2. `frontend/src/js/app.js` - `navigateTo`/`initPage`: Forward `params` (e.g. `category`) to page renderers.
- [x] 3. `frontend/src/js/app.js` - `renderProducts`: Render full sidebar filter layout (categories + price + rating + stock), apply category/params, wire all filter events, show count + pagination.
- [x] 4. `frontend/src/css/products.css`: Add styles for sidebar filter layout.
- [x] 5. Verify: run dev servers and test category filtering.

## Bonus Fix
- [x] 6. Fix "Add to cart" 400 error: frontend no longer sends `variantId: null`; backend validator uses `.optional({ values: 'falsy' })`.
- [x] 7. Add in-flight guard to `handleAddToCart` to prevent duplicate rapid submissions.
</content>
