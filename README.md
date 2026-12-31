# Sandeep Reddy k — Portfolio

A single-page developer portfolio showcasing my Java full stack and IoT projects, technical skills, development process, and contact form.

**Live site:** https://sandeep-reddy-k-portfolio.vercel.app/

## Tech Stack
- React 19
- Vite
- Tailwind CSS 4
- Framer Motion
- AOS (Animate On Scroll)
- EmailJS
- WebGL (fluid splash cursor)

## Run Locally
```bash
npm install
npm run dev
npm run build
```

## Environment Variables
Create a `.env.local` file in the project root (ignored by Git) with your EmailJS credentials to enable direct email submissions from the contact form:

- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`

If these variables are omitted or left as placeholders, the contact form falls back to opening the visitor's default email client.

## Credits
Built during the placement training program at [TAP Academy](https://thetapacademy.com/) (full-stack development, AI and augmented reality training).
