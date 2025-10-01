# SocialBlast - The All-in-One Digital Services Hub

SocialBlast is a modern, production-ready web application that serves as a one-stop hub for a variety of digital services. It's built with a powerful, modern tech stack designed for scalability and a great user experience.

## ✨ Features

- **Temporary Phone Numbers:** Purchase temporary numbers for SMS verification from various countries.
- **eSIM Marketplace:** Browse and buy eSIM data plans for international travel.
- **Gift Card Marketplace:** A secure peer-to-peer platform for buying and selling gift cards.
- **SMM Services:** Boost your social media presence by purchasing likes, followers, views, and more.
- **User Wallet System:** A secure wallet for each user to manage funds, with top-ups handled by Stripe.
- **Admin Panel:** A comprehensive dashboard for administrators to manage users, services, orders, and site settings.
- **Dark & Light Modes:** A sleek UI with a theme toggle for user preference.

## 🖥️ Tech Stack

- **Frontend:** [Next.js 14](https://nextjs.org/) (App Router) + [React](https://react.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [Shadcn/UI](https://ui.shadcn.com/) (built on Radix UI)
- **Backend & DB:** [Supabase](https://supabase.com/) (Auth, PostgreSQL, Realtime)
- **Payments:** [Stripe](https://stripe.com/) (in test mode)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- A [Supabase](https://supabase.com/) account
- A [Stripe](https://stripe.com/) account

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/SocialBlast.git
    cd SocialBlast
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up your environment variables:**
    Create a `.env.local` file in the root of the project by copying the example file:
    ```bash
    cp .env.local.example .env.local
    ```
    Now, fill in the required values in your `.env.local` file:
    - `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL.
    - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase project's anonymous key.
    - `SUPABASE_SERVICE_ROLE_KEY`: Your Supabase project's service role key (found in your project's API settings).
    - `STRIPE_SECRET_KEY`: Your Stripe secret key (test mode).
    - `STRIPE_WEBHOOK_SECRET`: The secret for your Stripe webhook endpoint.
    - `FIVESIM_API_KEY`: Your API key from 5sim.net.

4.  **Set up the database:**
    - Log in to your Supabase project dashboard.
    - Navigate to the **SQL Editor**.
    - Copy the contents of each SQL file from the `supabase/migrations` directory in this project and run them one by one, in numerical order. This will create all the necessary tables, roles, and functions.

5.  **Run the development server:**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## ⚙️ How It Works

- **Authentication:** Supabase Auth handles user sign-up, login, and session management. A `profiles` table is automatically populated with new users via a database trigger.
- **Payments:** Stripe Checkout is used for wallet top-ups. A webhook at `/api/stripe/webhook` listens for successful payments and securely updates the user's `wallet_balance` using a Supabase admin client.
- **Real-time:** Supabase Realtime is used to instantly display new SMS messages without needing to refresh the page.
- **Admin Panel:** The admin section is protected by a layout that checks for the `admin` role in the user's profile.

---

This project is ready to be deployed on platforms like [Vercel](https://vercel.com/) or [Netlify](https://www.netlify.com/). Enjoy!