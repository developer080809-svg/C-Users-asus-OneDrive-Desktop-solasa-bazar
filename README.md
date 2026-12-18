# Solasa Bazar

Dependency-free Telugu-first PWA prototype for monthly village grocery delivery.

## Run on Windows

Open PowerShell in this folder and run:

```powershell
powershell -ExecutionPolicy Bypass -File .\serve.ps1
```

Then open http://localhost:8080.

To use another port:

```powershell
powershell -ExecutionPolicy Bypass -File .\serve.ps1 -Port 9090
```

## Included

- Monthly staples catalog and category filters
- Bulk quantity controls
- Monthly family kits
- Repeat-last-order flow
- Persistent cart and order state
- Unified orders/bills/payment status
- Bottom navigation with Account in place of Call
- Account page with customer/admin details and customer order/bill history
- Store call and WhatsApp fallbacks remain available in shop and account
- PWA manifest and service worker
- Customer and admin login
- Variable quantity sliders: kg products advance in 50 g steps; litre products advance in 250 ml steps
- Telugu/English language toggle
- Admin grocery catalog create/edit/delete
- Product photo URL and emoji support
- Admin order status, payment method, and payment status controls
- Daily order history and summary counts

## Prototype login

- Customer: enter a 10-digit mobile number and password (instead of Google account login).
- Admin account name: `admin`; admin password: `M@he$h#050908`.

The static prototype stores data in browser `localStorage` and login state in `sessionStorage`. This is suitable for UI/demo use only. Production deployment requires server-side authentication, authorization, database storage, secure file/image uploads, and server/payment gateway integration.
