
import { useBookings } from '../hooks/useBookings';
import { useDeleteBooking } from '../hooks/useDeleteBooking';

const BookingsPage = () => {
  const { bookings, pagination, isLoading, error, setPage, setLimit, refetch } = useBookings();
  const { deleteBooking: deleteBookingHook, isLoading: isDeleting } = useDeleteBooking();

  const handleDelete = async (id: string) => {
    await deleteBookingHook(id);
    refetch();
  };

  const formatTime = (isoString: string) => {
    if (!isoString) return '';
    const date = new Date(isoString);
    // Use toLocaleTimeString to get the time in a user-friendly format with AM/PM
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Bookings</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Office</th>
            <th>Email</th>
            <th>Date</th>
            <th>Time</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => (
            <tr key={booking.id}>
              <td>{booking.id}</td>
              <td>{booking.office.name}</td>
              <td>{booking.email}</td>
              <td>{booking.bookingDate}</td>
              <td>{`${formatTime(booking.startTime)} - ${formatTime(booking.endTime)}`}</td>
              <td>
                <button onClick={() => handleDelete(booking.id)} disabled={isDeleting}>
                  {isDeleting ? 'Deleting...' : 'Delete'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {pagination && (
        <div>
          <button onClick={() => setPage(pagination.currentPage - 1)} disabled={pagination.currentPage === 1}>Previous</button>
          <span>Page {pagination.currentPage} of {pagination.totalPages}</span>
          <button onClick={() => setPage(pagination.currentPage + 1)} disabled={pagination.currentPage === pagination.totalPages}>Next</button>
          <select value={pagination.itemsPerPage} onChange={(e) => setLimit(Number(e.target.value))}>
            <option value={5}>5 per page</option>
            <option value={10}>10 per page</option>
            <option value={20}>20 per page</option>
          </select>
        </div>
      )}
    </div>
  );
};

export default BookingsPage;
