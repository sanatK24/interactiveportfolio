// Minimal backend stub — replaces Supabase client
// All methods throw informative errors or return safe defaults.

// Chain-capable backend stub to replace Supabase client.
// Methods return a chainable object for patterns like supabase.from(...).select(...).eq(...)
const chainable = () => {
  const q: any = {
    select: async (..._args: any[]) => { throw new Error('Backend removed: select is unavailable'); },
    insert: async (..._args: any[]) => { throw new Error('Backend removed: insert is unavailable'); },
    upsert: async (..._args: any[]) => { throw new Error('Backend removed: upsert is unavailable'); },
    update: async (..._args: any[]) => { throw new Error('Backend removed: update is unavailable'); },
    delete: async (..._args: any[]) => { throw new Error('Backend removed: delete is unavailable'); },
    single: async (..._args: any[]) => { throw new Error('Backend removed: single is unavailable'); },
    eq: (..._args: any[]) => q,
    order: (..._args: any[]) => q,
    // subscribe / realtime: accept arbitrary args to match previous Supabase API
    on: (..._args: any[]) => ({ subscribe: () => ({ unsubscribe: () => {} }) }),
  };
  return q;
};

export const backend = {
  from: (_table?: string) => chainable(),
  storage: {
    from: (_bucket?: string) => ({
      upload: async (_path: string, _file: any, _opts?: any) => { throw new Error('Backend removed: upload is unavailable'); },
      getPublicUrl: (_path?: string) => ({ data: { publicUrl: '' } }),
    })
  },
  auth: {
    getUser: async (_token?: string) => ({ data: { user: null }, error: null }),
  },
  channel: (_name?: string) => ({
    on: (..._args: any[]) => ({ subscribe: () => ({ unsubscribe: () => {} }) }),
    subscribe: () => ({ unsubscribe: () => {} })
  })
};

export function createClient() {
  throw new Error('Backend client removed.');
}
