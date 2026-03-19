import Order from '../models/Order.js';
import Product from '../models/Product.js';
import Lead from '../models/Lead.js';

export const getSummary = async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments();
    const totalLeads = await Lead.countDocuments();
    const revenueResult = await Order.aggregate([
      { $group: { _id: null, totalRevenue: { $sum: '$total' } } },
    ]);
    const totalRevenue = revenueResult.length > 0 ? revenueResult[0].totalRevenue : 0;
    const totalProducts = await Product.countDocuments();
    res.json({ totalOrders, totalLeads, totalRevenue, totalProducts });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getMonthlyTrends = async (req, res) => {
  try {
    const trends = await Order.aggregate([
      {
        $group: {
          _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
          revenue: { $sum: '$total' },
          orders: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
      { $limit: 12 },
    ]);
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const labels = trends.map(t => `${monthNames[t._id.month - 1]} ${t._id.year}`);
    const revenue = trends.map(t => t.revenue);
    const orders = trends.map(t => t.orders);
    res.json({ labels, revenue, orders });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getTopProducts = async (req, res) => {
  try {
    const topProducts = await Order.aggregate([
      { $unwind: '$products' },
      {
        $group: {
          _id: '$products.name',
          totalQuantity: { $sum: '$products.quantity' },
          totalRevenue: { $sum: { $multiply: ['$products.price', '$products.quantity'] } },
        },
      },
      { $sort: { totalQuantity: -1 } },
      { $limit: 10 },
    ]);
    res.json(topProducts);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getLowStock = async (req, res) => {
  try {
    const lowStock = await Product.find({ stock: { $lt: 10 } }).select('name stock category').sort({ stock: 1 });
    res.json(lowStock);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
