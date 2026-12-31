CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.books (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  author text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.loans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  book_id uuid NOT NULL REFERENCES public.books(id) ON DELETE RESTRICT,
  borrowed_at date NOT NULL DEFAULT current_date,
  due_date date NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT loans_due_after_borrowed CHECK (due_date > borrowed_at)
);

CREATE INDEX loans_user_id_idx ON public.loans (user_id);
CREATE INDEX loans_book_id_idx ON public.loans (book_id);

REVOKE ALL ON public.profiles, public.books, public.loans FROM anon, authenticated;
GRANT SELECT ON public.profiles, public.books, public.loans TO authenticated;
GRANT INSERT ON public.loans TO authenticated;
GRANT UPDATE (full_name) ON public.profiles TO authenticated;
GRANT ALL ON public.profiles, public.books, public.loans TO service_role;

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.books ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.loans ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Members can read profiles" ON public.profiles
  FOR SELECT TO authenticated USING (true);
CREATE POLICY "Members can update own profile" ON public.profiles
  FOR UPDATE TO authenticated
  USING ((SELECT auth.uid()) = id)
  WITH CHECK ((SELECT auth.uid()) = id);
CREATE POLICY "Members can read books" ON public.books
  FOR SELECT TO authenticated USING (true);
CREATE POLICY "Members can read loans" ON public.loans
  FOR SELECT TO authenticated USING (true);
CREATE POLICY "Members can record loans" ON public.loans
  FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) IS NOT NULL);

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email)
  VALUES (
    NEW.id,
    left(btrim(coalesce(NEW.raw_user_meta_data ->> 'full_name', '')), 100),
    coalesce(NEW.email, '')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

INSERT INTO public.books (title, author) VALUES
  ('Pride and Prejudice', 'Jane Austen'),
  ('To Kill a Mockingbird', 'Harper Lee'),
  ('1984', 'George Orwell'),
  ('The Great Gatsby', 'F. Scott Fitzgerald'),
  ('One Hundred Years of Solitude', 'Gabriel García Márquez'),
  ('Moby-Dick', 'Herman Melville'),
  ('War and Peace', 'Leo Tolstoy'),
  ('Crime and Punishment', 'Fyodor Dostoevsky'),
  ('Jane Eyre', 'Charlotte Brontë'),
  ('The Hobbit', 'J.R.R. Tolkien');