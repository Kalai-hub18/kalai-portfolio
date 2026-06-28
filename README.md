# MERN Portfolio

A modern, full-stack portfolio website built with the MERN stack (MongoDB, Express, React, Node.js) and Tailwind CSS. Features animated components, dark mode, and a responsive design.

## 🚀 Features

- **Modern UI/UX**: Beautiful, animated interface with smooth transitions
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Full-Stack Architecture**: Separate client and server applications
- **RESTful API**: Express.js backend with organized routes
- **Real-time Animations**: Powered by Framer Motion and GSAP
- **Component-based Architecture**: Reusable React components

## 📁 Project Structure

```
mern-portfolio/
├── client/                 # React frontend application
│   ├── src/
│   │   ├── components/    # Reusable React components
│   │   ├── sections/      # Page sections (Hero, About, Skills, etc.)
│   │   ├── App.jsx        # Main application component
│   │   └── main.jsx       # Application entry point
│   ├── package.json
│   └── vite.config.js     # Vite configuration
│
├── server/                 # Express.js backend application
│   ├── routes/            # API route handlers
│   │   ├── portfolio.js   # Portfolio data routes
│   │   └── contact.js     # Contact form routes
│   ├── data/              # JSON data files
│   │   └── portfolio.json # Portfolio data
│   ├── server.js          # Server entry point
│   └── package.json
│
└── package.json           # Root package.json with scripts

```

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS 4** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **GSAP** - Advanced animation library
- **React Icons** - Icon library
- **Axios** - HTTP client

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mern-portfolio
   ```

2. **Install all dependencies**
   ```bash
   npm run install-all
   ```
   
   Or install separately:
   ```bash
   # Install root dependencies
   npm install
   
   # Install client dependencies
   cd client
   npm install
   cd ..
   
   # Install server dependencies
   cd server
   npm install
   cd ..
   ```

## 🚀 Running the Application

### Development Mode

**Run client only:**
```bash
npm run client
# or
cd client && npm run dev
```

**Run server only:**
```bash
npm run server
# or
cd server && npm run dev
```

**Run both (separate terminals):**
- Terminal 1: `npm run client` (runs on http://localhost:5173)
- Terminal 2: `npm run server` (runs on http://localhost:5000)

### Production Build

**Build client:**
```bash
cd client
npm run build
```

**Start server:**
```bash
cd server
npm start
```

## 🌐 API Endpoints

### Portfolio Routes (`/api/portfolio`)
- `GET /api/portfolio` - Get all portfolio data
- `GET /api/portfolio/about` - Get about section
- `GET /api/portfolio/skills` - Get skills data
- `GET /api/portfolio/projects` - Get projects data

### Contact Routes (`/api/contact`)
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all messages (admin)

### Health Check
- `GET /api/health` - Server health check

## 📝 Configuration

### Client Configuration
- **Vite Config**: `client/vite.config.js`
- **Tailwind Config**: `client/tailwind.config.js`
- **PostCSS Config**: `client/postcss.config.js`

### Server Configuration
- **Port**: Defaults to 5000 (configurable via `PORT` environment variable)
- **CORS**: Enabled for all origins (configure in `server/server.js` for production)

## 🎨 Customization

1. **Update Portfolio Data**: Edit `server/data/portfolio.json`
2. **Modify Styling**: Update `client/src/index.css` and Tailwind config
3. **Add Components**: Create new components in `client/src/components/`
4. **Add Sections**: Create new sections in `client/src/sections/`

## 📄 License

MIT License - feel free to use this project for your own portfolio!

## 👨‍💻 Author

Built with ❤️ using the MERN stack

