export const dailyRevenue = [
  { day: 'Mon', revenue: 820, orders: 52 },
  { day: 'Tue', revenue: 940, orders: 61 },
  { day: 'Wed', revenue: 1120, orders: 74 },
  { day: 'Thu', revenue: 880, orders: 57 },
  { day: 'Fri', revenue: 1540, orders: 98 },
  { day: 'Sat', revenue: 1870, orders: 122 },
  { day: 'Sun', revenue: 1340, orders: 87 },
];

export const weeklyRevenue = [
  { week: 'W1', revenue: 6820 },
  { week: 'W2', revenue: 7410 },
  { week: 'W3', revenue: 6950 },
  { week: 'W4', revenue: 8510 },
];

export const menuItems = [
  { id: 1, name: 'Chicken Shawarma Wrap', category: 'Wraps', price: 12.99, cost: 4.20, stock: 42, unit: 'portions', status: 'active', soldToday: 38 },
  { id: 2, name: 'Falafel Plate', category: 'Plates', price: 11.50, cost: 3.10, stock: 55, unit: 'portions', status: 'active', soldToday: 29 },
  { id: 3, name: 'Lamb Kebab Plate', category: 'Plates', price: 15.99, cost: 6.80, stock: 18, unit: 'portions', status: 'active', soldToday: 22 },
  { id: 4, name: 'Hummus & Pita', category: 'Sides', price: 6.99, cost: 1.50, stock: 70, unit: 'portions', status: 'active', soldToday: 51 },
  { id: 5, name: 'Greek Salad', category: 'Sides', price: 7.50, cost: 2.40, stock: 30, unit: 'portions', status: 'active', soldToday: 19 },
  { id: 6, name: 'Beef Kofta Wrap', category: 'Wraps', price: 13.50, cost: 5.10, stock: 8, unit: 'portions', status: 'active', soldToday: 14 },
  { id: 7, name: 'Spanakopita', category: 'Snacks', price: 5.50, cost: 1.80, stock: 0, unit: 'pieces', status: 'out_of_stock', soldToday: 0 },
  { id: 8, name: 'Baklava', category: 'Desserts', price: 4.99, cost: 1.20, stock: 25, unit: 'pieces', status: 'active', soldToday: 17 },
  { id: 9, name: 'Mint Lemonade', category: 'Drinks', price: 3.99, cost: 0.60, stock: 80, unit: 'cups', status: 'active', soldToday: 44 },
  { id: 10, name: 'Ayran', category: 'Drinks', price: 2.99, cost: 0.45, stock: 0, unit: 'cups', status: 'out_of_stock', soldToday: 0 },
];

export const recentOrders = [
  { id: '#1042', time: '12:48 PM', items: ['Chicken Shawarma Wrap', 'Mint Lemonade'], total: 16.98, status: 'completed', payMethod: 'card' },
  { id: '#1041', time: '12:31 PM', items: ['Lamb Kebab Plate', 'Hummus & Pita'], total: 22.98, status: 'completed', payMethod: 'cash' },
  { id: '#1040', time: '12:19 PM', items: ['Falafel Plate x2', 'Greek Salad'], total: 30.50, status: 'completed', payMethod: 'card' },
  { id: '#1039', time: '12:02 PM', items: ['Chicken Shawarma Wrap', 'Baklava'], total: 17.98, status: 'completed', payMethod: 'card' },
  { id: '#1038', time: '11:47 AM', items: ['Beef Kofta Wrap', 'Ayran'], total: 16.49, status: 'completed', payMethod: 'cash' },
  { id: '#1037', time: '11:28 AM', items: ['Hummus & Pita x3', 'Mint Lemonade x2'], total: 28.95, status: 'completed', payMethod: 'card' },
  { id: '#1036', time: '11:14 AM', items: ['Lamb Kebab Plate', 'Greek Salad', 'Ayran'], total: 26.48, status: 'completed', payMethod: 'card' },
  { id: '#1035', time: '10:58 AM', items: ['Falafel Plate', 'Baklava x2'], total: 21.48, status: 'completed', payMethod: 'cash' },
];

export const expenses = [
  { id: 1, category: 'Food & Ingredients', icon: '🥩', amount: 1240, period: 'This week', trend: +3.2, color: '#fff0e8' },
  { id: 2, category: 'Fuel', icon: '⛽', amount: 185, period: 'This week', trend: -1.5, color: '#eff6ff' },
  { id: 3, category: 'Packaging', icon: '📦', amount: 92, period: 'This week', trend: +0.8, color: '#ecfdf5' },
  { id: 4, category: 'Staff / Labor', icon: '👥', amount: 680, period: 'This week', trend: 0, color: '#f5f3ff' },
  { id: 5, category: 'Truck Maintenance', icon: '🔧', amount: 0, period: 'This week', trend: 0, color: '#fef9c3' },
  { id: 6, category: 'Permits & Fees', icon: '📋', amount: 45, period: 'This week', trend: 0, color: '#fef2f2' },
];

export const topSellers = menuItems
  .filter(i => i.soldToday > 0)
  .sort((a, b) => b.soldToday - a.soldToday)
  .slice(0, 5)
  .map(i => ({ ...i, revenue: i.soldToday * i.price }));

export const foodCostByCategory = [
  { category: 'Wraps', costPct: 36 },
  { category: 'Plates', costPct: 42 },
  { category: 'Sides', costPct: 28 },
  { category: 'Drinks', costPct: 18 },
  { category: 'Desserts', costPct: 24 },
];

export const kpis = {
  todayRevenue: 1340,
  todayRevenueChange: +8.2,
  todayOrders: 87,
  todayOrdersChange: +5.4,
  foodCostPct: 33.4,
  foodCostChange: -1.2,
  netProfit: 4280,
  netProfitChange: +12.1,
};
