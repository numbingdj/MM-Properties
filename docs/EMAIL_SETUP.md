# Lead Email Setup

The consultation form sends submissions to `/api/leads`, which delivers them through Resend.

## 1. Create a Resend API key

Create an API key at Resend and copy it into the deployment environment.

## 2. Configure environment variables

Use `.env.local` locally:

```env
RESEND_API_KEY=re_your_api_key
RESEND_FROM_EMAIL=MM Properties <onboarding@resend.dev>
LEAD_NOTIFICATION_EMAIL=mmprops7@gmail.com
```

For production, add the same variables to the hosting provider.

## 3. Verify a sending domain

Before sending email to customers or using a branded from-address, verify a domain in Resend and set:

```env
RESEND_FROM_EMAIL=MM Properties <leads@mmproperty.in>
```

Until a domain is verified, `onboarding@resend.dev` may be used for testing where permitted.

## 4. Validate

Submit the consultation form and confirm an email arrives at `mmprops7@gmail.com`. If Resend rejects delivery, confirm the API key and verified sender domain.
