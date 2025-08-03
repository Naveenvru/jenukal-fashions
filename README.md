# 🛍️ Jenukal Fashions - E-commerce Platform

A modern, full-featured e-commerce platform built with React 17, featuring interactive selling capabilities, comprehensive profile management, and social commerce integration.

![React](https://img.shields.io/badge/React-17.0.0-blue.svg)
![Node.js](https://img.shields.io/badge/Node.js-Required-green.svg)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

## 🌟 Key Features

### 🛒 **E-commerce Core**
- **Product Catalog**: Browse products across Fashion, Electronics, and Home & Garden categories
- **Shopping Cart**: Add/remove items with real-time quantity updates
- **Checkout System**: Integrated payment processing with order confirmation
- **Product Search**: Find products quickly with search functionality

### 💰 **Interactive Selling System**
- **Smart Profit Calculator**: Real-time profit calculation based on custom margins
- **Product Listing**: List products for sale with detailed descriptions
- **Margin Management**: Set custom margins with automatic price adjustment
- **Sales Tracking**: Monitor your sales and earnings in real-time

### 👤 **Comprehensive Profile Management**
- **Profile Completion Tracker**: Visual progress indicator (0-100%)
- **Indian Location System**: Complete address management with 36 states/territories
- **Personal Information**: Phone, DOB, gender, and address management
- **Profile Avatar**: Auto-generated user avatars with initials

### 📊 **Earnings & Order Management**
- **Order Tracking**: Manage orders with status updates (Listed/Pending/Sold/Cancelled)
- **Earnings Dashboard**: Real-time earnings calculation and breakdown
- **Sales Statistics**: Track total sales, profits, and commission earnings
- **Order History**: Detailed view of all past transactions

### 🔗 **Social Commerce Integration**
- **WhatsApp Sharing**: Share products directly via WhatsApp with custom messages
- **Social Media Integration**: Facebook, Twitter, LinkedIn sharing capabilities
- **Affiliate System**: Earn commissions through product referrals
- **Custom Share Messages**: Automated product descriptions with pricing

### 🔐 **Authentication System**
- **User Registration**: Sign up with email and password
- **Secure Login**: Session management with localStorage persistence
- **Profile Security**: Protected routes and user data management
- **Affiliate Enrollment**: Become an affiliate seller

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/jenukal-fashions.git
   cd jenukal-fashions
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables** (optional)
   ```bash
   # Create .env file in root directory
   REACT_APP_PAYMENT_API_URL=your_payment_api_url
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Open your browser**
   ```
   http://localhost:3000
   ```

## 📁 Project Structure

```
jenukal-fashions/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Common/           # Shared components
│   │   ├── Products/         # Product-related components
│   │   ├── cart/             # Shopping cart components
│   │   └── Checkout/         # Checkout components
│   ├── pages/                # Route components
│   ├── context/              # React Context providers
│   ├── data/                 # Static data and product catalog
│   ├── services/             # API services
│   └── assets/               # Styles and static assets
├── package.json
└── README.md
```

## 🎯 Core Components

### **SellItemPage** (`/sell/:productId`)
Interactive product selling page with:
- Real-time profit calculator
- Custom margin input with automatic price updates
- Social sharing modal with platform integration
- Product details showcase with badges and ratings

### **ProfilePage** (`/profile`)
Comprehensive profile management with:
- Tabbed navigation (Profile/Orders/Earnings)
- Profile completion tracking with visual indicators
- Indian address system with state dropdown
- Order management with status updates

### **Product Catalog**
- Category-based filtering (Fashion, Electronics, Home & Garden)
- Product cards with ratings, reviews, and pricing
- Prime shipping indicators and discount badges
- Direct selling links from product cards

## 🛠️ Available Scripts

```bash
npm start          # Start development server
npm run build      # Create production build
npm test           # Run test suite
npm run eject      # Eject from Create React App (one-way operation)
```

## 🎨 UI/UX Features

- **Responsive Design**: Mobile-first approach with breakpoints
- **Amazon-style UI**: Professional e-commerce design patterns
- **Interactive Elements**: Hover effects, smooth transitions, and animations
- **Color-coded Status**: Visual indicators for order status and completion
- **Modal Overlays**: Share modals and authentication forms

## 🔧 Configuration

### Environment Variables
```env
REACT_APP_PAYMENT_API_URL=your_payment_gateway_url
```

### Product Data Structure
```javascript
{
  id: 1,
  name: "Product Name",
  price: 999,
  category: "fashion|electronics|home-garden",
  sellMargin: 20,              // Suggested selling margin %
  affiliateCommission: 5,      // Commission for referrals %
  rating: 4.5,
  reviews: 1250,
  prime: true,
  discount: 15
}
```

## 📱 Mobile Responsive

- Optimized for mobile devices
- Touch-friendly interface
- Responsive grid layouts
- Mobile-specific navigation patterns

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🎯 Future Enhancements

- [ ] Payment gateway integration
- [ ] Real-time chat support
- [ ] Advanced search filters
- [ ] Wishlist functionality
- [ ] Product reviews and ratings
- [ ] Admin dashboard
- [ ] Email notifications
- [ ] Multi-language support

## 🐛 Known Issues

- Social sharing requires HTTPS in production
- Profile images are currently placeholder avatars
- Payment integration is simulated (demo purposes)

## 📞 Support

For support and questions:
- Create an issue on GitHub
- Email: support@jenukalfashions.com

## 🙏 Acknowledgments

- React team for the amazing framework
- Create React App for the boilerplate
- All contributors and testers

---

**Built with ❤️ for modern e-commerce experiences**
