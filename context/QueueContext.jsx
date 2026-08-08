"use client";

import { createContext, useReducer, useEffect, useRef } from "react";
import { DEPARTMENTS } from "@/data/departments";
import { generateTokenId } from "@/utils/token";

const STORAGE_KEY = "waitless:v1";

// Single source of truth for the whole app: one reducer, one localStorage key.
// Centralizing this fixed the original prototype's real bug -- queue-lookup
// logic duplicated across three views with no persistence, so a refresh could
// silently drop a visitor's ticket.
const initialState = {
  // queues[deptId] = array of ticket objects, in arrival order
  queues: Object.fromEntries(DEPARTMENTS.map((d) => [d.id, []])),
  // sequence[deptId] = next token number to assign
  sequence: Object.fromEntries(DEPARTMENTS.map((d) => [d.id, 1])),
  // servedToday[deptId] = count of tickets called today
  servedToday: Object.fromEntries(DEPARTMENTS.map((d) => [d.id, 0])),
  // nowServing[deptId] = ticket currently being served, or null
  nowServing: Object.fromEntries(DEPARTMENTS.map((d) => [d.id, null])),
  // the single active ticket for this browser session (one ticket per session)
  activeTicketId: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "HYDRATE": {
      return action.payload ?? state;
    }
    case "BOOK_TICKET": {
      const { departmentId, name, phone, reason } = action.payload;
      const seq = state.sequence[departmentId];
      const dept = DEPARTMENTS.find((d) => d.id === departmentId);
      const ticket = {
        id: generateTokenId(dept.shortName, seq),
        departmentId,
        name,
        phone,
        reason: reason || "",
        status: "waiting", // waiting -> now-serving -> completed
        bookedAt: Date.now(),
      };
      return {
        ...state,
        queues: {
          ...state.queues,
          [departmentId]: [...state.queues[departmentId], ticket],
        },
        sequence: { ...state.sequence, [departmentId]: seq + 1 },
        activeTicketId: ticket.id,
      };
    }
    case "CALL_NEXT": {
      const { departmentId } = action.payload;
      const queue = state.queues[departmentId];
      if (queue.length === 0) return state;
      const [next, ...rest] = queue;
      const called = { ...next, status: "now-serving" };
      return {
        ...state,
        queues: { ...state.queues, [departmentId]: rest },
        nowServing: { ...state.nowServing, [departmentId]: called },
        servedToday: {
          ...state.servedToday,
          [departmentId]: state.servedToday[departmentId] + 1,
        },
      };
    }
    case "COMPLETE_SERVING": {
      const { departmentId } = action.payload;
      const current = state.nowServing[departmentId];
      return {
        ...state,
        nowServing: {
          ...state.nowServing,
          [departmentId]: current ? { ...current, status: "completed" } : null,
        },
      };
    }
    case "CANCEL_TICKET": {
      const { ticketId, departmentId } = action.payload;
      return {
        ...state,
        queues: {
          ...state.queues,
          [departmentId]: state.queues[departmentId].filter((t) => t.id !== ticketId),
        },
        activeTicketId: state.activeTicketId === ticketId ? null : state.activeTicketId,
      };
    }
    case "CLEAR_ACTIVE_TICKET": {
      return { ...state, activeTicketId: null };
    }
    case "RESET_ALL": {
      return initialState;
    }
    default:
      return state;
  }
}

export const QueueContext = createContext(null);

export function QueueProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const hydrated = useRef(false);

  // Hydrate from localStorage once, on mount (client only).
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        dispatch({ type: "HYDRATE", payload: JSON.parse(raw) });
      }
    } catch {
      // corrupted or inaccessible storage -- fall back to initial state
    } finally {
      hydrated.current = true;
    }
  }, []);

  // Persist every change, once hydration has happened (avoid overwriting
  // saved state with the initial state on first render).
  useEffect(() => {
    if (!hydrated.current) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // storage full or unavailable -- app still works in-memory for this session
    }
  }, [state]);

  return (
    <QueueContext.Provider value={{ state, dispatch }}>
      {children}
    </QueueContext.Provider>
  );
}
