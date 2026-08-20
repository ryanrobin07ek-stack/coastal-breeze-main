# Mombasa Coastal Dreams

DON LONUR — IMMERSIVE BEACHFRONT BNB EXPERIENCE

Build a highly interactive, premium but welcoming BNB website for:

DON LONUR

Location:
Bamburi, Mombasa, Kenya — near the beach

The website should feel like arriving at a beautiful coastal stay rather than browsing a normal hotel website.

Take inspiration from the interaction quality and visual storytelling of:

https://www.era-residence.com/

But DO NOT copy ERA Residence's branding, exact layout, typography, text, animations, or assets.

Create an original identity for Don Lonur.

The goal is:

COASTAL AFRICA + WARM HOSPITALITY + PLAYFUL INTERACTION + PREMIUM DIGITAL EXPERIENCE

This should be the most interactive website we have built so far.

TECHNICAL REQUIREMENTS

Use:

React

TypeScript

Vite

React Router

Tailwind CSS

GSAP

GSAP ScrollTrigger

Framer Motion only where useful

SVG animations

CSS clip-path/masks

responsive design

This will eventually become a full-stack booking application, so structure the frontend properly.

Do NOT make everything one page.

Create real routes.

ABSOLUTELY NO AUTO-SCROLL

This is NON-NEGOTIABLE.

Do NOT:

automatically scroll the page

scroll to sections when navigation is clicked

hijack the browser scroll

use scrollIntoView() for navigation

automatically advance the user through the website

The user controls scrolling.

Scroll-driven animations ARE allowed.

Pinned sections ARE allowed.

Horizontal galleries controlled by the user ARE allowed.

But the website must never take control of the user's scroll.

Navigation must use actual routes.

FIRST VISIT — THE ARRIVAL EXPERIENCE

The first visit should feel magical.

Do NOT immediately throw the visitor into a conventional navbar and hero section.

Start with a darkened coastal scene / entrance.

Create an animated pair of elegant doors.

The doors should slowly open.

Behind them is a glimpse of:

warm coastal architecture

tropical greenery

sunlight

ocean / beach atmosphere

As the doors open:

the Don Lonur experience is revealed.

The transition should feel like:

ARRIVING AT DON LONUR

Not like a loading screen.

Keep it relatively short.

Do not make the user wait several seconds before accessing the site.

Include a subtle "Skip" option.

After the doors open, reveal the actual homepage.

HERO

The hero should immediately communicate:

DON LONUR

BAMBURI · MOMBASA

A COASTAL STAY WORTH ARRIVING FOR

Use a beautiful full-screen coastal photograph or video.

Use real free imagery from:

Unsplash

Pexels

Wikimedia Commons

Prioritize existing provided assets if they exist.

Do NOT use watermarked images.

If a suitable image genuinely cannot be sourced, generate one.

HERO INTERACTION

The hero should have subtle movement.

As the user moves the cursor:

background imagery shifts slightly.

Palm leaves respond subtly.

Foreground elements move at a different depth.

This should be tasteful.

Do NOT turn it into aggressive parallax.

The visitor should feel like the scene has depth.

THE BOOKING AREA MUST BE PROMINENT

This is extremely important.

The user must immediately understand that Don Lonur is a place they can book.

After the opening experience, provide a beautiful booking/reservation interface.

It should contain:

CHECK-IN

CHECK-OUT

GUESTS

ROOM

CHECK AVAILABILITY

Make this visually prominent.

Do NOT hide booking behind a tiny navbar button.

The homepage must clearly contain:

BOOK A ROOM

and

RESERVE A ROOM

These can lead into the booking experience.

BOOKING ROUTE

Create:

/book

The booking page should allow the visitor to:

Select check-in date

Select check-out date

Select number of guests

View available rooms

Compare room options

Select a room

See price

See capacity

See room features

Continue to reservation

For the frontend prototype, availability can use mock data.

Clearly structure the code so a real backend can replace the mock availability later.

ROOM LISTING EXPERIENCE

Create:

/rooms

This is where visitors can browse rooms.

DO NOT make it a boring e-commerce grid.

Create large editorial room presentations.

Each room should have:

large photography

room name

price per night

capacity

bed configuration

room size

bathroom information

balcony / terrace if applicable

AC

Wi-Fi

TV

breakfast availability

beach proximity

amenities

availability status

Each room should have:

VIEW ROOM

and

BOOK THIS ROOM

INDIVIDUAL ROOM PAGE

Create:

/rooms/:slug

The room page should feel immersive.

Opening:

large room photograph.

Then:

ROOM NAME

Then:

PRICE

Then:

CAPACITY

Then:

ROOM DETAILS

Then:

AMENITIES

Then:

additional photography.

Then:

availability.

Then:

BOOK THIS ROOM.

Use image transitions between sections.

Do not simply stack ten cards.

ROOM IMAGE CHOREOGRAPHY

This is important.

Take inspiration from ERA's visual storytelling approach.

Images should sometimes:

expand

crop

slide underneath another image

overlap

reveal another image

move horizontally

transition through masks

Use GSAP.

Example:

A bedroom image begins at 45% width.

