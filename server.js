/**
 * Express.js Web Application with Working Hours Access Control
 * This application serves three pages (Home, Services, Contact) that are only
 * accessible during working hours (Monday-Friday, 9 AM - 5 PM).
 */

const express = require("express");
const path = require("path");

// Initialize the Express app
const app = express();
const PORT = 3000;

/**
 * MIDDLEWARE SETUP
 */

// Set EJS as the template engine
app.set("view engine", "ejs");
// Set the views directory to look for template files
app.set("views", path.join(__dirname, "views"));

// Serve static files from the public folder
app.use(express.static(path.join(__dirname, "public")));

// Parse URL-encoded bodies (for form submissions if needed later)
app.use(express.urlencoded({ extended: true }));

/**
 * CUSTOM MIDDLEWARE: Working Hours Access Control
 *
 * This middleware checks if the current time is within working hours:
 * - Monday to Friday: 09:00 - 17:00
 *
 * If outside working hours, it renders a "closed" page.
 * Otherwise, it allows the request to proceed to the next middleware/route.
 */
app.use((req, res, next) => {
  // Get the current date and time
  const now = new Date();

  // Get the day of the week (0 = Sunday, 1 = Monday, ..., 6 = Saturday)
  const dayOfWeek = now.getDay();

  // Get the current hour (0-23)
  const hour = now.getHours();

  /**
   * Check working hours conditions:
   * - dayOfWeek must be between 1-5 (Monday to Friday)
   * - hour must be between 9 and 11 (9:00 AM to 11:59 AM)
   *   Note: hour < 12 means before 12:00 PM (noon)
   */
  const isWorkingHours =
    dayOfWeek >= 1 && dayOfWeek <= 5 && hour >= 9 && hour < 12;

  // Store the result in res.locals so we can access it in routes if needed
  res.locals.isWorkingHours = isWorkingHours;
  res.locals.currentTime = now.toLocaleTimeString();
  res.locals.currentDay = now.toLocaleDateString("en-US", { weekday: "long" });

  // If not during working hours, render the closed page
  if (!isWorkingHours) {
    return res.status(503).render("closed");
  }

  // Otherwise, proceed to the next middleware/route handler
  next();
});

/**
 * ROUTES
 */

// Home page route
app.get("/", (req, res) => {
  // Render the home.ejs template
  res.render("home", { title: "Home" });
});

// Our Services page route
app.get("/services", (req, res) => {
  // Render the services.ejs template
  res.render("services", { title: "Our Services" });
});

// Contact Us page route
app.get("/contact", (req, res) => {
  // Render the contact.ejs template
  res.render("contact", { title: "Contact Us" });
});

/**
 * 404 ERROR HANDLING
 * This handles any route that doesn't match the above routes
 */
app.use((req, res) => {
  res.status(404).render("404", { title: "Page Not Found" });
});

/**
 * START THE SERVER
 * Listen on the specified PORT (default: 3000)
 */
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║   Express Working Hours App Started    ║
╚════════════════════════════════════════╝
Server is running on http://localhost:${PORT}
Working Hours: Monday - Friday, 9:00 AM - 12:00 PM

Press Ctrl+C to stop the server.
  `);
});
