// components/DatePickerField.jsx
import React, { useState } from "react";
import axios from "axios";
import { Calendar3 } from "react-bootstrap-icons"; 
import "bootstrap/dist/css/bootstrap.min.css";
import { DatePickerWrapper } from "./DatePickerField.styled";
import { motion, AnimatePresence } from "framer-motion";

// формат даты DD MM YYYY
const formatDate = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (isNaN(date)) return dateString; // если руками введена строка
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
};

// проверка формата DD MM YYYY
const isValidDate = (str) => {
  const regex = /^(\d{2})\s(\d{2})\s(\d{4})$/;
  if (!regex.test(str)) return false;
  const [_, dd, mm, yyyy] = str.match(regex);
  const date = new Date(`${yyyy}-${mm}-${dd}`);
  return (
    date.getDate() === parseInt(dd) &&
    date.getMonth() + 1 === parseInt(mm) &&
    date.getFullYear() === parseInt(yyyy)
  );
};

const DatePickerField = () => {
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");
  const [tempDate, setTempDate] = useState("");
  const [error, setError] = useState("");

  const handleIconClick = () => {
    setShowCalendar(!showCalendar);
  };

  // ввод руками
  const handleManualInput = (e) => {
    const value = e.target.value;
    setSelectedDate(value);
    if (value && !isValidDate(value)) {
      setError("Формат: DD MM YYYY");
    } else {
      setError("");
    }
  };

  // выбор календарем
  const handleDateChange = (e) => {
    setTempDate(e.target.value);
  };

  const handleConfirm = async () => {
    const formatted = formatDate(tempDate);
    setSelectedDate(formatted);
    setShowCalendar(false);
    setError("");

    try {
      await axios.post("/api/save-date", { date: formatted });
      console.log("Дата успешно отправлена:", formatted);
    } catch (error) {
      console.error("Ошибка при отправке даты:", error);
    }
  };

  return (
    <DatePickerWrapper className="date-picker">
      <input
        type="text"
        className="form-control date-picker__input"
        value={selectedDate}
        onChange={handleManualInput}
        placeholder="20 08 2025"
      />
      <Calendar3
        className="date-picker__icon"
        size={20}
        onClick={handleIconClick}
      />

      {error && <small className="text-danger">{error}</small>}

      <AnimatePresence>
        {showCalendar && (
          <motion.div
            className="date-picker__popup"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <input
              type="date"
              className="form-control"
              value={tempDate}
              onChange={handleDateChange}
            />
            <button
              className="btn btn-primary w-100 date-picker__button"
              onClick={handleConfirm}
            >
              Подтвердить
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </DatePickerWrapper>
  );
};

export default DatePickerField;
