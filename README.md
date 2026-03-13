# Alejandra Rodriguez - Portfolio Website

A modern, bold, and colorful portfolio website showcasing the professional experience, technical expertise, and social impact initiatives of Alejandra Rodriguez — a Colombian electronics engineer, full-stack developer, and social impact leader based in Germany.

## Features

✨ **Beautiful Design**
- Bold, vibrant gradients (purple, orange, teal, pink)
- Smooth animations and transitions with Framer Motion
- Responsive design for all devices
- Modern UI with Tailwind CSS

🎯 **Portfolio Sections**
- **Hero** - Engaging introduction with social media links
- **Technology** - Technical expertise, projects, and skills
- **Management** - Leadership experience and agile practices
- **Impact** - Social initiatives and community work
- **AI Chatbot** - Interactive chat powered by Anthropic Claude API

🤖 **AI Chatbot Integration**
- Floating chat button with smooth interactions
- Full knowledge of Alejandra's CV and experience
- Powered by LangChain + Anthropic Claude API
- Real-time conversation with typing indicators

## Tech Stack

- **Framework**: Next.js 14 (App Router, TypeScript)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **AI Integration**: LangChain + Anthropic Claude API
- **Type Safety**: TypeScript

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Anthropic API key (get one at https://console.anthropic.com/)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/malejaroti/alejandra-rodriguez-portfolio.git
cd alejandra-rodriguez-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Then edit `.env.local` and add your Anthropic API key:
```
ANTHROPIC_API_KEY=your_api_key_here
```

4. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the portfolio.

## Building for Production

```bash
npm run build
npm start
```

The production-optimized build will be served at [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main portfolio page
│   ├── globals.css         # Global styles and animations
│   └── api/
│       └── chat/
│           └── route.ts    # AI chatbot API endpoint
└── components/
    ├── Navbar.tsx          # Navigation with smooth scroll
    ├── Hero.tsx            # Hero section with CTA
    ├── Technology.tsx      # Technical expertise cards
    ├── Management.tsx      # Leadership experience
    ├── Impact.tsx          # Social impact initiatives
    ├── ChatBot.tsx         # AI chatbot UI component
    └── Footer.tsx          # Footer with social links
```

## Configuration

### Tailwind CSS
Custom colors and animations are configured in `tailwind.config.ts`:
- **Primary**: Purple palette
- **Accent**: Orange palette
- **Teal**: Cyan palette
- **Pink**: Pink palette

Custom animations:
- `gradient` - Animated gradient text effect
- `float` - Floating animation
- `pulse-glow` - Glowing pulse effect

### API Route
The `/api/chat` endpoint accepts POST requests with message history:
```json
{
  "messages": [
    { "role": "user", "content": "..." },
    { "role": "assistant", "content": "..." }
  ],
  "userMessage": "Latest user message"
}
```

## Customization

### Content
- Edit section components in `src/components/` to update content
- Modify the system prompt in `src/app/api/chat/route.ts` for chatbot personalization
- Update metadata in `src/app/layout.tsx`

### Colors
Modify the gradient colors in:
- `tailwind.config.ts` - Theme colors
- `src/app/globals.css` - Custom CSS gradients
- Component files - Conditional Tailwind classes

### Animations
- Framer Motion props in components can be adjusted
- CSS animations in `globals.css` can be modified
- Duration and timing can be customized in each component

## Performance

- Optimized images and fonts
- Code splitting with Next.js App Router
- Lazy loading for components
- Efficient CSS with Tailwind
- API route caching strategies

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Contact

- GitHub: [@malejaroti](https://github.com/malejaroti)
- LinkedIn: [Alejandra Rodriguez](https://linkedin.com/in/alejandra-rodriguez-engineer)
- Email: alejandra@example.com

---

Built with ❤️ to showcase technical excellence and social impact.
