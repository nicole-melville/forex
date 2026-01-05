# ForexTrade - Professional Trading Platform

A modern, production-ready login application with live EUR/USD forex rates, built with React, TypeScript, and WebSocket integration.



## Features

### UX & Visual Polish
- Clean, modern design with clear visual hierarchy
- Fully responsive (mobile-first, then tablet/desktop adaptive layouts)
- Micro-interactions: hover states, button animations, toast notifications
- Smooth modal animations with backdrop blur effects
- Real-time sparkline visualization of forex rate history

### Technical Highlights
- **Component Architecture**: Modular design with shared, reusable components
- **Custom Hooks**: Separation of business logic from UI
- **WebSocket Integration**: Robust connection handling with auto-reconnect
- **Form Validation**: Inline, per-field validation with friendly error messages
- **Accessibility**: WCAG-compliant with ARIA labels, keyboard navigation, focus management
- **Type Safety**: Full TypeScript coverage
- **Testing**: Comprehensive unit and integration tests

## Quick Start

### Prerequisites
- Node.js 18+ and npm 9+

### Installation

```bash
# Navigate to project directory
cd forex-login-app

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:3000`

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:8080
VITE_WS_URL=ws://localhost:8080/forex
```

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run format       # Format code with Prettier
npm test             # Run tests
npm run test:watch   # Run tests in watch mode
```

## Architecture

### Project Structure

```
src/
├── components/           # React components
│   ├── shared/          # Reusable UI components
│   │   ├── Button/      # Button with loading states
│   │   ├── Card/        # Card container
│   │   ├── Input/       # Form input with validation
│   │   ├── Modal/       # Accessible modal with focus trap
│   │   └── Toast/       # Toast notifications
│   ├── LoginForm/       # Login form component
│   ├── ResetPasswordModal/  # Password reset modal
│   └── RateTicker/      # Live forex rate display
├── hooks/               # Custom React hooks
│   ├── useForexRate.ts  # WebSocket forex data hook
│   ├── useLoginForm.ts  # Form state & validation hook
│   └── useToast.ts      # Toast notification hook
├── services/            # External services
│   └── api.ts           # HTTP API client
├── types/               # TypeScript type definitions
│   └── index.ts         # Shared types & interfaces
├── utils/               # Utility functions
│   ├── config.ts        # App configuration
│   ├── constants.ts     # Constants & messages
│   └── validators.ts    # Validation functions
├── styles/              # Global styles
└── __tests__/           # Test files
    ├── components/      # Component tests
    └── hooks/           # Hook tests
```

### Component Hierarchy

```
App
├── Header (Brand)
├── Main
│   ├── RateTicker
│   │   ├── StatusBadge
│   │   └── Sparkline
│   └── LoginForm
│       ├── Input (email)
│       ├── Input (password)
│       └── Button
├── ResetPasswordModal
│   ├── Modal
│   ├── Input
│   └── Button
└── ToastContainer
    └── Toast[]
```

## Key Design Decisions

### 1. WebSocket Resilience

The `useForexRate` hook implements sophisticated connection handling:

- **Exponential backoff**: Reconnect delay increases by 1.5x per attempt
- **Max attempts**: Prevents infinite reconnection loops
- **Cleanup**: Properly closes connections on unmount
- **State tracking**: Visual indicators for connection status

**Trade-off**: Added complexity vs. production-ready resilience. Chose resilience for a better user experience.

### 2. Form Validation Strategy

Validation runs:
- On blur (after user leaves field)
- On change (after field has been touched)
- On submit (validates all fields)

**Why**: Balances immediate feedback with avoiding premature error messages. Users aren't shown errors until they've finished typing.

### 3. Component Composition

Used small, focused components (`Button`, `Input`, `Card`) rather than monolithic components.

**Benefits**:
- Easier testing
- Better reusability
- Clear separation of concerns
- Simpler maintenance

**Trade-off**: More files to navigate, but improved long-term maintainability.

### 4. Accessibility-First Approach

Every interactive element has:
- Proper ARIA labels
- Keyboard navigation support
- Focus management
- Screen reader-friendly error messages

**Impact**: Slight increase in development time, but ensures inclusive design from the start.

### 5. Mobile-First CSS

All styles start with mobile layouts, then use `@media` queries to enhance for larger screens.

**Why**: Easier to scale up than down, and mobile usage is dominant.

## Performance Considerations

### 1. WebSocket Data
- History limited to 10 prices to prevent memory growth
- State updates batched with React's concurrent features
- Previous price cached with `useRef` to avoid re-renders

### 2. Form Validation
- Validation functions memoized with `useCallback`
- Only validates touched fields during typing
- Debouncing not needed due to strategic validation timing

### 3. Component Rendering
- Functional components with hooks (no class overhead)
- Minimal prop drilling (keeps component tree shallow)
- CSS-in-CSS (not CSS-in-JS) for better performance

## Testing Strategy

### Unit Tests
- **Hooks**: Test state management, validation logic, WebSocket lifecycle
- **Components**: Test rendering, user interactions, error states

### Integration Tests
- Form submission flows
- Modal open/close with focus management
- WebSocket message handling

### Coverage Areas
- ✅ Login form validation
- ✅ Password reset flow
- ✅ WebSocket connection/reconnection
- ✅ Toast notifications
- ✅ Modal accessibility (keyboard navigation, focus trap)

## Known Limitations

1. **WebSocket URL**: Hardcoded in config. In production, should come from service discovery or environment-specific config.

2. **Token Storage**: Login token is only logged to console. Production app would store in memory or httpOnly cookie.

3. **Error Recovery**: Some edge cases (e.g., malformed WebSocket messages) are logged but don't trigger user-facing errors.

4. **Rate History**: Sparkline uses simple polyline. A charting library would provide better features but adds bundle size.

5. **Authentication**: No JWT validation or refresh token logic. This is a frontend-only demo.
