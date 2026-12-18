# Organic growth

Wilson Collective Group’s public site is a Vite and React application. Search engines receive prerendered HTML shells, canonical URLs on `https://wilsoncollectivegroup.com`, a sitemap index, and `robots.txt` that disallows `/os/`, `/portal`, and `/hq`. Private operating-system routes are not in the sitemap.

This file records what was published, what was deliberately not published, and what still needs the owner.

## What shipped

Commercial pages, each with its own title, description, H1, and copy:

- `/services` and eight service pages: websites, e-commerce, software, marketing, branding, clothing brands, the venture studio, and artist development
- `/locations/raleigh`, `/locations/research-triangle`, `/locations/north-carolina`, `/locations/united-states`
- `/pricing`, `/faq`, `/work`, `/start-a-project`

Overlapping intents share one page. Website development, redesign, and maintenance are sections of web design. Automation, dashboards, apps, and practical AI are sections of software, with HQ OS and Willa named as internal work. Social, SEO, content, and advertising limits are sections of marketing. Separate city pages for Cary, Durham, and the rest were not created. Those places are named once, as a service area, on the Raleigh page.

Sports management, athlete representation, music management contracts, a general photography studio, and industry doorway pages (restaurants, salons, real estate) were not published. The public record does not support them. WCG Sports remains a league and culture project. Offstage Office remains a service in development, not a talent agency.

Pricing has no invented packages. The Offstage $300 figure stays labeled as a development target, not a checkout.

`public/llms.txt` is a plain-language summary for retrieval tools. It is not a ranking system.

## Search intent

| Page | Intent | Primary idea |
| --- | --- | --- |
| `/services/web-design` | Commercial | Affordable web design, Raleigh |
| `/services/ecommerce-development` | Commercial | E-commerce development |
| `/services/software-development` | Commercial | Custom software, Raleigh |
| `/services/digital-marketing` | Commercial | Marketing for independent businesses |
| `/services/branding` | Commercial | Branding beyond a logo |
| `/services/clothing-brand-development` | Commercial | Help starting a clothing brand |
| `/services/venture-studio` | Commercial / navigational | Venture studio, Raleigh |
| `/services/artist-development` | Commercial | Independent artist services |
| `/pricing` | Transactional | How a quote works |
| `/locations/raleigh` | Local | Raleigh service area |
| Venture pages | Navigational | The venture’s own name |

Keyword lists in the growth brief are hypotheses. No search-volume tool was connected, and no ranking is claimed.

## Journal

Existing articles keep their own titles and descriptions. The validator now flags duplicate descriptions. New essays were not added in this pass. Sixty shallow posts would compete with the venture journal and would not be supportable.

### Briefs, not published

Website: website cost in Raleigh; choosing a web designer; custom site versus a builder; what a small-business site needs; how long a site takes; why a site gets no inquiries; when to redesign; maintenance costs; building a store; quality on a controlled budget.

Marketing: marketing a small business in Raleigh; marketing cost; local SEO in North Carolina; Google visibility; organic versus paid; a content strategy; early marketing mistakes; measuring performance; a social strategy; choosing an agency.

Branding: building a brand; branding cost; logo versus brand; identity for a small business; naming; what a brand guide includes; being remembered; when to rebrand; positioning; a controlled-budget identity.

Business: turning an idea into a company; starting in Raleigh; what a venture studio is; studio versus incubator; validating an idea; what a startup needs; a first website; several businesses under one company; a sustainable model; first-time development.

Fashion: starting a clothing brand; the cost; a tech pack; evaluating manufacturers; a first streetwear collection; pricing garments; packaging; launching.

Music: an independent career; an artist website; an electronic press kit; planning a release; management versus development; marketing music; a musician’s brand; organizing the business.

Technology and sports: AI and automation for a small business; turning an app idea into a product; an athlete’s personal brand; a sports organization’s site.

Publish one when the studio can say something the venture journal does not already say, and when legal or tax topics are checked against a current official source.

## Google Business Profile

Do not create a listing from this repository. The site has a city, a region, a public email, and an Instagram profile. It does not have a public street address or proof of a staffed storefront. A service-area listing may be eligible under Google’s current rules if the owner serves customers at their locations and can complete verification. A virtual mailbox must not be entered as an office. The business name should stay Wilson Collective Group, without keyword stuffing. Categories should match real offers, likely website designer, and should not include athlete management or legal services. Reviews should be requested only after a finished client project, with no incentive for a positive review. No listing is claimed as live.

## Analytics

Google Analytics loads only when `VITE_GA_MEASUREMENT_ID` is set. Search Console verification loads only when `VITE_GOOGLE_SITE_VERIFICATION` is set. Neither ID is invented here. The project form records a `project_inquiry_submitted` event with the service name only, and only when Analytics is actually configured. Form text is not sent to Analytics.

## Owner still has to provide

- Confirmation that client services beyond documented partnerships should be sold at the scope these pages describe
- Any approved public prices, if a package menu is wanted later
- Permission to show client names and outcomes
- Search Console and Analytics access
- A decision on Google Business Profile eligibility, including whether customers are served at their locations
- A public phone number, if one should appear
- Real client questions to replace any FAQ that has not yet been asked
