# Next.js

A modern Next.js 15 application built with TypeScript and Tailwind CSS.

## 🚀 Features

- **Next.js 15** - Latest version with improved performance and features
- **React 19** - Latest React version with enhanced capabilities
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development

## 🛠️ Installation

1. Install dependencies:
  ```bash
  npm install
  # or
  yarn install
  ```

2. Start the development server:
  ```bash
  npm run dev
  # or
  yarn dev
  ```
3. Open [http://localhost:4028](http://localhost:4028) with your browser to see the result.

## 📁 Project Structure

```
nextjs/
├── public/             # Static assets
├── src/
│   ├── app/            # App router components
│   │   ├── layout.tsx  # Root layout component
│   │   └── page.tsx    # Main page component
│   ├── components/     # Reusable UI components
│   ├── styles/         # Global styles and Tailwind configuration
├── next.config.mjs     # Next.js configuration
├── package.json        # Project dependencies and scripts
├── postcss.config.js   # PostCSS configuration
└── tailwind.config.js  # Tailwind CSS configuration

```

## 🧩 Page Editing

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

## 🎨 Styling

This project uses Tailwind CSS for styling with the following features:
- Utility-first approach for rapid development
- Custom theme configuration
- Responsive design utilities
- PostCSS and Autoprefixer integration

## 📦 Available Scripts

- `npm run dev` - Start development server on port 4028
- `npm run build` - Build the application for production
- `npm run start` - Start the development server
- `npm run serve` - Start the production server
- `npm run lint` - Run ESLint to check code quality
- `npm run lint:fix` - Fix ESLint issues automatically
- `npm run format` - Format code with Prettier

## 📱 Deployment

### Run locally

1. Install Node.js (version 18+ recommended).
2. Install dependencies:

  ```bash
  npm install
  ```

3. Start the development server:

  ```bash
  npm run dev
  ```

4. Open `http://localhost:4028` in your browser.

### Host on GitHub + Vercel (recommended)

This project is a Next.js app with API routes, so the best way to host it live is:

1. Create a GitHub repository for this project.
2. Initialize git locally and push your code:

  ```bash
  git init
  git add .
  git commit -m "Initial commit"
  git branch -M main
  git remote add origin https://github.com/<your-username>/<repo-name>.git
  git push -u origin main
  ```

3. Go to [https://vercel.com](https://vercel.com) and connect it to your GitHub account.
4. Import the repository and deploy it.
5. Vercel will give you a live URL like `https://<project-name>.vercel.app`.

### Supabase setup

This app uses Supabase for authentication and proposal storage.

1. Create a Supabase project at [https://app.supabase.com](https://app.supabase.com).
2. Create the following tables:
   - `proposals` with columns: `id` (uuid, primary key), `sender_name`, `recipient_name`, `message`, `countdown_date`, `slug`, `theme`, `music_choice`, `custom_music_url`, `photos` (jsonb), `published_at`.
   - `proposal_responses` with columns: `id` (uuid, primary key), `proposal_id`, `response`, `responded_at`.
3. Copy your Supabase URL and anon key into `.env`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://<your-project>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-anon-key>
```

4. Deploy to Vercel and add the same environment variables in your Vercel project settings.

### Why Supabase?

- It supports Next.js apps with server-side API routes.
- It automatically builds on every push to GitHub.
- It provides a live production URL and preview deploys.

### Build for production

  ```bash
  npm run build
  ```

## 📚 Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial

You can check out the [Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## 🙏 Acknowledgments

- Built with [Rocket.new](https://rocket.new)
- Powered by Next.js and React
- Styled with Tailwind CSS

Built with ❤️ on Rocket.new