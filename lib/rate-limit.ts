const DEFAULT_WINDOW_MS = 60 * 1000;
const DEFAULT_MAX_REQUESTS = 5;

const CONFIRMATION_WINDOW_MS = 60 * 60 * 1000;
const CONFIRMATION_MAX_REQUESTS = 3;

const store = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip") || "unknown";
}

export function checkRateLimit(
  request: Request,
  windowMs = DEFAULT_WINDOW_MS,
  maxRequests = DEFAULT_MAX_REQUESTS
): { allowed: boolean; remaining: number; resetIn: number } {
  const ip = getClientIp(request);
  const now = Date.now();
  const entry = store.get(ip);

  if (!entry || now > entry.resetAt) {
    store.set(ip, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: maxRequests - 1, resetIn: windowMs };
  }

  if (entry.count >= maxRequests) {
    return { allowed: false, remaining: 0, resetIn: entry.resetAt - now };
  }

  entry.count += 1;
  store.set(ip, entry);
  return { allowed: true, remaining: maxRequests - entry.count, resetIn: entry.resetAt - now };
}

export function checkConfirmationRateLimit(
  request: Request
): { allowed: boolean; remaining: number; resetIn: number } {
  return checkRateLimit(request, CONFIRMATION_WINDOW_MS, CONFIRMATION_MAX_REQUESTS);
}

export function cleanupRateLimitStore(): void {
  const now = Date.now();
  for (const [ip, entry] of store) {
    if (now > entry.resetAt) {
      store.delete(ip);
    }
  }
}