# Food Delivery App

A React Native (Expo) food delivery demo inspired by Zomato, built to demonstrate nested React Navigation, conditional auth, deep linking, and programmatic navigation patterns.

## Project overview

Users onboard once, log in with mock credentials, browse restaurants on the home feed, open restaurant details (with params passed from the list), add items to a cart, and manage orders from tabs or the drawer. Auth state and onboarding progress persist across app reloads via AsyncStorage.

## Tech stack

| Layer       | Technology                                             |
| ----------- | ------------------------------------------------------ |
| Framework   | [Expo SDK 55](https://docs.expo.dev/)                  |
| UI          | React Native 0.83, React 19                            |
| Navigation  | React Navigation 7 (Native Stack, Bottom Tabs, Drawer) |
| Icons       | `@expo/vector-icons` (Ionicons)                        |
| Persistence | `@react-native-async-storage/async-storage`            |
| Language    | TypeScript                                             |

## How to run locally

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the dev server**

   ```bash
   npx expo start
   ```

3. **Open the app**
   - Press `a` for Android emulator, `i` for iOS simulator, or scan the QR code in Expo Go.

4. **Demo login**
   - Complete onboarding → Login with any non-empty phone and password.

## Navigation structure

```mermaid
flowchart TB
  subgraph Root["Root Stack"]
    Auth["Auth Stack (unauthenticated)"]
    Main["Drawer (authenticated)"]
  end

  subgraph AuthFlow["Auth Stack"]
    Onboarding --> Login
  end

  subgraph DrawerNav["Drawer Navigator"]
    Tabs["Bottom Tabs"]
    MyOrders["My Orders"]
    Settings["Settings"]
    Help["Help"]
    Logout["Logout (drawer action)"]
  end

  subgraph BottomTabs["Bottom Tabs"]
    HomeTab["Home Tab"]
    Search["Search"]
    Orders["Orders (badge)"]
    Profile["Profile → opens drawer"]
  end

  subgraph RestaurantStack["Restaurant Stack (nested in Home tab)"]
    HomeList["Home / Restaurant list"]
    RestaurantDetails["Restaurant Detail"]
    Cart["Cart"]
    HomeList --> RestaurantDetails --> Cart
  end

  Auth --> AuthFlow
  Main --> DrawerNav
  Tabs --> BottomTabs
  HomeTab --> RestaurantStack
```

### Flow summary

| Flow       | Screens                                               |
| ---------- | ----------------------------------------------------- |
| Auth       | Onboarding → Login                                    |
| Main stack | Home (list) → Restaurant Detail → Cart                |
| Tabs       | Home, Search, Orders, Profile                         |
| Drawer     | My Orders, Settings, Help, Logout (from Profile menu) |

### Header customization

Restaurant stack screens use a shared header style:

- Background: `#E23744` (Zomato red)
- Tint / title: white
- Back label: **Back**
- Transition: `slide_from_right` (auth stack uses `fade`)

### Tab bar behavior

- Tab bar is **hidden** on `RestaurantDetails` and `Cart` (nested inside the Home tab).
- **Orders** tab shows a badge when the cart has items.

## Deep linking setup

**Scheme:** `foodapp` (also accepts legacy `fooddeliveryapp://`)

| URL                        | Destination                            |
| -------------------------- | -------------------------------------- |
| `foodapp://onboarding`     | Onboarding                             |
| `foodapp://login`          | Login                                  |
| `foodapp://home`           | Home restaurant list                   |
| `foodapp://restaurant/123` | Restaurant Detail (`restaurantId=123`) |
| `foodapp://cart`           | Cart                                   |
| `foodapp://search`         | Search tab                             |
| `foodapp://orders`         | Orders tab                             |
| `foodapp://profile`        | Profile tab                            |

### Test deep link (authenticated)

```bash
npx uri-scheme open foodapp://restaurant/1 --android
# or iOS
npx uri-scheme open foodapp://restaurant/1 --ios
```

When only `restaurantId` is present in the URL, the detail screen resolves the name and starting price from local restaurant data.

Configuration lives in `src/navigator/navigator.tsx` (`linking` object).

## Programmatic navigation

| API        | Where used                                                    |
| ---------- | ------------------------------------------------------------- |
| `navigate` | Home → Restaurant Detail; Detail → Cart; Onboarding → Login   |
| `replace`  | Onboarding → Login (skip back to onboarding)                  |
| `goBack`   | Cart → previous screen                                        |
| `reset`    | Cart after place order → Home list; Logout → Login auth stack |

## Assumptions

- **Mock auth:** Any phone/password logs in; no backend or token validation.
- **Onboarding:** Shown once until `finishOnboarding` is stored; skipped on subsequent launches.
- **Logout:** Clears auth only; onboarding flag remains so users return to Login, not Onboarding.
- **Cart:** In-memory per session (not persisted); badge reflects item count.
- **Images:** Remote Unsplash URLs for restaurant photos; onboarding uses bundled `assets/images/Onboarding.png`.
- **Deep link params:** `restaurantName` and `price` are optional when opening via URL; resolved from mock data when missing.
- **Demo video / submission links:** To be added by the student before submission.

## Project structure

```
src/
  context/       AuthContext, CartContext
  data/          Mock restaurants
  navigator/     Navigation containers, linking, drawer
  screens/       Onboarding, Login, HomeList, Detail, Cart, tabs, drawer screens
App.tsx          Providers + navigator entry
index.tsx        Expo entry point
```
