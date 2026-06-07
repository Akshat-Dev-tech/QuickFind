---

## 🧠 Why do we use `fnRef` inside `useDebounce`?

### ❌ The Problem: Stale Closures (The "Ghost Timer")

* **Functions Freeze State:** In React, every time a component renders, it creates a brand-new version of your callback function (e.g., `filterSearch`). That function can only see the state (`users`) from that exact render.
* **Timers Get Stuck in the Past:** When you start a `setTimeout`, it grabs the *current* frozen version of the callback.
* **The Glitch:** If an API finish-loading or state changes *while the timer is actively counting down*, the component re-renders. However, the old timer is already running in the background and is still holding onto the old function (where `users` might be empty `[]`).

---

### ✅ The Solution: `fnRef` (The "Glass Box")

We use a React Ref (`fnRef = useRef(callback)`) to break out of this time trap:

* **Bypasses Render Snapshots:** Unlike normal variables, a Ref's `.current` property is a mutable object that persists across renders and can be changed at any time without causing a re-render.
* **Always Kept Fresh:** We use a `useEffect` inside the hook to watch the callback. Every single time the component re-renders, the `useEffect` instantly updates `fnRef.current` with the absolute newest version of your function.
* **Evaluated at Fire-Time:** When the `setTimeout` countdown finishes, it doesn't look at what it remembered 500ms ago. It runs `fnRef.current()`, which reads the box *live* at that exact millisecond.

---

> 💡 **TL;DR One-Liner:**
> Without `fnRef`, the timer uses what it **remembered when it started**. With `fnRef`, the timer checks the box for what is happening **right now when it finishes**.