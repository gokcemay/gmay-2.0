import { getRequestHeader, getRequestIP, useSession } from '@tanstack/react-start/server';
import type { VoteInput } from './cadGallery';

export type VoteResult = { ok: true } | { ok: false; reason: 'limit' | 'unavailable' };

// Built per call: the secret is injected per request on the server runtime.
function sessionConfig(secret: string) {
  return {
    password: secret,
    name: 'gmay-cad-voter',
    maxAge: 60 * 60 * 24 * 365,
    // The preview runs in an iframe, which drops SameSite=Lax cookies.
    cookie: { sameSite: 'none' as const, secure: true, httpOnly: true, path: '/' },
  };
}

async function sourceHash(secret: string): Promise<string> {
  const ip = getRequestHeader('cf-connecting-ip') ?? getRequestIP({ xForwardedFor: true }) ?? 'unknown';
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const digest = await crypto.subtle.sign('HMAC', key, encoder.encode(`cad-vote-source:${ip}`));
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
}

/**
 * Records a vote for the voter identity held in the server-sealed cookie.
 * The browser never chooses or sees the voter ID, so it cannot invent one
 * or act as another reader.
 */
export async function recordVote(input: VoteInput): Promise<VoteResult> {
  const secret = process.env['VOTER_SESSION_SECRET'];
  if (!secret || secret.length < 32) { console.error('[cad-vote] voter session secret is not configured'); return { ok: false, reason: 'unavailable' }; }
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const session = await useSession<{ voterId?: string }>(sessionConfig(secret));
  const existing = session.data.voterId;
  const admitted = await supabaseAdmin.rpc('admit_vote_source', { source_hash: await sourceHash(secret), new_voter: !existing });
  if (admitted.error) { console.error('[cad-vote] source check failed', admitted.error.message); return { ok: false, reason: 'unavailable' }; }
  if (!admitted.data) return { ok: false, reason: 'limit' };
  const voterId = existing ?? crypto.randomUUID();
  if (!existing) await session.update({ voterId });
  const { error } = await supabaseAdmin.rpc('cast_vote', {
    figure_id: input.figureId, voter_id: voterId, vote: input.vote,
    ...(input.vote === -1 && input.note ? { note: input.note } : {}),
  });
  if (error) {
    if (error.message.includes('Vote limit reached')) return { ok: false, reason: 'limit' };
    console.error('[cad-vote] vote failed', error.message);
    return { ok: false, reason: 'unavailable' };
  }
  return { ok: true };
}
