# Final Steps to Activate Tour Detail Page

## Quick 2-Step Integration

### Step 1: Update DestinationCard.jsx

**File**: `src/components/DestinationCard.jsx`

**Change line 52** from:
```jsx
to={`/destination/${id}`}
```

**To**:
```jsx
to={`/tour/${id}`}
```

**OR** simply copy the updated file:
```bash
cp src/components/DestinationCardUpdated.jsx src/components/DestinationCard.jsx
```

---

### Step 2: Update AppRouter.jsx

**File**: `src/router/AppRouter.jsx`

**Add this import** at the top (after line 4):
```jsx
import TourDetail from "../pages/TourDetail";
```

**Add this route** inside `<Routes>` (after line 12):
```jsx
<Route path="/tour/:id" element={<TourDetail />} />
```

**OR** simply copy the updated file:
```bash
cp src/router/AppRouterUpdated.jsx src/router/AppRouter.jsx
```

---

## Complete Updated Files

### AppRouter.jsx (Complete)
```jsx
import { Routes, Route } from "react-router-dom";
import HomeNew from "../pages/HomeNew";
import Destinations from "../pages/Destinations";
import Destination from "../pages/Destination";
import TourDetail from "../pages/TourDetail";
import Enquiry from "../pages/Enquiry";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomeNew />} />
      <Route path="/destinations" element={<Destinations />} />
      <Route path="/destination/:id" element={<Destination />} />
      <Route path="/tour/:id" element={<TourDetail />} />
      <Route path="/contact" element={<Enquiry />} />
    </Routes>
  );
}
```

---

## Test It!

After making these changes, the dev server will hot-reload automatically.

### Then visit:

1. **Home Page**: http://localhost:5174/
2. **Click any destination card** - It will now open the full tour detail page!
3. **Direct link**: http://localhost:5174/tour/1

---

## What Happens Now

✅ Clicking "View More" on any Popular Destination card → Opens TourDetail page
✅ Full image gallery with lightbox
✅ Complete itinerary timeline
✅ Booking form
✅ Inclusions & exclusions
✅ Related tours

---

## Quick Copy Commands

If you prefer to use the terminal:

```bash
# Navigate to project directory
cd f:/Tourza-travel/tourza-travel-website

# Copy updated DestinationCard
cp src/components/DestinationCardUpdated.jsx src/components/DestinationCard.jsx

# Copy updated AppRouter
cp src/router/AppRouterUpdated.jsx src/router/AppRouter.jsx
```

The server will automatically reload and you're done! 🎉

---

## Files Ready to Copy

✅ `src/components/DestinationCardUpdated.jsx` → Copy to `DestinationCard.jsx`
✅ `src/router/AppRouterUpdated.jsx` → Copy to `AppRouter.jsx`

Both files are ready with all the correct changes!
