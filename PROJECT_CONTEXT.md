# Jigsimur Product Landing Page

## Project Goal

Build a professional, responsive, single-page landing page for
Jigsimur Health Drink.

The primary goal is to introduce the product, display pricing,
build customer confidence, answer questions, and make it easy for
customers to place orders through WhatsApp.

## Project Location

C:\Users\USER\OneDrive\Desktop\ProductLandingPage

## Current Files

- index.html
- style.css
- script.js
- images/JIGSIMURBOTTLE.jpg

## Website Structure

The landing page is a single-page website.

Current structure:

1. Header / Navigation
2. Hero
3. Benefits
4. What Makes Jigsimur Different
5. Pricing
6. How to Order
7. Testimonials
8. FAQ
9. Final CTA
10. Footer (not yet completed)

## Navigation

Home:
Scrolls to Hero.

About:
Scrolls to the existing product information /
"What Makes Jigsimur Different?" section.

Contact:
Scrolls to the contact/final CTA area.

ORDER NOW:
Scrolls to the Pricing section.

## Hero

Current Hero includes:

- Jigsimur product image
- Order Now
- WhatsApp Us

Hero Order Now:
Scrolls to Pricing.

Hero WhatsApp Us:
Opens WhatsApp with a general enquiry message.

## Benefits

Benefits section has already been created.

## Product Information

Section:
"What Makes Jigsimur Different?"

Current factual information:

- Original Jigsimur Formula
- 750ml Bottle
- Made in South Africa

Do not invent medical claims or product claims.

## Pricing

Current pricing:

1 Bottle:
₦18,000
Quantity: 1 bottle

Normal Pack:
₦117,000
Quantity: 7 bottles

Promo Pack:
₦135,000
Quantity: 9 bottles

Prices should remain centrally configurable in script.js.

## WhatsApp Ordering

There is one central WhatsApp business number configuration
in script.js.

Do NOT create additional WhatsApp number variables.

Pricing buttons:

1 Bottle:
"Hello, I would like to order 1 Bottle of Jigsimur at ₦18,000."

Normal Pack:
"Hello, I would like to order the Normal Pack of 7 bottles at ₦117,000."

Promo Pack:
"Hello, I would like to order the Promo Pack of 9 bottles at ₦135,000."

The customer must press Send in WhatsApp.

## Order Now Workflow

Order Now means:

Customer chooses a package.

Therefore:

Header Order Now → Pricing

Hero Order Now → Pricing

Final CTA Order Now → Pricing

The website should NOT assume that the customer wants
1 Bottle when clicking a general Order Now button.

## WhatsApp Us Workflow

WhatsApp Us is for general enquiries.

It should open WhatsApp with:

"Hello, I would like to know more about Jigsimur and the available options."

The customer then presses Send.

## How to Order

Three steps:

01 Choose Your Option
02 Place Your Order
03 Confirm Your Order

## Testimonials

A Testimonials section is being added.

It should support:

- Written testimonials
- Video testimonials

Only use genuine customer testimonials.

Do NOT invent customer names, reviews, experiences,
medical claims, or fake videos.

## FAQ

FAQ section already exists and uses an accordion.

Do not remove or break the FAQ functionality.

## Final CTA

Current CTA:

"Get Jigsimur Today"

Buttons:

Order Now
WhatsApp Us

Order Now → Pricing

WhatsApp Us → General WhatsApp enquiry

## Design

Maintain the existing visual design.

Use:

- Navy
- Orange
- Light/white backgrounds
- Clean professional cards
- Responsive desktop/mobile layout

Do not redesign completed sections unnecessarily.

## Important Development Rules

Before changing code:

1. Inspect the existing files.
2. Preserve existing functionality.
3. Do not duplicate JavaScript functionality.
4. Reuse existing pricing configuration.
5. Reuse existing WhatsApp configuration.
6. Do not invent medical claims.
7. Do not invent testimonials.
8. Do not change completed sections unless specifically requested.
9. Test changes before committing.

## Git Workflow

The project is connected to GitHub.

Repository:
path4gold-ui/ProductLandingPage

Before committing:

git status

After completing a section:

git add .
git commit -m "Description of change"
git push

Always verify:

git status

Expected result:

nothing to commit, working tree clean