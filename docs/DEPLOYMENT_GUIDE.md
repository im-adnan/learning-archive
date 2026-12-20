# FlyHigh Aviation - Zero-Cost Cloud Deployment Guide

Follow these simple steps to deploy your Vite + React application to the web for **$0/month** with free SSL, automatic global CDN distribution, and continuous deployment.

---

## Option 1: 1-Click Deployment via Vercel (Recommended)

Vercel provides native zero-configuration hosting for Vite + React applications on their generous Free Hobby Tier.

### Step 1: Initialize Git and Push to GitHub (Manual Commands)

Open your terminal in the project directory and run:

```bash
cd /Users/home/Public/flyhigh

# 1. Initialize local git repository (if not already initialized)
git init

# 2. Stage all files
git add .

# 3. Commit the project
git commit -m "Initial commit: FlyHigh Private Jet Charter platform (Vite + React)"

# 4. Link to your personal GitHub repository (create an empty repo on github.com first)
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/flyhigh.git

# 5. Push code
git push -u origin main
```

### Step 2: Connect to Vercel
1. Go to [vercel.com](https://vercel.com) and sign up / log in with your GitHub account.
2. Click **"Add New Project"** and select your `flyhigh` GitHub repository.
3. Vercel automatically detects **Vite**:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **"Deploy"**.
5. Within 45 seconds, your platform will be live on a free production URL (e.g., `https://flyhigh-aviation.vercel.app`).

---

## Option 2: 1-Click Drag-and-Drop Deployment via Netlify

If you prefer not to use Git initially, you can deploy your pre-built `/dist` directory directly:

1. In your terminal, run the build command:
   ```bash
   cd /Users/home/Public/flyhigh
   npm run build
   ```
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
3. Drag and drop the `dist/` folder into the Netlify Drop box.
4. Your site will instantly go live with free SSL.

---

## Step 3: Setting Up a Custom Domain (Optional)

If you acquire a custom domain (e.g., `flyhighjets.com` or `aerocharter.in`):
1. In your Vercel/Netlify dashboard, go to **Settings** $\rightarrow$ **Domains**.
2. Enter your custom domain name.
3. Update your domain registrar's DNS records (CNAME pointing to Vercel/Netlify).
4. Free automated SSL certificates (HTTPS) are provisioned automatically.
