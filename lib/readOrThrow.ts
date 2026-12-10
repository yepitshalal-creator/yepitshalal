// A failed database read must stop the page, not look like an empty answer.
//
// Since 2026-12-08 the restaurant, "Is it halal?" and chain pages are kept and
// served again for up to an hour. Before that, a read that failed and returned
// nothing showed one visitor a wrong "not found" or a page with parts missing.
// Now that page would be kept and shown to everyone. When a page throws, Next
// keeps nothing: the first visit gets the error page, and an old kept copy
// stays in use until a later visit builds the page again.

/** The data of a Supabase read, or a thrown error if the read failed. */
export function readOrThrow<T>(res: { data: T; error?: { message: string } | null }, what: string): T {
  if (res.error) throw new Error(`Database read failed (${what}): ${res.error.message}`);
  return res.data;
}
