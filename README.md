<div align="center">

<br />

<img src="public/tea.gif" alt="Get Me A Funding" width="72" />

# Get Me A Funding

**A creator crowdfunding platform ("Buy me a Chai") built on Next.js 16, NextAuth, MongoDB, and per-creator Razorpay Checkout.**

<p>
  <a href="#system-architecture">Architecture</a> •
  <a href="#payment--auth-workflows">Workflows</a> •
  <a href="#database-design">Database Schema</a> •
  <a href="#project-structure">Project Structure</a> •
  <a href="#local-installation--setup">Quick Start</a>
</p>

<p>
  <img src="https://img.shields.io/badge/Next.js-16.2-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=0B0F19" alt="React 19" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/NextAuth.js-4.24-7C3AED?style=for-the-badge&logo=auth0&logoColor=white" alt="NextAuth.js" />
  <img src="https://img.shields.io/badge/MongoDB-Mongoose_9-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Razorpay-Payments-0C2451?style=for-the-badge&logo=razorpay&logoColor=3395FF" alt="Razorpay" />
</p>

</div>

---

## Overview

**Get Me A Funding** enables creators, developers, and artists to launch a personal support page at `/<username>`, connect their own Razorpay merchant credentials, and receive direct contributions from fans and followers—complete with supporter messages, a live top-supporters leaderboard, and cryptographic payment verification.

---

## Problem Statement & Solution

<table>
  <thead>
    <tr>
      <th width="50%">Creator Monetization Friction</th>
      <th width="50%">The Get Me A Funding Solution</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Platform lock-in &amp; payout delays</strong> hold creator funds in intermediary accounts.</td>
      <td><strong>Bring-Your-Own Razorpay Credentials:</strong> Creators configure their own <code>razorpayid</code> and <code>razorpaysecret</code> in the dashboard so orders settle directly to their merchant account.</td>
    </tr>
    <tr>
      <td><strong>Unverified client-side payment callbacks</strong> can be spoofed to fake supporter badges.</td>
      <td><strong>Server-Side HMAC Signature Verification:</strong> <code>/api/razorpay</code> validates <code>razorpay_order_id</code>, <code>razorpay_payment_id</code>, and <code>razorpay_signature</code> before marking a payment <code>done: true</code>.</td>
    </tr>
    <tr>
      <td><strong>Changing a creator handle breaks payment history</strong> when records are tied to usernames.</td>
      <td><strong>Atomic Username Migration:</strong> Updating a username in <code>updateProfile</code> checks uniqueness and automatically migrates all historical <code>Payment.to_user</code> records.</td>
    </tr>
  </tbody>
</table>

---

## Core Features

<table>
  <thead>
    <tr>
      <th width="50%">Creator Workspace</th>
      <th width="50%">Supporter Experience</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <ul>
          <li><strong>GitHub OAuth Onboarding:</strong> One-click login via NextAuth <code>GithubProvider</code> with automatic MongoDB user provisioning.</li>
          <li><strong>Profile &amp; Branding Dashboard:</strong> Customize display name, unique handle (<code>username</code>), profile picture URL, and cover banner URL at <code>/dashboard</code>.</li>
          <li><strong>Merchant Credential Setup:</strong> Store and update per-creator <code>razorpayid</code> and <code>razorpaysecret</code> keys.</li>
          <li><strong>Safe Handle Renaming:</strong> Prevents duplicate usernames and migrates past supporter records to the new handle.</li>
        </ul>
      </td>
      <td>
        <ul>
          <li><strong>Dedicated Creator Pages:</strong> Clean public URLs at <code>/[username]</code> with server-side 404 validation for unknown handles.</li>
          <li><strong>Razorpay Checkout Integration:</strong> Pay custom INR amounts or quick-select presets with a personalized supporter name and message.</li>
          <li><strong>Top Supporters Leaderboard:</strong> Displays the top 10 verified payments (<code>done: true</code>) sorted by contribution amount.</li>
          <li><strong>Instant Toast Feedback:</strong> Redirects back to <code>/[username]?paymentdone=true</code> with confirmation notifications.</li>
        </ul>
      </td>
    </tr>
  </tbody>
</table>

---

## Technology Stack

