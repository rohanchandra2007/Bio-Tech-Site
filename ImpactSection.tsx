@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');

@layer base {
  :root {
    --background: 220 30% 5%;
    --foreground: 220 20% 97%;
    --card: 220 25% 8%;
    --card-foreground: 220 20% 97%;
    --popover: 220 25% 8%;
    --popover-foreground: 220 20% 97%;
    --primary: 174 65% 47%;
    --primary-foreground: 220 30% 5%;
    --secondary: 220 20% 14%;
    --secondary-foreground: 220 20% 97%;
    --muted: 220 20% 14%;
    --muted-foreground: 215 20% 70%;
    --accent: 174 65% 47%;
    --accent-foreground: 220 30% 5%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 0 0% 98%;
    --border: 220 15% 18%;
    --input: 220 15% 18%;
    --ring: 174 65% 47%;
    --radius: 0.75rem;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  
  html {
    scroll-behavior: smooth;
  }
  
  body {
    @apply bg-background text-foreground antialiased;
    font-family: 'Inter', sans-serif;
    background-color: #0B0F17;
    overflow-x: hidden;
  }
  
  h1, h2, h3, h4, h5, h6 {
    font-family: 'Space Grotesk', sans-serif;
    letter-spacing: -0.02em;
  }
}

@layer components {
  .section-pinned {
    @apply relative w-screen h-screen overflow-hidden;
  }
  
  .bg-overlay {
    @apply absolute inset-0;
    background: rgba(11, 15, 23, 0.55);
  }
  
  .bg-vignette {
    @apply absolute inset-0 pointer-events-none;
    background: radial-gradient(ellipse at center, transparent 0%, rgba(11, 15, 23, 0.4) 100%);
  }
  
  .grain-overlay {
    @apply fixed inset-0 pointer-events-none z-50;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
    opacity: 0.04;
    mix-blend-mode: overlay;
  }
  
  .chapter-card {
    @apply rounded-2xl p-6 md:p-8;
    background: rgba(17, 24, 39, 0.85);
    border: 1px solid rgba(244, 246, 251, 0.08);
    backdrop-filter: blur(12px);
  }
  
  .stat-card {
    @apply rounded-xl p-4 md:p-5;
    background: rgba(17, 24, 39, 0.75);
    border: 1px solid rgba(244, 246, 251, 0.06);
  }
  
  .content-card {
    @apply rounded-xl p-5 md:p-6;
    background: rgba(17, 24, 39, 0.8);
    border: 1px solid rgba(244, 246, 251, 0.08);
  }
  
  .btn-primary {
    @apply px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-200;
    background: #2EC4B6;
    color: #0B0F17;
  }
  
  .btn-primary:hover {
    transform: translateY(-2px) scale(1.02);
    box-shadow: 0 8px 24px rgba(46, 196, 182, 0.3);
  }
  
  .btn-secondary {
    @apply px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-200;
    background: transparent;
    color: #F4F6FB;
    border: 1px solid rgba(244, 246, 251, 0.2);
  }
  
  .btn-secondary:hover {
    transform: translateY(-2px);
    background: rgba(244, 246, 251, 0.05);
    border-color: rgba(244, 246, 251, 0.3);
  }
  
  .label-accent {
    @apply text-xs font-semibold uppercase tracking-widest;
    color: #2EC4B6;
  }
  
  .text-gradient {
    background: linear-gradient(135deg, #F4F6FB 0%, #2EC4B6 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}

@layer utilities {
  .text-balance {
    text-wrap: balance;
  }
}