As the user scrolls:

it expands toward full width.

A balcony image enters from the side.

The bedroom image clips away.

The balcony becomes dominant.

Then the page settles.

Do NOT make every image move.

Motion needs contrast.

THE FLOATING DON LONUR OBJECT

Create a distinctive persistent visual element.

A transparent circular object / seal / medallion should remain around the upper-left portion of the experience.

It should contain something like:

DON LONUR
MOMBASA
EST. / COASTAL STAY

The object should continuously rotate.

VERY IMPORTANT:

Its rotation speed should respond to scrolling velocity.

Slow scrolling:

slow rotation.

Fast scrolling:

faster rotation.

When scrolling stops:

it gradually slows.

It should feel physically connected to the user's movement.

Do not make it huge.

Do not let it obstruct content.

On mobile, reposition it appropriately.

This becomes one of Don Lonur's signature interactions.

COASTAL BOTANICALS

Create botanical decorations around selected sections.

Use:

palm leaves

bougainvillea

tropical flowers

coastal foliage

The flowers must appear ALIVE.

Do NOT simply rotate an entire PNG.

Where possible, use layered SVG / transparent artwork.

Animate:

stems
leaves
flower heads

independently.

The stems should sway gently from their base.

Leaves should have smaller secondary movement.

Flower heads should have tiny delayed movement.

Use different:

animation durations
phases
rotation ranges

so nothing moves synchronously.

The effect should resemble a gentle coastal breeze.

VERY SUBTLE.

Not a cartoon.

The flowers should move continuously even when the user is not interacting.

COASTAL WIND INTERACTION

When the user moves quickly across the page:

the botanical elements can respond with a slightly stronger breeze.

When scrolling slows:

the breeze settles.

Keep the effect subtle.

This should feel organic rather than like a game.

BEACH / COAST SECTION

Create a large visual section introducing Bamburi and the coast.

Use free imagery of:

Bamburi / Mombasa-style coastline

Indian Ocean

palm trees

beaches

coastal architecture

boats

ocean sunsets

Do not falsely label a generic stock image as a specific Bamburi landmark.

If the image is generic coastal imagery, describe it honestly.

Create a visual statement such as:

THE COAST IS PART OF THE STAY.

Then supporting information about the location.

MOMBASA EXPERIENCE

Create an interactive section showing things guests can experience around the coast.

Examples:

BEACH
OCEAN
OLD TOWN
LOCAL CUISINE
COASTAL CULTURE
SUNSETS
MARINE EXPERIENCES
SHOPPING

Use large imagery.

When the user selects an experience:

the corresponding image expands.

The text changes.

Use horizontal image movement.

Do NOT automatically advance between experiences.

The user controls the interaction.

FOOD SECTION

Create a beautiful coastal food section.

Use imagery of:

seafood

tropical fruit

Swahili-inspired dishes

coconut-based dishes

grilled food

breakfast

fresh juices

coffee

Use Pexels / Unsplash / other legitimate free imagery where possible.

Do NOT claim Don Lonur serves a particular dish unless it is placeholder content clearly marked for replacement.

The section can be presented as:

TASTE THE COAST

Use a horizontal draggable food gallery.

Food images can move left/right with momentum.

DISCOUNTS / OFFERS

Create a dedicated offers area.

Route:

/offers

But also feature it on the homepage.

The offers section should move horizontally.

Examples of placeholder offers:

WEEKDAY ESCAPE

LONG STAY

EARLY BOOKING

COUPLES GETAWAY

FAMILY STAY

The discount system should be structured so real date-based pricing can eventually be connected.

For the frontend prototype:

show mock dates and prices.

Clearly label demo data where appropriate.

Do not invent real discounts that the business has not provided.

DATE-BASED OFFER INTERACTION

Create a small interactive date selector.

The visitor can choose dates.

The interface can visually show:

NORMAL RATE

OFFER RATE

SAVING

using mock data.

Do not claim that these are actual Don Lonur prices.

The eventual backend will provide real pricing.

WHY DON LONUR

Create an editorial section explaining the stay.

Possible themes:

BEACH ACCESS

COASTAL ATMOSPHERE

COMFORT

WARM HOSPITALITY

MOMBASA EXPERIENCE

RELAXED STAYS

Use large numbers or visual statements sparingly.

Do NOT invent fake statistics.

No:

"10,000 happy guests"

"98% satisfaction"

"20 years of hospitality"

unless real data is provided.

GALLERY

Create:

/gallery

Make this highly interactive.

Do not create a conventional masonry grid only.

Create a draggable / scrollable visual gallery.

Images can move horizontally.

Some images can be larger.

Some can overlap.

Clicking an image opens a full-screen viewer.

Support:

keyboard
touch
drag

Do not automatically cycle the gallery.

LOCATION

Create:

/location

Show:

Bamburi
Mombasa
Kenya

Provide:

map area

beach proximity

nearby attractions

transport information

airport information

Use accurate information where available.

Do not invent exact walking times unless verified.

ABOUT

Create:

/about

Tell the story of Don Lonur.

Use placeholders where the actual business story has not been supplied.

