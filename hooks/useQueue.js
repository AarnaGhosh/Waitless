"use client";

import { useContext, useCallback, useMemo } from "react";
import { QueueContext } from "@/context/QueueContext";
import { DEPARTMENTS, getDepartment } from "@/data/departments";
import { calculateEtaMinutes } from "@/utils/eta";

// Selectors + action helpers over QueueContext, so components never touch
// dispatch() or the raw state shape directly.
export function useQueue() {
  const ctx = useContext(QueueContext);
  if (!ctx) {
    throw new Error("useQueue must be used within a QueueProvider");
  }
  const { state, dispatch } = ctx;

  const bookTicket = useCallback(
    (departmentId, name, phone, reason) => {
      dispatch({ type: "BOOK_TICKET", payload: { departmentId, name, phone, reason } });
    },
    [dispatch]
  );

  const callNext = useCallback(
    (departmentId) => dispatch({ type: "CALL_NEXT", payload: { departmentId } }),
    [dispatch]
  );

  const completeServing = useCallback(
    (departmentId) => dispatch({ type: "COMPLETE_SERVING", payload: { departmentId } }),
    [dispatch]
  );

  const cancelTicket = useCallback(
    (ticketId, departmentId) =>
      dispatch({ type: "CANCEL_TICKET", payload: { ticketId, departmentId } }),
    [dispatch]
  );

  const clearActiveTicket = useCallback(
    () => dispatch({ type: "CLEAR_ACTIVE_TICKET" }),
    [dispatch]
  );

  const resetAll = useCallback(() => dispatch({ type: "RESET_ALL" }), [dispatch]);

  const waitingCount = useCallback(
    (departmentId) => state.queues[departmentId]?.length ?? 0,
    [state.queues]
  );

  const etaFor = useCallback(
    (departmentId, ticketId) => {
      const queue = state.queues[departmentId] ?? [];
      const idx = queue.findIndex((t) => t.id === ticketId);
      const dept = getDepartment(departmentId);
      if (!dept) return { position: 0, minutes: 0 };
      // +1 for the ticket currently being served ahead of the queue
      const position = idx === -1 ? 0 : idx + 1;
      return { position, minutes: calculateEtaMinutes(position, dept.baseWaitMinutes) };
    },
    [state.queues]
  );

  // Resolve the session's single active ticket, wherever it currently lives:
  // in a department queue (waiting), being served (now-serving), or gone (completed/cancelled).
  const activeTicket = useMemo(() => {
    const id = state.activeTicketId;
    if (!id) return null;

    const queueHits = DEPARTMENTS.map((dept) => {
      const idx = state.queues[dept.id].findIndex((t) => t.id === id);
      return idx === -1 ? null : { dept, idx };
    }).filter(Boolean);

    if (queueHits.length > 0) {
      const { dept, idx } = queueHits[0];
      const position = idx + 1;
      const minutes = calculateEtaMinutes(position, dept.baseWaitMinutes);
      return { ...state.queues[dept.id][idx], position, etaMinutes: minutes, department: dept };
    }

    const servingHits = DEPARTMENTS.map((dept) => {
      const serving = state.nowServing[dept.id];
      return serving && serving.id === id ? { dept, serving } : null;
    }).filter(Boolean);

    if (servingHits.length > 0) {
      const { dept, serving } = servingHits[0];
      return { ...serving, position: 0, etaMinutes: 0, department: dept };
    }

    // Ticket id is set but no longer found anywhere -- treat as completed.
    return null;
  }, [state.activeTicketId, state.queues, state.nowServing]);

  const backlogByDepartment = useMemo(
    () =>
      DEPARTMENTS.map((d) => ({
        department: d.shortName,
        waiting: state.queues[d.id].length,
        backlogMinutes: state.queues[d.id].length * d.baseWaitMinutes,
      })),
    [state.queues]
  );

  return {
    state,
    bookTicket,
    callNext,
    completeServing,
    cancelTicket,
    clearActiveTicket,
    resetAll,
    waitingCount,
    etaFor,
    activeTicket,
    backlogByDepartment,
  };
}
