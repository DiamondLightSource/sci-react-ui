# Designing for scientific work

Suggestions for data-heavy and instrument-facing tools. Use the ones that fit your app. For how colour should behave in live, dense views, see [scientific workflow guidance](foundation/colour.md#7-scientific-workflow-guidance) in Colour.

**Keep the working context visible.** If your app works within a visit, proposal or similar container, don't let users lose track of which one they are acting on, and make the current one hard to change by accident.

**If your app sends commands to instruments, treat them as commands, not form saves.**

- Validate values against real limits before sending them, not just for format.
- Show what the system is doing while it runs. A parameter form with no live status is half a screen.
- Keep Abort or Stop reachable and unambiguous while anything is running. Never put it behind a menu or disable it because the run is mid-step.
- Only enable controls that are valid for the actual state. Pause only while running, Resume only while paused.
- Represent more states than idle, loading and error: for example running, pausing, paused, stopping, aborting, faulted and unknown.
- Show "unknown" (connection lost) as different from "idle". A dead connection must never look like a calm system.
- When pausing has more than one meaning, such as stop now or finish to the next safe point, let the user choose instead of picking one silently.

**Make failures specific.** (Details: [Feedback and errors](feedback-and-errors.md).) Say what failed and, if a person may need to act physically, what to check. Pair an error with a way to recover, retry or skip.

**Design for walking away.** If work is queued or long-running, show its overall state clearly: what is running, what is next, what failed and what is waiting. A failed item should be diagnosable and skippable without stopping the rest.

**Lock values without hiding them.** When values must not change during a run, make them read-only, not disabled, so they stay visible and copyable.

**Be careful with irreversible actions.** Use a confirmation step for destructive or costly actions, name exactly what will be lost, and keep destructive buttons away from safe primary ones.

**Be cautious with progress.** (See [Feedback and errors](feedback-and-errors.md#progress-and-transitional-states).) Show progress only when you can measure it. Use `ProgressDelayed` for work that is usually quick, so a spinner doesn't flash.
