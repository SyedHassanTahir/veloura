# Royal Zahra

Modern e-commerce platform built with:

- Next.js
- TypeScript
- Tailwind CSS
- Prisma
- Supabase PostgreSQL

## Email delivery

Password reset and order emails use Gmail SMTP. Configure `EMAIL_USER` with the
sender's Gmail address and `EMAIL_PASS` with a Google App Password (not the
Gmail account password). Set `NEXT_PUBLIC_SITE_URL` to the public site URL so
reset links point to the deployed site. Add these variables to both your local
environment and your hosting provider; do not commit credentials.