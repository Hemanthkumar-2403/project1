# Professional Photography Portfolio Website

A clean, modern, and responsive single-page portfolio website for professional photographers.

## 🌟 Features

### ✅ Completed Features

1. **Sticky Navigation Bar**
   - Photographer name/logo on the left
   - Navigation links (Home, Portfolio, About, Contact)
   - Smooth scroll to sections
   - Active link highlighting based on scroll position
   - Mobile-responsive hamburger menu

2. **Hero Section with Auto-Carousel**
   - 5 high-quality hero images
   - Auto-slide every 5 seconds
   - Smooth fade transitions
   - Manual navigation controls (prev/next buttons)
   - Click indicators to jump to specific slides
   - Overlay text with call-to-action buttons
   - Pauses on hover

3. **Portfolio Categories**
   - Three main categories:
     - Wedding Photography
     - Business / Corporate Photography
     - Birthday & Events Photography
   - Beautiful image cards with hover effects
   - Click to filter gallery by category

4. **Gallery Section**
   - Clean grid layout (responsive columns)
   - Filter buttons (All, Wedding, Corporate, Events)
   - 12 gallery images across all categories
   - Smooth hover zoom effects
   - Click to open lightbox

5. **Lightbox Feature**
   - Full-screen image viewer
   - Navigate with arrow buttons
   - Keyboard support (Arrow keys, Escape)
   - Click outside to close
   - Smooth transitions

6. **About Section**
   - Professional profile image
   - Detailed photographer bio
   - Statistics showcase (Years, Clients, Projects)
   - Two-column responsive layout

7. **Contact Section**
   - Contact information cards (Phone, Email, Location)
   - Social media buttons:
     - WhatsApp (direct chat link)
     - Instagram (profile link)
     - Email (opens mail client)
   - Contact form (Name, Email, Message)
   - Form submission handling

8. **Footer**
   - Business information
   - Social media icons
   - Copyright notice

## 🎨 Design Features

- **Modern & Clean**: Minimalist design focusing on photography
- **Premium Look**: Elegant color scheme with gold accents (#d4a574)
- **Professional Typography**: 
  - Playfair Display for headings (serif)
  - Inter for body text (sans-serif)
- **Smooth Animations**: Fade-in effects, hover transitions, scroll animations
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Fast Loading**: Optimized images and clean code

## 📁 Project Structure

```
photography-portfolio/
├── index.html              # Main HTML file
├── styles.css              # All styling
├── script.js               # Interactive functionality
├── download-images.ps1     # Script to download placeholder images
├── images/                 # Image directory
│   ├── hero1.jpg - hero5.jpg           # Carousel images
│   ├── category-*.jpg                  # Category card images
│   ├── wedding1-4.jpg                  # Wedding gallery
│   ├── corporate1-4.jpg                # Corporate gallery
│   ├── event1-4.jpg                    # Events gallery
│   └── profile.jpg                     # Photographer profile
└── README.md               # This file
```

## 🚀 How to Use

### Option 1: Direct Open (Simplest)
1. Double-click `index.html` to open in your default browser
2. The website will work perfectly as-is!

### Option 2: Local Server (Recommended for Development)
```powershell
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server

# Using PHP
php -S localhost:8000
```
Then visit: `http://localhost:8000`

## 🖼️ Customization Guide

### 1. Replace Placeholder Images
The website currently uses placeholder images. Replace them with actual client photos:

- **Hero Images** (1920x1080 recommended): `hero1.jpg` to `hero5.jpg`
- **Category Images** (800x600): `category-wedding.jpg`, `category-corporate.jpg`, `category-events.jpg`
- **Gallery Images** (600x600 square): `wedding1-4.jpg`, `corporate1-4.jpg`, `event1-4.jpg`
- **Profile Photo** (400x500): `profile.jpg`

### 2. Update Photographer Information

**In `index.html`:**
- Line 18: Change page title
- Line 23: Update photographer name in logo
- Lines 48-285: Update hero carousel text
- Lines 360-380: Update About section text
- Lines 390-450: Update contact information (phone, email, location)
- Line 480: Update footer information

### 3. Customize Colors

**In `styles.css` (lines 2-15):**
```css
--primary-color: #1a1a1a;        /* Main dark color */
--accent-color: #d4a574;         /* Gold accent (change this!) */
--secondary-color: #f5f5f5;      /* Light background */
```

### 4. Update Social Media Links

**In `index.html`:**
- Line 420: WhatsApp link (format: `https://wa.me/YOURCOUNTRYCODEPHONENUMBER`)
- Line 425: Instagram link
- Line 430: Email link
- Lines 470-473: Footer social links

### 5. Add More Gallery Images

1. Add images to the `images/` folder
2. In `index.html`, add new gallery items:
```html
<div class="gallery-item" data-category="wedding">
    <img src="images/your-image.jpg" alt="Description">
    <div class="gallery-overlay">
        <i class="fas fa-search-plus"></i>
    </div>
</div>
```

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above (4-column gallery)
- **Tablet**: 768px - 1199px (2-3 column gallery)
- **Mobile**: Below 768px (1-2 column gallery, hamburger menu)

## ⚡ Performance Tips

1. **Optimize Images**: Compress images before uploading
   - Use tools like TinyPNG, ImageOptim, or Squoosh
   - Recommended: WebP format for better compression
   
2. **Lazy Loading**: Add `loading="lazy"` to gallery images for faster initial load

3. **CDN**: The website uses Font Awesome and Google Fonts from CDN for optimal performance

## 🌐 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Contact Form Setup

The contact form currently shows an alert. For production, you have several options:

### Option 1: Email Service (FormSpree)
1. Sign up at [formspree.io](https://formspree.io)
2. Update form action:
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

### Option 2: Google Forms
1. Create a Google Form
2. Use a service like [FormSubmit](https://formsubmit.co)

### Option 3: Backend Integration
Implement your own backend with Node.js, PHP, or other server-side technology.

## 🎯 SEO Optimization

The website includes:
- ✅ Proper meta tags
- ✅ Semantic HTML5 elements
- ✅ Descriptive alt text for images
- ✅ Clean URL structure
- ✅ Mobile-friendly design

**To improve further:**
1. Add more specific meta descriptions
2. Include Open Graph tags for social sharing
3. Create a sitemap.xml
4. Add structured data (Schema.org)

## 📦 Deployment Options

### Option 1: Netlify (Free & Easy)
1. Create account at [netlify.com](https://netlify.com)
2. Drag and drop the entire folder
3. Get instant HTTPS domain

### Option 2: GitHub Pages (Free)
1. Create GitHub repository
2. Upload files
3. Enable GitHub Pages in settings

### Option 3: Traditional Web Hosting
1. Upload files via FTP
2. Point domain to hosting

## 🔧 Troubleshooting

**Images not loading?**
- Check that all images are in the `images/` folder
- Verify file names match exactly (case-sensitive)
- Run `download-images.ps1` to get placeholder images

**Carousel not working?**
- Ensure `script.js` is loaded
- Check browser console for errors
- Verify all 5 hero images exist

**Mobile menu not opening?**
- Clear browser cache
- Check that JavaScript is enabled
- Verify `script.js` is properly linked

## 📄 License

This is a custom-built website for professional photography portfolio use. Feel free to customize and use for your business.

## 🤝 Support

For customization help or questions:
- Review the code comments in `styles.css` and `script.js`
- All functionality is well-documented
- Modern, clean code that's easy to modify

---

**Built with ❤️ for professional photographers**

*Last updated: January 2026*
