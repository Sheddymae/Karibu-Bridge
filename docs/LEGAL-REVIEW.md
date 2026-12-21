# Legal review sheet

Status: **for a Kenyan lawyer to confirm before launch.** This file lists every
legal, immigration and safeguarding statement on the site, its source, and the
items that are not verified. Nothing in this file is legal advice.

Review date for published statements: **20 December 2026**. Re-check every
source before release, and at least every 90 days. `npm run check:links` fails
when a link is unreachable, uses a non-government domain, or has a review date
older than 90 days.

## Published statements and sources

| # | Statement on the site | Where it appears | Source | Status | Notes for the reviewer |
|---|---|---|---|---|---|
| 1 | Non-citizens need the correct pass or permission to enter and stay. Immigration decides which one applies. | `/requirements`, `/requirements/[category]`, `/requirements/laws`, placement pages | [Kenya Citizenship and Immigration Act, Cap. 170](https://new.kenyalaw.org/akn/ke/act/2011/12/eng@2022-12-31); [Kenya Citizenship and Immigration Regulations, Legal Notice 64 of 2012](https://new.kenyalaw.org/akn/ke/act/ln/2012/64/eng@2025-05-30) | Verified link, 20 Dec 2026 | Confirm the current amending instruments and whether the wording "pass or permission" is broad enough. |
| 2 | Which immigration pass or permission applies depends on nationality, activity and length of stay. Immigration decides. Ask the Department of Immigration Services in writing; we help gather host documents. | Pass guidance callout on `/requirements` and placement pages; checklist pages | Department of Immigration Services: [immigration.go.ke](https://immigration.go.ke/), [eFNS passes information pack](https://fns.immigration.go.ke/infopack/passes/) | Wording agreed for this pass; **no written Immigration confirmation on file** | This wording deliberately does not name a pass for volunteers. The Special Pass is not described as a volunteer pass. Obtain written confirmation from Immigration and record it here. |
| 3 | Most visitors who are not exempt need an approved eTA before travelling. Apply only on etakenya.go.ke. Do not buy non-refundable travel before approval. | Home, `/requirements`, `/requirements/government-services`, placement pages | [etakenya.go.ke](https://etakenya.go.ke/) | Verified link, 20 Dec 2026 | No processing time or fee is stated. The site gives no number of days. Confirm the "most visitors" wording and exemption list. |
| 4 | The only official Kenya eTA website is etakenya.go.ke. Other sites may charge extra fees. Karibu Bridge never charges for government forms and never asks for passport details outside the secure application. | `ScamWarning` on `/requirements` and the eTA card | [etakenya.go.ke](https://etakenya.go.ke/) and founder research | Wording from the brief | Confirm the "never asks for passport details outside your secure application" sentence matches the live application flow. The current build stores applications in the browser only. |
| 5 | A Student / Research / Internship Pass may apply to student and internship placements accepted by a Kenyan institution. It is not a promise of approval. | `/requirements`, `/requirements/student`, `/requirements/medical`, placement pages | [Student / Research / Internship Pass page](https://immigration.go.ke/internship-research-pass/) | Verified link, 20 Dec 2026 | The site only says "may apply". Confirm whether this is the correct page and wording for students on an academic placement. |
| 6 | A Kenyan Certificate of Good Conduct may be required by a host or Immigration. It requires an eCitizen account and fingerprints in person. A home-country police certificate is separate. | `/requirements`, `/requirements/government-services`, placement pages | [eCitizen](https://accounts.ecitizen.go.ke/) (official account portal) | Verified in browser, 20 Dec 2026. Automated requests meet a Cloudflare challenge. | Confirm whether the direct DCI service page is more precise, and whether a volunteer can apply before arrival. No fee or processing time is stated. |
| 7 | Foreign medical and dental students on an elective, and foreign practitioners, need a temporary licence or registration before clinical work. Non-clinical volunteers cannot perform medical procedures. | `/requirements/medical`, placement pages, `/requirements/laws` | [KMPDC foreign-trained doctors](https://kmpdc.go.ke/foreign-trained-doctors/); [Medical Practitioners and Dentists Act, Cap. 253](https://new.kenyalaw.org/akn/ke/act/1977/20/eng@2022-12-31); [Inspections and Licensing Rules, Legal Notice 170 of 2022](https://new.kenyalaw.org/akn/ke/act/ln/2022/170/eng@2022-12-31) | Verified links, 20 Dec 2026 | Confirm the exact licence or registration route for medical students on elective, dental students, and visiting practitioners. The site does not mention fines. |
| 8 | The Children Act 2022 (Cap. 141) governs child protection and charitable children's institutions. Existing institutions must move to family-based care by 2032. | `/requirements`, `/requirements/children`, `/requirements/laws`, children's placement pages | [Children Act, 2022](https://new.kenyalaw.org/akn/ke/act/2022/29/eng@2022-12-31) | Verified link, 20 Dec 2026 | The 2032 statement comes from founder research. Confirm the exact transitional provision and how it applies to children's homes and short-term volunteers. |
| 9 | The National Council for Children's Services regulates and oversees children's services and charitable children's institutions. | `/requirements`, `/requirements/children`, `/requirements/government-services` | [nccs.go.ke](https://www.nccs.go.ke) | Verified link, 20 Dec 2026 | Confirm the Council's current registration and volunteering requirements. |
| 10 | Karibu Bridge must protect passport and certificate data and register with the Office of the Data Protection Commissioner. Volunteers have rights over their data. | `/privacy`, `/requirements`, `/requirements/laws` | [Data Protection Act, 2019](https://new.kenyalaw.org/akn/ke/act/2019/24/eng@2022-12-31); [Registration Regulations, Legal Notice 265 of 2021](https://new.kenyalaw.org/akn/ke/act/ln/2021/265/eng@2022-12-31); [ODPC](https://www.odpc.go.ke/) | Verified links, 20 Dec 2026. ODPC automated requests meet a Cloudflare challenge. | **Company task:** register Karibu Bridge with ODPC before processing passport data. Confirm whether registration is mandatory given turnover and staff thresholds. |
| 11 | Consular and travel help for visitors is available from the Ministry of Foreign and Diaspora Affairs. | `/requirements`, `/requirements/government-services` | [mfa.go.ke](https://mfa.go.ke) | Verified link, 20 Dec 2026 | Confirm this is the right public contact page for consular help. |
| 12 | Child-facing placements need police clearance, a home-country criminal record certificate, proof of legal status and insurance. No unsupervised access to children. No very short child-facing placements. | Safeguarding cards, `/safety`, `/requirements/children`, children's placement pages | Founder safeguarding policy in `docs/CONTENT.md`; Children Act 2022 | Policy statement, not a quoted rule | Confirm the minimum age, minimum stay and clearance rules, and whether the draft 2024 Regulations are in force. |
| 13 | "This is a guide, not legal advice. Rules change. Confirm current requirements with the official agency before you travel." | Every page with legal or immigration content, including the footer and the hub header | Founder brief | Approved wording | No change needed. |
| 14 | "We summarise the law in plain language. Only the official text is authoritative." | `/requirements/laws` banner | Founder brief | Approved wording | No change needed. |

## Not published: needs verification

These items are **not shown publicly** until a person opens the official page,
confirms the wording and updates the source record. They have
`needsVerification: true` where a record exists, or are left out of the law
list.

| Item | Why it is held back | What to confirm | Where it will go |
|---|---|---|---|
| Children (Charitable Children's Institutions) Regulations, 2024 | The founder found draft versions on the NCCS site. It is not confirmed that the final Regulations are in force. | Whether final Regulations exist, their legal notice number, and any police clearance rule for volunteers. | `/requirements/laws` and children's checklist. Do not quote the draft as law. |
| Nursing Council of Kenya registration for nurses and nursing students | Official page and wording not confirmed in this pass. | Official URL, licence or registration route, and whether students on elective need it. | `/requirements/medical` and `/requirements/government-services`. |
| Tourism Regulatory Authority licence check for tour operators | Official page and wording not confirmed in this pass. | Official URL and how a visitor checks an operator licence. | `/tours` and `/tour` cards. |
| Business Registration Service and Kenya Revenue Authority (company registration) | Internal company checklist, not public legal guidance. | Company registration and tax status. | Internal only. |
| Registration body for non-profit and public benefit organisations | The correct regulator and public register were not confirmed. | Which agency registers schools, churches, CBOs and NGOs, and how to search the register. | Host verification card and `/hosts`. |
| Teachers Service Commission or Ministry of Education registration for foreign teaching volunteers | Not confirmed whether any registration is needed. | Whether foreign teaching volunteers need registration or only host approval. | `/requirements/teaching`. |
| Laws on non-profit and public benefit organisations, tourism licensing, and sexual offences against children | Kenya Law links not opened and confirmed in this pass. | Current Kenya Law URLs, titles and the plain-language points. | `/requirements/laws`. |
| Kenya emergency numbers and national child helpline | Exact numbers not confirmed from an official source. | Official government source, police, ambulance, and child helpline numbers. | `/safety` and placement pages. |
| Written Immigration confirmation for foreign volunteers | No reply on file. | Which pass or permission applies to an unpaid foreign volunteer hosted by a registered school, clinic, church or community organisation. | Replace pass guidance only after the reply is recorded here. |
| Data Protection Commissioner registration for Karibu Bridge | Company task, not yet confirmed. | Registration status and reference. | `/privacy`. |
| Legal pages (privacy policy, terms, refund policy) | No approved legal text supplied. | Approved policy text from the founder or lawyer. | Footer and `/fees`. |

## Children's homes: launch risk

The founder's research says the Children Act 2022 requires charitable
children's institutions to move to family-based care by 2032. The draft 2024
Regulations are not confirmed as final. Children's homes are the highest-risk
category on the site.

Recommendation, before launch:

1. Confirm with a Kenyan lawyer and the National Council for Children's
   Services what volunteer roles are allowed in children's institutions.
2. Consider launching with schools, clinics, churches and community projects
   first.
3. Keep the sample children's-home listing labelled **Sample listing**. It is
   excluded from the homepage and is not a verified offer.
4. Do not publish a children's programme as live until the host's registration,
   safeguarding policy and NCCS position are checked and recorded.

## Company tasks before launch

- Register Karibu Bridge with the Office of the Data Protection Commissioner
  before collecting passports, certificates or other personal data.
- Email the Department of Immigration Services for written confirmation of the
  pass or permission for unpaid volunteers hosted by a registered Kenyan
  organisation. Keep the reply and update this sheet.
- Confirm whether tours are sold by Karibu Bridge or by a licensed tour
  operator, and confirm the operator's licence number before publishing it.
- Ask a Kenyan lawyer to review this sheet and the public wording on
  `/requirements` and `/requirements/laws`.
