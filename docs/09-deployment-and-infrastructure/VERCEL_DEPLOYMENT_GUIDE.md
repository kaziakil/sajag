# SAJAG (সজাগ) — Vercel Deployment Guide

Step-by-step guide for connecting SAJAG to GitHub and Vercel across Development, Preview, and Production.

---

## 1. Framework & Build Settings (Vercel Defaults)

Vercel auto-detects Next.js (`16.5.0`) and `pnpm` (`packageManager: pnpm@12.26.0` + `pnpm-workspace.yaml`). No custom `vercel.json` is needed at this stage.
- **Install Command:** `pnpm install --frozen-lockfile`
- **Build Command:** `pnpm build`
- **Output Directory:** `.next` (default)
- **Root Directory:** `.`

---

## 2. Connecting GitHub & Vercel (Owner Action Required)

Because no remote GitHub repository or Vercel project is linked yet (`DEC-012`):
1. Create a GitHub repository under `kaziakil` (e.g., `kaziakil/SAJAG`) and push `main`:
   ```bash
   git remote add origin git@github.com:kaziakil/SAJAG.git
   git push -u origin main
   ```
2. In the **Vercel Dashboard**, select **Add New → Project**, import `kaziakil/SAJAG`, and confirm framework preset **Next.js**.
3. Configure **Environment Variables** separately for `Preview` and `Production` (see `docs/06-development/ENVIRONMENT_VARIABLES.md`).
4. Set the **Function Region** to Singapore (`sin1`) or Mumbai (`bom1`) once `DEC-011` is finalised to align with Neon PostgreSQL.
5. Verify the automatic **Preview Deployment** before any Production promotion.

---

## 3. Mandatory Deployment Guardrails

- Never deploy to **Production** without Project Owner approval (Gate `G5` for public launch).
- Keep all functions stateless; never write to local disk.
- Keep heavy Python ML inference and SSRF-isolated URL inspection outside Vercel Functions.
