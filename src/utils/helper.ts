import Long from 'long';

export function timestampToDate(ts?: {
  seconds: number | Long;
  nanos: number;
}): Date {
  if (!ts) return new Date(); // fallback if missing
  const seconds = Long.isLong(ts.seconds) ? ts.seconds.toNumber() : ts.seconds;
  const millis = seconds * 1000 + Math.floor(ts.nanos / 1_000_000);
  return new Date(millis);
}