Do not fabricate founders, history, awards, certifications, or claims.

Make it visually rich.

CONTACT

Create:

/contact

Include:

phone
email
location
social links

Use placeholders if actual details aren't available.

Create a beautiful contact form.

NAVIGATION

Keep navigation minimal.

Logo:

DON LONUR

Links:

STAY
EXPERIENCE
OFFERS
GALLERY
LOCATION

BOOK A ROOM

The navigation can transform when opened.

Use a full-screen menu with:

large typography
coastal imagery
botanical movement

Do not use a generic dropdown.

PAGE TRANSITIONS

Use elegant page transitions.

When navigating:

/rooms

or

/offers

or

/gallery

the current page can briefly transition through:

image
mask
color
or typography

before the new page appears.

Do NOT auto-scroll.

Each route should load normally at the top.

COLOR SYSTEM

The website must be BRIGHT and COASTAL.

Do NOT use the dark luxury aesthetic.

Use a sophisticated mixture of:

warm white
sand
ocean blue
turquoise
coral
sunset orange
palm green
deep coastal blue

But maintain restraint.

The colors should feel like:

MOMBASA SUNLIGHT
+
INDIAN OCEAN
+
TROPICAL GARDENS
+
COASTAL ARCHITECTURE

Not a children's beach website.

TYPOGRAPHY

Do NOT use a generic AI luxury serif for everything.

Use a distinctive editorial display font paired with a clean modern sans-serif.

Large headings should feel:

warm
architectural
editorial
confident

Body text should remain highly readable.

INTERACTION PHILOSOPHY

The website should feel alive.

But do NOT animate everything.

Use this rhythm:

STILLNESS

↓

subtle flower movement

↓

large image transition

↓

STILLNESS

↓

horizontal drag interaction

↓

STILLNESS

↓

dramatic room image reveal

↓

STILLNESS

↓

coastal botanical movement

This contrast is essential.

MOBILE EXPERIENCE

Mobile must feel intentional.

Support:

touch
swipe
drag
tap

The floating rotating Don Lonur object should adapt to mobile.

Botanical decorations should not obstruct content.

The booking interface must remain extremely easy to use.

No hover-dependent functionality.

ACCESSIBILITY

Support:

semantic HTML
keyboard navigation
focus states
alt text
reduced motion

If the user prefers reduced motion:

remove decorative animations while keeping all functionality.

PERFORMANCE

Do not destroy performance with unnecessary animation.

Use:

GPU-friendly transforms
lazy-loaded images
responsive image sizes
optimized video
GSAP cleanup
efficient event listeners
code splitting

Do not use huge WebGL effects unless absolutely necessary.

IMAGE SOURCING

Priority:

Existing supplied assets

Unsplash

Pexels

Wikimedia Commons / other legitimate free sources

Generated imagery only if an appropriate free image genuinely cannot be found

Use actual coastal imagery.

Search for visual subjects such as:

Mombasa coast
Kenyan coast
Indian Ocean
Bamburi beach
East African coastal architecture
Swahili architecture
tropical beach
palm trees
coastal flowers
seafood
tropical breakfast
sunset over Indian Ocean

Do not use watermarked images.

Do not pretend generic stock imagery is specifically Don Lonur.

BOOKING CTA — KEEP IT VISIBLE

Throughout the website, the user should always be able to reach:

BOOK A ROOM

This should be available through the navigation and strategically placed CTAs.

But do not cover the screen with booking popups.

The booking experience should feel natural.

MOST IMPORTANT REQUIREMENTS

DO NOT:

auto-scroll

create one giant homepage containing every page

use generic card grids everywhere

make everything black and gold

use generic luxury typography

animate everything

invent business claims

invent awards

invent prices as real Don Lonur prices

fabricate room availability

copy ERA Residence

copy ERA's exact animations

use watermarked imagery

DO:

create real pages

create a real room browsing structure

make booking immediately understandable

create room detail pages

create offers

create a gallery

create location and experience pages

create coastal botanical wind animation

create the persistent rotating Don Lonur object

make rotation respond to scroll velocity

create the opening-door arrival experience

use cinematic image choreography

use bright coastal colors

make the website feel alive

make the website welcoming to first-time visitors

prioritize image movement over generic UI animation

FINAL QUALITY TEST

Before considering the website complete, ask:

Does this feel like a normal BNB template?

If YES → redesign it.

Does it feel like a hotel booking dashboard?

If YES → redesign it.

Does it feel like an AI-generated luxury website?

If YES → redesign it.

Does every section have cards?

If YES → redesign it.

Does everything move at once?

If YES → slow it down.

Does the first visit feel like arriving somewhere?

If NO → redesign the opening.

Can a visitor immediately understand how to book?

If NO → fix the booking CTA.

Does the website feel unmistakably coastal?

If NO → fix the visual language.

Does the website feel alive even when the visitor stops moving?

If NO → improve the botanical/environmental motion.

The final feeling should be:

"I haven't even booked yet and I already feel like I'm arriving in Mombasa."

Build the experience around that feeling.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/7fcd5658-f900-430c-834c-ab3bef453a1c).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
