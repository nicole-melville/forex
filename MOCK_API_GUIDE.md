# Mock API Guide

This application now includes a mock API for testing without a real backend server.

## How It Works

The mock API is **enabled by default**. It simulates backend responses using a JSON file with test user credentials.

## Test Credentials

Use these credentials to log in:

### User 1
- **Email**: `demo@forextrade.com`
- **Password**: `password123`

### User 2
- **Email**: `test@example.com`
- **Password**: `test123`

## Features

- **Realistic delay**: Simulates network latency (300-800ms)
- **Login validation**: Checks email and password
- **Password reset**: Simulates sending reset emails
- **Error handling**: Shows proper error messages for invalid credentials

## Using the Mock API

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Open the app in your browser (typically `http://localhost:5173`)

3. Try logging in with one of the test credentials above

4. Check the browser console - you'll see "Using mock API for login"

## Switching to Real API

When you have a real backend ready, you can disable the mock API:

1. Create a `.env` file in the project root:
   ```
   VITE_USE_MOCK_API=false
   VITE_API_BASE_URL=https://your-api-url.com
   ```

2. Restart the dev server

## Adding More Test Users

Edit [src/mocks/mockData.json](src/mocks/mockData.json) to add more users:

```json
{
  "users": [
    {
      "email": "newuser@example.com",
      "password": "password",
      "token": "mock-jwt-token-new-user-xxxxx"
    }
  ]
}
```

## Files Created

- `src/mocks/mockData.json` - Test user credentials
- `src/mocks/mockApi.ts` - Mock API implementation
- `src/services/api.ts` - Updated to use mock API
