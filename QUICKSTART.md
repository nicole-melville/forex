# Quick Start Guide

Get the ForexTrade app running in under 5 minutes.

## Prerequisites

- **Node.js**: 18.17.0+ or 20.5.0+
- **npm**: 9.0.0+

Check your versions:
```bash
node --version
npm --version
```

If you need to upgrade Node.js, visit [nodejs.org](https://nodejs.org/) or use [nvm](https://github.com/nvm-sh/nvm).

## Installation

1. **Navigate to the project directory**:
   ```bash
   cd forex-login-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

   This will install all required packages (~150 MB). It may take 2-3 minutes.

3. **Set up environment variables** (optional):
   ```bash
   cp .env.example .env
   ```

   Edit `.env` if you need to change the API or WebSocket URLs.

## Running the App

### Development Mode

```bash
npm run dev
```

The app will start at [http://localhost:3000](http://localhost:3000).

Features in dev mode:
- Hot Module Replacement (HMR) - changes appear instantly
- Detailed error messages
- Source maps for debugging

### Production Build

```bash
# Build for production
npm run build

# Preview the production build
npm run preview
```

The optimized build will be in the `dist/` folder.

## Testing

```bash
# Run all tests
npm test

# Run tests in watch mode (re-runs on file changes)
npm run test:watch

# Run linter
npm run lint

# Format code
npm run format
```

## Project Structure at a Glance

```
forex-login-app/
├── src/
│   ├── components/       # React components
│   ├── hooks/            # Custom React hooks
│   ├── services/         # API clients
│   ├── types/            # TypeScript types
│   ├── utils/            # Helper functions
│   └── __tests__/        # Test files
├── public/               # Static assets
├── dist/                 # Production build (after npm run build)
└── node_modules/         # Dependencies
```

## Common Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm test` | Run tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run lint` | Check code quality |
| `npm run format` | Format code with Prettier |

## Troubleshooting

### Port 3000 is already in use

Change the port in `vite.config.ts`:
```typescript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3001, // Change to any available port
  },
})
```

### Dependencies fail to install

Your Node.js version may be too old. Update to Node.js 18.17.0+ or 20.5.0+.

### Tests fail on first run

Make sure all dependencies are installed:
```bash
npm install
```

If using an older Node version, some test dependencies may fail.

### WebSocket connection fails

The app expects a WebSocket server at `ws://localhost:8080/forex`. If you don't have a backend:
- The app will show "Reconnecting..." status
- This is expected behavior for the frontend-only demo
- The connection will retry automatically

To mock a WebSocket server for testing, you can use a tool like [websocat](https://github.com/vi/websocat) or create a simple Node.js server.

## What's Next?

- 📖 Read [README.md](./README.md) for architecture overview
- 🔧 Read [DEVELOPER_NOTES.md](./DEVELOPER_NOTES.md) for technical deep dive
- 🧪 Explore the test files in `src/__tests__/`
- 🎨 Customize styles in component `.css` files

## Environment Variables

Create a `.env` file (copy from `.env.example`):

```env
# API base URL (default: http://localhost:8080)
VITE_API_BASE_URL=http://localhost:8080

# WebSocket URL (default: ws://localhost:8080/forex)
VITE_WS_URL=ws://localhost:8080/forex
```

**Note**: Vite requires environment variables to be prefixed with `VITE_` to expose them to the client.

## Editor Setup

### VS Code (Recommended)

Install these extensions for the best experience:
- **ESLint** - Code quality checking
- **Prettier** - Code formatting
- **TypeScript and JavaScript Language Features** (built-in)

Settings (`.vscode/settings.json`):
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  }
}
```

## Support

- **Issues**: Check [README.md](./README.md) for known limitations
- **Architecture questions**: See [DEVELOPER_NOTES.md](./DEVELOPER_NOTES.md)
- **Bugs**: File an issue or fix and submit a PR

---

**Happy coding!** 🚀
