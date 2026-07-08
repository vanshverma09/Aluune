# CRITICAL: How to Stop Emails from Going to Spam

## 🔴 REQUIRED DNS SETUP (MOST IMPORTANT!)

Without these DNS records, your emails WILL go to spam. You MUST add these to your domain's DNS settings:

### 1. SPF Record (REQUIRED)
**Type:** TXT  
**Name:** @  
**Value:** `v=spf1 a mx ip4:YOUR_SERVER_IP include:_spf.google.com ~all`

Replace `YOUR_SERVER_IP` with your actual server IP address.

### 2. DKIM Record (REQUIRED)
Contact your hosting provider (cPanel, Hostinger, etc.) to get your DKIM keys.

**Example:**  
**Type:** TXT  
**Name:** default._domainkey  
**Value:** (Provided by hosting provider)

### 3. DMARC Record (REQUIRED)
**Type:** TXT  
**Name:** _dmarc  
**Value:** `v=DMARC1; p=quarantine; rua=mailto:dmarc@aluune.com; pct=100; adkim=s; aspf=s`

---

## ✅ Code Improvements (DONE)

I've updated your PHP email files with:
- ✅ Plain text + HTML versions (multipart/alternative)
- ✅ Professional sender name
- ✅ List-Unsubscribe header
- ✅ Physical address in footer
- ✅ Proper MIME boundaries
- ✅ No spam trigger words (removed emojis from subject)
- ✅ Real email address (not noreply@)

---

## 🚀 BEST SOLUTION: Use SMTP Service

**PHP mail() function has LOW deliverability.** Use a professional SMTP service:

### Recommended Services:
1. **SendGrid** - Free 100 emails/day
2. **Amazon SES** - $0.10 per 1000 emails
3. **Mailgun** - Free 5000 emails/month
4. **Brevo (Sendinblue)** - Free 300 emails/day

### How to Use SendGrid (Example):

1. Sign up at sendgrid.com
2. Get API key
3. Install PHPMailer:
```bash
composer require phpmailer/phpmailer
```

4. Update PHP files to use SMTP instead of mail()

---

## 🧪 TEST YOUR EMAIL SETUP

### 1. Check DNS Records:
- https://mxtoolbox.com/SuperTool.aspx
- Enter: `aluune.com`
- Check SPF, DKIM, DMARC

### 2. Test Email Spam Score:
- https://www.mail-tester.com/
- Send test email to the address shown
- **Must score 8/10 or higher**

### 3. Check Blacklists:
- https://mxtoolbox.com/blacklists.aspx
- Make sure your IP/domain is not blacklisted

---

## 📋 DNS Setup Checklist

Go to your domain registrar (GoDaddy, Namecheap, etc.):

- [ ] Add SPF record
- [ ] Add DKIM record (get from hosting provider)
- [ ] Add DMARC record
- [ ] Verify MX records exist
- [ ] Wait 24-48 hours for DNS propagation
- [ ] Test at mail-tester.com

---

## ⚠️ IMPORTANT NOTES

1. **DNS changes take time** - Wait 24-48 hours after adding records
2. **SPF, DKIM, DMARC are MANDATORY** - Without these, Gmail/Outlook will mark as spam
3. **PHP mail() is unreliable** - Consider SMTP for better deliverability
4. **Warm up your domain** - Start by sending few emails, gradually increase
5. **Monitor bounce rates** - High bounces = spam reputation damage

---

## 🔧 Quick Fix Steps:

1. **Now:** Add DNS records (SPF, DKIM, DMARC)
2. **Wait:** 24-48 hours for DNS propagation
3. **Test:** Send test email to mail-tester.com
4. **Improve:** If score < 8/10, consider SMTP service
5. **Verify:** Check inbox delivery on Gmail, Outlook, Yahoo

---

## 📞 Need Help?

If emails still go to spam after DNS setup:
1. Share your mail-tester.com score
2. Check if your server IP is blacklisted
3. Consider switching to SMTP service (best solution)

**DNS records are 90% of the solution!**
