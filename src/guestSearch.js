function normalizeName(value) {
  return value.trimStart().replace(/\s+/g, ' ').toLowerCase();
}

export function searchGuests(guests, input) {
  // Keep the trailing space until we've checked for a complete first name.
  const query = normalizeName(input);
  if (!query.includes(' ')) return { ready: false, matches: [] };

  const prefix = query.trimEnd();
  const matches = guests.filter(({ Name }) => {
    if (typeof Name !== 'string') return false;
    const name = normalizeName(Name).trimEnd();
    return name === prefix || name.startsWith(query);
  });
  return { ready: true, matches };
}
