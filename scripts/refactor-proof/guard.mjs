// Preloaded into the SQL generator: no network, fixed date.
import net from 'node:net';

const refuse = () => { throw new Error('network is blocked while taking a snapshot'); };
globalThis.fetch = refuse;
net.Socket.prototype.connect = refuse;
const RealDate = Date, FIXED = RealDate.UTC(2026, 0, 15, 12);
globalThis.Date = class extends RealDate {
  constructor(...a) { super(...(a.length ? a : [FIXED])); }
  static now() { return FIXED; }
};
