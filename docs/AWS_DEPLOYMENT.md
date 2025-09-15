# 🚀 AWS Deployment Guide - Simplest Method

Deploy your Candes.dev site to AWS in **under 15 minutes** using AWS Amplify.

## 🎯 **Option 1: AWS Amplify (RECOMMENDED - Easiest)**

### **Why AWS Amplify?**
✅ **One-click deployment** from GitHub  
✅ **Automatic builds** on every commit  
✅ **Built-in CDN** and SSL certificate  
✅ **Environment variables** management  
✅ **Custom domain** setup  
✅ **Free tier** available  

### **Step 1: Prepare Your Repository**

1. **Commit your code to GitHub:**
   ```bash
   cd /Users/jonathan/repos/candes1
   git add .
   git commit -m "Ready for AWS deployment"
   git push origin main
   ```

2. **Verify your files are ready:**
   - ✅ `amplify.yml` (build configuration)
   - ✅ `next.config.js` (optimized for production)
   - ✅ `.env.local` (local only - don't commit this!)

### **Step 2: Deploy with AWS Amplify**

1. **Go to AWS Amplify Console:**
   - Visit: [AWS Amplify Console](https://console.aws.amazon.com/amplify/home)
   - Click **"New app"** → **"Host web app"**

2. **Connect GitHub:**
   - Select **GitHub** as source
   - Authorize AWS Amplify to access your repositories
   - Select your `candes1` repository
   - Choose the `main` branch

3. **Configure Build Settings:**
   ```yaml
   # This will be auto-detected from your amplify.yml file
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm ci
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
   ```

4. **Set Environment Variables:**
   ```bash
   # In Amplify Console → Environment variables
   EMAIL_USER = jogule@gmail.com
   EMAIL_PASS = your-gmail-app-password-here
   ```

5. **Deploy:**
   - Click **"Save and deploy"**
   - Wait 5-10 minutes for build to complete
   - Get your live URL: `https://main.d1234567890.amplifyapp.com`

### **Step 3: Custom Domain (Optional)**

1. **Add your domain:**
   - In Amplify Console → Domain management
   - Click **"Add domain"**
   - Enter `candes.dev`

2. **DNS Configuration:**
   ```bash
   # If using Route 53 (easiest):
   # Amplify will automatically configure DNS
   
   # If using external DNS provider:
   # Add these CNAME records:
   # candes.dev → d1234567890.amplifyapp.com
   # www.candes.dev → d1234567890.amplifyapp.com
   ```

3. **SSL Certificate:**
   - Automatic with Route 53
   - Manual verification with external DNS

---

## 🎯 **Option 2: Vercel (Fastest Alternative)**

If you want the absolute easiest deployment (though not AWS):

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   cd /Users/jonathan/repos/candes1
   vercel
   ```

3. **Follow prompts:**
   - Link to GitHub account
   - Choose project settings
   - Deploy automatically

4. **Set environment variables:**
   ```bash
   vercel env add EMAIL_USER
   vercel env add EMAIL_PASS
   ```

---

## 🎯 **Option 3: AWS App Runner (Containerized)**

For more control but still simple:

1. **Create Dockerfile:**
   ```dockerfile
   FROM node:18-alpine
   
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci --only=production
   
   COPY . .
   RUN npm run build
   
   EXPOSE 3000
   CMD ["npm", "start"]
   ```

2. **Deploy to App Runner:**
   - AWS Console → App Runner
   - Create service from source code
   - Connect to GitHub repository

---

## ⚙️ **Production Environment Setup**

### **Email Configuration:**
```bash
# Production environment variables
EMAIL_USER=jogule@gmail.com
EMAIL_PASS=your-gmail-app-password

# Optional: Use AWS SES instead
# AWS_REGION=us-east-1
# AWS_ACCESS_KEY_ID=your-key
# AWS_SECRET_ACCESS_KEY=your-secret
```

### **Domain and SSL:**
- **AWS Route 53**: Automatic DNS management
- **Cloudflare**: External DNS with CDN
- **SSL Certificate**: Automatic with AWS Certificate Manager

### **Performance Optimizations:**
```javascript
// Already included in next.config.js
- Image optimization
- Compression
- Security headers  
- CDN caching
```

---

## 🚨 **Security Checklist**

### **Environment Variables:**
- ✅ Never commit `.env.local` to Git
- ✅ Set up production env vars in AWS Console
- ✅ Use different credentials for dev/prod
- ✅ Rotate API keys regularly

### **DNS Security:**
- ✅ Enable DNSSEC if possible
- ✅ Use CAA records for certificate authority
- ✅ Set up monitoring for DNS changes

### **Application Security:**
- ✅ Security headers (already configured)
- ✅ HTTPS redirect (automatic with Amplify)
- ✅ Rate limiting (can be added)
- ✅ Input validation (already implemented)

---

## 📊 **Cost Estimate**

### **AWS Amplify:**
```
Free Tier (12 months):
- 1,000 build minutes/month
- 5 GB storage
- 15 GB served/month

After free tier:
- ~$1-5/month for small sites
- $0.01 per build minute
- $0.023 per GB served
```

### **Additional Costs:**
```
Route 53 hosted zone: $0.50/month
Certificate Manager: FREE
CloudFront: FREE tier available
```

---

## 🔧 **Monitoring and Maintenance**

### **AWS CloudWatch:**
- Automatic monitoring included
- Error tracking and logging
- Performance metrics
- Uptime monitoring

### **Build Automation:**
- Automatic builds on Git push
- Build notifications via email/Slack
- Rollback capabilities
- Branch-based deployments

---

## 🚀 **Quick Start Commands**

```bash
# 1. Prepare for deployment
cd /Users/jonathan/repos/candes1
npm run build  # Test build locally
git add .
git commit -m "Production ready"
git push origin main

# 2. Deploy to AWS Amplify
# → Go to AWS Console
# → Follow steps above

# 3. Alternative: Deploy to Vercel
npm i -g vercel
vercel

# 4. Test your deployment
curl -I https://your-domain.com
# Should return 200 OK with security headers
```

---

## 🎊 **You're Live!**

After deployment, your site will be:
- ✅ **Fast**: Global CDN distribution
- ✅ **Secure**: HTTPS and security headers
- ✅ **Scalable**: Automatic scaling
- ✅ **Reliable**: 99.9% uptime SLA
- ✅ **Professional**: Custom domain with SSL

**Test your contact form** to make sure emails work in production!

Visit your live site and start converting visitors into clients! 🚀
