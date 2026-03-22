"use client";

import Button from "@mui/material/Button";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/redux/store";
import { removeBooking } from "@/redux/features/bookSlice";

export default function BookingList() {
  const dispatch = useDispatch<AppDispatch>();
  const bookItems = useSelector(
    (state: RootState) => state.bookSlice.bookItems,
  );

  if (bookItems.length === 0) {
    return <p className="mt-6 text-lg text-slate-700">No Venue Booking</p>;
  }

  return (
    <div className="mt-6 grid gap-4">
      {bookItems.map((booking) => {
        const bookingKey = [
          booking.nameLastname,
          booking.tel,
          booking.venue,
          booking.bookDate,
        ].join("-");

        return (
          <article
            key={bookingKey}
            className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-slate-200"
          >
            <p className="font-semibold text-slate-900">{booking.nameLastname}</p>
            <p className="mt-2 text-slate-700">{booking.tel}</p>
            <p className="mt-2 text-slate-700">{booking.venue}</p>
            <p className="mt-2 text-slate-700">{booking.bookDate}</p>
            <Button
              className="!mt-4"
              color="error"
              variant="contained"
              onClick={() => dispatch(removeBooking(booking))}
            >
              Cancel Booking
            </Button>
          </article>
        );
      })}
    </div>
  );
}
