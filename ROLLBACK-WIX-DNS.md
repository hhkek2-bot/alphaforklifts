# Wix DNS Rollback & Backup Record — `alphaforklifts.com`

> Saved on 2026-12-18 prior to pointing `alphaforklifts.com` to GitHub Pages (`hhkek2-bot/alphaforklifts`).
> To revert back to the original Wix website at any time, restore the A records and `www` / `m` CNAMEs below inside **Wix → Domains → alphaforklifts.com → Manage DNS Records** (and re-assign `alphaforklifts.com` to the Wix site if unassigned).

## Original Website Records (Before Cutover)
- **A (Host = blank / `alphaforklifts.com`):**
  - `185.230.63.171` (TTL: 1 Hour)
  - `185.230.63.186` (TTL: 1 Hour)
  - `185.230.63.107` (TTL: 1 Hour)
- **CNAME (Aliases):**
  - `www.alphaforklifts.com` → `cdn3.wixdns.net` (TTL: 1 Hour)
  - `m.alphaforklifts.com` → `www211.wixdns.net` (TTL: 1 Hour)

## Preserved Email & Antbuildz Webstore Records (NEVER TOUCHED)
- **A (Host):**
  - `mail.alphaforklifts.com` → `159.65.4.57` (TTL: 30 Minutes)
  - `webmail.alphaforklifts.com` → `159.65.4.57` (TTL: 30 Minutes)
- **CNAME (Aliases):**
  - `onstore.alphaforklifts.com` → `saas.antbuildz.com` (TTL: 1 Hour)
- **MX (Mail Exchange):**
  - `alphaforklifts.com` → `mail.alphaforklifts.com` (Priority: 10, TTL: 1 Hour)
- **TXT (SPF, DMARC, DKIM):**
  - `alphaforklifts.com`: `v=spf1 +mx +a +ip4:159.65.4.57 +ip4:159.65.5.223 +include:spf.antispamcloud.com +ip4:185.201.17.26 +ip4:185.201.19.36 ~all`
  - `_dmarc.alphaforklifts.com`: `v=DMARC1; p=quarantine; rua=mailto:dmarcresults@gmail.com;`
  - `default._domainkey.alphaforklifts.com`: `v=DKIM1; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA1SQiN00TNEYqpGDQiezMPTDS0PhXQ/S8eYXiralq+aVdUMxIT7m9nqfP+rN3s2G8Nt7uJoF9l28tWu1NxfEGLwV156wWGLInIXU1qmfZGNCCMO+uktk0D2dLG34U7Pu/75okSqovwwhPuLYdY7Qshsw1oaHHaAvEuEcSgEOzsM2GCRdnSyoC/gVXyyDCZxglOKekj0PS4LXKMGCQuw7kt7Bcpx2PatCyEnkv37VfrrJSQJEVJPmeAoNTOZxaA55vt8z/uZd/BGJq1AwxrA+1voMRdu8OiM5wYQRNcZlPSBl4tv8SOGxsaFCTuNX0RtqAv4rXzA8G7Gc9t2gqeWzuTwIDAQAB;`
- **NS (Name Servers):** `ns6.wixdns.net`, `ns7.wixdns.net`

## Target GitHub Pages Records (New Live Site)
- **A (Host = blank / `@`):**
  - `185.199.108.153`
  - `185.199.109.153`
  - `185.199.110.153`
  - `185.199.111.153`
- **CNAME:**
  - `www` → `hhkek2-bot.github.io`
