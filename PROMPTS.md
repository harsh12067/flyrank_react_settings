# Prompts Used During Development

This document records the engineering prompts used during the two iterations of the Profile Settings component.

---

## 💻 Round One: Basic Implementation

### Prompt Description
The goal of Round One was to build a functional prototype of a profile settings form using standard React hooks and simple CSS for styling.

### Prompt text
```text
Build a simple profile settings React component with fields for username, email, and bio.
Use standard React state (useState) for state management and basic inline styles.
Add a simple submit button that validates that fields are filled and the email contains an '@' sign.
If submission is successful, show an alert dialog.
```

---

## 🚀 Round Two: Professional & Accessible Implementation

### Prompt Description
The goal of Round Two was to refactor the initial component to meet production-ready standards, featuring robust schema validation, high accessibility, a premium look-and-feel, and robust unit tests.

### Prompt text
```text
Refactor the profile settings component to follow production-grade React and TypeScript standards.

Requirements:
1. State & Validation:
   - Use `react-hook-form` integrated with a `zod` schema resolver.
   - Username: 3 to 20 characters, alphanumeric and underscores only.
   - Email: Required, valid format, and restricted strictly to the '@flyrank.ai' corporate domain.
   - Bio: Optional, character limit of 200.
   - Add fields for Interface Theme ('light', 'dark', 'system') and a newsletter subscription checkbox.
2. Aesthetics & UI:
   - Apply a premium modern dark-mode aesthetic using Tailwind CSS.
   - Feature a glassmorphic card design, rich gradients, and absolute radial background glow effects.
   - Show character counters for username and bio in real-time.
   - Handle loading states on the submit button with a spinner and disable the button while submitting.
3. Accessibility (a11y):
   - Link all labels to inputs via `htmlFor`.
   - Associate error messages using `aria-describedby`.
   - Toggle `aria-invalid` on input validation failure.
   - Use Tailwind's `focus-visible` to style clear keyboard indicators.
4. Testing:
   - Write comprehensive unit tests in Vitest and React Testing Library verifying:
     - Rendered form elements.
     - Error messages on invalid submissions.
     - Specific domain validation errors.
     - Successful submission handling with disabled state and success status text.
```
