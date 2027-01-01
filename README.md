# LibraryHub

A small web app for tracking book loans in a library. Members can register, log in, record borrowed books and see which books each member has borrowed.

Live demo: https://ten-tome-library.lovable.app/

## Features
- Registration, login and logout (Supabase Auth)
- Form for recording a book loan
- List of all members
- Member details page with the list of borrowed books
- Loading, empty and error states

## Tech stack
React, Vite, Tailwind CSS, Supabase (PostgreSQL and authentication). Built with Lovable.

## Database
Tables: profiles, books, loans (Row Level Security enabled).

## Run locally
1. npm install
2. Create a .env file based on .env.example
3. npm run dev

## Author
Stefan Jovanović - https://github.com/stefanjovanovic113
