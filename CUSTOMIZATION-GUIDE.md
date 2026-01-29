# Quick Customization Checklist

Use this checklist to quickly customize the portfolio for your client.

## ✏️ Essential Changes (Must Do)

### 1. Photographer Name & Branding
- [ ] **index.html** Line 23: Change "Alex Morgan" to actual photographer name
- [ ] **index.html** Line 18: Update page title
- [ ] **index.html** Line 463: Update footer name

### 2. Contact Information
- [ ] **index.html** Line 393: Update phone number
- [ ] **index.html** Line 398: Update email address
- [ ] **index.html** Line 403: Update location/city
- [ ] **index.html** Line 420: Update WhatsApp link (format: https://wa.me/15551234567)
- [ ] **index.html** Line 425: Update Instagram username
- [ ] **index.html** Line 464-465: Update footer phone and location

### 3. About Section
- [ ] **index.html** Lines 360-377: Rewrite photographer bio
- [ ] **index.html** Lines 379-391: Update statistics (years, clients, projects)

### 4. Images (Critical!)
Replace all placeholder images in the `images/` folder:
- [ ] `hero1.jpg` through `hero5.jpg` - Hero carousel images
- [ ] `category-wedding.jpg` - Wedding category card
- [ ] `category-corporate.jpg` - Corporate category card  
- [ ] `category-events.jpg` - Events category card
- [ ] `wedding1.jpg` through `wedding4.jpg` - Wedding gallery
- [ ] `corporate1.jpg` through `corporate4.jpg` - Corporate gallery
- [ ] `event1.jpg` through `event4.jpg` - Events gallery
- [ ] `profile.jpg` - Photographer profile photo

## 🎨 Optional Customizations

### 5. Color Scheme
- [ ] **styles.css** Line 7: Change `--accent-color` to match brand color
- [ ] **styles.css** Line 5: Adjust `--primary-color` if needed

### 6. Hero Text
Update text overlays for each carousel slide:
- [ ] **index.html** Lines 48-56: Slide 1 text
- [ ] **index.html** Lines 60-68: Slide 2 text
- [ ] **index.html** Lines 72-80: Slide 3 text
- [ ] **index.html** Lines 84-92: Slide 4 text
- [ ] **index.html** Lines 96-104: Slide 5 text

### 7. Social Media Links
- [ ] **index.html** Line 470: Instagram footer link
- [ ] **index.html** Line 471: Facebook footer link
- [ ] **index.html** Line 472: Twitter footer link
- [ ] **index.html** Line 473: WhatsApp footer link

### 8. Category Names (if needed)
- [ ] **index.html** Line 126: Wedding category title
- [ ] **index.html** Line 133: Corporate category title
- [ ] **index.html** Line 140: Events category title

## 🚀 Before Going Live

- [ ] Test on mobile device
- [ ] Test all navigation links
- [ ] Test carousel auto-slide
- [ ] Test gallery filters
- [ ] Test lightbox functionality
- [ ] Test contact form
- [ ] Verify all social media links work
- [ ] Check all images load properly
- [ ] Test on different browsers (Chrome, Firefox, Safari)
- [ ] Optimize all images for web (compress them!)

## 📱 Testing Checklist

### Desktop
- [ ] Navigation works smoothly
- [ ] Carousel auto-slides every 5 seconds
- [ ] Gallery filters work
- [ ] Lightbox opens and closes
- [ ] All hover effects work
- [ ] Contact form submits

### Mobile
- [ ] Hamburger menu opens/closes
- [ ] All sections are readable
- [ ] Images scale properly
- [ ] Touch interactions work
- [ ] Carousel swipes work

## 🌐 Deployment Checklist

- [ ] All placeholder images replaced
- [ ] All text customized
- [ ] Contact information updated
- [ ] Social media links updated
- [ ] Tested on multiple devices
- [ ] Images optimized/compressed
- [ ] Choose hosting platform (Netlify, GitHub Pages, etc.)
- [ ] Upload files
- [ ] Test live site
- [ ] Share with client!

---

## 📝 Quick Tips

**Image Sizes (Recommended):**
- Hero images: 1920x1080px (landscape)
- Category cards: 800x600px (landscape)
- Gallery images: 600x600px (square)
- Profile photo: 400x500px (portrait)

**Color Customization:**
The easiest way to change the look is to update the accent color in `styles.css`:
```css
--accent-color: #d4a574;  /* Change this hex code */
```

Popular photography portfolio colors:
- Gold: `#d4a574` (current)
- Rose Gold: `#b76e79`
- Navy: `#2c3e50`
- Forest Green: `#2d5016`
- Burgundy: `#800020`

**Need Help?**
- Check README.md for detailed documentation
- All code is commented for easy understanding
- Contact information is in the main README

---

**Time Estimate:** 1-2 hours for full customization
