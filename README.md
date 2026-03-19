This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Recent Updates & Fixes (Login System) - Jan 08, 2026

### 1. Fixed "Missing Fields" Error in Login API
- **File:** `app/api/login/route.ts`
- **Issue:** The API was incorrectly trying to access `body.password.bcrypt`.
- **Fix:** Changed to `body.password` to match the frontend request payload.

### 2. Implemented Full Role-Based Authentication
- **File:** `app/api/login/route.ts`
- **Change:** 
    - Added JWT token generation and secure HTTP-only cookie setting for **FACULTY** and **STUDENT** roles (previously only implemented for ADMIN).
    - Mapped correct ID fields (`StaffId` for Faculty, `StudentID` for Student).

### 3. Migrated to `jose` for Edge Runtime Compatibility
- **Library:** Switched from `jsonwebtoken` to `jose`.
- **Reason:** `jsonwebtoken` relies on Node.js-specific APIs (`crypto`) that are not available in the Edge Runtime used by Next.js Middleware. `jose` is lightweight and Edge-compatible.
- **Files Updated:**
    - `lib/jwt.ts`: Refactored `signToken` and `verifyToken` to use `jose`.
    - `middleware.ts`: Updated to use `await verifyToken()` and made the middleware function `async`.

### 4. Middleware Improvements
- **File:** `middleware.ts`
- **Change:**
    - Fixed a typo (`playload` -> `payload`).
    - Added proper asynchronous handling for token verification.
    - Ensures protected routes (`/admin`, `/faculty`, `/student`) are correctly guarded based on the user's role in the JWT.
