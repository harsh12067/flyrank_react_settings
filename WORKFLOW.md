# Workflow Comparison Report: AI-Assisted Drill

## Correctness & Edge Cases
In **Round One**, the profile settings form utilized a manual state-validation approach. Validation was extremely naive: checking if strings were empty or if the email simply contained an `@` character. This approach let major correctness bugs slip through, such as leading/trailing whitespaces in usernames, invalid characters (e.g., emojis or spaces), and non-standard email structures.

In **Round Two**, we integrated `react-hook-form` with `zod`. Zod provided a declarative schema that strictly validated inputs. For example, username length was capped between 3 and 20 alphanumeric characters, and a custom refinement was applied to the email address to restrict registration exclusively to the `@flyrank.ai` corporate domain. By coupling validation with Zod, edge cases such as empty input submissions, input length limits, and email domain restrictions were securely managed at the form level.

## Accessibility (a11y)
**Round One** completely ignored accessibility. Inputs did not link to their corresponding labels via `htmlFor`, meaning screen readers could not associate label text with inputs, and clicking a label did not transfer focus. Error messages were basic `<p>` tags with no structural link to the input fields.

**Round Two** prioritized web accessibility. Elements were wrapped in semantic tags, labels were explicitly bound to inputs via `htmlFor`/`id`, and errors were linked using `aria-describedby` matching the input's error message ID. Input elements flagged invalidity dynamically with `aria-invalid`. Additionally, focus visible indicators were added using Tailwind's `focus-visible:ring-2` to provide clear keyboard focus feedback for keyboard-only users.

## Review Effort & AI Mistakes Caught
Comparing the two workflows reveals a common paradox of AI engineering: Round One felt fast because code was generated immediately, but required manual testing, debugging, and styling after-the-fact, which took significant time. Round Two required a more extensive upfront prompt, but resulted in production-ready code that compiled and passed its test suite with minimal review.

During the development of Round Two, two notable AI mistakes were caught:
1. **Testing-Library and Fake Timers Conflict**: The test runner used `vi.useFakeTimers()` while executing testing-library's async query `findByRole`. Because the fake timers froze interval execution, testing-library's polling mechanism hung, causing a test timeout. We resolved this by relying on real timers for the 1.5s simulated API delay.
2. **TypeScript Resolver Type Mismatch**: The initial schema defined `newsletter: z.boolean().default(false)`. Zod inferred `newsletter?: boolean` (making it optional in the schema), while the React Hook Form generic interface expected `newsletter: boolean` strictly. This mismatch triggered TypeScript compilation errors. We fixed this by removing the default modifier in Zod and supplying it directly via `useForm`'s `defaultValues` configuration.
