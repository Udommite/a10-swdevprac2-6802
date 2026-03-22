"use client";

import { FormEvent, useState } from "react";
import dayjs, { Dayjs } from "dayjs";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import TextField from "@mui/material/TextField";
import DateReserve from "@/components/DateReserve";
import { useDispatch } from "react-redux";
import { addBooking } from "@/redux/features/bookSlice";
import type { AppDispatch } from "@/redux/store";

export default function BookingForm() {
  const dispatch = useDispatch<AppDispatch>();
  const [nameLastname, setNameLastname] = useState("");
  const [tel, setTel] = useState("");
  const [venue, setVenue] = useState("");
  const [bookDate, setBookDate] = useState<Dayjs | null>(dayjs());

  const handleVenueChange = (event: SelectChangeEvent) => {
    setVenue(event.target.value);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!nameLastname || !tel || !venue || !bookDate) {
      return;
    }

    dispatch(
      addBooking({
        nameLastname,
        tel,
        venue,
        bookDate: bookDate.format("YYYY/MM/DD"),
      }),
    );
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      className="mt-8 flex max-w-2xl flex-col gap-6 rounded-2xl bg-white p-6 shadow-lg"
    >
      <TextField
        name="Name-Lastname"
        label="Name-Lastname"
        variant="standard"
        value={nameLastname}
        onChange={(event) => setNameLastname(event.target.value)}
      />
      <TextField
        name="Contact-Number"
        label="Contact-Number"
        variant="standard"
        value={tel}
        onChange={(event) => setTel(event.target.value)}
      />
      <FormControl variant="standard">
        <InputLabel id="venue-label">Venue</InputLabel>
        <Select
          id="venue"
          labelId="venue-label"
          value={venue}
          onChange={handleVenueChange}
        >
          <MenuItem value="Bloom">The Bloom Pavilion</MenuItem>
          <MenuItem value="Spark">Spark Space</MenuItem>
          <MenuItem value="GrandTable">The Grand Table</MenuItem>
        </Select>
      </FormControl>
      <DateReserve value={bookDate} onChange={setBookDate} />
      <Button name="Book Venue" type="submit" variant="contained">
        Book Venue
      </Button>
    </Box>
  );
}
