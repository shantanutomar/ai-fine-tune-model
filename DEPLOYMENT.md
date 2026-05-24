# Deployment Guide

This guide walks you through deploying the OpenAI Fine-Tuning Platform to production using Vercel (frontend) and Railway (backend).

## Prerequisites

- GitHub account with this repository
- [Vercel account](https://vercel.com)
- [Railway account](https://railway.app)
- Both services should already be connected to your Git repository

## Backend Deployment (Railway)

### Step 1: Create Railway Project

1. Go to [Railway Dashboard](https://railway.app/dashboard)
2. Click "New Project"
3. Select "Deploy from GitHub repo"
4. Choose your repository
5. Select the `backend` directory as the root

### Step 2: Configure Environment Variables

In Railway project settings, add the following environment variable:

```
CORS_ORIGINS=https://your-frontend-domain.vercel.app
```

**Note:** Replace `your-frontend-domain.vercel.app` with your actual Vercel domain (you'll get this after deploying the frontend).

### Step 3: Deploy

Railway will automatically:
- Detect Python and install dependencies from `requirements.txt`
- Use the `Procfile` or `railway.toml` for the start command
- Assign a public domain (e.g., `your-app.up.railway.app`)

### Step 4: Note Your Backend URL

Save your Railway backend URL (e.g., `https://your-app.up.railway.app`). You'll need it for the frontend configuration.

---

## Frontend Deployment (Vercel)

### Step 1: Create Vercel Project

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Configure the build settings:
   - **Framework Preset:** Vite
   - **Root Directory:** `frontend`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`

### Step 2: Configure Environment Variables

In Vercel project settings, add:

```
VITE_API_URL=https://your-backend.up.railway.app
```

**Note:** Replace with your actual Railway backend URL from Step 4 above.

### Step 3: Deploy

Click "Deploy" and Vercel will:
- Install dependencies
- Build the Vite app
- Deploy to a public URL (e.g., `your-app.vercel.app`)

### Step 4: Update Backend CORS

After getting your Vercel URL, go back to Railway and update the `CORS_ORIGINS` environment variable to match your Vercel domain.

---

## Continuous Deployment

Both platforms support automatic deployments:

### Railway
- Pushes to `main` branch automatically trigger backend deployments
- Deployments typically take 2-5 minutes

### Vercel
- Pushes to `main` branch automatically trigger frontend deployments
- Deployments typically take 1-3 minutes
- Preview deployments are created for pull requests

---

## Post-Deployment Configuration

### Update CORS Origins

After deploying both services, ensure the backend's `CORS_ORIGINS` environment variable includes your Vercel domain:

```
CORS_ORIGINS=https://your-app.vercel.app,https://www.your-app.vercel.app
```

### Custom Domain (Optional)

#### Vercel Frontend
1. Go to Project Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions

#### Railway Backend
1. Go to Project Settings → Domains
2. Click "Generate Domain" or add custom domain
3. Update frontend's `VITE_API_URL` accordingly

---

## Monitoring & Logs

### Railway Backend Logs
- View real-time logs in Railway dashboard
- Check for any startup errors or runtime issues

### Vercel Frontend Logs
- View deployment logs in Vercel dashboard
- Check browser console for API connectivity issues

---

## Testing Deployment

1. Visit your Vercel frontend URL
2. Enter an OpenAI API key
3. Try generating training data
4. Check browser Network tab to verify API calls to Railway backend
5. Monitor Railway logs for incoming requests

---

## Troubleshooting

### CORS Errors
- Ensure Railway's `CORS_ORIGINS` includes your exact Vercel domain (with https://)
- Check for trailing slashes in URLs
- Redeploy backend after updating environment variables

### API Connection Failed
- Verify `VITE_API_URL` in Vercel points to Railway backend
- Ensure Railway backend is running (check logs)
- Test backend health endpoint: `https://your-backend.up.railway.app/health`

### Build Failures

**Backend (Railway):**
- Check `requirements.txt` for correct package versions
- Verify Python version in `runtime.txt`
- Review Railway build logs

**Frontend (Vercel):**
- Ensure `package.json` has correct dependencies
- Check build logs for TypeScript or Vite errors
- Verify `frontend` is set as root directory

### Environment Variables Not Working
- Ensure variable names are correct (case-sensitive)
- For Vercel, prefix with `VITE_` for client-side access
- Redeploy after updating environment variables

---

## Rollback

### Railway
- Go to Deployments tab
- Click on a previous successful deployment
- Click "Redeploy"

### Vercel
- Go to Deployments tab
- Find previous successful deployment
- Click "Promote to Production"

---

## Cost Optimization

### Railway
- Free tier: 500 hours/month
- Pay as you go after free tier
- Consider adding a sleep schedule for development environments

### Vercel
- Free tier: Unlimited deployments for personal projects
- Pro tier: $20/month for commercial use
- Bandwidth limits apply

---

## Security Checklist

- [ ] Backend uses HTTPS only (Railway provides this by default)
- [ ] Frontend uses HTTPS only (Vercel provides this by default)
- [ ] CORS is properly configured with exact domains
- [ ] API keys are never committed to Git
- [ ] Environment variables are set in platform dashboards, not in code
- [ ] Rate limiting is considered for production use

---

## Maintenance

### Regular Updates
- Monitor dependency security alerts on GitHub
- Update packages regularly: `npm update` (frontend) and `pip list --outdated` (backend)
- Test updates in preview deployments before merging to main

### Backup Strategy
- Export training data and model IDs regularly
- Document custom configurations
- Keep a local development environment synced

---

## Support

For deployment issues:
- [Vercel Documentation](https://vercel.com/docs)
- [Railway Documentation](https://docs.railway.app)
- [Project Issues](https://github.com/yourusername/ai-fine-tune-model/issues)
