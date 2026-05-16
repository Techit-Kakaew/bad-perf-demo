import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ShopBad — Premium Store',
  description: 'Demo e-commerce with intentionally terrible performance',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* ❌ BAD: Render-blocking script — no async/defer, pauses HTML parsing until lodash downloads + executes */}
        <script src="https://cdn.jsdelivr.net/npm/lodash@4.17.21/lodash.min.js"></script>

        {/* ❌ BAD: Second render-blocking script — moment.js is 67 KB min+gzip, blocks rendering entirely */}
        <script src="https://cdn.jsdelivr.net/npm/moment@2.30.1/moment.min.js"></script>

        {/* ❌ BAD: 5 Google Font families, all weights 100-900, display=block
              - display=block hides ALL text until fonts finish downloading (FOIT)
              - Loading every weight multiplies the download size (500 KB+ of font CSS)
              - render-blocking: browser must download & parse before first paint */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href={
            'https://fonts.googleapis.com/css2?' +
            'family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,500;1,600;1,700;1,800;1,900&' +
            'family=Roboto:ital,wght@0,100;0,300;0,400;0,500;0,700;0,900;1,100;1,300;1,400;1,500;1,700;1,900&' +
            'family=Open+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,300;1,400;1,500;1,600;1,700;1,800&' +
            'family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&' +
            'family=Nunito:ital,wght@0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&' +
            'display=block'
          }
          rel="stylesheet"
        />

        {/* ❌ BAD: @import inside <style> — worst possible way to load fonts:
              1. Browser must parse the <style> tag first
              2. THEN discover the @import
              3. THEN make a second HTTP request for Merriweather
              This adds an extra RTT and blocks rendering longer than a <link> would */}
        <style dangerouslySetInnerHTML={{
          __html: `
            @import url('https://fonts.googleapis.com/css2?family=Merriweather:ital,wght@0,300;0,400;0,700;0,900;1,300;1,400;1,700;1,900&display=block');
            body { font-family: 'Roboto', 'Open Sans', sans-serif; }
            h1, h2, h3 { font-family: 'Playfair Display', serif; }
          `
        }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
