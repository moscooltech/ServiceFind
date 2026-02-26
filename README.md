# Offline-First Community Services Finder

A React Native (Expo) application designed for low-connectivity environments. It allows users to find essential services (Hospitals, Police, etc.) and add new ones, even without an internet connection.

## Current App Features (v2)
- **Service Discovery Screen**: Search and filter local service listings by category.
- **Distance-Aware Listing**: Services are sorted by nearest first.
- **Emergency Mode Card**: Highlights the nearest critical service (Hospital or Police) with quick call info.
- **Community Queue Summary**: Shows number of submissions awaiting verification.
- **Add Service Flow**: Queue a new local service submission through an on-device form with validation.
- **Verification Visibility**: Clearly distinguishes verified listings from community-submitted ones.

## Planned Features
- **Offline-First Data Layer**: Local SQLite persistence for services and submission queue.
- **Location-Based Calculations**: On-device GPS distance calculations.
- **Online Sync Engine**: Retry queue when network returns.
- **Navigation + Feature Modules**: Split UI into dedicated screens and service modules.

## Tech Stack
- **Framework**: React Native (Expo Managed Workflow)
- **Language**: TypeScript
- **CI**: GitHub Actions (`npm ci` + type checking)

## Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run the App**:
    ```bash
    npx expo start
    ```

3.  **Type Check**:
    ```bash
    npm run typecheck
    ```

## Architecture Direction
The app now separates domain constants and helpers into:
- `src/types/service.ts`: Domain types for services and form input.
- `src/data/services.ts`: Seed data and category constants.
- `src/utils/serviceUtils.ts`: Filtering, emergency service selection, and validation helpers.

Next iterations will add:
- `src/services/database.ts`: SQLite interactions.
- `src/services/sync.ts`: Offline queue and synchronization.
- `src/screens`: Feature-based UI components.
