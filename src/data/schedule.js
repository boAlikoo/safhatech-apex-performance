// Workshop opening hours. Index 0 is Sunday; `null` means closed.
// The master's optional `sessions` list is not needed for a workshop.
const weekday = { opens: '09:00', closes: '19:00', sessions: [] };

export const schedule = [null, weekday, weekday, weekday, weekday, weekday, { opens: '09:00', closes: '15:00', sessions: [] }];
