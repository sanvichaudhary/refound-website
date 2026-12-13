<div align="center">

# ReFound

### A centralized Lost & Found website for campus communities

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen?style=for-the-badge)](https://refound-app.vercel.app)
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=for-the-badge&logo=vercel)

**[View Live Demo](https://refound-app.vercel.app)**

</div>

---

## Table of Contents
1. [About the Project](#about-the-project)
2. [Problem Statement](#problem-statement)
3. [Our Solution](#our-solution)
4. [Key Features](#key-features)
5. [Pages Overview](#pages-overview)
6. [How to Use ReFound](#how-to-use-refound)
7. [Screenshots](#screenshots)
8. [Design Thinking Process](#design-thinking-process)
9. [Tech Stack](#tech-stack)
10. [Getting Started](#getting-started)
11. [Project Structure](#project-structure)
12. [Deployment](#deployment)
13. [Troubleshooting](#troubleshooting)
14. [FAQ](#faq)
15. [Limitations](#limitations)
16. [Future Scope](#future-scope)
17. [Team](#team)

---

## About the Project
**ReFound** is a working prototype of a campus Lost & Found website. It gives students a single place to report items they have lost, post items they have found, and connect with each other to return belongings.

The project was built for a **Design Thinking** course and follows the complete process: understanding users through a survey, defining the problem, ideating solutions, and building a clickable, working prototype.

**Live demo:** https://refound-app.vercel.app
**Source code:** https://github.com/sanvichaudhary/refound-website

## Problem Statement
On campus, information about lost and found items is scattered across word of mouth, group chats and notice boards. Communication is unreliable, and there is no single platform that connects the person who lost an item with the person who found it.

Our survey of **22 students** (18 hostel residents and 4 day scholars) found that:

| Finding | Result |
|---------|--------|
| Students who had lost something on campus | **16 of 22** |
| Of those, students who got the item back | **only 2** |

## Our Solution
One website for all students. Anyone who finds an item uploads a **photo** and their **contact details**. The owner can browse the listings, recognise the item and contact the finder directly, with no scattered messages and no guesswork.

## Key Features
| Feature | Description |
|---------|-------------|
| Report a lost item | Describe what you lost so others can help look for it |
| Upload a found item | Post an item you found with a photo and contact details |
| Photo upload | Image upload field so owners can recognise items quickly |
| Browse items | View all reported items as clear, easy-to-scan cards |
| Item details page | See the full information about a single item |
| Status badges | Quickly see the status of each item |
| My Reports | Track the items you have reported |
| Profile | View profile information in a pop-up |
| Guided demo tour | An interactive walkthrough for first-time users |
| About page | Explains the purpose of the platform |
| Responsive design | Works on desktop and mobile screens |

## Pages Overview
| Page | Purpose |
|------|---------|
| **Home** | Landing page introducing ReFound and its main actions |
| **Browse Items** | List of all lost and found items |
| **Item Details** | Full details of a selected item, including how to contact the poster |
| **Report Lost** | Form to report an item you have lost |
| **Upload Found** | Form to post an item you have found, with photo upload |
| **My Reports** | Items you have reported |
| **About** | Information about the project and its goal |

## How to Use ReFound

### If you have lost something
1. Open the website: https://refound-app.vercel.app
2. Go to **Browse Items** and check whether someone has already found it.
3. If you see your item, open it to view the details and contact the finder.
4. If it is not listed, go to **Report Lost** and submit the details so it is on record.

### If you have found something
1. Go to **Upload Found**.
2. Upload a clear photo of the item.
3. Add a short description and where you found it, along with your contact details.
4. Submit. The owner can now find your post and reach you.

### Track your reports
Open **My Reports** to see the items you have submitted.

### First time here?
Start the **Demo Tour** to be guided through the app step by step.

## Screenshots
| Home | Browse Items | Upload Found |
|------|--------------|--------------|
| ![Home](docs/home.png) | ![Browse](docs/browse.png) | ![Upload](docs/upload.png) |

> Add your screenshots to a `docs/` folder and match the file names above, or delete this section.

## Design Thinking Process
| Stage | What we did |
|-------|-------------|
| **Empathize** | Ran a Google Form survey with 22 students to learn how often items are lost on campus and what happens afterwards |
| **Define** | Framed the core problem: there is no centralized, reliable way to connect people who lose items with people who find them |
| **Ideate** | Explored multiple ideas and selected one website for all students where finders upload a photo and contact details |
| **Prototype** | Built this working React website |
| **Test** | Demonstrated the prototype and gathered feedback for improvement |

## Tech Stack
| Area | Technology |
|------|------------|
| Frontend library | React |
| Build tool | Vite |
| Styling | CSS (`global.css`) |
| State management | React Context (`ReFoundContext`) |
| Sample data | `demoData.js` |
| Hosting | Vercel |

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) 18 or later
- npm (comes with Node.js)
- [Git](https://git-scm.com/)

### Installation
```bash
# 1. Clone the repository
git clone https://github.com/sanvichaudhary/refound-website.git

# 2. Go into the project folder
cd refound-website

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open the local address shown in the terminal (usually `http://localhost:5173`).

### Available Scripts
| Command | What it does |
|---------|--------------|
| `npm run dev` | Starts the app in development mode |
| `npm run build` | Creates an optimized production build in `dist/` |
| `npm run preview` | Previews the production build locally |

## Project Structure
```
refound-website/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx             # Top navigation bar
│   │   ├── Footer.jsx             # Page footer
│   │   ├── ItemCard.jsx           # Card for a lost/found item
│   │   ├── StatusBadge.jsx        # Item status label
│   │   ├── ImageUploadField.jsx   # Photo upload input
│   │   ├── ProfileModal.jsx       # Profile pop-up
│   │   └── DemoTour.jsx           # Guided walkthrough
│   ├── context/
│   │   └── ReFoundContext.jsx     # Shared app state
│   ├── data/
│   │   └── demoData.js            # Sample items for the demo
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── BrowseItemsPage.jsx
│   │   ├── ItemDetailsPage.jsx
│   │   ├── ReportLostPage.jsx
│   │   ├── UploadFoundPage.jsx
│   │   ├── MyReportsPage.jsx
│   │   └── AboutPage.jsx
│   ├── styles/
│   │   └── global.css
│   └── main.jsx                   # App entry point
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Deployment
The app is deployed on **Vercel**: https://refound-app.vercel.app

To deploy your own copy:
1. Fork or clone this repository.
2. Import it in [Vercel](https://vercel.com).
3. Use the default Vite settings (build command `npm run build`, output directory `dist`) and deploy.

## Troubleshooting
| Problem | Fix |
|---------|-----|
| `npm: command not found` | Install Node.js from nodejs.org and restart your terminal |
| `npm install` fails | Delete `node_modules` and run `npm install` again |
| Port 5173 already in use | Close the other app using it, or accept the new port Vite suggests |
| Blank page after build | Run `npm run build` again and check the terminal for errors |
| Image not showing | Check the file path and name (they are case-sensitive) |

## FAQ

**Is this a real service running on my campus?**
No. ReFound is a working prototype built for a course project. It demonstrates the idea and the complete user flow.

**Is my data saved permanently?**
The prototype uses sample data and has no production database. Please do not enter sensitive personal information in the demo.

**Can I reuse this code?**
You are welcome to view it and learn from it. Please credit the team if you reuse any part.

## Limitations
- This is a prototype with sample data and no real backend or database yet.
- Items added during a demo may not be saved permanently.
- There is no automatic matching or notification system yet.

## Future Scope
- [ ] Login with college email for verified users
- [ ] Backend and database for permanent storage
- [ ] Automatic matching of lost and found items
- [ ] Email or phone notifications when a match is found
- [ ] Admin panel to verify and manage claims
- [ ] Mobile app version


<div align="center">

Built as a Design Thinking  project prototype.

If you found this useful, consider giving the repo a star.

</div>