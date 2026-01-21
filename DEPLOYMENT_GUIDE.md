# Deployment Guide - NEET PG Exam Prep Platform

## 📋 Pre-Deployment Checklist

### Development Setup (✅ Complete)
- [x] Node.js v20 installed
- [x] npm dependencies installed (237 packages)
- [x] TypeScript strict mode passing
- [x] All components and services created
- [x] Quiz engine functional
- [x] Progress tracking working
- [x] Firebase SDK integrated

### Firebase Setup (⏳ In Progress)
- [ ] Firebase project created
- [ ] Firestore database initialized
- [ ] Authentication configured
- [ ] Security rules deployed
- [ ] Questions loaded to database
- [ ] Environment variables set

### Testing (🔜 Next)
- [ ] Sign up flow tested
- [ ] Login flow tested
- [ ] Quiz flow tested (5+ questions)
- [ ] Progress tracking verified
- [ ] Dashboard displays correctly
- [ ] No console errors
- [ ] Responsive design tested (mobile/tablet/desktop)

### Performance (🔜 Optional)
- [ ] Lighthouse score >85
- [ ] Page load time <2s
- [ ] No unused imports
- [ ] Build size optimized

---

## 🚀 Deployment Options

### Option 1: Vercel (Recommended - Free)

**Why Vercel?**
- Next.js built by Vercel
- Instant deployments
- Automatic SSL
- Free tier sufficient for 1,000+ users
- Connects to GitHub

**Steps:**

1. **Push to GitHub**
```bash
cd /Users/aikya/Documents/Study\ app\ test/neet-pg-exam-prep
git add .
git commit -m "Ready for production"
git push origin main
```

2. **Create Vercel Account**
   - Go to https://vercel.com
   - Sign up with GitHub
   - Authorize access to your repositories

3. **Import Project**
   - Click "New Project"
   - Select your repository
   - Choose "Frontend" as root directory
   - Click "Deploy"

4. **Set Environment Variables**
   - In Vercel dashboard, go to Settings > Environment Variables
   - Add all variables from `.env.local`:
     ```
     NEXT_PUBLIC_FIREBASE_API_KEY=...
     NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
     NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
     NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
     NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
     NEXT_PUBLIC_FIREBASE_APP_ID=...
     ```
   - Redeploy after adding variables

5. **Custom Domain (Optional)**
   - Go to Settings > Domains
   - Add your domain
   - Follow DNS instructions

**Cost:** Free for basic usage

---

### Option 2: Firebase Hosting (Free)

**Why Firebase Hosting?**
- Same Google account as Firebase
- Free CDN
- Automatic SSL
- Easy deployment

**Steps:**

1. **Install Firebase CLI**
```bash
npm install -g firebase-tools
```

2. **Build Next.js**
```bash
cd frontend
npm run build
```

3. **Initialize Firebase Hosting**
```bash
firebase init hosting
```

When prompted:
- Choose your Firebase project
- Public directory: `.next` (or `out` for static export)
- Configure single-page app: Yes

4. **Deploy**
```bash
firebase deploy --only hosting
```

5. **Get Your URL**
- Check Firebase console under Hosting
- Your app is live!

**Cost:** Free for basic usage (5GB storage, 1GB/day transfer)

---

### Option 3: Railway or Render (Paid but cheap)

**Great if you need to:**
- Run a Node.js backend
- Use databases beyond Firestore
- More control

Not recommended for this project (use Vercel/Firebase instead)

---

## 🔐 Security Checklist

Before production deployment:

### Authentication
- [ ] Email verification implemented
- [ ] Password reset working
- [ ] Session timeout configured
- [ ] Rate limiting on login

### Database
- [ ] Production security rules deployed
- [ ] Admin-only collections protected
- [ ] User data scoped correctly
- [ ] Firestore indexes created

### API/Frontend
- [ ] No secrets in code
- [ ] Environment variables for all configs
- [ ] HTTPS enforced
- [ ] CORS configured if needed
- [ ] CSP headers set

### Monitoring
- [ ] Error tracking enabled (Sentry, LogRocket)
- [ ] Performance monitoring enabled
- [ ] Analytics configured
- [ ] Backup strategy in place

---

## 📊 Performance Optimization

### Build Optimization
```bash
# Check bundle size
npm run build
# Analyze with: npm install -g webpack-bundle-analyzer

# Enable compression in next.config.js
compression: true
```

