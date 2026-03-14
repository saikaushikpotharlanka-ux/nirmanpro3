# NirmanPro 🏗️

**NirmanPro** is a comprehensive, state-of-the-art Integrated Building Planning, Quantity Estimation & Cost Estimation System specifically designed for the Indian construction landscape. Built with React, it leverages Indian Standards (IS Codes) and CPWD specifications to provide accurate and rapid structural estimations.

---

## 🌟 Key Features

- **Automated Quantity Takeoff**: Precision calculations for earthwork, RCC, masonry, and finishes based on standard construction practices.
- **Smart Estimation Reports**: Generates detailed breakdowns including total project cost, material vs. labour costs, and GST/contingency analysis.
- **Pre-configured Planning Templates**:
  - 🏠 **2BHK Residential Apartment**: Standard urban housing model.
  - 🏡 **G+2 Independent House**: Premium bungalow configurations.
  - 🏢 **Commercial Office Space**: Multi-floor commercial specifications.
  - 🏭 **Warehouse / Industrial**: Load-bearing industrial structures.
  - 🌾 **Rural Housing**: Affordable Gram Panchayat scheme standards.
  - 🏰 **Luxury Villa**: High-end finishes and premium structural specs.
- **Comprehensive Site Analysis**: Input parameters for soil type, SBC, groundwater levels, and site slope.
- **Material & Service Optimization**: Detailed scheduling for cement, sand, aggregate, steel, electrical load, and plumbing requirements.

---

## 🛠️ Project Structure

```text
├── src/
│   ├── index.jsx          # Application entry point
│   ├── nirmanpro2.jsx     # Main Core Engine and UI Components
│   └── index.css          # Modern Styling and Animations
├── public/                # Static assets and icons
├── index.html             # Main HTML template
├── package.json           # Logic and dependencies
└── README.md              # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v16 or higher recommended)
- **npm** or **yarn**

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/saikaushikpotharlanka-ux/nirmanpro3.git
   ```
2. Navigate to the project directory:
   ```bash
   cd nirmanpro3
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Development
Run the app in development mode:
```bash
npm start
```
The application will be available at `http://localhost:3000`.

---

## 🏗️ Technical Specs (Estimation Logic)

The estimation engine uses the following base parameters (configurable):
- **Location Factors**: Metro (1.3x), Tier-1 (1.15x), Tier-2 (1.0x), Rural (0.85x).
- **Quality Levels**: Economy, Standard, Premium, Luxury.
- **Base Rate**: ₹18,000 per sq.m (Adjustable based on SOR).
- **Cost Split**: Materials (~69%), Labour (~24%), GST & Contingencies (~7%).

---

## 📜 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

*Developed for modern civil engineering and architectural workflows.*
