REVOKE ALL ON FUNCTION public.cast_vote(text,uuid,smallint,text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cast_vote(text,uuid,smallint,text) TO service_role;

CREATE TABLE public.model_vote_sources (
  source_hash text NOT NULL CHECK (source_hash ~ '^[0-9a-f]{64}$'),
  day date NOT NULL,
  issued integer NOT NULL DEFAULT 0,
  events integer NOT NULL DEFAULT 0,
  PRIMARY KEY (source_hash, day)
);
GRANT ALL ON public.model_vote_sources TO service_role;
REVOKE ALL ON public.model_vote_sources FROM anon, authenticated;
ALTER TABLE public.model_vote_sources ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.admit_vote_source(source_hash text, new_voter boolean)
RETURNS boolean LANGUAGE plpgsql SECURITY INVOKER SET search_path = '' AS $$
DECLARE today date := (now() AT TIME ZONE 'utc')::date; row_issued integer; row_events integer;
BEGIN
  IF source_hash IS NULL OR source_hash !~ '^[0-9a-f]{64}$' OR new_voter IS NULL THEN RETURN false; END IF;
  DELETE FROM public.model_vote_sources s WHERE s.day < today - 1;
  INSERT INTO public.model_vote_sources(source_hash, day) VALUES (admit_vote_source.source_hash, today) ON CONFLICT DO NOTHING;
  SELECT s.issued, s.events INTO row_issued, row_events FROM public.model_vote_sources s
    WHERE s.source_hash = admit_vote_source.source_hash AND s.day = today FOR UPDATE;
  IF row_events >= 1500 OR (new_voter AND row_issued >= 40) THEN RETURN false; END IF;
  UPDATE public.model_vote_sources s SET events = s.events + 1, issued = s.issued + (CASE WHEN new_voter THEN 1 ELSE 0 END)
    WHERE s.source_hash = admit_vote_source.source_hash AND s.day = today;
  RETURN true;
END $$;
REVOKE ALL ON FUNCTION public.admit_vote_source(text, boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admit_vote_source(text, boolean) TO service_role;