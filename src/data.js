export const STORAGE_KEY = 'holly-and-hearth-planner-v1';
export const STATUSES = [
  { value: 'considering', label: 'Considering', color: '#DDA747' },
  { value: 'to-buy', label: 'To Buy', color: '#C94C43' },
  { value: 'ordered', label: 'Ordered', color: '#77948A' },
  { value: 'purchased', label: 'Purchased', color: '#173D32' },
  { value: 'wrapped', label: 'Wrapped', color: '#56886F' },
  { value: 'delivered', label: 'Delivered', color: '#6685A4' },
];
export const PAID_STATUSES = ['ordered', 'purchased', 'wrapped', 'delivered'];
export const COMPLETE_STATUSES = ['purchased', 'wrapped', 'delivered'];
export const PENDING_STATUSES = ['considering', 'to-buy', 'ordered'];
export const PRODUCTS = ['candle','mug','journal','scarf','headphones','necklace'];
export const imageForGift = gift => gift.image || `./images/${PRODUCTS.includes(gift.imageKey) ? gift.imageKey : 'journal'}.webp`;
export function sampleData(year = new Date().getFullYear()) {
  return {
    recipients: [
      { id: 'r1', name: 'Olivia Bennett', relationship: 'Sister', budget: 180, initials: 'OB', color: '#E8C4B5' },
      { id: 'r2', name: 'James Carter', relationship: 'Partner', budget: 260, initials: 'JC', color: '#CBDDD0' },
      { id: 'r3', name: 'Mum & Dad', relationship: 'Parents', budget: 220, initials: 'MD', color: '#E7D7B4' },
      { id: 'r4', name: 'Sophie Miller', relationship: 'Best friend', budget: 100, initials: 'SM', color: '#E2CDE4' },
      { id: 'r5', name: 'Noah Bennett', relationship: 'Brother', budget: 140, initials: 'NB', color: '#C8DDE1' },
    ],
    gifts: [
      { id: 'g1', recipientId: 'r1', name: 'Amber & cedar candle', price: 48, purchasePrice: 45, status: 'purchased', priority: 'High', imageKey: 'candle', notes: 'She loves warm woody scents.', addedAt: '2026-12-12T12:00:00.000Z', year },
      { id: 'g2', recipientId: 'r2', name: 'Ceramic coffee mug', price: 42, purchasePrice: 0, status: 'to-buy', priority: 'Medium', imageKey: 'mug', notes: 'Handmade, earthy glaze.', addedAt: '2026-12-14T12:00:00.000Z', year },
      { id: 'g3', recipientId: 'r3', name: 'Leather memory journal', price: 65, purchasePrice: 62, status: 'ordered', priority: 'High', imageKey: 'journal', notes: 'Arriving next week.', addedAt: '2026-12-15T12:00:00.000Z', year },
      { id: 'g4', recipientId: 'r4', name: 'Cozy cashmere scarf', price: 88, purchasePrice: 0, status: 'considering', priority: 'Medium', imageKey: 'scarf', notes: '', addedAt: '2026-12-16T12:00:00.000Z', year },
      { id: 'g5', recipientId: 'r2', name: 'Studio wireless headphones', price: 149, purchasePrice: 139, status: 'wrapped', priority: 'High', imageKey: 'headphones', notes: 'Already wrapped!', addedAt: '2026-12-13T12:00:00.000Z', year },
      { id: 'g6', recipientId: 'r1', name: 'Delicate gold necklace', price: 96, purchasePrice: 0, status: 'to-buy', priority: 'High', imageKey: 'necklace', notes: '', addedAt: '2026-12-17T12:00:00.000Z', year },
    ],
  };
}
export function readData() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored !== null) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed.recipients) && Array.isArray(parsed.gifts)) return parsed;
    }
  } catch (error) { console.warn('Could not read saved planner', error); }
  return sampleData();
}
export const money = amount => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount || 0);
export const number = amount => Number.isFinite(Number(amount)) ? Math.max(0, Number(amount)) : 0;
export const isPaid = gift => PAID_STATUSES.includes(gift.status);
export const spentFor = gift => isPaid(gift) ? number(gift.purchasePrice) : 0;
export function calculateStats(recipients, gifts) {
  const totalBudget = recipients.reduce((sum, r) => sum + number(r.budget), 0);
  const spent = gifts.reduce((sum, g) => sum + spentFor(g), 0);
  const purchased = gifts.filter(g => COMPLETE_STATUSES.includes(g.status)).length;
  const pending = gifts.filter(g => PENDING_STATUSES.includes(g.status)).length;
  const recipientStats = recipients.map(recipient => {
    const own = gifts.filter(g => g.recipientId === recipient.id);
    const recipientSpent = own.reduce((sum, gift) => sum + spentFor(gift), 0);
    return { ...recipient, gifts: own, spent: recipientSpent, purchased: own.filter(g => COMPLETE_STATUSES.includes(g.status)).length };
  });
  return { totalBudget, spent, remaining: totalBudget - spent, purchased, pending,
    totalGifts: gifts.length, recipients: recipients.length,
    needsGifts: recipientStats.filter(r => r.purchased === 0).length, recipientStats };
}
export function daysUntilChristmas(year, now = new Date()) {
  const target = new Date(year, 11, 25, 0, 0, 0);
  return Math.max(0, Math.ceil((target - now) / 86400000));
}
export const makeId = () => globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