| Layer | Technologies & Versions | Purpose |
| :--- | :--- | :--- |
| **Framework & Compiler** | Next.js `16.2.10` (App Router), React `19.2.4`, `babel-plugin-react-compiler` `1.0.0` | Server Actions (`"use server"`), SSR/dynamic routing, and React Compiler optimization |
| **Styling & UI** | Tailwind CSS `v4.3.2`, `@tailwindcss/postcss`, Geist / Geist Mono, `lucide-react`, `react-toastify` | Dark radial-dot grid theme, typography, icons, and payment/profile toast alerts |
| **Authentication** | NextAuth.js `4.24.14` (`GithubProvider`) | OAuth sign-in, session management, and MongoDB user auto-creation |
| **Database & ODM** | MongoDB, Mongoose `9.8.1` | Cached connection (`db/connectDb.js`) and `User` / `Payment` schemas |
| **Payments** | Razorpay `2.9.8` (`checkout.js` + Node SDK) | Server-side order creation and HMAC payment signature verification |

---

## System Architecture

```mermaid
flowchart LR
    subgraph Client["Next.js App Router — Client Components"]
        Landing["Landing & About<br/>(/, /about)"]
        CreatorPage["Creator Page<br/>(/[username] — PaymentPage)"]
        Dashboard["Creator Dashboard<br/>(/dashboard — Dashboard)"]
        RZPClient["Razorpay Checkout Modal<br/>(checkout.razorpay.com)"]
    end

    subgraph Server["Next.js Server Layer"]
        Actions["Server Actions<br/>(actions/useractions.js)"]
        AuthAPI["NextAuth Route<br/>(/api/auth/[...nextauth])"]
        RzpAPI["Verification Callback<br/>(POST /api/razorpay)"]
    end

    subgraph External["Database & External Services"]
        Mongo[("MongoDB<br/>users & payments")]
        GitHub["GitHub OAuth"]
        RzpAPIExt["Razorpay Orders API"]
    end

    Dashboard -->|fetchuserByEmail / updateProfile| Actions
    CreatorPage -->|initiate / fetchuser / fetchpayments| Actions
    CreatorPage -->|Opens Checkout| RZPClient
    RZPClient -->|POST formData callback| RzpAPI
    Actions <-->|Mongoose 9| Mongo
    Actions -->|Create INR Order| RzpAPIExt
    RzpAPI <-->|Verify signature & mark done| Mongo
    AuthAPI <-->|OAuth| GitHub
    AuthAPI <-->|Provision & hydrate user| Mongo
```

---

## Database Design

```mermaid
erDiagram
    USER {
        ObjectId _id PK
        String email
        String name
        String username
        String profilepic
        String coverpic
        String razorpayid
        String razorpaysecret
        Date createdAt
        Date updatedAt
    }

    PAYMENT {
        ObjectId _id PK
        String name
        String to_user FK
        String oid
        String message
        Number amount
        Boolean done
        Date createdAt
        Date updatedAt
    }

    USER ||--o{ PAYMENT : "receives (to_user = username)"
```

---

## Payment & Auth Workflows

### 1. GitHub OAuth & Session Hydration

```mermaid
sequenceDiagram
    actor Creator
    participant UI as Login / Navbar
    participant Auth as NextAuth (/api/auth/[...nextauth])
    participant GH as GitHub OAuth
    participant DB as MongoDB (User)

    Creator->>UI: Click Sign in with GitHub
    UI->>Auth: Initiate OAuth flow
    Auth->>GH: Authorize user
    GH-->>Auth: User profile & email
    Auth->>DB: Find User by email
    opt First-time user
        Auth->>DB: Create User (email, username from email prefix)
    end
    Auth->>DB: Hydrate session.user.name with dbuser.username
    Auth-->>UI: Authenticated session
```

### 2. End-to-End Razorpay Contribution Flow

```mermaid
sequenceDiagram
    actor Supporter
    participant Page as PaymentPage (/[username])
    participant SA as Server Action (initiate)
    participant RZP as Razorpay API & Modal
    participant CB as POST /api/razorpay
    participant DB as MongoDB (Payment)

    Supporter->>Page: Enter name, message, amount & click Pay
    Page->>SA: initiate(amount, to_username, paymentform)
    SA->>DB: Load creator razorpayid & razorpaysecret
    SA->>RZP: razorpay.orders.create({ amount, currency: INR })
    RZP-->>SA: Order object (id)
    SA->>DB: Create Payment (oid, amount, to_user, done: false)
    SA-->>Page: Return Order
    Page->>RZP: Open Razorpay Checkout Modal
    Supporter->>RZP: Complete payment
    RZP->>CB: POST formData (order_id, payment_id, signature)
    CB->>DB: Find Payment by oid & creator razorpaysecret
    CB->>CB: validatePaymentVerification(...)
    CB->>DB: Update Payment set done = true
    CB-->>Page: 303 Redirect to /[username]?paymentdone=true
```

