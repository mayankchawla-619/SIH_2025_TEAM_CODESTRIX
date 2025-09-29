# KMRL Metro - AI-Driven Train Management System

A modern, interactive frontend for the Kochi Metro Rail Limited (KMRL) AI-driven train induction planning and scheduling system, built for the Smart India Hackathon 2025.

## 🚀 Features

### Core Functionality
- **Real-time Dashboard** - Live monitoring of train operations, performance metrics, and system status
- **Data Collection** - Comprehensive management of job cards, fitness certificates, commercial data, and staff availability
- **Maintenance & Reliability** - AI-powered maintenance scheduling, mileage balancing, and proactive conflict alerts
- **Operational Efficiency** - Smart bay allocation and AI-stabilized operations
- **Commercial Alerts** - Strategic monitoring with supervisor dashboards and punctuality-focused planning
- **AI Chatbot** - RAG-powered intelligent assistant for operational queries
- **Live Train Tracking** - Real-time train monitoring with interactive maps

### Technical Features
- **Modern UI/UX** - Built with React.js, Tailwind CSS, and Framer Motion
- **Responsive Design** - Mobile-first approach with adaptive layouts
- **Interactive Components** - Charts, graphs, and real-time data visualization
- **AI Integration** - Simulated AI algorithms and machine learning interfaces
- **Real-time Updates** - Live data refresh and status monitoring
- **Accessibility** - WCAG compliant with keyboard navigation support

## 🛠️ Tech Stack

### Frontend
- **React.js 18** - Modern React with hooks and functional components
- **Tailwind CSS** - Utility-first CSS framework for rapid styling
- **Framer Motion** - Animation library for smooth transitions
- **Recharts** - Data visualization and charting library
- **React Router** - Client-side routing
- **Zustand** - Lightweight state management
- **React Query** - Data fetching and caching
- **React Hook Form** - Form handling and validation

### UI Components
- **Lucide React** - Modern icon library
- **React Hot Toast** - Notification system
- **React Datepicker** - Date selection components
- **Socket.io Client** - Real-time communication (simulated)

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Dashboard/       # Dashboard-specific components
│   ├── DataCollection/  # Data collection components
│   ├── Layout/         # Layout components (Header, Sidebar)
│   └── Maintenance/    # Maintenance components
├── pages/              # Page components
│   ├── Dashboard/      # Main dashboard
│   ├── DataCollection/ # Data collection pages
│   ├── Maintenance/    # Maintenance pages
│   ├── AIChatbot/      # AI chatbot interface
│   ├── TrainTracking/  # Live train tracking
│   └── Login/          # Authentication
├── store/              # State management
└── App.js             # Main application component
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd kmrl_frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## 🎯 Key Pages

### 1. Dashboard
- Real-time performance metrics
- Interactive charts and graphs
- Live train status monitoring
- Quick action buttons
- Recent alerts and notifications

### 2. Data Collection
- **Job Card Status** - Track maintenance and repair jobs
- **Fitness Certificates** - Manage train fitness documentation
- **Commercial Data** - Revenue and advertising management
- **Staff Availability** - Real-time staff scheduling
- **Data Integration** - AI-powered data synchronization
- **Decision Management** - AI decision-making interface

### 3. Maintenance & Reliability
- **Mileage Balancing** - AI-optimized train usage distribution
- **Auto Check Certificates** - Automated certificate validation
- **Proactive Conflicts Alert** - Early warning system
- **Maintenance Schedule** - Planned maintenance management
- **Reliability Metrics** - Performance tracking

### 4. AI Chatbot
- Natural language processing
- Real-time operational queries
- Voice input support
- Contextual suggestions
- RAG-powered responses

### 5. Train Tracking
- Live train positions
- Interactive metro map
- Real-time status updates
- Station information
- Passenger capacity monitoring

## 🎨 Design System

### Color Palette
- **Primary**: Blue (#3B82F6) to Purple (#8B5CF6) gradient
- **Success**: Green (#10B981)
- **Warning**: Yellow (#F59E0B)
- **Error**: Red (#EF4444)
- **Neutral**: Gray scale

### Typography
- **Font Family**: Inter (Google Fonts)
- **Headings**: 600-800 weight
- **Body**: 400-500 weight

### Components
- **Cards**: Rounded corners with subtle shadows
- **Buttons**: Gradient backgrounds with hover effects
- **Charts**: Recharts with custom styling
- **Animations**: Framer Motion for smooth transitions

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
REACT_APP_API_URL=http://localhost:8000/api
REACT_APP_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
REACT_APP_SOCKET_URL=http://localhost:8000
```

### Customization
- Modify `tailwind.config.js` for theme customization
- Update `src/store/` for state management changes
- Add new components in `src/components/`
- Create new pages in `src/pages/`

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🚀 Deployment

### Build Optimization
- Code splitting with React.lazy()
- Tree shaking for smaller bundles
- Image optimization
- CSS purging with Tailwind

### Deployment Options
- **Vercel**: `vercel --prod`
- **Netlify**: `npm run build && netlify deploy`
- **AWS S3**: Upload build folder to S3 bucket
- **Docker**: Use provided Dockerfile

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is developed for the Smart India Hackathon 2025 by CodeStrix team.

## 🏆 Hackathon Information

- **Event**: Smart India Hackathon 2025
- **Team**: CodeStrix
- **Problem Statement**: AI-Driven Train Induction Planning & Scheduling for KMRL
- **Category**: Smart Automation	

## 📞 Support

For support and questions:
- Email: mayank.chawla@walchandsangli.ac.in
- GitHub Issues: Create an issue in the repository

---

**Built with ❤️ by CodeStrix Team for Smart India Hackathon 2025**

