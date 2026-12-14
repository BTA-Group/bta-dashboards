# Deploy BTA Dashboards on Vercel

Repo: `BTA-Group/bta-dashboards` (make **private** in GitHub Settings if still public).

## 1. Vercel project

1. https://vercel.com → Add New → Import `BTA-Group/bta-dashboards`
2. Framework Preset: **Other**
3. Build Command: leave empty (or `echo static`)
4. Output Directory: `.` (root)
5. Root Directory: `.`

## 2. Basic auth env vars

Project → Settings → Environment Variables (Production + Preview):

| Name | Value |
|------|--------|
| `BASIC_AUTH_USER` | `bta` (or your choice) |
| `BASIC_AUTH_PASSWORD` | strong password |

Redeploy after setting.

`middleware.js` enforces HTTP Basic Auth. If Edge middleware is skipped on pure static, also enable **Deployment Protection → Password Protection** with the same password.

## 3. Git deploy (recommended)

Link the Vercel project to this GitHub repo. Every push to `main` auto-deploys.

Optional GitHub Action (`.github/workflows/vercel-optional.yml`) only if `USE_VERCEL_CLI_DEPLOY=true` + `VERCEL_TOKEN` / org / project secrets.

## 4. Sync HTML from Grok automations

Automations write under workspace `dashboards/`. Publish by pushing those files to `main` (Grok `github___push_files` or local rsync + git push).

Keep in repo root: `middleware.js`, `vercel.json`, `package.json`, `.gitignore`.

## 5. Checklist

- [ ] Repo private
- [ ] Vercel linked to `main`
- [ ] `BASIC_AUTH_PASSWORD` set
- [ ] Open deployment URL → browser asks for user/password
- [ ] After login, Overview + Activity nav works
