/**
 * AI時代團隊知識庫 — Supabase Client & Google OAuth + RBAC Module
 * Security: Uses ONLY public anon key (safe for GitHub Pages static frontend).
 * All data authorization is enforced server-side via PostgreSQL RLS on aitkb_* tables.
 */
(function () {
  const SUPABASE_URL = 'https://cowljafosekwvxithwjd.supabase.co';
  const SUPABASE_ANON_KEY =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNvd2xqYWZvc2Vrd3Z4aXRod2pkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg2NTYzODcsImV4cCI6MjA5NDIzMjM4N30.c8YXP7EXDeTOw-mJEmnYZ_DJeZv6Qt6HVDzEf8J2K_I';
  const ADMIN_EMAIL = 'davidyeh51@gmail.com';

  const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  });

  async function signInWithGoogle() {
    const redirectTo = window.location.origin + window.location.pathname;
    const { error } = await sb.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo,
        queryParams: {
          prompt: 'select_account',
        },
      },
    });
    if (error) throw error;
  }

  async function signOut() {
    await sb.auth.signOut();
    window.location.reload();
  }

  async function getCurrentMember() {
    const {
      data: { session },
      error,
    } = await sb.auth.getSession();
    if (error || !session || !session.user) {
      return null;
    }

    const email = (session.user.email || '').toLowerCase();
    const displayName =
      session.user.user_metadata?.full_name ||
      session.user.user_metadata?.name ||
      email.split('@')[0];

    // Sync member row via security-definer RPC
    let member = null;
    try {
      const { data, error: rpcErr } = await sb.rpc('aitkb_sync_member');
      if (!rpcErr && data) {
        member = data;
      }
    } catch (e) {
      console.warn('aitkb_sync_member fallback:', e);
    }

    if (!member) {
      member = {
        email,
        name: displayName,
        role: email === ADMIN_EMAIL ? 'admin' : 'user',
        active: true,
      };
    }

    return {
      user: session.user,
      email: member.email,
      name: member.name || displayName,
      role: member.role,
      isAdmin: member.role === 'admin',
      active: member.active !== false,
    };
  }

  async function logAudit(actorEmail, action, detail = {}) {
    try {
      await sb.from('aitkb_audit_logs').insert([
        {
          actor_email: actorEmail,
          action,
          detail,
        },
      ]);
    } catch (e) {
      // Non-blocking audit log
    }
  }

  window.AITKB = {
    sb,
    ADMIN_EMAIL,
    signInWithGoogle,
    signOut,
    getCurrentMember,
    logAudit,
  };
})();
