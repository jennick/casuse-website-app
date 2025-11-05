# casuse-website-app

Publieke frontend voor https://www.casuse.mx die uitsluitend via API praat met de bestaande casuse-hp `website`-module.

## Development

```bash
npm install
npm run dev
```

De app draait dan op http://localhost:20190.

Zorg dat de casuse-hp website-backend bereikbaar is op `VITE_API_BASE_URL` (bv. `http://localhost:20052`) en dat CORS correct is ingesteld.

## Build

```bash
npm run build
```

De statische bestanden komen in `dist/` en kunnen door eender welke static file host (bijv. Nginx) geserved worden.
