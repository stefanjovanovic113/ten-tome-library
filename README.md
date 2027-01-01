# LibraryHub

LibraryHub is a web application for tracking book loans in a library. Members can register, log in, record borrowed books and see which books each member has borrowed. It was built as a small MVP to practice React, Supabase and AI-assisted development.

Live demo: https://ten-tome-library.lovable.app/

## Features

- User registration, login and logout
- Form for recording a book loan
- List of all library members
- Member details page with the list of borrowed books
- Loading, empty and error states

## Tech Stack

- React
- Vite
- Tailwind CSS
- Supabase (PostgreSQL database and authentication)
- Built with Lovable

## Database

The app uses three tables: `profiles`, `books` and `loans`. Row Level Security is enabled on all of them.

## Installation

```bash
git clone https://github.com/stefanjovanovic-dev/ten-tome-library
cd ten-tome-library
npm install
npm run dev
```

Create a `.env` file based on `.env.example` and add your own Supabase project URL and publishable key.

## Future Improvements

- Mark books as returned
- Search and filter books
- Librarian (admin) role
- Email reminders for due dates

## Author

Stefan Jovanović - https://github.com/stefanjovanovic-dev
