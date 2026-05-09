# WA Spare Parts

WA Spare Parts is an automotive spare parts storefront and admin dashboard for retail, wholesale, and sourcing support in Kuala Lumpur, Malaysia.

Business details configured in the app:

- Business name: WA Spare Parts
- Slogan: Your Trusted Auto Parts Partner
- Location: Kuala Lumpur, Malaysia
- Shipping: available across Malaysia
- WhatsApp: 0601111314923
- Admin email: nasrullah0201@icloud.com
- TikTok: https://www.tiktok.com/@waautoparts?_r=1&_t=ZS-96CjC7Df07w
- Google Maps: https://maps.app.goo.gl/Syj3wLb2EH6gGN9A8

## Local Setup

Install frontend dependencies from the project root:

```bash
npm install
```

Install backend dependencies:

```bash
cd backend
composer install
php artisan key:generate
php artisan migrate --force
php artisan db:seed --force
php artisan storage:link
```

The backend `.env` is configured for local SQLite by default:

```bash
DB_CONNECTION=sqlite
DB_DATABASE=database/database.sqlite
```

For deployment, change `DB_CONNECTION` and the `DB_*` values in `backend/.env` to the hosting database credentials.

## Running Locally

Frontend:

```bash
npm run dev -- --hostname 0.0.0.0
```

Backend:

```bash
cd backend
php artisan serve --host=0.0.0.0 --port=8000
```

Default frontend API setting for mobile local-network testing in `.env.local`:

```bash
NEXT_PUBLIC_API_URL=http://192.168.0.106:8000/api
```

Open the site on the laptop at:

```bash
http://localhost:3000
```

## Mobile Testing

- Run the frontend with `npm run dev -- --hostname 0.0.0.0`.
- Run the backend with `php artisan serve --host=0.0.0.0 --port=8000`.
- Open the frontend using the laptop network IP, for example `http://192.168.0.106:3000`.
- Make sure the laptop and phone are on the same WiFi.
- Allow Windows Firewall if prompted.
- For phone form submissions, set `.env.local` to the laptop IP and restart Next.js:

```bash
NEXT_PUBLIC_API_URL=http://192.168.0.106:8000/api
```

For desktop-only testing, remove `NEXT_PUBLIC_API_URL` or set it to `http://127.0.0.1:8000/api`; the frontend keeps that localhost fallback when no local-network API URL is configured.

## Admin Login

Seeded development admin:

```bash
email: nasrullah0201@icloud.com
password: ChangeMeDevOnly!2026
```

This is a temporary development password only.

Before production, change it in `backend/.env`:

```bash
ADMIN_SEED_EMAIL=nasrullah0201@icloud.com
ADMIN_SEED_PASSWORD=replace-with-a-secure-production-password
```

The fallback values are also in `backend/database/seeders/DatabaseSeeder.php`. Update the password before production deployment, then run:

```bash
php artisan db:seed --force
```

## Verification

Run these before deployment:

```bash
npm run build
```

```bash
cd backend
php artisan migrate --force
php artisan db:seed --force
php artisan test
```

The backend feature tests cover:

- Admin login
- Product create, update, delete
- Product image upload
- Contact form submission
- Wholesale form submission
- Seeded business site settings

## API Notes

Public API:

```bash
GET /api/products
GET /api/products/{slug}
GET /api/categories
GET /api/brands
GET /api/site-settings
POST /api/contact-messages
POST /api/wholesale-requests
```

Admin API:

```bash
POST /api/admin/login
GET /api/admin/products
POST /api/admin/products
GET /api/admin/products/{id}
PUT /api/admin/products/{id}
DELETE /api/admin/products/{id}
POST /api/admin/products/{id}/images
PUT /api/admin/site-settings
```

Product image uploads are stored in:

```bash
backend/storage/app/public/products
```

The `php artisan storage:link` command exposes uploaded images through `backend/public/storage`.

## Logo

The temporary logo file is:

```bash
public/images/wa-spare-parts-logo.jpeg
```

Replace that file when the final WA Spare Parts logo is ready.
