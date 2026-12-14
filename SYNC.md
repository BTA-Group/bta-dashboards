# Sync HTML from Grok workspace

```bash
git clone git@github.com:BTA-Group/bta-dashboards.git
cd bta-dashboards
rsync -a /path/to/artifacts/dashboards/ ./
# do not delete middleware.js vercel.json package.json README.md
git add -A && git commit -m "chore: sync dashboards" && git push
```

Or from Grok after each HTML write: `github___push_files` to this repo on `main`.
