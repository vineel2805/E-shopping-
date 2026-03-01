# Project Structure

```
E shopping/
├── index.html              # Homepage
├── README.md               # Project documentation
├── PROJECT_STRUCTURE.md    # This file
│
├── css/
│   └── styles.css         # All custom styles and Tailwind config
│
├── js/
│   ├── main.js            # Core functionality (Cart, ProductManager)
│   ├── components.js      # Shared components (Navigation, Footer)
│   ├── product-detail.js  # Product detail page logic
│   ├── cart.js            # Shopping cart page logic
│   └── products.js        # Products listing page logic
│
├── data/
│   └── products.json       # Product data (can be replaced with API)
│
├── pages/
│   ├── product.html       # Product detail page
│   ├── cart.html          # Shopping cart page
│   └── products.html      # Products listing page
│
└── assets/                 # Images, fonts, etc. (currently using CDN)
```

## File Responsibilities

### HTML Files
- **index.html**: Homepage with hero section and featured products
- **pages/product.html**: Individual product detail page
- **pages/cart.html**: Shopping cart and checkout
- **pages/products.html**: Product listing with filters

### CSS Files
- **css/styles.css**: All styles including Tailwind config, custom classes, responsive breakpoints

### JavaScript Files
- **js/main.js**: 
  - Cart management (localStorage)
  - Product loading and rendering
  - Search functionality
  - Core app initialization

- **js/components.js**: 
  - Navigation component
  - Footer component
  - Shared UI elements

- **js/product-detail.js**: 
  - Product detail page logic
  - Size/color selection
  - Add to cart from detail page

- **js/cart.js**: 
  - Cart page rendering
  - Quantity updates
  - Item removal
  - Order summary calculations

- **js/products.js**: 
  - Products listing page
  - Category filtering
  - Search functionality
  - Sorting

### Data Files
- **data/products.json**: Product catalog (can be replaced with API endpoint)

## Architecture

### Separation of Concerns
- **Presentation**: HTML files
- **Styling**: CSS files
- **Logic**: JavaScript files (modular by feature)
- **Data**: JSON files (can be replaced with API)

### Component System
- Shared components (nav, footer) are generated via JavaScript
- Product cards are rendered dynamically from JSON data
- Cart state is managed via localStorage

### State Management
- Cart state: localStorage (persists across sessions)
- Product data: Loaded from JSON on page load
- UI state: Managed in individual page scripts

## Adding New Features

### Add a New Product
1. Add product object to `data/products.json`
2. Products will automatically appear on homepage and products page

### Add a New Page
1. Create HTML file in `pages/` directory
2. Include navigation and footer via `components.js`
3. Create corresponding JS file in `js/` directory
4. Link JS file in HTML

### Add a New Component
1. Create function in `js/components.js`
2. Call function where needed
3. Style in `css/styles.css`

## Future Enhancements

- Replace JSON with API endpoints
- Add user authentication
- Add checkout flow
- Add product reviews
- Add wishlist functionality
- Add product comparison
- Add admin panel for product management
