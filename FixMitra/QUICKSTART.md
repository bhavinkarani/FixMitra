# Quick Start Guide - FixMitra

## 🚀 Installation & Setup

### 1. **Install Dependencies**
```bash
cd d:\bhavin\FixMitra\FixMitra
npm install
```

### 2. **Configure Email (Optional but Recommended)**

Create a `.env.local` file in the root directory:

**For Gmail:**
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=465
EMAIL_SECURE=true
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_FROM=noreply@fixmitra.com
EMAIL_TO=support@fixmitra.com
```

> Note: For Gmail, use App Password not your regular password. See: https://support.google.com/accounts/answer/185833

**For Other Providers:**
Check `.env.example` for configuration examples.

### 3. **Start Development Server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📍 Site Navigation

### Main Pages
- **Home** → `/` - Hero and service overview
- **Services** → `/services` - Service categories
- **Mobile Repairs** → `/services/mobile` - 9 mobile services
- **Laptop Service** → `/services/laptop` - 9 laptop services
- **Tablet Repair** → `/services/tablet` - 9 tablet services
- **Kitchen Appliances** → `/services/kitchen-appliances` - 9 kitchen services
- **About** → `/about` - Company information
- **Contact** → `/contact` - Contact form

### API Endpoints
- **POST** `/api/contact` - Submit contact form (sends email)

## 🎨 Design System

### Colors (Matching Logo)
- 🟠 Orange: `#FF6B35` (CTA buttons)
- 🟢 Green: `#22C55E` (Accents, hover)
- 🟡 Cream: `#FEF3C7` (Backgrounds)

### Component Types
- **FloatingTile**: Clickable cards with animations → service category pages
- **ServiceCard**: Static information cards
- **Header**: Navigation bar with logo
- **Footer**: Links and company info

## 📧 Email Features

### Contact Form Email Flow
1. User fills form on `/contact`
2. Form submits to `/api/contact` endpoint
3. Backend validates and sends email
4. Email sent to `EMAIL_TO` (admin)
5. Confirmation email sent to user
6. Success message displayed on form

### No Email Setup?
If email is not configured, form still works but emails won't send. Console will show error.

## 🛠️ Common Tasks

### Add New Service Category
1. Create folder: `app/services/category-name/`
2. Create `page.tsx` with category content
3. Add tile to `/services` page
4. Add tile to home page if needed

### Customize Colors
Edit `tailwind.config.ts` to change Tailwind theme colors.

### Add Page
Create new file: `app/newpage/page.tsx`
Automatically creates route: `/newpage`

## ✅ Verification Checklist

- [ ] Development server starts: `npm run dev`
- [ ] Home page loads: `http://localhost:3000`
- [ ] Navigation links work
- [ ] "Book a Service" buttons navigate to contact
- [ ] Contact form displays
- [ ] No console errors
- [ ] Floating tiles animate on hover
- [ ] Responsive on mobile (use DevTools)

## 📊 Building for Production

```bash
npm run build
```

This creates an optimized production build in `.next/`

### Deploy to Vercel:
1. Push to GitHub
2. Import repo on Vercel.com
3. Add environment variables
4. Deploy automatically

## 🔗 Important Links

- **FixMitra Site**: http://localhost:3000 (local)
- **API Contact**: http://localhost:3000/api/contact (POST only)
- **Services Page**: http://localhost:3000/services

## 💡 Tips

1. **Hot Reload**: Changes auto-reload during `npm run dev`
2. **TypeScript**: Get autocomplete - use `.ts` for type safety
3. **Components**: Reusable in `app/components/`
4. **Styles**: Use Tailwind utility classes
5. **No Database?**: Contact form still works, just no persistence

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Port 3000 in use | `npm run dev -- -p 3001` |
| Emails not sending | Check `.env.local` file exists with correct credentials |
| Build fails | Run `npm install` then `npm run build` |
| Import errors | Ensure files are in correct directories |
| No TypeScript errors | Run `npx tsc --noEmit` to check |

## 📞 Support

Check:
- `.env.example` - Email configuration help
- `UPDATES.md` - Recent changes
- `README.md` - Full documentation
- Console errors - Browser dev tools (F12)

---

**Ready to go?** Start the dev server with `npm run dev` 🚀
