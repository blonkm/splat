# SPLAT - SPL Administratie Tool

This is a Next.js application built with Firebase Studio to serve as an administration tool for Stichting Praktijk Leren (SPL). It facilitates the management of students, assessments, and feedback in an educational context.

## Tech Stack

This project is built with a modern, robust tech stack:

- **Framework**: [Next.js](https://nextjs.org/) (with App Router)
- **UI Library**: [React](https://react.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Component Library**: [ShadCN UI](https://ui.shadcn.com/)
- **Backend & Database**: [Firebase](https://firebase.google.com/) (App Hosting, Firestore, Authentication)
- **AI Integration**: [Genkit](https://firebase.google.com/docs/genkit)
- **Language**: [TypeScript](https://www.typescriptlang.org/)

## Project Structure

The project follows a standard Next.js App Router structure:

- **/src/app/**: Contains all the pages and routes of the application.
  - **/src/app/api/**: API routes for server-side logic.
  - **/src/app/(pages)/**: Each folder represents a route (e.g., `/studenten`, `/beoordelen`).
- **/src/components/**: Shared UI components, including the auto-generated ShadCN components in `ui`.
- **/src/firebase/**: Configuration, providers, and hooks for interacting with Firebase services.
- **/src/lib/**: Utility functions, type definitions (`types.ts`), and mock data.
- **/src/ai/**: Contains Genkit flows and AI-related logic.
- **/public/**: Static assets like images.

## Getting Started

To get a local copy up and running, follow these steps.

### Prerequisites

- Node.js (v18 or later recommended)
- npm or yarn

### Installation

1. Clone the repository.
2. Install the dependencies:
   ```bash
   npm install
   ```

### Environment Variables

The project uses Firebase App Hosting's built-in environment variable handling for production. For local development, Firebase services are configured via `src/firebase/config.ts`. If you need to add other environment variables (e.g., for third-party APIs), create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SOME_API_KEY=your_key_here
```

### Running the Development Server

To start the Next.js development server:

```bash
npm run dev
```

The application will be available at `http://localhost:9002`.

## Key Features

- **Student Management**: Add, view, and manage a list of students.
- **Assessment Workflow**:
  - Conduct individual assessments (`Eigen Beoordeling`).
  - Perform joint assessments (`Gezamenlijke Beoordeling`) by combining two individual ones.
  - Automated grade calculation.
- **Dynamic User Roles**: A "kiosk-mode" login system allows users to select their profile (Docent or Examenfunctionaris), which adjusts permissions within the app.
- **Feedback System**: A public board for users to submit feature requests, ideas, or bug reports and vote on them.
- **Real-time Database**: All data is stored and synced in real-time with Firestore.
