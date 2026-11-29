// React hooks for storing the pill state and running the health check
import { useEffect, useState } from "react";
// Backend address shared by the whole app
import BASE_URL from "../utils/constants.jsx";

// Time between attempts, also how long we wait before showing the message
const RETRY_DELAY = 3000;
// Maximum number of retries after the first attempt
const MAX_RETRIES = 40;
// How long the green success pill stays on screen
const SUCCESS_DURATION = 3000;

// Shows a small pill while the sleeping backend starts up
const ServerWakeUp = () => {
  // null shows nothing, "waking" shows the black pill, "live" shows the green one
  const [status, setStatus] = useState(null);

  // Check the server once when the app loads
  useEffect(() => {
    // Holds the pending retry or hide timer so it can be cleared
    let timer;
    // Lets us cancel the request that is currently running
    let controller;
    // Becomes true on unmount so late responses are ignored
    let cancelled = false;
    // Remembers whether the waking message was ever shown
    let wasWaking = false;

    // Makes one health request; retries is how many retries came before it
    const checkHealth = async (retries) => {
      // Each attempt gets its own controller
      const current = new AbortController();
      // Keep a reference so cleanup can abort this attempt
      controller = current;

      // If there is no ok response in time, move on to the next step
      timer = setTimeout(() => {
        // Drop the slow or failed request
        current.abort();
        // Stop once every retry has been used
        if (retries >= MAX_RETRIES) {
          // Hide the message because we are no longer checking
          setStatus(null);
          // Do not schedule anything else
          return;
        }
        // Record that the user is now seeing the waking message
        wasWaking = true;
        // Show the black pill
        setStatus("waking");
        // Try again
        checkHealth(retries + 1);
      }, RETRY_DELAY);

      // Network errors are expected while the server is asleep
      try {
        // Ask the backend whether it is ready
        const res = await fetch(`${BASE_URL}/health`, { signal: current.signal });
        // Ignore outdated attempts and non-ok replies such as 502 or 504
        if (cancelled || current.signal.aborted || !res.ok) return;
        // The server is ready, so cancel the pending retry
        clearTimeout(timer);
        // A fast first answer means nothing needs to be shown
        if (!wasWaking) return;
        // Swap the black pill for the green one
        setStatus("live");
        // Remove the green pill after a short while
        timer = setTimeout(() => setStatus(null), SUCCESS_DURATION);
      } catch {
        // Nothing to do here, the retry timer handles the next attempt
      }
    };

    // Start the first attempt
    checkHealth(0);

    // Runs on unmount, including the StrictMode test unmount
    return () => {
      // Ignore anything that finishes from now on
      cancelled = true;
      // Stop the pending timer
      clearTimeout(timer);
      // Cancel the running request
      controller.abort();
    };
  }, []);

  // Render nothing when there is no message
  if (!status) return null;

  // Pick the pill colour for the current state
  const color = status === "live" ? "bg-green-600" : "bg-black";
  // Pick the pill text for the current state
  const message = status === "live" ? "It's live! You can start now 🎉" : "Waking up the server, this can take up to a minute…";

  // Draw the pill fixed at the bottom centre, announced to screen readers
  return (
    // Centred with left-1/2 and a negative translate, kept above other content
    <div role="status" className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] w-max max-w-[90vw] rounded-full px-5 py-3 text-center text-sm text-white shadow-lg ${color}`}>
      {/* The current message */}
      {message}
    </div>
  );
};

// Make the component available to main.jsx
export default ServerWakeUp;
