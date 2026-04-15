# Implementation Plan - Auth & UI Enhancements

## 1. State Management (FitnessContext.tsx)
- Add authentication state: `isAuthenticated`, `user` (name, email).
- Implement `login(email, password)`, `register(name, email, password)`, and `logout()` functions.
- Persist auth state in `localStorage`.
- Update the context interface and provider.

## 2. Authentication Pages (SignIn.tsx, SignUp.tsx)
- Create `src/pages/SignIn.tsx` with a professional login form using Shadcn UI.
- Create `src/pages/SignUp.tsx` with a registration form.
- Include "Back to Home" links and "Toggle to Login/Register" links.
- Integrate with `FitnessContext` to update state on success.

## 3. Navigation (Navbar.tsx)
- Access authentication state from `FitnessContext`.
- Conditionally render navigation items:
  - If authenticated: Show full menu + "Sign Out" button.
  - If not authenticated: Show "Home" + "Sign In" / "Sign Up" buttons.
- Implement the `handleSignOut` logic to clear state and redirect to `/`.

## 4. Hero Enhancement (Landing.tsx)
- Locate the "Watch Demo" button in the Hero section.
- Apply visual enhancements to make it "pop":
  - Add a subtle pulse animation using Framer Motion.
  - Enhance the border and backdrop-blur.
  - Add a hover effect that intensifies the glow.
  - Potentially add a "Play" icon next to the text.

## 5. Routing (App.tsx)
- Import `SignIn` and `SignUp` pages.
- Add routes for `/signin` and `/signup`.
- Ensure `Toaster` is ready for success/error messages.
