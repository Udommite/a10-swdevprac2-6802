"use client";

import { useState } from "react";
import dayjs, { Dayjs } from "dayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

type DateReserveProps = {
  value?: Dayjs | null;
  onChange?: (value: Dayjs | null) => void;
};

export default function DateReserve({
  value: controlledValue,
  onChange,
}: DateReserveProps) {
  const [internalValue, setInternalValue] = useState<Dayjs | null>(dayjs());
  const value = controlledValue !== undefined ? controlledValue : internalValue;

  const handleChange = (newValue: Dayjs | null) => {
    if (controlledValue === undefined) {
      setInternalValue(newValue);
    }
    onChange?.(newValue);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        label="Event Date"
        value={value}
        onChange={handleChange}
      />
    </LocalizationProvider>
  );
}
