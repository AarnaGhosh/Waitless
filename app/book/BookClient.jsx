"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { DEPARTMENTS, getDepartment } from "@/data/departments";
import { useQueue } from "@/hooks/useQueue";
import DepartmentCard from "@/components/booking/DepartmentCard";
import SkeletonCard from "@/components/booking/SkeletonCard";
import BookingForm from "@/components/booking/BookingForm";
import BookingSuccess from "@/components/booking/BookingSuccess";

const STEPS = ["Choose department", "Your details", "Confirmed"];

// Simulated fetch delay before showing live department previews -- this is
// the Foundations-phase mock-fetch pattern, matching the health-check page.
function useDepartmentLoad() {
  const [loading, setLoading] = useState(true);
  useState(() => {
    const id = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(id);
  });
  return loading;
}

export default function BookClient() {
  const { state, bookTicket, waitingCount } = useQueue();
  const loading = useDepartmentLoad();
  const [selectedDept, setSelectedDept] = useState(null);
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [bookedWaiting, setBookedWaiting] = useState(0);

  const handleSelect = (id) => {
    setSelectedDept(id);
    setStep(1);
  };

  const handleSubmit = (values) => {
    setSubmitting(true);
    // Simulate a brief booking round-trip for a real (not instantaneous) feel.
    setTimeout(() => {
      const waitingBefore = waitingCount(selectedDept);
      bookTicket(selectedDept, values.name, values.phone, values.reason);
      setBookedWaiting(waitingBefore);
      setSubmitting(false);
      setStep(2);
      toast.success("Token booked");
    }, 500);
  };

  const department = selectedDept ? getDepartment(selectedDept) : null;

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="mb-12">
        <ol className="flex items-center justify-center gap-3 text-xs font-medium">
          {STEPS.map((label, i) => (
            <li key={label} className="flex items-center gap-3">
              <span
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${
                  i === step
                    ? "border-primary text-primary-soft bg-primary/10"
                    : i < step
                      ? "border-success/40 text-success"
                      : "border-border text-text-faint"
                }`}
              >
                {i + 1}. {label}
              </span>
              {i < STEPS.length - 1 && <span className="w-6 h-px bg-border" />}
            </li>
          ))}
        </ol>
      </div>

      {step === 0 && (
        <>
          <h1 className="text-2xl sm:text-3xl font-bold text-text text-center mb-2">
            Choose your department
          </h1>
          <p className="text-text-muted text-center mb-10">
            See live wait estimates before you book.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {loading
              ? DEPARTMENTS.map((d) => <SkeletonCard key={d.id} />)
              : DEPARTMENTS.map((d) => (
                  <DepartmentCard
                    key={d.id}
                    department={d}
                    waitingCount={waitingCount(d.id)}
                    selected={selectedDept === d.id}
                    onSelect={handleSelect}
                  />
                ))}
          </div>
        </>
      )}

      {step === 1 && department && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md mx-auto"
        >
          <button
            type="button"
            onClick={() => setStep(0)}
            className="text-sm text-text-faint hover:text-text-muted mb-6"
          >
            &larr; Change department
          </button>
          <h1 className="text-2xl font-bold text-text mb-1">{department.name}</h1>
          <p className="text-text-muted mb-8">
            {waitingCount(department.id)} people waiting &middot; enter your details to get a token.
          </p>
          <BookingForm onSubmit={handleSubmit} submitting={submitting} />
        </motion.div>
      )}

      {step === 2 && bookedTicketOrNull(state, department) && (
        <BookingSuccess
          ticket={{ id: state.activeTicketId, status: "waiting" }}
          department={department}
          waitingCount={bookedWaiting}
        />
      )}
    </div>
  );
}

function bookedTicketOrNull(state, department) {
  return !!(state.activeTicketId && department);
}
