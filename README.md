# Leadership & Team Essentials: website

This is the redesigned static website for **Leadership & Team Essentials Limited (LTE)**. It upgrades leadershipandteamessentials.co.ke.

It is plain HTML, CSS and JavaScript. There is no framework and no build step, so it can be hosted on any web server, cPanel host, GitHub Pages, Netlify and similar services.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home: hero, quick actions, who we train, services overview, about teaser, the CEO's book, latest articles |
| `about.html` | Story, vision and mission, the Enlighten · Enhance · Elevate approach, core values, leadership |
| `what-we.html` | All 9 services, with category filters, an "Enquire" link per service and the engagement process |
| `blog.html` | 14 leadership articles, with topic filters and search. The articles link to the WordPress blog |
| `contact.html` | Contact channels and a consultation form (email or WhatsApp) |
| `404.html` | Not-found page |

The file names match the current live site, so existing links and search rankings keep working.

## Structure

```
assets/
  css/styles.css     all styles (brand tokens at the top)
  js/main.js         menu, scroll reveal, filters, contact form
  img/               logo, book cover, blog thumbnails, social share image
favicon.png, apple-touch-icon.png, sitemap.xml, robots.txt
```

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

Upload every file and folder in this repository to the web root (`public_html`), replacing the old site.

## Things to review before going live

- **Contact form:** "Send by email" opens the visitor's email app with the message filled in. "Send via WhatsApp" opens a chat with +254 722 295 386. To receive submissions directly instead, point the form at a form service such as Formspree or Web3Forms, or at a PHP mail script.
- **Pay an invoice:** this link currently opens the contact form with "Invoice payment details" selected. Replace it with an M-Pesa or card payment link if you have one.
- **New copy:** some text is new for this redesign. That includes the audience descriptions, the value descriptions, the "how we work" steps and the book blurb. Please check that it matches how LTE works.
- **Removed:** the placeholder "Login" link and the lorem-ipsum testimonials. Add real client testimonials when you have them.
- **Blog images:** these come from the current site. The "Organisational Change" thumbnail shows another website's logo, so consider replacing it.
- **Contact details:** the site has no office address or opening hours. Add them to `contact.html` and the footer if you want them shown.
