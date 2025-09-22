-- Create email waitlist table
CREATE TABLE public.email_waitlist (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  verified BOOLEAN NOT NULL DEFAULT false,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE
);

-- Enable Row Level Security
ALTER TABLE public.email_waitlist ENABLE ROW LEVEL SECURITY;

-- Create policies for email waitlist
CREATE POLICY "Anyone can insert email to waitlist"
ON public.email_waitlist
FOR INSERT
WITH CHECK (true);

CREATE POLICY "Users can view their own waitlist entry"
ON public.email_waitlist
FOR SELECT
USING (auth.uid() = user_id OR user_id IS NULL);

-- Create index for better performance
CREATE INDEX idx_email_waitlist_email ON public.email_waitlist(email);
CREATE INDEX idx_email_waitlist_user_id ON public.email_waitlist(user_id);