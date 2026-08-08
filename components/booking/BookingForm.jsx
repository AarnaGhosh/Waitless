"use client";

import { useState } from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function BookingForm({ onSubmit, submitting }) {
  const [values, setValues] = useState({ name: "", phone: "", reason: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (!values.name.trim()) next.name = "Enter your name";
    if (!values.phone.trim()) next.phone = "Enter a phone number";
    else if (!/^[0-9+\-\s]{7,15}$/.test(values.phone.trim()))
      next.phone = "Enter a valid phone number";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <Input
        id="name"
        label="Your name"
        placeholder="e.g. Priya Sharma"
        value={values.name}
        onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
        error={errors.name}
      />
      <Input
        id="phone"
        label="Phone number"
        placeholder="e.g. 98765 43210"
        value={values.phone}
        onChange={(e) => setValues((v) => ({ ...v, phone: e.target.value }))}
        error={errors.phone}
      />
      <Input
        id="reason"
        label="Reason for visit (optional)"
        placeholder="e.g. Follow-up checkup"
        value={values.reason}
        onChange={(e) => setValues((v) => ({ ...v, reason: e.target.value }))}
      />
      <Button
        type="submit"
        size="lg"
        disabled={submitting}
        title={submitting ? "Booking your token..." : undefined}
        className="mt-2"
      >
        {submitting ? "Booking..." : "Confirm booking"}
      </Button>
    </form>
  );
}
