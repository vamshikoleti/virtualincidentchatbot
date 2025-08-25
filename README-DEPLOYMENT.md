# 🚀 Deployment Guide - Incident Assistant

## Free Hosting Options

### Option 1: Railway (Recommended) - Full Stack

**Step 1: Prepare for Railway**
1. Install Railway CLI: `npm install -g @railway/cli`
2. Login: `railway login`

**Step 2: Deploy Backend**
```bash
cd incident-assistant
railway init
railway up
```

**Step 3: Deploy Frontend**
```bash
cd frontend
railway init
railway up
```

**Step 4: Set Environment Variables**
In Railway dashboard:
- `DATABASE_URL`: Your PostgreSQL connection string
- `REDIS_URL`: Your Redis connection string
- `CORS_ALLOW_ORIGINS`: Your frontend URL

### Option 2: Render - Full Stack

**Step 1: Create Render Account**
1. Go to [render.com](https://render.com)
2. Sign up with GitHub

**Step 2: Deploy Backend**
1. Connect your GitHub repo
2. Select "Web Service"
3. Build Command: `pip install -r requirements.txt`
4. Start Command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`

**Step 3: Deploy Frontend**
1. Create another Web Service
2. Build Command: `npm install && npm run build`
3. Start Command: `serve -s build -l $PORT`

### Option 3: Fly.io - Production Ready

**Step 1: Install Fly CLI**
```bash
curl -L https://fly.io/install.sh | sh
fly auth signup
```

**Step 2: Deploy**
```bash
fly launch
fly deploy
```

### Option 4: Netlify + Railway (Hybrid)

**Frontend on Netlify:**
1. Go to [netlify.com](https://netlify.com)
2. Connect GitHub repo
3. Build settings:
   - Build command: `cd frontend && npm install && npm run build`
   - Publish directory: `frontend/build`

**Backend on Railway:**
Follow Railway deployment steps above.

## Environment Variables

Set these in your hosting platform:

```env
DATABASE_URL=postgresql://username:password@host:port/database
REDIS_URL=redis://username:password@host:port
CORS_ALLOW_ORIGINS=https://your-frontend-domain.com
```

## Database Setup

### Railway PostgreSQL
1. Add PostgreSQL service in Railway
2. Copy connection string to environment variables

### Render PostgreSQL
1. Create PostgreSQL service in Render
2. Use the provided connection string

### External Database (ElephantSQL)
1. Sign up at [elephantsql.com](https://elephantsql.com)
2. Create free PostgreSQL instance
3. Use connection string in environment variables

## Custom Domain Setup

### Railway
1. Go to your service settings
2. Click "Custom Domains"
3. Add your domain
4. Update DNS records

### Render
1. Go to service settings
2. Add custom domain
3. Update DNS records

## Monitoring & Logs

### Railway
- View logs: `railway logs`
- Monitor: Railway dashboard

### Render
- View logs: Render dashboard
- Monitor: Built-in monitoring

## Cost Optimization

### Railway
- Free tier: $5/month credit
- Optimize: Use smaller containers

### Render
- Free tier: Sleeps after inactivity
- Optimize: Keep services active

### Fly.io
- Free tier: 3 shared-cpu VMs
- Optimize: Use shared-cpu instances

## Troubleshooting

### Common Issues:
1. **Build failures**: Check Dockerfile paths
2. **Database connection**: Verify connection strings
3. **CORS errors**: Update CORS_ALLOW_ORIGINS
4. **Port issues**: Use $PORT environment variable

### Debug Commands:
```bash
# Railway
railway logs
railway status

# Render
# Check dashboard logs

# Fly.io
fly logs
fly status
```

## Security Considerations

1. **Environment Variables**: Never commit secrets
2. **HTTPS**: All platforms provide automatic HTTPS
3. **CORS**: Restrict to your frontend domain
4. **Database**: Use strong passwords
5. **API Keys**: Rotate regularly

## Performance Tips

1. **Database**: Use connection pooling
2. **Caching**: Enable Redis caching
3. **CDN**: Use platform CDN for static assets
4. **Compression**: Enable gzip compression
5. **Monitoring**: Set up alerts for downtime
