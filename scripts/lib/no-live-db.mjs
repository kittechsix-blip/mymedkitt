// Browser tests must not touch the live database: an empty answer makes the app use its built-in copy, with nothing logged.
export const noLiveDb = (target) => target.route(/supabase\.co/, (r) => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '[]' }));
