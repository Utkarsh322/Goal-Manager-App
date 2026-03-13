# Goal Manager App

A production-ready full-stack mobile application built with React Native (Expo SDK 52) and Node.js.

## Tech Stack

- **Frontend:** React Native (Expo), TypeScript, NativeWind (Tailwind CSS), React Navigation, React Hook Form, Axios.
- **Backend:** Node.js, Express, MongoDB (Mongoose), Morgan, CORS.

## Project Structure

```
/Goal Manager
  /backend
    /config      # Database configuration
    /controllers # API logic
    /models      # MongoDB schemas
    /routes      # API endpoints
    server.js    # Entry point
  /frontend
    /src
      /components  # Reusable UI components
      /screens     # App screens
      /services    # API service layer
      /navigation  # App navigation setup
      /types       # TypeScript interfaces
    App.tsx        # Main entry point
```

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed and running locally (or use MongoDB Atlas)
- Expo Go app on your phone (for mobile testing) or Emulator

### 1. Backend Setup
1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Update the `.env` file with your MongoDB URI if different from default.
4. Start the server:
   ```bash
   npm run dev
   ```
   The server will run on `http://localhost:5000`.

### 2. Frontend Setup
1. Open a new terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. **Important:** Update the `API_URL` in `src/services/api.ts` to your machine's local IP address:
   - For Android Emulator: Use `http://10.0.2.2:5000/api`
   - For iOS Simulator: Use `http://localhost:5000/api`
   - For Physical Device: Use `http://<YOUR_IP_ADDRESS>:5000/api`
4. Start the Expo app:
   ```bash
   npx expo start
   ```
5. Scan the QR code with Expo Go (Android) or Camera (iOS) to run the app.

## Features
- **Goal List:** View all goals with pull-to-refresh.
- **Create Goal:** Add new goals with form validation.
- **Edit Goal:** Update existing goal titles and descriptions.
- **Goal Details:** Comprehensive view with complete/delete actions.
- **Status Management:** Mark goals as pending or completed.
