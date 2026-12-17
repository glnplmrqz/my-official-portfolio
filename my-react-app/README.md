# GP Developer Portfolio (React + Bootstrap + Tailwind)

A responsive, multi-page portfolio starter inspired by the uploaded minimalist reference.

## Stack
- React + Vite (JavaScript)
- Bootstrap 5 for responsive layout utilities
- Tailwind CSS for utility styling (Bootstrap Preflight is disabled to reduce conflicts)
- React Bits **Pixel Transition only** for the pixel dissolve interaction
- GSAP is installed because React Bits Pixel Transition depends on it
- React Router for the pages

## 1. Open your existing project
In PowerShell:
```powershell
cd "C:\Users\glenp\Documents\learning react\my-react-app"
```
Back up your current `src` folder before replacing or merging files. Extract this starter ZIP and copy its `src` folder and configuration files into the project. Do not overwrite your existing files until you have checked them.

## 2. Install dependencies
```powershell
npm install
```

## 3. Install the official React Bits Pixel Transition
This starter intentionally does not recreate the React Bits component. Install its source into your project:
```powershell
npx shadcn@latest add @react-bits/PixelTransition-JS-TW
```
Choose the JavaScript + Tailwind variant if prompted. The expected import in `src/pages/Home.jsx` is:
```jsx
import PixelTransition from "../components/PixelTransition";
```
If the installer places the component in a different folder, update that import to match the actual file location. If a PixelTransition file already exists, inspect it first instead of blindly overwriting it.

The component uses GSAP; it is already included in this starter's dependencies.

## 4. Start the development server
```powershell
npm run dev
```
Open the local URL Vite prints in the terminal.

## Pages
- `/` Home
- `/about` About
- `/skills` Skills
- `/projects` Projects
- `/achievements` Achievements

## Personalize
- Replace `Your Name`, placeholder dates, roles, project content, and skill labels.
- Add your own `public/resume.pdf` file or change the resume link in `src/pages/Home.jsx`.
- Replace the social URLs and email address in `src/pages/Home.jsx`.
- Add project preview images when ready.

## Styling notes
Bootstrap is imported in `src/main.jsx`. Tailwind utilities are enabled in `src/index.css`; Tailwind Preflight is disabled in `tailwind.config.js` so Bootstrap's base styles are not reset. Custom visual styling lives in `src/index.css`.

Only Pixel Transition is used from React Bits. No other React Bits effects or animation components are included.

## Official references
- React Bits Pixel Transition: https://www.reactbits.dev/animations/pixel-transition
- React Bits installation guide: https://www.reactbits.dev/get-started/installation
