# 🌸 Aluune - Premium Skincare E-commerce Platform

A modern, full-featured e-commerce website for Aluune, a premium skincare brand inspired by heritage and powered by science. Built with React, TypeScript, and Firebase.

![Aluune](https://img.shields.io/badge/Aluune-Premium%20Skincare-pink)
![React](https://img.shields.io/badge/React-18.3-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue)
![Firebase](https://img.shields.io/badge/Firebase-11.1-orange)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38bdf8)

## 🎥 Live Demo

🔗 **[Visit Live Website](https://your-live-demo-url.com)** (Add your deployed URL here)

## 📸 Screenshots

### Homepage

![Homepage](screenshots/homepage.png)

### Product Page

![Product Page](screenshots/product-page.png)

### Admin Dashboard

![Admin Dashboard](screenshots/admin-dashboard.png)

## ✨ Features

### 🛍️ Customer Features

- **Dynamic Product Catalog** - Browse sunscreens, moisturizers, and serums with detailed product pages
- **Shopping Cart & Wishlist** - Full cart management with persistent storage
- **User Authentication** - Secure Firebase authentication with email/password
- **Order Management** - Complete checkout process with order tracking
- **Coupon System** - Apply discount codes at checkout
- **Rewards Program** - Earn points on purchases and birthday discounts
- **Blog Section** - Skincare tips and brand stories
- **Responsive Design** - Seamless experience across all devices
- **Smooth Animations** - Framer Motion powered transitions
- **SEO Optimized** - Meta tags, sitemap, and robots.txt

### 🎨 Design Features

- **Heritage-Inspired UI** - Elegant design with Playfair Display and Inter fonts
- **Custom Color Palette** - Dusty Blue, Blush Pink, and Sage Green theme
- **Image Carousels** - Hero sections with auto-rotating slides
- **Interactive Components** - Hover effects, transitions, and micro-interactions
- **Dark Mode Footer** - Matte black finish with smooth animations

### 👨‍💼 Admin Panel

- **Product Management** - Add, edit, and delete products
- **Order Management** - View and manage customer orders
- **User Management** - View registered users and their details
- **Coupon Management** - Create and manage discount codes
- **Blog Management** - Create and publish blog posts
- **Protected Routes** - Secure admin authentication

### 📧 Communication

- **Contact Form** - PHP-based email service integration
- **Order Confirmation Emails** - Automated order notifications
- **Newsletter Subscription** - Community email collection
- **Auth Emails** - Welcome and verification emails

### 🧪 Key Ingredients Featured

- **Rice Extract** - Brightening & Moisturizing heritage ingredient
- **Centella Asiatica** - Calming & Healing botanical
- **Niacinamide** - Pore Control & Brightening powerhouse
- **Hyaluronic Acid** - Deep Hydration & Plumping
- **Green Tea** - Antioxidant & Soothing protection
- **Almonds** - Nourishing & Vitamin E Rich natural treasure

## 🚀 Tech Stack

### Frontend

- **React 18.3** - Modern UI library
- **TypeScript 5.6** - Type-safe development
- **Vite** - Lightning-fast build tool
- **Tailwind CSS 3.4** - Utility-first styling
- **Framer Motion** - Smooth animations
- **React Router DOM** - Client-side routing
- **Shadcn/ui** - Beautiful UI components
- **Lucide React** - Modern icon library

### Backend & Services

- **Firebase 11.1** - Authentication and Firestore database
- **PHP Email Service** - Contact and order emails
- **TanStack Query** - Server state management

### Development Tools

- **ESLint** - Code linting
- **TypeScript** - Type checking
- **Vitest** - Unit testing
- **Git** - Version control

## 📦 Installation

### Prerequisites

- Node.js (v18 or higher)
- npm or bun package manager
- Firebase account
- PHP environment (for email services)

### Setup Instructions

1. **Clone the repository**

```bash
git clone https://github.com/RITESH-CHAUHAN2005/Aluune-End-to-End-Developed-Website.git
cd Aluune-End-to-End-Developed-Website
```

2. **Install dependencies**

```bash
npm install
# or
bun install
```

3. **Firebase Setup**

Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)

Create `.env` file in the root directory:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

4. **Initialize Firestore Database**

Run the seed scripts to populate initial data:

```bash
# This will create sample products and coupons
npm run dev
# Then visit the site and data will auto-seed
```

5. **Email Service Setup**

Configure PHP email settings in `public/api/email-config.php`:

```php
$smtp_host = 'your_smtp_host';
$smtp_username = 'your_email@domain.com';
$smtp_password = 'your_password';
```

See [EMAIL_SETUP.md](EMAIL_SETUP.md) for detailed instructions.

6. **Start Development Server**

```bash
npm run dev
```

Visit `http://localhost:5173`

## 📁 Project Structure

```
aluune/
├── public/
│   ├── api/                    # PHP email endpoints
│   ├── robots.txt             # SEO robots file
│   └── sitemap.xml            # SEO sitemap
├── src/
│   ├── assets/                # Images and media
│   ├── components/            # React components
│   │   ├── ui/               # Shadcn UI components
│   │   ├── sections/         # Homepage sections
│   │   └── admin/            # Admin components
│   ├── contexts/              # React contexts
│   │   ├── AuthContext.tsx   # User authentication
│   │   ├── CartContext.tsx   # Shopping cart
│   │   └── AdminAuthContext.tsx
│   ├── lib/                   # Utilities & services
│   │   ├── firebase.ts       # Firebase config
│   │   ├── products.ts       # Product management
│   │   ├── orders.ts         # Order management
│   │   └── emailService.ts   # Email integration
│   ├── pages/                 # Route pages
│   │   ├── Index.tsx         # Homepage
│   │   ├── Shop.tsx          # Products page
│   │   ├── Product.tsx       # Product details
│   │   ├── Cart.tsx          # Shopping cart
│   │   ├── Checkout.tsx      # Checkout page
│   │   └── admin/            # Admin pages
│   ├── hooks/                 # Custom React hooks
│   ├── App.tsx               # Main app component
│   └── main.tsx              # Entry point
├── .env                       # Environment variables
├── tailwind.config.ts        # Tailwind configuration
├── vite.config.ts            # Vite configuration
└── package.json              # Dependencies
```

## 🎯 Available Scripts

```bash
# Development
npm run dev              # Start dev server

# Build
npm run build           # Build for production
npm run preview         # Preview production build

# Testing
npm run test            # Run tests
npm run test:ui         # Run tests with UI

# Linting
npm run lint            # Check code quality
```

## 🔐 Admin Access

Default admin credentials (change these in production):

- Email: `admin@aluune.com`
- Password: Set via Firebase Authentication

Admin routes are protected and accessible at `/admin/*`

## 🎨 Design System

### Colors

- **Primary (Dusty Blue)**: `hsl(200 25% 55%)`
- **Secondary (Blush Pink)**: `hsl(10 55% 85%)`
- **Accent (Sage Green)**: `hsl(145 20% 75%)`
- **Background**: `hsl(40 20% 97%)`
- **Foreground**: `hsl(220 20% 20%)`

### Typography

- **Headings**: Playfair Display (Serif)
- **Body**: Inter (Sans-serif)

### Animations

- Smooth scroll behavior
- Framer Motion transitions
- Staggered section animations
- Hover effects on cards and buttons

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The `dist` folder will contain optimized production files.

### Deploy to Hosting

**Option 1: Firebase Hosting**

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

**Option 2: Vercel/Netlify**

- Connect your GitHub repository
- Set build command: `npm run build`
- Set output directory: `dist`
- Add environment variables

### Important Notes

- Ensure Firebase security rules are properly configured
- Set up CORS for PHP email endpoints
- Configure domain for production emails
- Enable Firebase Authentication providers

## 📧 Email Configuration

See detailed guides:

- [EMAIL_SETUP.md](EMAIL_SETUP.md) - Email service configuration
- [STOP_SPAM_EMAILS.md](STOP_SPAM_EMAILS.md) - Prevent spam emails
- [COUPON_SETUP.md](COUPON_SETUP.md) - Coupon system setup

## 🔒 Security Features

- Firebase Authentication
- Protected admin routes
- Environment variable configuration
- Input validation and sanitization
- Secure payment processing ready
- HTTPS recommended for production

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is proprietary and confidential. Unauthorized copying or distribution is prohibited.

## 👨‍💻 Developer

**Ritesh Chauhan**

- GitHub: [@RITESH-CHAUHAN2005](https://github.com/RITESH-CHAUHAN2005)
- Portfolio: [Your Portfolio URL]
- LinkedIn: [Your LinkedIn URL]

## 🌟 Recent Updates

- ✅ Updated ingredient information with Almonds replacing Ceramides
- ✅ Enhanced product imagery with optimized asset management
- ✅ Improved ingredient section UI across homepage and dedicated page
- ✅ Added comprehensive product catalog with detailed images
- ✅ Implemented responsive design improvements

## 🙏 Acknowledgments

- Design inspiration from premium skincare brands
- Shadcn/ui for beautiful components
- Firebase for backend infrastructure
- Tailwind CSS for styling system

## 📞 Support

For support, email info@aluune.com or visit our [Contact Page](https://aluune.com/contact)

---

**Built with ❤️ for Aluune - Where Heritage Meets Science**
