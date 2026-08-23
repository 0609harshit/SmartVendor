# SmartVendor


SmartVendor is a modern vendor/business management web application built with React and Vite. It provides an interactive dashboard with inventory management, lending activity, analytics, navigation, and a polished animated interface.


---


## 🚀 Getting Started


Follow the steps below to run SmartVendor locally.


### 1. Clone the Repository


Open your terminal and run:


```bash
git clone https://github.com/Tic-Tac-T/SmartVendor.git

Navigate into the project:

cd SmartVendor
📦 Install Dependencies

For a fresh installation, remove any existing dependencies and lock file:

rm -rf node_modules package-lock.json

Install the project's existing dependencies:

npm install

Then install the required frontend packages:

npm install @mui/material @emotion/react @emotion/styled framer-motion react-router-dom lucide-react
Packages Used
Package	Purpose
React	Frontend UI framework
Vite	Development server and build tool
Material UI	UI components and styling
Emotion	Styling engine required by Material UI
Framer Motion	Smooth animations and transitions
React Router DOM	Client-side routing
Lucide React	Modern icons
▶️ Run the Development Server

Start the development server:

npm run dev

Vite will provide a local URL, usually:

http://localhost:3000

Open the URL in your browser.

The exact port may differ if port 3000 is already being used.

⚡ Quick Setup

If you want to set up the project from scratch, run all commands below:

git clone https://github.com/Tic-Tac-T/SmartVendor.git
cd SmartVendor
rm -rf node_modules package-lock.json
npm install
npm install @mui/material @emotion/react @emotion/styled framer-motion react-router-dom lucide-react
npm run dev
🛠️ Troubleshooting
Failed to resolve import "react-router-dom"

Install React Router:

npm install react-router-dom
Failed to resolve import "@mui/material"

Install Material UI and its styling dependencies:

npm install @mui/material @emotion/react @emotion/styled
Failed to resolve import "framer-motion"

Install Framer Motion:

npm install framer-motion
Failed to resolve import "lucide-react"

Install Lucide React:

npm install lucide-react
Dependencies are behaving unexpectedly

Perform a clean installation:

rm -rf node_modules package-lock.json
npm install
npm install @mui/material @emotion/react @emotion/styled framer-motion react-router-dom lucide-react
npm run dev
🧑‍💻 Development

After making changes to the source code, Vite automatically updates the application through Hot Module Replacement (HMR).

Start the development server with:

npm run dev

Build the project for production:

npm run build

Preview the production build locally:

npm run preview
📁 Project Structure
SmartVendor/
│
├── public/
│
├── src/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── App.jsx
│   ├── main.jsx
│   └── theme.js
│
├── package.json
├── vite.config.js
└── README.md
🌟 Main Technologies
React
Vite
JavaScript / JSX
Material UI
Framer Motion
React Router
Lucide React
🔄 Updating the Project

To get the latest changes from GitHub:

git pull origin main

If dependencies have changed after pulling:

npm install

Then restart the development server:

npm run dev
📌 Notes
Make sure Node.js and npm are installed before running the project.
Run all npm commands from the SmartVendor project directory.
Do not commit node_modules to Git.
If you encounter a missing-package error, install the required dependency with npm install <package-name>.
