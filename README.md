# Sell Away Goods

**A community marketplace for buying and selling pre-owned goods, with verified sellers, moderated listings and secure payments.**

|                       |                                                            |
| --------------------- | ---------------------------------------------------------- |
| **Live site**         | `https://sell-away-goods-client.vercel.app`                |
| **Client repository** | https://github.com/mahenaj-tabassum/Sell-Away-Goods-Client |
| **Server repository** | https://github.com/mahenaj-tabassum/Sell-Away-Goods-Server |

---

## Table of Contents

- [About the Project](#about-the-project)
- [Test Accounts](#test-accounts)
- [Key Features](#key-features)
- [How It Works](#how-it-works)
- [Tech Stack](#tech-stack)
- [npm Packages](#npm-packages)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Design Decisions](#design-decisions)
- [Developer](#developer)

---

## About the Project

Buying and selling through social media groups is hard to trust and harder to search. Sell Away Goods replaces that with one organised marketplace where sellers are approved by an admin, every listing is reviewed before it appears, and payments are verified on the server.

The platform has three roles, each with its own dashboard:

| Role       | What they can do                                                              |
| ---------- | ----------------------------------------------------------------------------- |
| **Buyer**  | Browse, save, buy, track orders and review sellers                            |
| **Seller** | Everything a buyer can do, plus create listings and manage sales              |
| **Admin**  | Manage users, sellers, listings, categories, orders, transactions and reviews |

---

## Test Accounts

| Role              | Email                     | Password            |
| ----------------- | ------------------------- | ------------------- |
| Buyer             | `demo-buyer@example.com`  | `Buyer#123`  |
| Seller (approved) | `demo-seller@example.com` | `Seller#123` |

**Stripe test card:** `4242 4242 4242 4242`, any future expiry date, any CVC.

---

## Key Features

### Marketplace

- Home page with featured listings, popular categories, how-it-works, testimonials and calls to action
- Search by title or description
- Filters for category, price range, condition and location
- Sorting by newest, price and popularity, with pagination
- All search, filtering, sorting and pagination handled by the backend
- Listing pages with an image gallery, seller rating, reviews and related items
- Wishlist

### Accounts and Security

- Email and password authentication with Better Auth, with optional Google login
- JWT-protected API requests and role-based access control
- Register as a buyer or a seller, or apply to sell later with an ID document
- Guarded private routes that keep users signed in after a page refresh

### Orders and Payments

- Stripe Checkout with server-side payment verification
- Order amount taken from the database, never from the browser
- Order flow: `pending → confirmed → shipped → delivered`, with cancellation and refund requests
- PDF receipts and payment history

### Dashboards

- **Buyer:** order and spending summary, order status chart, orders, payments, reviews and profile
- **Seller:** listing management, sales, shipping, revenue trends and ratings
- **Admin:** platform statistics, seller approvals, listing moderation, category management, refunds and review moderation

### AI Shopping Assistant

**Sell Away Goods Assistant** (powered by Google Gemini, called only from the backend) helps users find real listings and answers questions about buying and selling.

### Experience

- Responsive layout for mobile, tablet and desktop
- Light and dark themes
- Notifications, toast messages, skeleton loaders, empty states and confirmation dialogs
- Custom 404, unauthorized and account-banned pages

---

## How It Works

1. A seller registers and submits business details with an ID document.
2. An admin approves the seller.
3. The seller creates a listing, which an admin reviews.
4. A buyer finds the item and pays through Stripe.
5. The server verifies the payment and confirms the order.
6. The seller ships the item.
7. Delivery is confirmed.
8. The buyer rates and reviews the seller.

---

## Tech Stack

| Layer          | Technology                                   |
| -------------- | -------------------------------------------- |
| Framework      | Next.js 16 (App Router), React 19            |
| Language       | TypeScript                                   |
| Styling        | Tailwind CSS 4, shadcn/ui                    |
| Animation      | Framer Motion                                |
| Authentication | Better Auth (MongoDB adapter and JWT plugin) |
| Backend        | Express.js, MongoDB (separate repository)    |
| Payments       | Stripe Checkout                              |
| AI             | Google Gemini API                            |

---

## npm Packages

| Purpose                     | Packages                                                                                                                                 |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Core                        | `next`, `react`, `react-dom`                                                                                                             |
| Authentication and database | `better-auth`, `mongodb`                                                                                                                 |
| UI                          | `shadcn`, `radix-ui`, `lucide-react`, `next-themes`                                                                                      |
| Styling utilities           | `class-variance-authority`, `clsx`, `tailwind-merge`, `tw-animate-css`                                                                   |
| Animation and carousel      | `framer-motion`, `embla-carousel-react`                                                                                                  |
| Forms and validation        | `react-hook-form`, `@hookform/resolvers`, `zod`                                                                                          |
| Charts and dates            | `recharts`, `date-fns`                                                                                                                   |
| Notifications               | `react-toastify`                                                                                                                         |
| Development                 | `typescript`, `tailwindcss`, `@tailwindcss/turbopack`, `eslint`, `eslint-config-next`, `@types/node`, `@types/react`, `@types/react-dom` |

---

## Getting Started

### Prerequisites

- Node.js 20.9 or later
- A MongoDB database
- The [API server](https://github.com/mahenaj-tabassum/Sell-Away-Goods-Server) running

### Installation

```bash
git clone https://github.com/mahenaj-tabassum/Sell-Away-Goods-Client.git
cd Sell-Away-Goods-Client
npm install
```

### Environment Variables

Create a `.env.local` file in the project root. Never commit real secrets.

```env
MONGODB_URI=
MONGODB_DB=

BETTER_AUTH_SECRET=
BETTER_AUTH_URL=http://localhost:3000

NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1

GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

`MONGODB_DB` must be the same database the server uses, and `BETTER_AUTH_URL` must match the server's value with no trailing slash.

### Run

```bash
npm run dev      # development server at http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint     # lint the code
```

---

## Project Structure

```text
app/           Routes: public pages, auth, checkout, payment and dashboards
components/    UI grouped by feature
hooks/         Reusable React hooks
lib/           Auth, API helpers, validation and utilities
services/      API request functions
types/         Shared TypeScript types
proxy.ts       Redirects signed-out visitors away from private routes
```

---

## Design Decisions

- **Layered route protection:** `proxy.ts` checks for a session cookie, dashboard layouts check the role, and the API enforces permissions on every request.
- **Current roles:** the app reads `role` and `sellerStatus` from the API, so an approval takes effect without signing in again.
- **Delivery confirmation:** the buyer can confirm delivery, and the seller can mark it from the sale details page. If the seller marks it, the buyer can still request a refund.
- **Contact and newsletter forms:** these are interface only and do not send data yet.

---

## Developer

**Mahenaj Tabassum Powshi**
