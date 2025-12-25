# Express.js Working Hours Web Application

A professional Express.js web application with working hours access control. The website is only accessible during business hours (Monday-Friday, 9:00 AM - 5:00 PM).

## Project Features

✅ **Three Main Pages:**

- Home page with company overview
- Services page showcasing available services
- Contact Us page with contact form and information

✅ **Working Hours Middleware:**

- Custom middleware that checks current day and time
- Only allows access during Monday-Friday, 9:00 AM - 5:00 PM
- Displays a styled "closed" page outside working hours

✅ **Reusable Navigation Bar:**

- Navigation bar component included on all pages
- Consistent styling and navigation structure

✅ **Professional Styling:**

- Modern CSS with gradient backgrounds
- Responsive design for mobile, tablet, and desktop
- Smooth animations and hover effects

✅ **EJS Template Engine:**

- Clean separation of concerns
- Reusable components (navbar partial)
- Easy to extend with additional pages

## Project Structure

```
check1/
├── public/
│   └── css/
│       └── style.css              # Main stylesheet
├── views/
│   ├── partials/
│   │   └── navbar.ejs            # Reusable navigation bar
│   ├── home.ejs                  # Home page template
│   ├── services.ejs              # Services page template
│   ├── contact.ejs               # Contact Us page template
│   ├── closed.ejs                # Closed page (outside working hours)
│   └── 404.ejs                   # 404 error page
├── package.json                  # Project dependencies and scripts
├── server.js                     # Main Express application
└── README.md                     # This file
```

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

### Step 1: Install Dependencies

```bash
npm install
```

This will install:

- **express** - Web framework
- **ejs** - Template engine
- **nodemon** - Auto-restart server during development (optional)

### Step 2: Start the Server

```bash
npm start
```

The application will start on `http://localhost:3000`

You should see:

```
╔════════════════════════════════════════╗
║   Express Working Hours App Started    ║
╚════════════════════════════════════════╝
Server is running on http://localhost:3000
Working Hours: Monday - Friday, 9:00 AM - 5:00 PM

Press Ctrl+C to stop the server.
```

## Usage

### During Working Hours (Mon-Fri, 9 AM - 5 PM)

1. Visit `http://localhost:3000` in your browser
2. Navigate between Home, Services, and Contact pages
3. All pages are fully accessible
4. Contact form is displayed and ready to use

### Outside Working Hours

1. Any attempt to visit the website will show a "Website Closed" message
2. The closed page displays:
   - A styled message indicating the website is closed
   - Current date and time
   - Working hours information
   - Email contact for urgent matters

## Code Structure & How It Works

### server.js - Main Application File

#### 1. **Express Setup**

```javascript
const express = require("express");
const app = express();
```

Creates the main Express application.

#### 2. **View Engine Configuration**

```javascript
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
```

Tells Express to use EJS for rendering HTML templates.

#### 3. **Static Files**

```javascript
app.use(express.static(path.join(__dirname, "public")));
```

Serves static files (CSS, images, etc.) from the public folder.

#### 4. **Working Hours Middleware** (Key Feature)

```javascript
app.use((req, res, next) => {
  const now = new Date();
  const dayOfWeek = now.getDay(); // 0=Sunday, 1=Monday, ..., 6=Saturday
  const hour = now.getHours(); // 0-23

  // Check if day is Monday-Friday (1-5) and hour is 9-16 (9 AM - 4:59 PM)
  const isWorkingHours =
    dayOfWeek >= 1 && dayOfWeek <= 5 && hour >= 9 && hour < 17;

  if (!isWorkingHours) {
    return res.status(503).render("closed"); // Show closed page
  }

  next(); // Allow request to proceed to routes
});
```

This middleware:

- Gets the current date and time
- Checks if it's a weekday (Monday-Friday)
- Checks if the hour is between 9 and 16 (9 AM - 4:59 PM, since 5 PM = hour 17)
- If outside working hours, renders the closed page
- Otherwise, allows the request to continue

#### 5. **Routes**

```javascript
app.get("/", (req, res) => {
  res.render("home", { title: "Home" });
});

app.get("/services", (req, res) => {
  res.render("services", { title: "Our Services" });
});

app.get("/contact", (req, res) => {
  res.render("contact", { title: "Contact Us" });
});
```

Simple route handlers that render the appropriate EJS template.

### Views (EJS Templates)

#### **partials/navbar.ejs**

Reusable navigation component included in all pages:

```ejs
<%- include('partials/navbar') %>
```

#### **home.ejs, services.ejs, contact.ejs**

Full page templates with:

- HTML structure
- Navigation bar include
- Page-specific content
- Footer

#### **closed.ejs**

Special page shown outside working hours with:

