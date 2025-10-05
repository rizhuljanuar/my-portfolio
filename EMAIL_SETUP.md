# Email Setup Instructions

## Current Implementation
The contact form is currently configured with **fallback logging**. This means:
- Email submissions are logged to the console
- Form still shows success message to users
- No third-party email service is required

## For Real Email Sending (Optional)

### Option 1: Resend (Recommended)
1. Sign up at [https://resend.com](https://resend.com)
2. Get your API key from dashboard
3. Update `.env` file:
```bash
RESEND_API_KEY=your_resend_api_key_here
```

### Option 2: Other Email Services
You can modify `server/api/send-email.post.ts` to use:
- Nodemailer
- SendGrid
- Mailgun
- Or any other email service

### Option 3: Static Hosting
If you're using static hosting (Netlify, Vercel, GitHub Pages), you'll need to:
1. Deploy to a server that supports serverless functions
2. Or use a separate backend service

## Current Behavior
- ✅ Form validation
- ✅ Loading states
- ✅ Success/error messages
- ✅ Console logging (fallback)
- ⚠️ Real email requires API key setup

## Testing
The contact form will work immediately in development with console logging. For real emails, add the Resend API key.