---

## Project Structure

```text
get_me_funding/
├── actions/
│   └── useractions.js                 # Server Actions: initiate, fetchuser, fetchuserByEmail, updateProfile, fetchpayments
├── app/
│   ├── [username]/
│   │   └── page.js                    # Dynamic creator support page with 404 check
│   ├── about/
│   │   └── page.js                    # Platform overview page
│   ├── api/
│   │   ├── auth/[...nextauth]/route.js # NextAuth GitHub OAuth + MongoDB callbacks
│   │   └── razorpay/route.js          # Razorpay signature verification callback
│   ├── dashboard/
│   │   ├── layout.js
│   │   └── page.jsx                   # Creator dashboard route
│   ├── login/
│   │   ├── layout.js
│   │   └── page.js                    # GitHub OAuth sign-in page
│   ├── models/
│   │   ├── Payment.js                 # Mongoose Payment schema
│   │   └── User.js                    # Mongoose User schema
│   ├── globals.css
│   ├── layout.js                      # Root layout with dark radial grid & SessionWrapper
│   └── page.js                        # Landing page ("Buy me a Chai")
├── components/
│   ├── Dashboard.jsx                  # Creator profile & Razorpay key editor
│   ├── Footer.jsx
│   ├── Navbar.jsx
│   ├── PaymentPage.js                 # Supporter leaderboard & Razorpay checkout UI
│   └── SessionWrapper.jsx             # NextAuth SessionProvider wrapper
├── db/
│   └── connectDb.js                   # Cached Mongoose connection helper
├── public/                            # Static GIFs and SVG assets (tea.gif, coin.gif, man.gif, group.gif, cover.avif)
├── next.config.mjs                    # Next.js config (reactCompiler: true)
└── package.json
```

---

## Local Installation & Setup

### Prerequisites

- **Node.js** (v18+)
- **MongoDB** running locally on `127.0.0.1:27017` (database name: `get_me_funding`)
- **GitHub OAuth App** (`GITHUB_ID` & `GITHUB_SECRET`)
- **Razorpay Test/Live Keys** (configured per creator inside `/dashboard`)

### Setup Steps

```bash
# 1. Clone the repository
git clone https://github.com/samyiiitm63952/Get_me_funding.git
cd get_me_funding

# 2. Install dependencies
npm install

# 3. Configure .env.local (see Environment Variables below)

# 4. Start the development server
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## Environment Variables

Create a `.env.local` file in the project root:

| Variable | Required | Description |
| :--- | :---: | :--- |
| `GITHUB_ID` | Yes | GitHub OAuth App Client ID (`app/api/auth/[...nextauth]/route.js`) |
| `GITHUB_SECRET` | Yes | GitHub OAuth App Client Secret (`app/api/auth/[...nextauth]/route.js`) |
| `NEXTAUTH_SECRET` | Recommended | Secret used by NextAuth.js to encrypt session tokens in production |
| `NEXTAUTH_URL` | Recommended | Canonical URL of the app (e.g., `http://localhost:3000` locally) |

> **Note:** MongoDB currently connects to `mongodb://127.0.0.1:27017/get_me_funding` inside [`db/connectDb.js`](db/connectDb.js), and [`app/api/razorpay/route.js`](app/api/razorpay/route.js) redirects to `http://localhost:3000/${updatedPayment.to_user}?paymentdone=true`. Update both to environment variables before deploying to production.

---

## Security & Production Considerations

- **MongoDB Connection URI:** Refactor [`db/connectDb.js`](db/connectDb.js) to read `process.env.MONGODB_URI` instead of a hardcoded localhost URI.
- **Callback Redirect Origin:** Refactor [`app/api/razorpay/route.js`](app/api/razorpay/route.js) to build the redirect URL from `process.env.NEXT_PUBLIC_URL` (or request origin) rather than `http://localhost:3000`.
- **Credential Exposure:** [`actions/useractions.js`](actions/useractions.js) (`fetchuser`) returns the full `User` document to [`components/PaymentPage.js`](components/PaymentPage.js). Exclude `razorpaysecret` (`.select("-razorpaysecret")`) from public client queries and encrypt merchant secrets at rest before production launch.

---

## Author & Contact

**Samad Khan** (`samyiiitm63952`)

- **GitHub:** [@samyiiitm63952](https://github.com/samyiiitm63952)
- **Repository:** [samyiiitm63952/Get_me_funding](https://github.com/samyiiitm63952/Get_me_funding)
- **Email:** [samadkhan946148@gmail.com](mailto:samadkhan946148@gmail.com)
