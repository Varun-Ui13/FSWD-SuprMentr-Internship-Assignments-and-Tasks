# FSWD Internship Assignments & Tasks

## Student Details
- Name: Varun V
- Internship: FSWD SuprMentr
- Repository: Internship Assignments and Tasks

A comprehensive collection of Full-Stack Web Development assignments and tasks covering HTML, CSS, JavaScript, React, Node.js, and various web technologies.

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Project Structure](#project-structure)
3. [Static HTML/CSS/JS Projects](#static-htmlcssjs-projects)
4. [Node.js Server Projects](#nodejs-server-projects)
5. [React/Vite Projects](#reactvite-projects)
6. [Running All Projects](#running-all-projects)

---

## Prerequisites

Ensure you have the following installed on your system:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** (for version control)

Verify installation:
```bash
node --version
npm --version
```

---

## Project Structure

```
Varun V FSWD-SuprMentr-Internship-Assignments-and-Tasks/
├── Task - My Resume.html                          # Static HTML
├── Component Hunt/                                  # Static HTML/CSS/JS
├── Console Challenge/                              # Static HTML/CSS/JS
├── Interactive Form/                               # Static HTML/CSS/JS
├── Student Manager/                                # Static HTML/CSS/JS
├── Task 10 - Responsive Navbar/                   # React/Vite
├── Task 11 - Student ID Card Component/           # React/Vite
├── Task 8 - Custom Form Validation/               # React/Vite
├── Task 9 - DOM Form Validation Page/             # React/Vite
├── Responsive Hero Page/                          # Static HTML/CSS
├── My First Website & Make it beautiful/          # Static HTML/CSS
├── Hello Server/                                  # Node.js
├── Task 1 - Build Student API Server/            # Node.js
├── Task 2 - Product API/                          # Node.js
├── Task 3 - Mini Backend Website/                 # Node.js
├── dynamic-list-app/                              # React/Vite
├── multi-page-app/                                # React/Vite
├── mood-tracker/                                  # React/Vite
├── smart-signup-form/                             # React/Vite
├── Task 4 - Dynamic Product Cart/                 # React/Vite
├── Task 5 - Mini E-Commerce/                      # React/Vite
├── Task 6 - Blog App/                             # React/Vite
├── Task 7 - Registration Form Validation/         # React/Vite
├── Task 13 - Product MVC Project/                 # Node.js MVC
├── Folder Architect/                              # Node.js
├── Product Listing UI/                            # React + Node.js
└── weather-dashboard/                             # React/Vite
```

---

## Static HTML/CSS/JS Projects

These projects require no installation. Simply open the `index.html` file in your browser.

### Projects:
- Task - My Resume
- Component Hunt
- Console Challenge
- Interactive Form
- Student Manager
- Responsive Hero Page
- My First Website & Make it beautiful
- Task 9 - DOM Form Validation Page

### How to Run:

**Option 1: Direct Browser**
```bash
# Navigate to the project folder
cd "Component Hunt"

# Open index.html in your browser
# Right-click index.html → Open with Browser
# Or double-click index.html
```

**Option 2: Live Server (Recommended)**
```bash
# Use VS Code Live Server extension
# Right-click index.html → Open with Live Server
```

---

## Node.js Server Projects

These projects require Node.js and npm.

### Projects:
- Hello Server
- Task 1 - Build Student API Server
- Task 2 - Product API
- Task 3 - Mini Backend Website
- Task 12 - Build Student API
- Task 13 - Product MVC Project
- Folder Architect

### How to Run:

```bash
# Navigate to the project folder
cd "Hello Server"

# Install dependencies
npm install

# Start the server
npm start
```

**Server Details:**
| Project | Port | Routes |
|---------|------|--------|
| Hello Server | 3001 | `/`, `/about`, `/contact`, `/help` |
| Task 1 - Build Student API Server | 3000 | `/api/students` (GET, POST, PUT, DELETE) |
| Task 2 - Product API | 3002 | `/api/products` (GET, POST) |
| Task 3 - Mini Backend Website | 3003 | `/`, `/students`, `/products` |
| Task 13 - Product MVC Project | 4000 | `/products`, `/api/products` |
| Folder Architect | 3004 | `/` (serves static HTML) |

### Testing Endpoints:

```bash
# Example: Test Hello Server
curl http://localhost:3001/
curl http://localhost:3001/about

# Example: Test Student API
curl http://localhost:3000/api/students
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "age": 20, "course": "CS"}'
```

### Stopping the Server:
Press `Ctrl + C` in the terminal

---

## React/Vite Projects

These projects use Vite for fast development and building.

### Projects:
- dynamic-list-app
- multi-page-app
- mood-tracker
- smart-signup-form
- Task 4 - Dynamic Product Cart
- Task 5 - Mini E-Commerce
- Task 6 - Blog App
- Task 7 - Registration Form Validation
- Task 8 - Custom Form Validation
- Task 10 - Responsive Navbar
- Task 11 - Student ID Card Component
- weather-dashboard
- Product Listing UI (Client)

### How to Run:

```bash
# Navigate to the project folder
cd "dynamic-list-app"

# Install dependencies (first time only)
npm install

# Start development server
npm run dev

# The app will open at http://localhost:5173 (or next available port)
```

### Available Commands:

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

### Accessing the App:
- Open your browser and navigate to the URL shown in terminal (usually `http://localhost:5173`)
- The app will automatically reload when you make changes

### Stopping the Server:
Press `Ctrl + C` in the terminal

---

## Running All Projects

### Quick Start Script

Create a batch file `run-all.bat` (Windows) to run projects:

```batch
@echo off
echo Starting all development servers...

start cmd /k "cd dynamic-list-app && npm run dev"
start cmd /k "cd multi-page-app && npm run dev"
start cmd /k "cd mood-tracker && npm run dev"
start cmd /k "cd Task 6 - Blog App && npm run dev"

echo All servers starting... Open browser to view projects
pause
```

### Manual Process

```bash
# Terminal 1: React Project
cd dynamic-list-app
npm install
npm run dev

# Terminal 2: Another React Project
cd multi-page-app
npm install
npm run dev

# Terminal 3: Node.js Server
cd "Hello Server"
npm install
npm start

# Terminal 4: Static Project
# Open index.html in browser
cd "Component Hunt"
```

---

## Project Details

### Static Projects
Clean HTML/CSS/JavaScript implementations focusing on:
- Responsive design
- DOM manipulation
- Form validation
- UI components

### Node.js Server Projects
Backend implementations featuring:
- HTTP server creation
- Routing
- Data management
- API endpoints
- MVC architecture

### React/Vite Projects
Modern frontend applications with:
- Component-based architecture
- State management
- Routing
- API integration
- Professional UI/UX

---

## Features & Technologies

### Frontend
- HTML5 & CSS3
- JavaScript (ES6+)
- React 18+
- React Router
- Vite
- Responsive design
- Local storage

### Backend
- Node.js
- Express.js
- File-based data storage
- RESTful API design
- MVC Pattern

### Styling
- Professional beige/brown palette
- Times New Roman & Georgia serif fonts
- Clean, minimal design
- Smooth transitions & hover effects

---

## Browser Compatibility

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)

---

## Troubleshooting

### Port Already in Use
```bash
# Change port in server.js or vite.config.js
# Or stop other services using that port
```

### Dependencies Not Installing
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Module Not Found
```bash
# Ensure you're in the correct project directory
cd project-name
npm install
```

### Vite Development Server Won't Start
```bash
# Check if npm version is compatible
npm --version  # Should be 6.0+

# Try clearing vite cache
rm -rf node_modules/.vite

# Reinstall and restart
npm install
npm run dev
```

---

## Learning Outcomes

After completing these assignments, you will have learned:

✅ HTML5 semantic markup  
✅ CSS3 with responsive design  
✅ Vanilla JavaScript DOM manipulation  
✅ React fundamentals & hooks  
✅ Component composition & reusability  
✅ React Router for navigation  
✅ Node.js server creation  
✅ RESTful API design  
✅ Form validation & error handling  
✅ Professional UI/UX design  
✅ State management patterns  
✅ Build tools (Vite)  
✅ Git version control  

---

## Contact

**Author:** Varun V  
**Internship:** Full-Stack Web Development (FSWD)  

---

**Last Updated:** March 2026
