/// <reference types="vite/client" />

// Declares the backend settings the generated Supabase client reads.
interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string;
  readonly VITE_SUPABASE_PUBLISHABLE_KEY: string;
}
