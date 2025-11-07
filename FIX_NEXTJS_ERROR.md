# Fix Next.js Error

## Problem
Next.js is missing the `middleware-manifest.json` file because the `.next` directory was cleared while the server was running.

## Solution

**Step 1: Stop the current dev server**
- Press `Ctrl+C` in the terminal where `pnpm dev` is running

**Step 2: Clean and restart**
Run these commands:

```bash
cd apps/demo-frontend
rm -rf .next
pnpm dev
```

**Step 3: Wait for rebuild**
- Next.js will rebuild the `.next` directory
- Wait for "✓ Ready" message
- The server should start without errors

## Alternative: Full Clean Rebuild

If the above doesn't work, try a full clean:

```bash
cd apps/demo-frontend
rm -rf .next node_modules/.cache
pnpm dev
```

The `.next` directory will be regenerated automatically when Next.js starts.

---

**Note**: The duplicate page warnings should also disappear after this clean rebuild.

