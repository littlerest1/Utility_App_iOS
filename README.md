# UtilityApp - React Native TypeScript iOS App

A simple utility app built with React Native and TypeScript, optimized for iPhone 7 and above. This project includes basic utility features like calculator, unit converter, notes, and timer functionality.

## 📱 Features

- **Calculator**: Basic arithmetic operations with a clean interface
- **Unit Converter**: Convert between different units (planned)
- **Notes**: Simple note-taking functionality (planned) 
- **Timer**: Stopwatch and countdown timer (planned)
- **Settings**: App information and configuration

## 🛠 Technology Stack

- **React Native**: 0.79.6
- **TypeScript**: 5.8.3
- **Expo**: ~53.0.22
- **React Navigation**: 7.x for navigation
- **Target Platform**: iOS 10.0+ (iPhone 7 and above)

## 🏗 Project Structure

```
UtilityApp/
├── src/
│   ├── components/           # Reusable UI components
│   │   └── common/          # Common components (Button, etc.)
│   ├── screens/             # Screen components
│   │   ├── HomeScreen.tsx
│   │   ├── SettingsScreen.tsx
│   │   └── CalculatorScreen.tsx
│   ├── navigation/          # Navigation configuration
│   │   └── AppNavigator.tsx
│   ├── types/               # TypeScript type definitions
│   │   ├── navigation.ts
│   │   └── common.ts
│   └── utils/               # Utility functions
├── App.tsx                  # Root app component
├── app.json                 # Expo configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies and scripts
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18.0+ (LTS recommended)
- npm or yarn
- Xcode (for iOS development)
- iOS Simulator
- Expo CLI

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd UtilityApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on iOS simulator**
   ```bash
   npm run ios
   ```

### Available Scripts

```bash
# Development
npm start              # Start Expo development server
npm run ios           # Run on iOS simulator
npm run android       # Run on Android (if configured)
npm run web           # Run on web browser

# Development Tools
npm run type-check    # TypeScript type checking
npm run lint          # ESLint code checking
npm run lint:fix      # ESLint with auto-fix

# Build (requires Expo account)
npm run build:ios     # Build for iOS
npm run build:android # Build for Android

# Maintenance
npm run reset-cache   # Clear Metro bundler cache
```

## 📋 Development Guidelines

### TypeScript Configuration

The project uses strict TypeScript configuration with:
- Strict mode enabled
- Path mapping for clean imports
- Type checking for all components and functions

### Code Quality

- **ESLint**: Configured for TypeScript and React Native
- **Type Safety**: Strict TypeScript typing throughout
- **Component Structure**: Functional components with proper interfaces

### iPhone 7+ Optimization

- **iOS Deployment Target**: 10.0
- **Screen Size Support**: Optimized for iPhone 7 (375x667) and above
- **Performance**: Efficient rendering and minimal memory usage
- **Safe Area**: Proper handling of device-specific layouts

## 🎨 UI/UX Design

### Design System
- **Colors**: iOS-inspired color palette with `#007AFF` primary blue
- **Typography**: System fonts with proper hierarchy
- **Components**: Reusable, accessible UI components
- **Navigation**: Clean stack navigation with iOS styling

### Component Architecture
- **Button**: Customizable with variants (primary, secondary, outline)
- **UtilityCard**: Consistent cards for home screen utilities
- **TypeScript Props**: Strongly typed component interfaces

## 📱 App Configuration

### iOS Specific Settings
- **Bundle ID**: `com.yourcompany.utilityapp`
- **Deployment Target**: iOS 10.0
- **Device Capabilities**: armv7 support
- **Permissions**: Camera access for future QR scanning feature

### Expo Configuration
- **Platform**: Universal (iOS focus)
- **Orientation**: Portrait mode
- **Status Bar**: Light content on dark backgrounds
- **Safe Area**: Proper handling across all iPhone models

## 🔧 Troubleshooting

### Common Issues

1. **Metro bundler cache issues**
   ```bash
   npm run reset-cache
   ```

2. **iOS Simulator not opening**
   - Ensure Xcode is installed and updated
   - Check iOS Simulator is available
   - Try restarting the development server

3. **TypeScript errors**
   ```bash
   npm run type-check
   ```

4. **Dependency version conflicts**
   - Check the Expo compatibility requirements
   - Update packages to match Expo SDK version

### Performance Tips

- Use React Native performance profiler for optimization
- Implement lazy loading for heavy screens
- Optimize image sizes for iPhone 7+ screen densities
- Use TypeScript for better development experience and fewer runtime errors

## 🚧 Future Enhancements

- Complete implementation of Unit Converter utility
- Add Notes functionality with local storage
- Implement Timer/Stopwatch features
- Add QR Code scanning capability
- Implement data persistence
- Add haptic feedback for iPhone 7+
- Enhanced accessibility features

## 📄 License

This project is for educational/development purposes. Modify and use as needed for your projects.

## 🤝 Contributing

1. Follow the established TypeScript and ESLint configurations
2. Maintain iPhone 7+ compatibility
3. Add proper type definitions for new components
4. Test on iOS simulator before committing
5. Update documentation for new features

---

**Built with ❤️ using React Native and TypeScript for iPhone 7+ devices**