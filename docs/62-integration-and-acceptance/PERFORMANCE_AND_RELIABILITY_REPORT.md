# Performance and Reliability Report

`next build` (Next.js `16.5.0` Turbopack) pre-renders `21` static public routes and isolates dynamic API/dashboard/admin routes with `force-dynamic` and `Cache-Control: no-store`. `vercel.json` pins `sin1` region and `maxDuration: 15` seconds. Live staging Core Web Vitals remain pending `DEC-012`.
