# Architecture & Design Decisions

## D001 — NestJS as Backend (separate service)
**Decision:** Backend NestJS se banaya jayega — Next.js API routes use nahi honge.
**Reason:** NestJS dedicated backend framework hai — proper module system, guards, pipes, aur scalable architecture deta hai. Next.js API routes sirf simple cases ke liye theek hain.
**Impact:**
- Backend port 3001 pe run karega
- Frontend `NEXT_PUBLIC_API_URL=http://localhost:3001` se communicate karega
- Frontend mein `/frontend/lib/api.ts` fetch wrappers honge
**Date:** 2026-04-01

---

## D002 — MongoDB sirf Auth ke liye (NestJS side)
**Decision:** MongoDB ka use sirf User collection ke liye hoga NestJS backend mein. Product data JSON files se serve hoga.
**Reason:** Product data static aur read-only hai. DB se serve karna unnecessary complexity hai.
**Impact:** `MongooseModule.forRoot()` AppModule mein ek baar. Sirf `UsersModule` Mongoose use karega.
**Date:** 2026-04-01

---

## D003 — JWT Auth (NestJS + @nestjs/jwt)
**Decision:** Auth NestJS mein handle hogi. Login/register → JWT token return hoga. NextAuth use nahi hoga.
**Reason:** NextAuth Next.js ke liye specific hai. NestJS ke paas khud ka robust auth system hai `@nestjs/jwt` + `passport-jwt` ke through.
**Impact:**
- Frontend JWT token localStorage ya cookie mein store karega
- Protected API calls mein `Authorization: Bearer <token>` header jayega
- `JwtAuthGuard` NestJS protected routes pe lagega
**Date:** 2026-04-01

---

## D004 — MUI v5 only — No Tailwind
**Decision:** Pura UI sirf Material UI v5 se build hoga. Tailwind install nahi hoga.
**Reason:** Two styling systems saath mein conflict aur inconsistency create karte hain. MUI ka design system aur theme sufficient hai.
**Impact:** Koi bhi `className` based Tailwind utility nahi. Sab styling `sx` prop ya MUI `styled()` se.
**Date:** 2026-04-01

---

## D005 — Route Groups: (auth) aur (main)
**Decision:** Next.js route groups use honge — `(auth)` signin/signup ke liye, `(main)` baaki sab pages ke liye.
**Reason:** Auth pages ka layout different hota hai (no navbar/footer). Route groups se alag layouts easily maintain hote hain.
**Impact:**
- `app/(auth)/signin/page.tsx` — no navbar
- `app/(main)/marketplace/page.tsx` — with navbar + footer
**Date:** 2026-04-01

---

## D006 — Named Exports for Components, Default for Pages
**Decision:** Components named export use karenge (`export function ModelCard`). Pages default export use karenge (`export default function Page`).
**Reason:** Next.js pages ke liye default export required hai. Components ke liye named exports refactoring mein helpful hain.
**Impact:** Barrel exports (`index.ts`) mein named exports listed honge.
**Date:** 2026-04-01

---

## D007 — Zod validation on all API inputs
**Decision:** Har API route jo user input accept karta hai, wahan Zod schema se validate karna mandatory hai.
**Reason:** Type safety sirf TypeScript se runtime pe guarantee nahi hoti. Zod runtime validation provide karta hai aur injection attacks se bachata hai.
**Impact:** `/lib/validations.ts` mein sab Zod schemas define honge (e.g., `signUpSchema`, `signInSchema`).
**Date:** 2026-04-01

---

## D008 — bcrypt saltRounds: 12
**Decision:** Password hashing ke liye bcrypt use hoga with saltRounds value 12.
**Reason:** saltRounds 10 standard hai, lekin 12 better security deta hai without significant performance cost for auth flows.
**Impact:** `await bcrypt.hash(password, 12)` — hardcoded value 12, kabhi kam nahi hogi.
**Date:** 2026-04-01

---

## D009 — `@/` absolute path aliases — no relative imports
**Decision:** Sab internal imports `@/` alias se honge. `../../../` relative imports allowed nahi hain.
**Reason:** Relative imports brittle hote hain — file move karne pe sab import paths toot jaate hain. Absolute imports maintainable hain.
**Impact:** `tsconfig.json` mein `"@/*": ["./*"]` path configured hoga.
**Date:** 2026-04-01

---

## D010 — `'use client'` minimal usage
**Decision:** `'use client'` directive sirf wahan lagegi jahan React hooks ya event handlers use ho rahe hain.
**Reason:** Server components by default better performance dete hain (no JS bundle). Unnecessary client components bundle size badhate hain.
**Impact:** Data fetching, layouts, static content — sab server components. Filters, forms, interactive UI — client components.
**Date:** 2026-04-01
