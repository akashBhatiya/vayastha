# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, about equally weighted (confirmed by the owner):

- People new to Shatdhaut Ghrit, who have never heard of hundred-times-washed ghee and need to understand what it is before they will order.
- People who already trust Ayurvedic skincare and know the preparation, who need to believe Vayastha makes it properly by hand and then order quickly.

Buyers are in India and complete the order in WhatsApp. Inferred, not confirmed: most visits are on a phone.

## Product Purpose

Vayastha sells one product, Shatdhaut Ghrit: Gir cow ghee washed by hand with water one hundred times until it becomes a soft, cool, cream-like skincare preparation, sold in a 10 gm jar. The site exists to explain the preparation and take orders. Success is a visitor sending the prefilled WhatsApp order.

## Positioning

The preparation itself is the claim: Gir cow ghee, washed one hundred times with water, by hand, in small batches. Three ingredients, all declared.

## Operating Context

- Ordering has no backend. The order form builds a prefilled WhatsApp message to the brand number; the visitor sends it from WhatsApp.
- Visitors can also call, message, or email directly.
- The brand is based in Motavarachha, Surat.

## Capabilities and Constraints

- Single product, single size: 10 gm jar. Price ₹200, MRP ₹300.
- Ingredients: ghee of Gir cow, pure hygiene water, 0.5% smell agent.
- Method: 100 times wash of cow's ghee with water (handmade).
- Shelf life: 6 months from manufacturing date. Storage: store in a cool place.
- Order quantity in the form is 1 to 10 jars; phone numbers are validated as 10-digit Indian mobile numbers.
- Contact: phone and WhatsApp 9099447624, vayastha.ayurveda@gmail.com, site URL https://vayastha.in.
- Stack: Next.js (App Router), React, Tailwind CSS, framer-motion, lenis.
- Undecided: delivery areas, delivery charges, payment method, and returns are not stated anywhere and must not be invented.

## Brand Commitments

- Name: VAYASTHA. Product name: Shatdhaut Ghrit.
- The physical product is real and fixed: a frosted glass jar with a copper-toned metal lid, labelled "VAYASTHA / Shatdhaut ghrit / 10g" under a line-drawn lotus.
- The owner confirmed that nothing else about the identity is fixed: logo treatment and colours are open.

## Evidence on Hand

- `public/jar/000.webp` to `095.webp`: 96 cut-out frames of the real jar, from closed to lid lifted with the whipped ghee visible.
- `public/churn.mp4`: footage of the ghee being washed by hand in a bowl.
- `public/logo.png`, `public/logo-light.png`, `public/logo.jpg`: the existing lotus mark and wordmark.
- Product facts and FAQ answers in `src/lib/content.ts`.
- Absent, never to be fabricated: testimonials, reviews, customer counts, certifications, clinical or medical claims, skin-benefit claims beyond the existing copy, press.

## Product Principles

1. The hundred washes are the product. Explain the preparation before praising it.
2. Say only what is on the jar and in the method. No medical or cosmetic claims the brand has not made.
3. One product, one action. Every path ends at the WhatsApp order.
4. Serve the first-timer and the knowing buyer in the same visit: the explanation must never block the fast order.