- Large lock icon (🔒)
- "Website Closed" message
- Current date/time display
- Working hours information
- Contact information

### CSS Styling (style.css)

The CSS file includes:

- **Navigation Bar**: Gradient purple background with hover effects
- **Cards & Sections**: Modern card-based design
- **Forms**: Styled contact form with focus states
- **Responsive Design**: Mobile-first approach with media queries
- **Animations**: Smooth transitions and hover effects

Key features:

- Gradient backgrounds (#667eea to #764ba2)
- Flexbox and CSS Grid for layout
- Mobile responsive (768px and 480px breakpoints)

## Customization Guide

### Change Working Hours

In `server.js`, modify the middleware:

```javascript
const isWorkingHours =
  dayOfWeek >= 1 && dayOfWeek <= 5 && hour >= 9 && hour < 17;
//                      ↑ Days (1-5 = Mon-Fri)                    ↑ Hours (9-16 = 9 AM - 4:59 PM)
```

For example, to make it 8 AM - 6 PM:

```javascript
const isWorkingHours =
  dayOfWeek >= 1 && dayOfWeek <= 5 && hour >= 8 && hour < 18;
```

### Change Colors

In `style.css`, update the primary colors:

```css
/* Change these color values */
#667eea  /* Primary Purple */
#764ba2  /* Secondary Purple */
```

### Add New Pages

1. Create a new template file in `views/` (e.g., `about.ejs`)
2. Add a route in `server.js`:
   ```javascript
   app.get("/about", (req, res) => {
     res.render("about", { title: "About" });
   });
   ```
3. Update `navbar.ejs` to add a link to the new page

## Development Tips

### Using Nodemon for Auto-Restart

During development, you can use nodemon to automatically restart the server when files change:

```bash
npm run dev
```

This uses the `nodemon` dependency configured in `package.json`.

### Testing Different Times

To test the working hours functionality, you can:

1. Temporarily modify the date/time check in the middleware
2. Or change your system time
3. Or add a debug query parameter to bypass the check (if you add it)

### Browser DevTools

Use the browser's Developer Tools (F12) to:

- Inspect the HTML structure
- Check CSS styling
- Debug any JavaScript issues
- Test responsive design (Ctrl+Shift+M)

## Troubleshooting

### "Port 3000 already in use"

If port 3000 is already in use:

1. Find the process using port 3000:
   ```bash
   netstat -ano | findstr :3000
   ```
2. Kill the process or change the port in `server.js`:
   ```javascript
   const PORT = 3001; // Change to different port
   ```

### "Cannot find module 'express'"

Make sure you've run:

```bash
npm install
```

### Pages not loading

Check the browser console (F12) for errors and ensure:

- The server is running (you should see the startup message)
- You're visiting the correct URL: `http://localhost:3000`
- Port 3000 is accessible

## Features Explained

### 1. **Navigation Bar**

- Located at the top of every page
- Links to Home, Services, and Contact
- Uses a gradient background
- Sticky positioning (stays at top while scrolling)

### 2. **Home Page**

- Company introduction
- Quick links to Services and Contact
- About Us section
- Call-to-action buttons

### 3. **Services Page**

- Grid layout of service cards
- 6 different services with icons
- "Why Choose Us" section with benefits list

### 4. **Contact Page**

- Contact form with validation
- Contact information boxes
- Social media links
- FAQ section

### 5. **Working Hours Protection**

- Automatically checks current day and time
- Blocks access outside working hours
- Shows informative closed page
- Can be customized for different schedules

### 6. **Responsive Design**

- Mobile-first CSS approach
- Breakpoints at 768px and 480px
- Navigation adapts for mobile
- All content readable on small screens

## Performance Notes

- **Fast Load Times**: Minimal CSS (no frameworks), fast JavaScript
- **Caching**: Static CSS file is cached by browsers
- **Responsive**: No heavy frameworks, pure CSS Grid/Flexbox
- **SEO Friendly**: Proper HTML structure with semantic tags

## Security Notes

- The working hours check is performed server-side (secure)
- Cannot be bypassed by client-side code manipulation
- HTTP 503 status code indicates temporary unavailability
- Contact form action is set to '#' (you'll need to add backend handling)

## Next Steps & Enhancements

You could extend this project by:

1. Adding a contact form submission handler
2. Integrating a database to store contact submissions
3. Adding more dynamic content sections
4. Implementing user authentication
5. Adding a blog or news section
6. Integrating email notifications
7. Adding an admin panel for managing content

## License

This project is provided as-is for learning and development purposes.

---

**Created:** December 25, 2025
**Framework:** Express.js
**Template Engine:** EJS
**Styling:** Pure CSS3
