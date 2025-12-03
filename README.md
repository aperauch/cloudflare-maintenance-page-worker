# Maintenance Page Worker

A simple Cloudflare Worker that displays a professional, accessible maintenance page and returns a 503 Service Unavailable HTTP status code.

![Maintenance Page Example](example.png)

## Features

- **503 Status Code** – Properly signals temporary unavailability to clients and crawlers
- **Responsive Design** – Adapts to mobile, tablet, and desktop screens
- **Accessible** – WCAG compliant with skip links, ARIA labels, focus indicators, high contrast and reduced motion support
- **SEO/Bot Friendly** – Includes robots meta tags, JSON-LD structured data, and Retry-After header
- **No Branding** – Clean, neutral design suitable for any organization

## Deploy

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/aperauch/cloudflare-maintenance-page-worker)

> Clicking the button above will clone this repository to your GitHub account and deploy it to your Cloudflare account.

## Local Development

```bash
npm install
npm run dev
```

## Manual Deployment

```bash
npx wrangler login
npm run deploy
```

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Disclaimer

This software is provided "as is" without warranty of any kind. See the [LICENSE](LICENSE) file for the full disclaimer.
