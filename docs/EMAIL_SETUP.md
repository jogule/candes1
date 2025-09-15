# Email Setup Guide

Your contact form is now fully functional and will send emails to **jogule+candes@gmail.com**! 

## 🎉 What's Working

✅ **Contact Form**: Fully interactive with validation  
✅ **Bilingual Support**: Works in both English and Spanish  
✅ **Professional Emails**: Beautiful HTML emails with your branding  
✅ **Client Confirmations**: Automatic confirmation emails to inquirers  
✅ **Form Validation**: Real-time validation with error messages  
✅ **Loading States**: Professional UI with loading spinners  
✅ **Success Feedback**: Clear success messaging after submission  

## 📧 Email Features

### For You (jogule+candes@gmail.com):
- **Professional inquiry emails** with all form details
- **Recommended next steps** included in each email
- **Language detection** (shows if form was submitted in Spanish/English)
- **Beautiful HTML formatting** with your brand colors
- **Direct reply capability** - just hit reply to respond to the client

### For Your Clients:
- **Instant confirmation emails** in their preferred language
- **Clear next steps** and expectations
- **Professional branding** with candes.dev styling
- **24-hour response guarantee** messaging

## 🚀 Quick Setup (5 minutes)

### Option 1: Use Gmail SMTP (Recommended)

1. **Copy the environment template:**
   ```bash
   cp .env.local.template .env.local
   ```

2. **Get your Gmail App Password:**
   - Go to [Google Account Settings](https://myaccount.google.com)
   - Click **Security** → **2-Step Verification** 
   - Scroll down to **App passwords**
   - Generate new password for "Candes Website"
   - Copy the 16-character password

3. **Configure your `.env.local` file:**
   ```bash
   EMAIL_USER=jogule@gmail.com  # Your Gmail address
   EMAIL_PASS=abcd-efgh-ijkl-mnop  # Your app password (16 chars)
   ```

4. **Test it!** 
   - Visit your contact form
   - Fill out and submit
   - Check your email at jogule+candes@gmail.com

### Option 2: Use Development Mode (Testing)

If you want to test without sending real emails:

```bash
cd app/api/contact
mv route.ts route-prod.ts
mv dev-route.ts route.ts
```

This will log emails to console instead of sending them.

## 📋 Form Validation Rules

### Required Fields:
- ✅ **Full Name** (minimum 2 characters)
- ✅ **Work Email** (valid email format)
- ✅ **Target Outcome** (minimum 20 characters for quality)

### Optional Fields:
- Company name
- Role/Title

## 🎨 Email Templates

### Inquiry Email (to you):
```
🚀 New Inquiry - Candes.dev
Potential client interested in FDE services

Full Name: [Client Name]
Work Email: [Client Email] 
Company: [Company Name]
Role: [Role/Title]

Target Outcome (6-12 weeks):
[Detailed outcome description]

📋 Recommended Next Steps:
• Respond within 24 hours with availability
• Prepare discovery questions about tech environment  
• Send relevant case studies
• Schedule scoping sprint if good fit
```

### Confirmation Email (to client):
```
Thank you for your inquiry!
candes.dev

Hello [Client Name],

We've received your inquiry and appreciate your interest 
in our Forward Deployed Engineers services.

📅 What to expect next:
• We'll respond within 24 hours
• Schedule a 30-minute call to align on objectives
• If good fit, propose a scoping sprint (1-2 weeks)

Best regards,
The Candes.dev Team
```

## 🔧 Customization Options

### Change Email Address:
Update line 135 in `app/api/contact/route.ts`:
```typescript
to: 'your-new-email@domain.com',
```

### Modify Email Templates:
Edit the `htmlContent` and `confirmationHtml` variables in the same file.

### Add More Form Fields:
1. Update the form in `app/page.tsx`
2. Add validation in `lib/use-contact-form.ts`
3. Include in email template in `app/api/contact/route.ts`

## 🛡️ Security & Compliance

### Environment Variables:
- **Never commit `.env.local`** to git (already in .gitignore)
- **App passwords are safer** than your main Gmail password
- **Rotate passwords regularly** for security

### Spam Protection:
- Form includes **email validation**
- **Rate limiting** can be added if needed
- **Honeypot fields** can be added for bot protection

## 📈 Analytics & Monitoring

### Monitor Email Delivery:
```bash
# Check server logs for email status
npm run dev
# Look for console messages about email success/failure
```

### Track Form Submissions:
Add Google Analytics or similar tracking to the success callback in `lib/use-contact-form.ts`.

## ⚡ Alternative Email Services

### SendGrid (Scalable):
```typescript
// In app/api/contact/route.ts
import sgMail from '@sendgrid/mail';
sgMail.setApiKey(process.env.SENDGRID_API_KEY);
```

### Resend (Developer-friendly):
```typescript
import { Resend } from 'resend';
const resend = new Resend(process.env.RESEND_API_KEY);
```

### AWS SES (Enterprise):
```typescript
import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";
```

## 🚨 Troubleshooting

### Common Issues:

**"Failed to send inquiry"**
- Check your `.env.local` file exists and has correct credentials
- Verify your Gmail App Password is correct (16 characters)
- Ensure 2-Step Verification is enabled on Gmail

**Form validation errors:**
- Check browser console for JavaScript errors
- Verify all required fields are filled
- Make sure email format is valid

**Emails not arriving:**
- Check spam/junk folder
- Verify the destination email address
- Check server console for error messages

### Debug Mode:
```bash
# Enable development mode to see email content in console
cd app/api/contact
mv route.ts route-prod.ts
mv dev-route.ts route.ts
# Restart server and test form
```

## 🎊 You're All Set!

Your professional contact form is ready to convert visitors into clients. The system will:

1. **Validate** all form inputs
2. **Send you** a detailed inquiry email
3. **Send the client** a professional confirmation
4. **Display success** message with next steps
5. **Handle errors** gracefully with user feedback

Visit your contact form and test it out! 🚀
