# RodeoVerse - The Creative Social Network

This is a starter project for a creative social network called RodeoVerse, built with modern web technologies. It's designed to be an immersive, interactive platform for artists, designers, and creators to showcase their work and connect with a community.

## Project Structure

The project is a [Next.js](https://nextjs.org/) application using the App Router. Here is a breakdown of the key directories:

-   `src/app/`: This is the main directory for the application's pages and layouts.
    -   `layout.tsx`: The root layout for the entire application.
    -   `page.tsx`: The main landing page of the application.
    -   `globals.css`: The global stylesheet, including Tailwind CSS directives and theme variables.
-   `src/components/`: Contains all the reusable React components used throughout the application.
    -   `ui/`: ShadCN UI components that form the base of the design system.
    -   `*.tsx`: Custom components for different sections of the landing page (e.g., `Hero.tsx`, `About.tsx`).
-   `src/hooks/`: Custom React hooks, such as `use-toast.ts` for notifications.
-   `src/lib/`: Utility functions, like `utils.ts` for combining CSS classes.
-   `public/`: Static assets like images and fonts would go here.
-   `package.json`: Lists all project dependencies and scripts.
-   `next.config.ts`: The configuration file for Next.js.
-   `tailwind.config.ts`: The configuration file for Tailwind CSS.

## Tools and Frameworks

-   **Framework**: [Next.js](https://nextjs.org/) (v15) with the App Router.
-   **Language**: [TypeScript](https://www.typescriptlang.org/).
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/) for utility-first styling.
-   **UI Components**: [ShadCN UI](https://ui.shadcn.com/) for a set of pre-built, accessible, and customizable components.
-   **3D Graphics**: [Three.js](https://threejs.org/) for rendering interactive 3D scenes.
-   **Icons**: [Lucide React](https://lucide.dev/guide/packages/lucide-react) for a clean and consistent icon set.

## Local Development

To run this project locally, you will need to have [Node.js](https://nodejs.org/) and [npm](https://www.npmjs.com/) installed on your machine.

### 1. Install Dependencies

First, navigate to the root directory of the project and install the required dependencies:

```bash
npm install
```

### 2. Run the Development Server

Once the dependencies are installed, you can start the local development server:

```bash
npm run dev
```

This command will start the application in development mode, typically on `http://localhost:3000`. The `-p 9002` flag in the `dev` script in `package.json` specifies port 9002. You can open your browser and navigate to this address to see the application.

The server supports hot-reloading, so any changes you make to the code will be automatically reflected in the browser without needing to restart the server.

### 3. Building for Production

To create a production-ready build of the application, run:

```bash
npm run build
```

This will compile and optimize the application. You can then start the production server with:

```bash
npm run start
```
