# BLENDS BY DEEPAK | Hair Colour Artist

Official static personal portfolio for Deepak Singh (Gurgaon). No build dependencies, paid APIs, trackers, backend or paid hosting required. The gold logo is the existing user-provided brand asset, optimized and embedded in the HTML for portability.

## Deploy to Cloudflare Pages (free tier)
1. Sign in to https://dash.cloudflare.com/ with the brand-owned account.
2. Workers & Pages → Create application → Pages → Import an existing Git repository.
3. Authorize only blendsbydeepak-boop/blendsbydeepak-website.
4. Project name: blendsbydeepak (if available); production branch: main.
5. Framework preset: None. Build command: exit 0. Build output directory: public. Leave root directory blank.
6. Save and deploy. Your assigned pages.dev hostname will appear in the deployment dashboard.
7. Open the live page on desktop and mobile and try the Instagram and email enquiry flows.
Official instructions: https://developers.cloudflare.com/pages/framework-guides/deploy-anything/

## After deployment
- Copy the actual live URL into Google Business Profile (once verified) and Instagram bio.
- Add a canonical link and og:url to public/index.html using the actual live URL. Add sitemap.xml with that URL and a Sitemap line to robots.txt. Submit the sitemap in Google Search Console after verifying the URL-prefix property with Google's supplied HTML meta tag. No hostname is assumed until deployment succeeds.
- Confirm public contact details and add them to public/config.js. Call and WhatsApp links remain hidden until valid numbers are configured. Add verified Google Maps/reviews URLs there, too. Only display information authorized for publication.
- Add approved original work to public/photos/ and list each image in config.js. Include a meaningful alt description and title; do not publish clients' images without consent.
- No fake reviews or stock client photos. The portfolio points to Deepak's existing Instagram until approved photographs are added.
- The booking form generates an email draft or copies a message for Instagram. It does not send anything by itself, store personal information, or confirm appointments. The recipient must send the message; Deepak confirms availability. The site does not record client data or run analytics.
- For future updates, edit HTML, style.css, app.js or config.js. Cloudflare Pages redeploys after commits.

## Local preview
From the repository root, run python3 -m http.server 8000 --directory public and open http://localhost:8000.
