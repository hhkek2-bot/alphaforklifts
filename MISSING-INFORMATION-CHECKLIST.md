# Missing Information & Client Sign-Off Checklist — Alpha Forklifts Pte. Ltd.

Items below are tracked for confirmation with Sharon (`sales@alphaforklifts.com` / `+65 8683 7138`) before final DNS cutover. Nothing from this list is fabricated on the live pages.

1. **Exact Rental Fleet Scale:** Confirm whether Alpha Forklifts wants to publish an exact verified fleet size figure (e.g., active rental fleet unit count serving 3PLs and warehouses) on the Homepage & Rental page.
2. **Brand Authorisation Wording:** Confirm official partner/distributor status wording for **AntOn by Jungheinrich** (currently listed on Wix as `Authorised Partner for Jungheinrich`) and **HELI** (currently listed in carried brands). *(Toyota is strictly presented as owned rental & pre-owned/reconditioned sales stock, not authorized dealer.)*
3. **WhatsApp / Department Routing:** Confirm whether `+65 8683 7138` (currently active on Smartarget widget) handles all Rental, Sales, and Service WhatsApp enquiries, or if `+65 9878 2189` / `+65 9092 6073` should be assigned to specific departments (e.g. Rental vs Sales vs Service).
4. **Additional Real Yard / Warehouse Photos:** Optional real photos of Alpha Forklifts' Yishun workshop, HELI/AntOn floor stock, or racking projects to supplement the verified fleet photos migrated from `alphaforklifts.com` and `onstore.alphaforklifts.com`.
5. **Wix Collaborator & GA4 / Search Console Setup:**
   - Invite Kek's Wix account as `Admin (Co-Owner)` + `Domain Manager` to eliminate SMS 2FA dependency on `86837138`.
   - Create isolated GA4 property for `alphaforklifts.com` and inject `NEXT_PUBLIC_GA_MEASUREMENT_ID` into `.github/workflows/deploy.yml` before DNS switch.
   - Add Google Search Console `TXT` verification record in Wix DNS at cutover.
