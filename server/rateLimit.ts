/** Token bucket: `burst` actions, refilled evenly over `perMs`. */
export function limiter(burst: number, perMs: number) {
  let tokens = burst;
  let last = Date.now();
  return () => {
    const now = Date.now();
    tokens = Math.min(burst, tokens + ((now - last) / perMs) * burst);
    last = now;
    if (tokens < 1) return false;
    tokens -= 1;
    return true;
  };
}
