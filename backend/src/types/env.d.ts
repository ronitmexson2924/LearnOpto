// Bindings declared in wrangler.jsonc
interface RateLimitBinding {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}

declare namespace Cloudflare {
  interface Env {
    RL_GLOBAL: RateLimitBinding;
    RL_LOGIN: RateLimitBinding;
    RL_REGISTER: RateLimitBinding;
    RL_PASSKEY: RateLimitBinding;
    RL_SEARCH: RateLimitBinding;
    RL_RECOMMEND: RateLimitBinding;
  }
}
