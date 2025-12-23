import { useState, useEffect } from 'react';
import { useCreateBooking } from '../hooks/useCreateBooking';

interface CreateBookingFormProps {
  officeId: string;
}

const CreateBookingForm = ({ officeId }: CreateBookingFormProps) => {
  const [email, setEmail] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [emailError, setEmailError] = useState('');
  const [dateError, setDateError] = useState('');
  const [startTimeError, setStartTimeError] = useState('');
  const [endTimeError, setEndTimeError] = useState('');
  const [formTouched, setFormTouched] = useState(false);
  const { createBooking, isLoading, error, isSuccess } = useCreateBooking();

  // Clear form after successful booking
  useEffect(() => {
    if (isSuccess) {
      setEmail('');
      setBookingDate('');
      setStartTime('');
      setEndTime('');
      setEmailError('');
      setDateError('');
      setStartTimeError('');
      setEndTimeError('');
      setFormTouched(false);
    }
  }, [isSuccess]);

  const validateEmail = (value: string) => {
    if (!value) {
      setEmailError('Email is required');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      setEmailError('Invalid email format');
      return false;
    }
    setEmailError('');
    return true;
  };

  const validateDate = (value: string) => {
    if (!value) {
      setDateError('Date is required');
      return false;
    }
    setDateError('');
    return true;
  };

  const validateStartTime = (value: string) => {
    if (!value) {
      setStartTimeError('Start time is required');
      return false;
    }
    setStartTimeError('');
    return true;
  };

  const validateEndTime = (value: string) => {
    if (!value) {
      setEndTimeError('End time is required');
      return false;
    }
    setEndTimeError('');
    return true;
  };

  const isFormValid =
    !emailError &&
    !dateError &&
    !startTimeError &&
    !endTimeError &&
    email &&
    bookingDate &&
    startTime &&
    endTime;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormTouched(true);

    const validEmail = validateEmail(email);
    const validDate = validateDate(bookingDate);
    const validStart = validateStartTime(startTime);
    const validEnd = validateEndTime(endTime);

    if (!validEmail || !validDate || !validStart || !validEnd) {
      return;
    }

    const formattedStartTime = `${bookingDate}T${startTime}:00`;
    const formattedEndTime = `${bookingDate}T${endTime}:00`;

    await createBooking({
      office: { id: officeId },
      email,
      bookingDate,
      startTime: formattedStartTime,
      endTime: formattedEndTime,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg p-6 shadow flex flex-col gap-4 w-full"
      autoComplete="off"
    >
      {isSuccess && (
        <div className="bg-green-100 text-green-800 px-4 py-2 rounded text-sm mb-2">
          Booking created successfully!
        </div>
      )}
      {error && (
        <div className="bg-red-100 text-red-800 px-4 py-2 rounded text-sm mb-2">
          Error: {error}
        </div>
      )}
      <div className="flex flex-col gap-1">
        <label htmlFor="booking-email" className="font-medium text-gray-700">
          Email
        </label>
        <input
          id="booking-email"
          type="email"
          className={`border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
            emailError ? 'border-red-500' : 'border-gray-300'
          }`}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (formTouched) validateEmail(e.target.value);
          }}
          onBlur={() => validateEmail(email)}
          required
          disabled={isLoading}
          placeholder="your@email.com"
        />
        {emailError && (
          <span className="text-red-600 text-xs mt-1">{emailError}</span>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="booking-date" className="font-medium text-gray-700">
          Date
        </label>
        <input
          id="booking-date"
          type="date"
          className={`border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
            dateError ? 'border-red-500' : 'border-gray-300'
          }`}
          value={bookingDate}
          onChange={(e) => {
            setBookingDate(e.target.value);
            if (formTouched) validateDate(e.target.value);
          }}
          onBlur={() => validateDate(bookingDate)}
          required
          disabled={isLoading}
        />
        {dateError && (
          <span className="text-red-600 text-xs mt-1">{dateError}</span>
        )}
      </div>
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 flex flex-col gap-1">
          <label htmlFor="booking-start" className="font-medium text-gray-700">
            Start Time
          </label>
          <input
            id="booking-start"
            type="time"
            className={`border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
              startTimeError ? 'border-red-500' : 'border-gray-300'
            }`}
            value={startTime}
            onChange={(e) => {
              setStartTime(e.target.value);
              if (formTouched) validateStartTime(e.target.value);
            }}
            onBlur={() => validateStartTime(startTime)}
            required
            disabled={isLoading}
          />
          {startTimeError && (
            <span className="text-red-600 text-xs mt-1">{startTimeError}</span>
          )}
        </div>
        <div className="flex-1 flex flex-col gap-1">
          <label htmlFor="booking-end" className="font-medium text-gray-700">
            End Time
          </label>
          <input
            id="booking-end"
            type="time"
            className={`border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
              endTimeError ? 'border-red-500' : 'border-gray-300'
            }`}
            value={endTime}
            onChange={(e) => {
              setEndTime(e.target.value);
              if (formTouched) validateEndTime(e.target.value);
            }}
            onBlur={() => validateEndTime(endTime)}
            required
            disabled={isLoading}
          />
          {endTimeError && (
            <span className="text-red-600 text-xs mt-1">{endTimeError}</span>
          )}
        </div>
      </div>
      <div className="flex justify-end mt-2">
        <button
          type="submit"
          className={`px-6 py-2 rounded font-semibold transition 
            ${
              isFormValid && !isLoading
                ? 'bg-blue-500 text-white hover:bg-blue-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }
            shadow
          `}
          disabled={!isFormValid || isLoading}
          aria-disabled={!isFormValid || isLoading}
        >
          {isLoading ? 'Booking...' : 'Book'}
        </button>
      </div>
    </form>
  );
};

export default CreateBookingForm;
