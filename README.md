# Project Danksee - Red Herring 🎸☭

A web application that takes song names or lyrics, finds the complete lyrics, and provides absurd socialist interpretations with a striking graphic novel aesthetic.

![Project Danksee - Red Herring](https://img.shields.io/badge/Project-Danksee%20Red%20Herring-red?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?style=for-the-badge&logo=tailwind-css)

## 🎯 Project Overview

Project Danksee - Red Herring reclaims popular music from the bourgeoisie through socialist interpretation. The app features a bold graphic novel design with strategic red color pops, presenting serious-toned socialist analyses of beloved songs.

## ✨ Features

- **🔍 Lyrics Search**: Search for songs by title or artist name
- **🎭 Socialist Interpretation**: AI-powered analysis through a socialist lens
- **🎲 Random Song**: Get instant interpretations from our curated collection
- **📱 Responsive Design**: Mobile-first comic book aesthetic
- **🔄 Share Functionality**: Spread the revolutionary interpretations
- **📊 Song Counter**: Track how many songs have been reinterpreted
- **🎨 Graphic Novel UI**: Striking black, white, and red comic book styling

## 🛠️ Technology Stack

### Frontend
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4 with shadcn/ui components
- **Icons**: Lucide React
- **Notifications**: Sonner
- **State Management**: React hooks

### Backend
- **API Routes**: Next.js serverless functions
- **AI Integration**: Google Gemini API
- **Lyrics Source**: Sample database (copyright-friendly)

### Development
- **Package Manager**: npm
- **Linting**: ESLint
- **Development Server**: nodemon with tsx

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Google AI API key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/project-danksee-red-herring.git
   cd project-danksee-red-herring
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your Google API key:
   ```
   GOOGLE_API_KEY=your_google_api_key_here
   NEXT_PUBLIC_BASE_URL=http://localhost:3000
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔑 Environment Variables

Create a `.env` file in the root directory:

```env
# Google API Key for AI Interpretations
GOOGLE_API_KEY=your_google_api_key_here

# Next.js Configuration
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### Getting a Google API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy your API key to the `.env` file

**⚠️ Important**: Never commit your API key to version control. The `.env` file is already included in `.gitignore`.

## 📁 Project Structure

```
project-danksee-red-herring/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── interpret/    # Main interpretation API
│   │   │   ├── lyrics/       # Lyrics search API
│   │   │   └── random/       # Random song API
│   │   ├── page.tsx          # Main application page
│   │   ├── layout.tsx        # Root layout
│   │   └── globals.css       # Global styles
│   └── components/
│       └── ui/               # shadcn/ui components
├── prisma/                   # Database schema (if needed)
├── public/                   # Static assets
├── .env                      # Environment variables (gitignored)
├── .env.example              # Environment variables template
├── .gitignore                # Git ignore rules
├── README.md                 # This file
├── package.json              # Dependencies and scripts
└── tsconfig.json             # TypeScript configuration
```

## 🎵 Available Songs

The app includes sample lyrics for these popular songs:

- "Imagine" by John Lennon
- "Bohemian Rhapsody" by Queen
- "Stairway to Heaven" by Led Zeppelin
- "Hotel California" by Eagles
- "Like a Rolling Stone" by Bob Dylan
- "Smells Like Teen Spirit" by Nirvana
- "Born in the U.S.A." by Bruce Springsteen
- "Working Class Hero" by John Lennon

## 🤖 AI Integration

The app uses Google's Gemini API to generate socialist interpretations. The AI is prompted to:

- Identify themes and metaphors in lyrics
- Reinterpret them through socialist concepts
- Reference real socialist history and theory
- Maintain a serious, academic tone
- Make absurd but plausible connections

## 🎨 Design Philosophy

### Color Palette
- **Primary**: Black (#000000)
- **Accent**: Soviet Red (#C41E3A)
- **Secondary**: White (#FFFFFF)
- **Neutral**: Grays (#F3F4F6 to #111827)

### Typography
- **Headers**: Bold, comic book style with skew transforms
- **Body**: Clean, readable sans-serif
- **Effects**: Halftone patterns, burst shapes, panel borders

### Layout
- **Mobile-first**: Responsive design for all devices
- **Panel-based**: Comic book panel layout
- **Interactive**: Hover effects and smooth transitions
- **Accessible**: Semantic HTML and ARIA support

## 📝 API Endpoints

### POST `/api/interpret`
Main endpoint for getting socialist interpretations of songs.

**Request:**
```json
{
  "query": "imagine john lennon"
}
```

**Response:**
```json
{
  "lyrics": "Imagine there's no heaven...",
  "interpretation": "The lyrics represent a clear critique...",
  "songTitle": "Imagine",
  "artistName": "John Lennon"
}
```

### POST `/api/lyrics`
Search for song lyrics in our database.

### GET `/api/random`
Get a random song from our collection.

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect your repository**
   - Sign up at [Vercel](https://vercel.com)
   - Import your GitHub repository

2. **Configure environment variables**
   - Add your `GOOGLE_API_KEY` to Vercel environment variables
   - Set `NEXT_PUBLIC_BASE_URL` to your production URL

3. **Deploy**
   - Vercel will automatically build and deploy your app

### Other Platforms

The app can be deployed to any platform that supports Next.js:

- Netlify
- Railway
- Digital Ocean App Platform
- AWS Amplify

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow the existing code style
- Use TypeScript for all new code
- Test your changes thoroughly
- Update documentation as needed
- Keep the comic book aesthetic consistent

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## ⚠️ Disclaimer

This project is a satirical take on music interpretation. The socialist analyses are generated by AI and are meant for entertainment purposes. The project does not endorse any political ideology.

## 🙏 Acknowledgments

- **Google AI**: For providing the Gemini API
- **Next.js Team**: For the excellent framework
- **shadcn/ui**: For beautiful UI components
- **Tailwind CSS**: For utility-first styling
- **Lucide**: For amazing icons

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/yourusername/project-danksee-red-herring/issues) page
2. Create a new issue with detailed information
3. Join our discussions for feature requests

---

**Made with ❤️ and revolutionary spirit**  
*The workers of the world unite through music interpretation*