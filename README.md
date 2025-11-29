# Let's Hang

Let's Hang is a modern web application for creating, managing, and sharing events. It allows users to design beautiful event pages, manage guest lists, and keep track of their social calendar.

## Features

-   **Create Events**: Design stunning event pages with customizable themes and backgrounds.
-   **Event Management**: Save drafts, publish events, and update details seamlessly.
-   **My Events Dashboard**: View and manage all your hosted events in one place.
-   **Responsive Design**: Optimized for both desktop and mobile devices.
-   **Real-time Updates**: Built with Supabase for reliable data persistence.

## Tech Stack

-   **Frontend**: React 18, TypeScript, Vite
-   **Styling**: CSS Modules, Vanilla CSS
-   **Routing**: React Router DOM
-   **Backend/Database**: Supabase
-   **Icons**: React Icons
-   **Utilities**: date-fns, uuid

## Getting Started

### Prerequisites

-   Node.js (v16 or higher)
-   npm or yarn

### Installation

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd lets-hang
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Environment Setup:**

    Create a `.env` file in the root directory by copying the example:

    ```bash
    cp .env.example .env
    ```

    Fill in your Supabase credentials in the `.env` file:

    ```env
    VITE_SUPABASE_URL=your_supabase_url
    VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
    ```

    > **Note:** Refer to `SUPABASE_SETUP.md` for detailed instructions on setting up the database schema.

### Running the Application

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── app/
│   └── App.tsx
├── assets/
│   ├── fonts/
│   ├── icons/
│   └── images/
├── components/
│   ├── layout/
│   └── ui/
│       ├── Button/
│       ├── Input/
│       └── Modal/
├── constants/
├── features/
│   └── events/
│       ├── components/
│       ├── hooks/
│       ├── modals/
│       ├── pages/
│       └── types/
├── hooks/
├── lib/
│   └── supabase.ts
├── services/
│   └── supabase/
├── styles/
│   └── globals.css
├── types/
└── utils/
```
