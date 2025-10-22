# 📦 Admin Dashboard - Local Setup Guide

## Quick Start Guide

Follow these steps to run your admin dashboard locally on your machine.

---

## 📋 Prerequisites

Install these before starting:

1. **Node.js** (v16 or higher)
   - Download: https://nodejs.org/
   - To check: `node --version`

2. **VS Code** (or any code editor)
   - Download: https://code.visualstudio.com/

---

## 🚀 Setup Instructions

### Step 1: Create Project Folder

```bash
mkdir admin-dashboard
cd admin-dashboard
```

### Step 2: Initialize React App

```bash
npx create-react-app frontend
cd frontend
```

### Step 3: Install Required Dependencies

```bash
npm install @radix-ui/react-avatar @radix-ui/react-slot lucide-react class-variance-authority clsx tailwind-merge axios react-router-dom
npm install -D tailwindcss postcss autoprefixer @craco/craco
npx tailwindcss init -p
```

### Step 4: Configure Tailwind CSS

Create `craco.config.js` in the frontend folder:

```javascript
module.exports = {
  style: {
    postcss: {
      plugins: [require('tailwindcss'), require('autoprefixer')],
    },
  },
};
```

Update `tailwind.config.js`:

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)'
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))'
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))'
        },
      }
    }
  },
  plugins: [],
};
```

### Step 5: Create Project Structure

Create these folders inside `src/`:
```
src/
├── components/
│   └── ui/
├── pages/
└── (existing files)
```

### Step 6: Add UI Components

Create `src/components/ui/avatar.jsx`:
```jsx
import * as React from "react"
import { cn } from "../../lib/utils"

const Avatar = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full",
      className
    )}
    {...props}
  />
))
Avatar.displayName = "Avatar"

const AvatarImage = React.forwardRef(({ className, ...props }, ref) => (
  <img
    ref={ref}
    className={cn("aspect-square h-full w-full", className)}
    {...props}
  />
))
AvatarImage.displayName = "AvatarImage"

const AvatarFallback = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex h-full w-full items-center justify-center rounded-full bg-gray-200",
      className
    )}
    {...props}
  />
))
AvatarFallback.displayName = "AvatarFallback"

export { Avatar, AvatarImage, AvatarFallback }
```

Create `src/components/ui/card.jsx`:
```jsx
import * as React from "react"
import { cn } from "../../lib/utils"

const Card = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-lg border bg-white shadow-sm relative",
      className
    )}
    {...props}
  />
))
Card.displayName = "Card"

export { Card }
```

Create `src/components/ui/button.jsx`:
```jsx
import * as React from "react"
import { cn } from "../../lib/utils"

const Button = React.forwardRef(({ className, variant = "default", size = "default", ...props }, ref) => {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-md font-medium transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50",
        {
          "bg-gray-900 text-white hover:bg-gray-800": variant === "default",
          "border border-gray-300 bg-white hover:bg-gray-100": variant === "outline",
        },
        {
          "h-10 px-4 py-2": size === "default",
          "h-8 px-3 text-xs": size === "sm",
        },
        className
      )}
      ref={ref}
      {...props}
    />
  )
})
Button.displayName = "Button"

export { Button }
```

Create `src/components/ui/input.jsx`:
```jsx
import * as React from "react"
import { cn } from "../../lib/utils"

const Input = React.forwardRef(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  )
})
Input.displayName = "Input"

export { Input }
```

Create `src/lib/utils.js`:
```javascript
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
```

### Step 7: Copy Main Files

Copy the content of these files from the code provided above:
- `src/App.js`
- `src/App.css`
- `src/index.css`
- `src/components/Sidebar.jsx`
- `src/pages/Dashboard.jsx`
- `src/pages/Products.jsx`

### Step 8: Update package.json Scripts

In `package.json`, update the scripts section:
```json
"scripts": {
  "start": "craco start",
  "build": "craco build",
  "test": "craco test"
}
```

### Step 9: Run the Application

```bash
npm start
```

Your app will open at `http://localhost:3000` 🎉

---

## 📁 Final Folder Structure

```
admin-dashboard/
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── ui/
    │   │   │   ├── avatar.jsx
    │   │   │   ├── button.jsx
    │   │   │   ├── card.jsx
    │   │   │   └── input.jsx
    │   │   └── Sidebar.jsx
    │   ├── lib/
    │   │   └── utils.js
    │   ├── pages/
    │   │   ├── Dashboard.jsx
    │   │   └── Products.jsx
    │   ├── App.js
    │   ├── App.css
    │   ├── index.js
    │   └── index.css
    ├── package.json
    ├── craco.config.js
    └── tailwind.config.js
```

---

## ✅ Features

- ✨ Dashboard with team cards
- 📊 Custom SVG charts (Sales, Tax, etc.)
- 🛍️ Products page with product grid
- 🎨 Beautiful pastel color design
- 🔄 Working navigation between pages
- 📱 Responsive design

---

## 🐛 Troubleshooting

**Port 3000 already in use:**
```bash
# Kill the process and restart
npx kill-port 3000
npm start
```

**Dependencies not installing:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

**CSS not loading:**
- Make sure Tailwind is properly configured
- Check that `index.css` has the Tailwind directives

---

## 📝 Notes

- All data is **mocked** (no backend required)
- Navigation works between Dashboard and Products pages
- Other sidebar items are placeholders
- Ready to extend with your own features!

---

## 🎨 Customization

To customize colors, fonts, or styling:
1. Edit `tailwind.config.js` for theme changes
2. Modify component files for layout changes
3. Update mock data in Dashboard.jsx and Products.jsx

---

## 📞 Need Help?

If you encounter any issues:
1. Check Node.js version: `node --version` (should be 16+)
2. Clear cache: `npm cache clean --force`
3. Reinstall dependencies: `rm -rf node_modules && npm install`

---

Happy coding! 🚀
