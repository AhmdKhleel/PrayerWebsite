Prayer Tracker website

Structure:
- index.html            Home page
- privacy/index.html    Privacy Policy (AR / EN, switches with the site language)
- terms/index.html      Terms & Conditions (AR / EN, switches with the site language)
- 404.html              Not-found page (AR / EN, switches with the site language)
- styles.css            Shared styles for all pages
- script.js             Shared language switcher, menu, feedback form, animations
- assets/fonts/         Qomra font files (Light, Regular, Medium, Bold, Black)
- assets/images/        App screenshots used in the hero phone preview
- assets/icons/         Social media SVG logos
- supabase/reviews.sql  SQL setup for the Supabase reviews table and policies

Notes:
- Qomra is applied to both Arabic and English text across the whole site.
- The hero phone preview uses "review app ar.jpg" for Arabic and
  "review app en.jpg" for English, switched automatically with the language.
- The selected language is stored in localStorage ("pt-site-language") and
  shared between the home, privacy, terms and 404 pages.
- Reviews are stored in Supabase (project muoaftmxukqvpdonfpai) through the
  REST API. Run supabase/reviews.sql once in the Supabase SQL Editor to create
  the "reviews" table and its public read/insert policies. Only rows with
  is_published = true are displayed; set it to false in Supabase to hide a review.
- Upload the entire folder contents to your hosting root.
