# Premium Dark Luxury Sneaker E-Commerce Homepage

A cinematic, premium dark-themed sneaker e-commerce homepage inspired by Nike's design language. Built with HTML5, Tailwind CSS, and minimal vanilla JavaScript.

## Features

- **Premium Dark Theme**: Sophisticated color palette with no pure black
- **Cinematic Hero Section**: Floating product with studio lighting effects
- **Responsive Design**: Desktop-first (1440px) with tablet and mobile breakpoints
- **Semantic HTML**: Clean, accessible structure
- **Smooth Animations**: Subtle transitions and hover effects
- **No Dependencies**: Pure HTML/CSS/JS (Tailwind via CDN)

## Quick Start

### Option 1: CDN (Current Setup)

The project is ready to use with Tailwind CSS via CDN. Simply open `index.html` in your browser:

```bash
# Open directly in browser
open index.html

# Or use a local server
python -m http.server 8000
# Then visit http://localhost:8000
```

### Option 2: Tailwind CLI (Recommended for Production)

For better performance and customization, use Tailwind CLI:

1. **Install Tailwind CSS CLI**:
```bash
npm install -D tailwindcss
npx tailwindcss init
```

2. **Create `input.css`**:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom styles from index.html */
```

3. **Update `tailwind.config.js`**:
```js
module.exports = {
  content: ["./*.html"],
  theme: {
    extend: {
      colors: {
        'nav-base': '#111111',
        'hero-start': '#1c1c1f',
        'hero-mid': '#141414',
        'hero-end': '#0f0f11',
        'cards-base': '#1a1a1a',
        'card-warm': '#2a1f1a',
        'card-neutral': '#161616',
        'card-blue': '#16202a',
        'text-primary': '#f0f0f0',
        'text-secondary': 'rgba(255,255,255,0.65)',
        'divider': 'rgba(255,255,255,0.06)',
      },
      fontFamily: {
        'bebas': ['Bebas Neue', 'sans-serif'],
        'barlow': ['Barlow', 'sans-serif'],
      },
    }
  },
  plugins: [],
}
```

4. **Build CSS**:
```bash
npx tailwindcss -i ./input.css -o ./output.css --watch
```

5. **Update HTML**: Replace the Tailwind CDN link with:
```html
<link href="./output.css" rel="stylesheet">
```

## Project Structure

```
E shopping/
├── index.html              # Homepage
├── README.md               # Project documentation
├── PROJECT_STRUCTURE.md    # Detailed structure documentation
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
└── pages/
    ├── product.html       # Product detail page
    ├── cart.html          # Shopping cart page
    └── products.html      # Products listing page
```

## Design Specifications

### Color System
- **Navbar**: `#111111`
- **Hero Background**: Radial gradient (`#1c1c1f` → `#141414` → `#0f0f11`)
- **Cards Section**: `#1a1a1a`
- **Card Variants**: Warm `#2a1f1a`, Neutral `#161616`, Blue-charcoal `#16202a`
- **Text Primary**: `#f0f0f0`
- **Text Secondary**: `rgba(255,255,255,0.65)`

### Typography
- **Hero Headline**: Bebas Neue, 138px (desktop), 100px (tablet), 64px (mobile)
- **Navigation**: Barlow SemiBold, 13px, letter-spacing 2.5px
- **Body**: Barlow Regular, 16px

### Layout
- **Navbar**: Fixed, 64px height
- **Hero**: 600px height, centered product with -6deg rotation
- **Cards**: 3 columns (desktop), 2 columns (tablet), 1 column (mobile)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Customization

### Changing Product Images

Replace the Unsplash image URLs in `index.html`:
- Hero image: Line 223
- Card images: Lines 256, 295, 334

### Modifying Colors

Update the color values in the `<style>` section or `tailwind.config.js`:
- Custom colors are defined in the Tailwind config
- Background gradients are in `.hero-bg` class

### Adding Products

Duplicate a product card `<article>` element and update:
- Image source
- Product name
- Price
- Background color class

## Performance Notes

- Images are loaded from Unsplash CDN (replace with your own hosting)
- Google Fonts are loaded via CDN
- Tailwind CSS is loaded via CDN (consider building for production)

## Accessibility

- Semantic HTML5 elements
- Alt text on all images
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus states for interactive elements

## License

This project is open source and available for personal and commercial use.
