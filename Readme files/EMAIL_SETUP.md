# Email Backend Setup Instructions

## Problem
Your React development server (Vite) cannot execute PHP files. You need a PHP server running.

## Solution 1: Local PHP Server (For Testing)

### Step 1: Install PHP
If you don't have PHP installed:
- Download from: https://windows.php.net/download/
- Or use XAMPP: https://www.apachefriends.org/

### Step 2: Run PHP Server
Open a new PowerShell terminal and run:
```powershell
cd "C:\Users\adity\Downloads\aluune\remix-of-aluune-skin-sanctuary-main\public"
php -S localhost:8000
```

### Step 3: Update API URL
In `src/lib/emailService.ts`, change:
```typescript
const API_BASE_URL = 'http://localhost:8000/api';
```

### Step 4: Enable CORS in PHP Files
The PHP files already have CORS headers, so it should work.

---

## Solution 2: Mock Email Service (For Development)

Use a mock service that just logs to console instead of sending real emails during development.

---

## Solution 3: Deploy to Production

The PHP files will work automatically when you deploy to a web server that supports PHP (like cPanel, shared hosting, VPS with Apache/Nginx + PHP).

---

## For Production Deployment

1. Upload all files to your web server
2. Make sure PHP is enabled
3. Configure DNS records (SPF, DKIM, DMARC) for better email delivery
4. Test with mail-tester.com

---

## Quick Check

To test if PHP is installed, run in PowerShell:
```powershell
php -v
```

If you see PHP version, you're good to go with Solution 1.
