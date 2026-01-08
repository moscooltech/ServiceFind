# Offline-First Community Services Finder

A React Native (Expo) application designed for low-connectivity environments. It allows users to find essential services (Hospitals, Police, etc.) and add new ones, even without an internet connection.

## Features
- **Offline-First**: All data is stored locally using SQLite.
- **Location-Based**: Calculates distance to services using on-device GPS.
- **Sync System**: Queues user submissions when offline and syncs them when connectivity is restored.
- **Emergency Mode**: Quick access to critical services.

## Tech Stack
- **Framework**: React Native (Expo Managed Workflow)
- **Database**: `expo-sqlite`
- **Location**: `expo-location`
- **Connectivity**: `@react-native-community/netinfo`
- **Navigation**: React Navigation

## Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run the App**:
    ```bash
    npx expo start
    ```

3.  **Test Offline Mode**:
    -   Turn off your device's internet.
    -   Add a service.
    -   Turn internet back on to see it sync (logs).

## Architecture
The app follows a clean architecture:
- `src/services/database.ts`: Handles all SQLite interactions.
- `src/services/sync.ts`: Manages offline queue and synchronization.
- `src/screens`: UI components separated by feature.
