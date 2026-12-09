LOCALHUB V2 — UPDATED BUILD

VISUAL UPDATES
- New LocalHub creative-studio hero artwork used across the home, sign-in and callout backgrounds.
- Added a storefront/retail visual to the About hero.
- Refined glass effects, contrast, responsive spacing and reduced-motion handling.

FUNCTIONAL UPDATES
- Removed demo login buttons and seeded sample administrator/client accounts.
- On first load after this update, old sample accounts and the sample PRJ-1001 project are removed from this browser's LocalHub localStorage data.
 Other user accounts and projects are preserved.
- Added show/hide password, optional remembered email, and a direct WhatsApp sign-in support link.
- Added client project search, status filtering and CSV export.

IMPORTANT DEPLOYMENT NOTE
This project is still a static front-end prototype. User accounts, passwords, roles and projects are stored in browser localStorage/sessionStorage, 
and authentication is not secure for a public production service. The demo credentials have been removed,
 but this does not turn the current client-side login into production-grade authentication. Before accepting real customer accounts or private project data,
 connect a server-side backend with hashed passwords, secure sessions, role checks, database storage,
 validation and backups. Create the administrator account server-side; do not add a public admin registration option.

RUNNING
Open index.html for a local preview, or deploy the folder to a static web host for the front-end preview.
 The AI assistant still depends on the configured API endpoint in app.js.

ADMIN ACCESS (LOCAL PROTOTYPE ONLY)
- There is no preset administrator email/password in this build. Public registration always creates a client account.
- To make your own account an administrator for a local preview: create/sign in to your account, open the browser developer console on the same site origin, and run the one-time promotion snippet supplied with the project handover. Then open admin-dashboard.html.
- This is only a browser-local prototype workaround. Anyone with browser developer tools can change localStorage roles. Do not use it to protect real customer data; configure server-side administrator provisioning and role checks before production.

EDITING THE ABOUT PAGE
- Sign in as an administrator and open Admin Panel.
- Use the “About Us — Founder Profile” section to change the founder name and description, upload a portrait, and save.
- The profile is stored in this browser's localStorage, so it is specific to this browser/device until a real backend is connected.


OWNER ADMIN LOGIN
Username: adminml
Password: Admin123
After signing in, the site opens admin-dashboard.html.

FOUNDER PROFILE
The supplied graduation portrait is stored as msizi-lourence-zondo.webp
and is the default founder photo on about.html. The Admin Control Center
can replace the photo and edit the name/biography.

SECURITY WARNING
This LocalHub build uses browser-side JavaScript and localStorage/sessionStorage.
The requested owner username/password are visible in app.js to anyone who can
inspect the website files. This is suitable only for a private demo/test copy.
Before publishing publicly or using real client data, move authentication and
role checks to a server-side backend, hash passwords, and rotate this password.
