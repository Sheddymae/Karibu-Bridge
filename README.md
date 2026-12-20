# 🌍 Karibu Bridge

> Connecting international volunteers with verified communities in East Africa.

**Karibu** means "welcome" in Swahili. Karibu Bridge is a one-stop platform where
foreigners can apply to volunteer in Kenya, understand the government requirements,
find affordable accommodation, and add a local safari or coast break between placements.

**Status:** 🚧 Pre-MVP. Phase 1 (Kenya) is in planning and early development.

---

## Why Karibu Bridge?

| Problem | Our approach |
|---|---|
| Volunteers struggle to find trustworthy placements | Every host is verified before listing |
| Immigration and permit rules are confusing | Step-by-step checklists per volunteer category |
| Overseas agencies charge very high fees | Transparent, local pricing |
| Hosts cannot reach genuine volunteers safely | Vetted applicants, clear roles and dates |
| Volunteers want to see the country too | Tour and stay add-ons through local partners |

## Who it serves

- **Volunteers:** students, medical electives, doctors and clinical helpers, gap-year travellers, church groups
- **Hosts:** registered children's homes, hospitals and clinics, local schools, churches, community projects
- **Partners:** guesthouses and host families, tour operators, insurers, airport transfer providers

## ✨ Features

**MVP (Phase 1)**
- Volunteer and host profiles
- Vetted placement listings by category, location and duration
- Document checklist and immigration guidance by volunteer type
- Application and host acceptance flow with invitation letters
- Accommodation listings with partner guesthouses and host families
- Tour add-ons ("volunteer + safari" break packages)
- Payments via M-Pesa and card
- Admin dashboard for host verification, document review and payouts
- Donate button (no subscriptions)

**Later**
- Automated form pre-filling
- Host and volunteer dashboards, reviews and certificates
- Multi-country legal guides
- Group and university packages

## 💰 How it is funded

- Small one-time volunteer application fee
- Commission on accommodation bookings
- Commission on tour and safari add-ons
- Optional extras: airport pickup, insurance referrals, document support
- Donations through a simple donate link (no subscriptions)

## 🛡️ Safeguarding and compliance

Safeguarding is a core feature, not an afterthought.

- Only **verifiably registered** hosts are listed
- Child-facing placements require police clearance, a home-country criminal record
  certificate, proof of legal status and insurance
- No unsupervised access to children and no very short child-facing placements
- Medical volunteers must meet Kenyan professional licensing and supervision rules;
  non-clinical volunteers do not perform medical procedures
- Clear complaints process and verified reviews

> ⚠️ Karibu Bridge provides guidance, not legal advice. Immigration and licensing rules
> change. Volunteers must confirm current requirements with the Kenya Department of
> Immigration Services and the relevant professional bodies before travelling.

## 🗺️ Roadmap

- [ ] **Phase 1: Kenya MVP** (coast first, then Nairobi and Maasai Mara region)
- [ ] **Phase 2:** Tanzania, Uganda, Rwanda
- [ ] **Phase 3:** Wider Africa

## 🧱 Tech stack

Next.js · TypeScript · Tailwind CSS · Supabase (PostgreSQL, Auth, Storage) ·
M-Pesa Daraja · Flutterwave or Stripe

## 🚀 Getting started

**Prerequisites:** Node.js 20+, a Supabase project, and sandbox keys for M-Pesa Daraja
and your card provider.

```bash
git clone https://github.com/<your-username>/karibu-bridge.git
cd karibu-bridge
cp .env.example .env.local
npm install
npm run dev
```

Open <http://localhost:3000>.

### Environment variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public Supabase key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only key (never expose to the client) |
| `MPESA_CONSUMER_KEY` / `MPESA_CONSUMER_SECRET` | Daraja credentials |
| `MPESA_SHORTCODE` / `MPESA_PASSKEY` | Daraja STK push settings |
| `FLUTTERWAVE_SECRET_KEY` | Card payments (or `STRIPE_SECRET_KEY`) |
| `NEXT_PUBLIC_DONATE_URL` | Donate button link |

## 📁 Documentation

- [Workflow](docs/WORKFLOW.md): volunteer, host and admin journeys

## 🤝 Contributing

Fork the repo, create a feature branch, and open a pull request.
Please read `CONTRIBUTING.md` first. Never commit secrets or real personal data.

## 📄 License

MIT. See `LICENSE`.

## 💛 Support us

Help us fund community projects: **[Donate](https://example.com/donate)**
(replace with your donation link).
