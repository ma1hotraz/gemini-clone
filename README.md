# Gemini Clone - Conversational AI Chat Application

A fully functional, responsive, and visually appealing frontend for a Gemini-style conversational AI chat application. This project demonstrates modern React development practices with comprehensive UX/UI features.

## 🌟 Features

### Authentication
- **OTP-based Login/Signup** using country codes
- **Country data fetching** from restcountries.com API
- **Form validation** using React Hook Form + Zod
- **Simulated OTP** send and validation with setTimeout

### Dashboard
- **Chatroom management** - Create, view, and delete chatrooms
- **Search functionality** with debounced filtering
- **Toast notifications** for all actions
- **Responsive design** for mobile and desktop

### Chat Interface
- **Real-time messaging** with user and AI messages
- **Typing indicators** - "Gemini is typing..."
- **Throttled AI responses** with realistic delays
- **Auto-scroll** to latest messages
- **Infinite scroll** for older messages
- **Image upload support** with preview
- **Copy-to-clipboard** on message hover
- **Timestamps** with smart formatting

### Global Features
- **Dark Mode Toggle** with persistent storage
- **Mobile Responsive Design**
- **Keyboard Accessibility** for all interactions
- **Loading skeletons** for better UX
- **Toast notifications** for all key actions
- **LocalStorage persistence** for auth and chat data

## 🛠️ Tech Stack

- **Framework**: React 19
- **State Management**: Zustand
- **Form Validation**: React Hook Form + Zod
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Notifications**: React Toastify
- **Routing**: React Router DOM

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd gemini-clone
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

## 📁 Project Structure

```
src/
├── components/
│   ├── auth/
│   │   ├── PhoneLoginForm.jsx    # Phone number input with country codes
│   │   └── OTPForm.jsx           # OTP verification form
│   ├── chat/
│   │   ├── ChatBox.jsx           # Main chat interface
│   │   ├── ChatHeader.jsx        # Chat header with navigation
│   │   ├── MessageInput.jsx      # Message input with image upload
│   │   └── TypingIndicator.jsx   # AI typing animation
│   └── ui/
│       ├── DarkModeToggle.jsx    # Dark/light mode toggle
│       ├── SearchBar.jsx         # Debounced search component
│       ├── Skeleton.jsx          # Loading skeleton component
│       └── ToastProvider.jsx     # Toast notifications
├── pages/
│   ├── AuthPage.jsx              # Authentication page
│   ├── DashboardPage.jsx         # Chatroom dashboard
│   └── ChatRoomPage.jsx          # Individual chat room
├── store/
│   ├── authStore.js              # Authentication state management
│   └── chatStore.js              # Chat and messages state management
├── utils/
│   └── countryUtils.js           # Country data fetching utilities
└── App.js                        # Main app component with routing
```

## 🔧 Implementation Details

### Authentication Flow
1. **Phone Number Input**: Users select country code and enter phone number
2. **OTP Verification**: 6-digit OTP validation with simulated API calls
3. **Form Validation**: Zod schemas ensure data integrity
4. **State Management**: Zustand store manages auth state and localStorage persistence

### Chat Features
- **Message Handling**: Simulated AI responses with realistic delays
- **Throttling**: AI responses are throttled to simulate thinking time
- **Infinite Scroll**: Older messages load automatically when scrolling up
- **Image Upload**: Base64 image handling with preview and validation
- **Copy Functionality**: One-click message copying with visual feedback

### State Management
- **Zustand Stores**: Separate stores for auth and chat functionality
- **LocalStorage**: Persistent data storage for user sessions and chatrooms
- **Real-time Updates**: Immediate UI updates with optimistic rendering

### Responsive Design
- **Mobile First**: Optimized for mobile devices
- **Dark Mode**: Full dark mode support with persistent preference
- **Accessibility**: Keyboard navigation and screen reader support

## 🎨 UI/UX Features

### Design System
- **Consistent Color Scheme**: Blue primary with gray accents
- **Typography**: System fonts with proper hierarchy
- **Spacing**: Consistent spacing using Tailwind's scale
- **Animations**: Smooth transitions and hover effects

### Interactive Elements
- **Hover States**: Visual feedback on all interactive elements
- **Loading States**: Skeleton loaders and loading indicators
- **Toast Notifications**: Success, error, and info notifications
- **Copy Feedback**: Visual confirmation when copying messages

## 📱 Mobile Responsiveness

The application is fully responsive with:
- **Touch-friendly** buttons and inputs
- **Optimized layouts** for different screen sizes
- **Swipe gestures** support (where applicable)
- **Proper viewport** handling

## 🔒 Security Features

- **Input Validation**: All user inputs are validated
- **File Upload Security**: Image type and size validation
- **XSS Prevention**: Safe rendering of user content
- **Local Storage**: Secure data persistence

## 🚀 Performance Optimizations

- **Debounced Search**: Reduces API calls during typing
- **Lazy Loading**: Components load as needed
- **Memoization**: Prevents unnecessary re-renders
- **Image Optimization**: Compressed image uploads
- **Efficient State Updates**: Minimal re-renders with Zustand

## 🧪 Testing

The project includes:
- **React Testing Library** setup
- **Jest** configuration
- **Component testing** structure

## 📦 Deployment

### Vercel Deployment
1. Connect your GitHub repository to Vercel
2. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `build`
3. Deploy automatically on push to main branch

### Netlify Deployment
1. Connect your GitHub repository to Netlify
2. Configure build settings:
   - Build Command: `npm run build`
   - Publish Directory: `build`
3. Deploy automatically on push to main branch

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- **React Team** for the amazing framework
- **Tailwind CSS** for the utility-first CSS framework
- **Zustand** for lightweight state management
- **Lucide React** for beautiful icons
- **React Toastify** for toast notifications

---

**Live Demo**: [Deployment URL]
**GitHub Repository**: [Repository URL]

For any questions or issues, please open an issue on GitHub.
