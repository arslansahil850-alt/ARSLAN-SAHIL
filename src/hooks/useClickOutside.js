"use client";

import { useEffect, useRef } from "react";

function isEventInsideRefs(event, refs) {
  if (!refs || refs.length === 0) {
    return false;
  }

  const path =
    typeof event.composedPath === "function" ? event.composedPath() : null;
  const target = event.target;

  return refs.some((ref) => {
    const element = ref?.current;
    if (!element) {
      return false;
    }
    if (path) {
      return path.includes(element);
    }
    return target instanceof Node ? element.contains(target) : false;
  });
}

/**
 * Dismisses an active floating UI element when the user clicks or taps
 * outside the provided element refs, or presses the Escape key.
 */
export default function useClickOutside({
  enabled = true,
  refs = [],
  ignoreRefs = [],
  onOutside,
  onEscape,
}) {
  const refsRef = useRef(refs);
  const ignoreRefsRef = useRef(ignoreRefs);
  const onOutsideRef = useRef(onOutside);
  const onEscapeRef = useRef(onEscape);

  useEffect(() => {
    refsRef.current = refs;
    ignoreRefsRef.current = ignoreRefs;
    onOutsideRef.current = onOutside;
    onEscapeRef.current = onEscape;
  });

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const supportsPointerEvents =
      typeof window !== "undefined" && "PointerEvent" in window;
    let pointerDownHandled = false;

    function handleOutsidePointer(event) {
      if (event.type === "pointerdown") {
        if (event.button > 0) {
          return;
        }
        pointerDownHandled = true;
      } else if (event.type === "mousedown") {
        if (pointerDownHandled) {
          pointerDownHandled = false;
          return;
        }
        if (event.button !== 0) {
          return;
        }
      }

      if (
        isEventInsideRefs(event, refsRef.current) ||
        isEventInsideRefs(event, ignoreRefsRef.current)
      ) {
        return;
      }

      onOutsideRef.current?.(event);
    }

    function handleKeyDown(event) {
      if (event.key === "Escape" && onEscapeRef.current) {
        event.preventDefault();
        onEscapeRef.current(event);
      }
    }

    if (supportsPointerEvents) {
      document.addEventListener("pointerdown", handleOutsidePointer, true);
    } else {
      document.addEventListener("touchstart", handleOutsidePointer, true);
    }
    document.addEventListener("mousedown", handleOutsidePointer, true);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      if (supportsPointerEvents) {
        document.removeEventListener("pointerdown", handleOutsidePointer, true);
      } else {
        document.removeEventListener("touchstart", handleOutsidePointer, true);
      }
      document.removeEventListener("mousedown", handleOutsidePointer, true);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [enabled]);
}
