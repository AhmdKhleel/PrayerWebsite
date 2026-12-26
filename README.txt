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

Notes:
- Qomra is applied to both Arabic and English text across the whole site.
- The hero phone preview uses "review app ar.jpg" for Arabic and
  "review app en.jpg" for English, switched automatically with the language.
- The selected language is stored in localStorage ("pt-site-language") and
  shared between the home, privacy, terms and 404 pages.
- Upload the entire folder contents to your hosting root.
