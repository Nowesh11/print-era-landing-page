# SEO and Google Search Console

What the site already does, and the steps only the owner can do.

## Built into the site

- **Titles and descriptions** per language, with local keywords (Penang, Malaysia, Singapore, UV wall printing, murals, devotional art, wall panels, acrylic printing).
- **Two languages**: `/` (English) and `/ms` (Bahasa Melayu), each with its own `<html lang>`, canonical URL and `hreflang` links to the other.
- **Structured data** (JSON-LD, `src/components/structured-data.tsx`): LocalBusiness with phone, service area, Google rating (5.0 from 10 reviews), the reviews shown on the page, the services offered, links to Instagram, TikTok and the Google Business Profile; WebSite; WebPage; VideoObject for the showreel; FAQPage (in the FAQ section).
- **Sitemap** at `/sitemap.xml` with both languages, project images and the video. **robots.txt** allows everything and points to the sitemap.
- **Share image** (Open Graph / WhatsApp / Facebook preview) with a real project photo, per language.
- **App icons and manifest** (`/manifest.webmanifest`, Apple touch icon).
- Alt text on every image, one `h1` per page, fast static pages.

## 1. Set the site address on Vercel

Vercel → project → **Settings → Environment Variables** → add for **Production**:

| Name                                   | Value                                                         |
| -------------------------------------- | ------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                 | `https://your-domain.com` (no trailing slash)                 |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | the code from Search Console (step 2, HTML tag method), later |

Then **Deployments → … → Redeploy**. Without `NEXT_PUBLIC_SITE_URL` the site uses its `*.vercel.app` address, which works but a custom domain (e.g. `printera.my`) ranks and looks better. Add the domain under **Settings → Domains** first.

## 2. Add the site to Google Search Console

1. Go to <https://search.google.com/search-console> and sign in with the Google account that owns the Print Era Business Profile.
2. **Add property**:
   - **Domain** property (best, covers every URL): enter `your-domain.com`, copy the **TXT record** Google shows, add it at your domain's DNS provider, wait a few minutes, press **Verify**.
   - or **URL prefix** property (works with the `vercel.app` address too): enter the full URL, choose **HTML tag**, copy only the `content="…"` value, put it in `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` on Vercel, redeploy, then press **Verify**.
3. **Sitemaps** (left menu) → enter `sitemap.xml` → **Submit**. Status should turn to "Success".
4. **URL inspection** (top search bar) → paste the home page URL → **Request indexing**. Do the same for `/ms`.
5. Check back after 3–7 days: **Pages** (what is indexed), **Performance** (searches, clicks), **Enhancements** (video, FAQ, review data). Fix anything marked as an error.

Check the structured data any time at <https://search.google.com/test/rich-results> (paste the page URL).

## 3. Google Business Profile ("Wall Printing Malaysia – Print Era")

This matters most for "wall printing Penang" searches and the map pack.

1. Open <https://business.google.com> → your profile → **Edit profile**.
2. **Website**: change it from Instagram to the new site address.
3. **Business name**: Google prefers the real trading name; "Print Era" alone is safest against suspension. Keep it the same as on the website and Instagram.
4. **Categories**: primary "Digital printing service" is fine; add secondary ones that fit, e.g. "Mural painter", "Interior designer", "Sign shop".
5. **Service area**: Penang, plus the states you travel to; set **hours**, **phone** (+60 17-306 6563) and a description using the same words as the site.
6. Add **photos** of every finished wall (the same ones as the site) and the showreel video. Post updates now and then.
7. **Ask every client for a Google review** (Profile → **Ask for reviews** gives a short link to send on WhatsApp) and reply to each review. More reviews = higher in Maps.

## 4. Ongoing

- Keep the same name, phone and area everywhere (website, Google, Instagram, TikTok, Facebook).
- Link to the website from Instagram/TikTok bios.
- When reviews change, update `site.google` in `src/lib/site.ts` (rating and count) and add new review text to `src/content/testimonials.ts`.