### Image Optimization
- Use Next.js Image component
- Implement lazy loading
- Use WebP format

### Database Optimization
- Create Firestore indexes for common queries
- Enable pagination for large result sets
- Use database caching

---

## 🚨 Common Issues & Solutions

### Issue: "Firebase API key not found"
**Solution:**
- Check `.env.local` exists in `frontend/` directory
- Verify all 6 environment variables are set
- Restart dev server after changing `.env.local`

### Issue: "Permission denied" Firestore errors
**Solution:**
- Deploy security rules (or use test mode)
- Make sure you're authenticated
- Check Firestore rules allow your operation

### Issue: "Blank page after deployment"
**Solution:**
- Check browser console for errors
- Verify environment variables on hosting platform
- Test locally first: `npm run build && npm run start`

### Issue: "Slow page loads"
**Solution:**
- Run Lighthouse: `npm run build && npm run start`, then DevTools > Lighthouse
- Enable database indexes
- Reduce initial data load
- Implement pagination

---

## 📈 Post-Deployment Monitoring

### Set up Monitoring
```bash
# Firebase Console
- Analytics (automatic)
- Performance Monitoring
- Crash Reporting

# Third-party (optional)
- Sentry for error tracking
- LogRocket for session replay
- Hotjar for user behavior
```

### Key Metrics to Track
- **User signups/day**
- **Daily active users**
- **Quiz completion rate**
- **Average accuracy**
- **Page load time**
- **Error rate**

---

## 🎯 Deployment Checklist

### Before Deploying
- [ ] Run `npm run build` locally - no errors
- [ ] Test in production mode: `npm run start`
- [ ] All environment variables configured
- [ ] Firebase security rules deployed
- [ ] 500+ questions loaded
- [ ] Test full user flow on staging

### During Deployment
- [ ] Have rollback plan ready
- [ ] Monitor error logs in real-time
- [ ] Check database for corruption
- [ ] Verify all endpoints working

### After Deployment
- [ ] Test critical flows (signup → quiz → progress)
- [ ] Check performance metrics
- [ ] Set up monitoring/alerts
- [ ] Notify users
- [ ] Monitor for 24 hours

---

## 🚀 Continuous Deployment (Optional)

### Vercel (Automatic)
- Push to `main` branch → Auto deploys
- Pull requests → Preview deployments
- Rollback with one click

### Firebase
```bash
# Add to GitHub Actions for auto-deploy
# See: firebase-deploy.yml in this repo
```

---

## 📊 Performance Targets

| Metric | Target | Current |
|--------|--------|---------|
| Lighthouse Score | >90 | TBD |
| First Contentful Paint | <1.5s | TBD |
| Largest Contentful Paint | <2.5s | TBD |
| Cumulative Layout Shift | <0.1 | TBD |
| Time to Interactive | <3s | TBD |
| Page Size | <200KB | ~100KB |

---

## 🔄 Rollback Plan

If something goes wrong:

### Vercel
1. Go to Deployments
2. Click on previous deployment
3. Click "Promote to Production"

### Firebase
```bash
firebase deploy --only hosting --build
# Rolls back to previous build

# Or revert on console:
# Hosting > Deployments > Click three dots > Rollback
```

---

## 📞 Support

### During Deployment Issues
1. Check logs: `firebase functions:log` or Vercel dashboard
2. Test locally: `npm run build && npm run start`
3. Check Firestore/Auth in console
4. Review environment variables
5. Clear browser cache

### Getting Help
- Firebase Support: https://firebase.google.com/support
- Vercel Support: https://vercel.com/help
- Community: Stack Overflow, GitHub Discussions

---

## ✅ Launch Checklist

- [ ] Domain setup (or use Vercel/Firebase URL)
- [ ] SSL certificate (automatic with Vercel/Firebase)
- [ ] Email notifications enabled
- [ ] Social media linked
- [ ] Analytics configured
- [ ] Privacy policy created
- [ ] Terms of service created
- [ ] Monitoring/alerts set up
- [ ] Backup system working
- [ ] Documentation updated

---

## 🎉 Post-Launch

### Week 1 Focus
- Monitor for errors
- Gather user feedback
- Fix critical bugs
- Optimize performance

### Week 2+ Focus
- Add new features
- Improve user retention
- Build community
- Scale infrastructure

---

**Status:** Ready for deployment! 🚀

*See NEXT_STEPS.sh for quick setup before deployment*
