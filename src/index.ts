export default {
  async fetch(request: Request): Promise<Response> {
    // Log request details
    const { method, url } = request;
    const { pathname } = new URL(url);
    const timestamp = new Date().toISOString();
    const clientIP = request.headers.get('CF-Connecting-IP') || 'unknown';
    const userAgent = request.headers.get('User-Agent') || 'unknown';
    
    console.log(JSON.stringify({
      timestamp,
      method,
      pathname,
      clientIP,
      userAgent,
      status: 503,
    }));

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow, noarchive">
  <meta name="googlebot" content="unavailable_after: 1h">
  <meta name="description" content="This site is temporarily unavailable due to scheduled maintenance. Please check back in approximately 1 hour.">
  <title>Temporary Maintenance - Service Unavailable</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Segoe UI', Roboto, -apple-system, BlinkMacSystemFont, Oxygen, Ubuntu, Cantarell, sans-serif;
      background-color: #f7f9fc;
      color: #1a1a1a;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;
    }

    .container {
      background-color: #fff;
      border-radius: 4px;
      border-top: 4px solid #1a4480;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
      padding: 2.5rem 2rem;
      max-width: 640px;
      width: 100%;
      text-align: center;
    }

    .icon {
      width: 64px;
      height: 64px;
      margin: 0 auto 1.5rem;
      color: #1a4480;
    }

    .icon svg {
      width: 100%;
      height: 100%;
    }

    h1 {
      font-size: 1.75rem;
      font-weight: 600;
      margin-bottom: 1rem;
      color: #1a1a1a;
    }

    p {
      font-size: 1rem;
      line-height: 1.6;
      color: #1a1a1a;
      margin-bottom: 1rem;
    }

    /* Skip link for keyboard navigation */
    .skip-link {
      position: absolute;
      top: -40px;
      left: 0;
      background: #1a1a1a;
      color: #fff;
      padding: 8px 16px;
      z-index: 100;
      text-decoration: none;
    }

    .skip-link:focus {
      top: 0;
    }

    /* High contrast mode support */
    @media (prefers-contrast: high) {
      body {
        background-color: #fff;
      }
      .container {
        border: 2px solid #000;
      }
    }

    /* Reduced motion support */
    @media (prefers-reduced-motion: reduce) {
      * {
        animation: none !important;
        transition: none !important;
      }
    }

    /* Focus indicators */
    :focus {
      outline: 3px solid #2c5aa0;
      outline-offset: 2px;
    }

    :focus:not(:focus-visible) {
      outline: none;
    }

    :focus-visible {
      outline: 3px solid #2c5aa0;
      outline-offset: 2px;
    }

    .notice {
      background-color: #f0f4f8;
      border-left: 4px solid #2c5aa0;
      padding: 1rem;
      margin-top: 1.5rem;
      text-align: left;
      border-radius: 0 4px 4px 0;
    }

    .notice p {
      margin-bottom: 0;
      font-size: 0.9rem;
    }

    @media (max-width: 480px) {
      .container {
        padding: 1.5rem;
      }

      h1 {
        font-size: 1.5rem;
      }

      .icon {
        width: 48px;
        height: 48px;
      }
    }

    @media (min-width: 768px) {
      .container {
        padding: 3rem;
      }

      h1 {
        font-size: 2rem;
      }
    }
  </style>
</head>
<body>
  <a href="#main-content" class="skip-link">Skip to main content</a>
  <main id="main-content" class="container" role="main" aria-labelledby="page-title">
    <div class="icon" role="img" aria-label="System maintenance notice">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
      </svg>
    </div>
    <h1 id="page-title" tabindex="-1">System Temporarily Unavailable</h1>
    <p>This system is currently offline for scheduled maintenance. We apologize for any inconvenience this may cause.</p>
    <p>Service is expected to resume shortly. Please check back in approximately <time datetime="PT1H">1 hour</time>.</p>
  </main>
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Temporary Maintenance",
    "description": "This site is temporarily unavailable due to scheduled maintenance.",
    "mainEntityOfPage": {
      "@type": "WebPage"
    },
    "potentialAction": {
      "@type": "ViewAction",
      "name": "Check back later",
      "expectsAcceptanceOf": {
        "@type": "Offer",
        "availabilityStarts": "PT1H"
      }
    }
  }
  </script>
</body>
</html>`;

    return new Response(html, {
      status: 503,
      headers: {
        'Content-Type': 'text/html;charset=UTF-8',
        'Retry-After': '3600',
        'Cache-Control': 'no-store',
      },
    });
  },
};
