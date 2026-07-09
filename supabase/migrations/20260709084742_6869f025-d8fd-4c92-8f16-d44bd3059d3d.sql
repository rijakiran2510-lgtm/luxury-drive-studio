-- Lock down SECURITY DEFINER functions so signed-in/anonymous users cannot call them directly.

-- Trigger-only functions: no client should ever execute these directly.
REVOKE ALL ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.update_updated_at_column() FROM PUBLIC, anon, authenticated;

-- has_role is used inside RLS policies; remove broad PUBLIC/anon access but keep
-- EXECUTE for authenticated so policy evaluation continues to work.
REVOKE ALL ON FUNCTION public.has_role(uuid, app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, app_role) TO authenticated;