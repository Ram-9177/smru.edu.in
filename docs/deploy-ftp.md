# Publishing main by FTP

A merge to `main` can publish the site by itself, with the same login FileZilla uses.

## Set up once (GitHub → the repo → Settings)

1. **Environments → production → Environment secrets**
   - `FTP_HOST`: the hosting server's own name, ending in `.prod.sin2.secureserver.net`. Not `smru.edu.in`: the server's
     certificate does not carry that name, so the connection would be refused.
   - `FTP_USER`: the FTP username
   - `FTP_PASSWORD`: the FTP password
2. **Environments → production → Environment variables** (only if they differ)
   - `FTP_PATH`: the site's folder as that login sees it. Default `/`.
   - `FTP_PORT`: default `21`.
3. **Try it**: Actions → SEO Hardening CI → Run workflow → `main` → `dry-run`. It signs in and lists what it would send. Nothing is sent.
4. **Switch it on**: Secrets and variables → Actions → Variables → `CPANEL_DEPLOY` = `on`. Every push to `main` now publishes.

## What it does

- Sends only files whose content changed. The server keeps a list of what it holds (`.deploy-manifest`).
- The first live run has no list yet, so it sends the whole site once (about 940 MB, which can take hours).
- Files go in batches of 200, four at a time, and the server's list is updated after each batch. If a run stops, start
  it again: it carries on from the last finished batch.
- Scripts (`_next/`) go first and `.htaccess` last. Nothing on the server is deleted.
- It refuses a folder that has no `index.html`.
- The connection is always encrypted (FTP with TLS). The password is never printed.

## If the dry run says the certificate does not match

Some hosts answer FTP with the hosting company's certificate, not the site's. Use the server's own name as `FTP_HOST`
(the hosting panel shows it), or set the variable `FTP_PINNED_PUBKEY` to that server's key (`sha256//…`).
