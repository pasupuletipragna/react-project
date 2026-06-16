# GitHub DevScope 🚀

A high-fidelity, responsive GitHub User Search Dashboard built from scratch using ReactJS and Vanilla CSS. It provides visual insights into developer profiles and ranks their public repositories.

![Preview](https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/github.svg) *Modern dark-themed glassmorphism interface powered by React & GitHub REST API.*

---

## Key Features

- **Intuitive Search System**: Search for any GitHub username using the input field. Submit by clicking the search button or pressing the `Enter` key.
- **Rich Developer Profiles**: View critical metrics, including profile avatar, full name, `@username` handle, location, company, blog, bio, followers count, following count, and total public repositories.
- **Ranked Repositories**: Dynamically renders the developer's **top 5 repositories** sorted by highest star count, displaying details such as description, star indicators, language tags, and outbound repository links.
- **Polished Glassmorphic UI**: High-end styling utilizing modern typography (Outfit and Inter), smooth loading states, and animated micro-interactions.
- **Robust Error & State Management**: Gracefully handles loading spinners, validation warnings (empty queries), 404 User Not Found, 403/429 GitHub API rate-limit errors, and network disconnects.
- **Mobile-First Responsive Layout**: Smooth grid and flex scaling optimized for mobile devices, tablets, and wide desktop monitors.

---

## Technologies Used

- **Framework**: [React v19](https://react.dev) (Functional components & hooks)
- **Tooling**: [Vite](https://vite.dev) (Ultra-fast dev server and bundler)
- **Styling**: Vanilla CSS (Custom design variables, custom scrollbars, animations, and keyframes)
- **Icons**: [Lucide React](https://lucide.dev)

---

## Getting Started

Follow these instructions to run the project locally on your system.

### Prerequisites

Make sure you have [Node.js](https://nodejs.org) (v18.0.0 or later) and npm installed.

### Setup Instructions

1. **Clone or Download the Project**:
   Ensure you are in the project folder `react project`.

2. **Install Dependencies**:
   Open your terminal and run:
   ```bash
   npm install
   ```

3. **Start the Development Server**:
   Launch the Vite local server:
   ```bash
   npm run dev
   ```
   The application will start, and the terminal will output a URL (usually `http://localhost:5173`). Open this link in your web browser.

4. **Build for Production**:
   Compile the optimized production bundle:
   ```bash
   npm run build
   ```
   This generates a `dist/` directory ready for deployment to hostings like Vercel or Netlify.

---

## Usage Guide

1. **Landing State**: When first opening GitHub DevScope, you are greeted with a clean onboarding panel explaining the application's capabilities.
2. **Performing a Search**: Type a username (e.g., `dan_abramov` or `gaearon`) in the search bar and press `Enter` or click the **Search** button.
3. **Exploring Details**:
   - The left panel displays the glassmorphic profile card. Click the **View GitHub Profile** button to visit their official profile.
   - The right panel shows their top 5 starred repositories. Click the external link icon on any repository card to view the repository source.
4. **Handling Errors**: If you search an invalid username, a red warning card is rendered notifying you that the user was not found. If the API rate limit is reached, a gold hourglass alert will appear.
