
import { useState } from 'react';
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
  const { createBooking, isLoading, error, isSuccess } = useCreateBooking();

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setEmailError('Invalid email format');
      return false;
    }
    setEmailError('');
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(email)) {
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
    <form onSubmit={handleSubmit}>
      {isSuccess && <div>Booking created successfully!</div>}
      {error && <div>Error: {error}</div>}
      <div>
        <label>Email:</label>
        <input 
          type="email" 
          value={email} 
          onChange={(e) => {
            setEmail(e.target.value);
            validateEmail(e.target.value);
          }} 
          required 
        />
        {emailError && <div style={{ color: 'red' }}>{emailError}</div>}
      </div>
      <div>
        <label>Date:</label>
        <input type="date" value={bookingDate} onChange={(e) => setBookingDate(e.target.value)} required />
      </div>
      <div>
        <label>Start Time:</label>
        <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} required />
      </div>
      <div>
        <label>End Time:</label>
        <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} required />
      </div>
      <button type="submit" disabled={isLoading || !!emailError}>
        {isLoading ? 'Booking...' : 'Book'}
      </button>
    </form>
  );
};

export default CreateBookingForm;
