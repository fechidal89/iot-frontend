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
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  if (isLoading) return <div className="text-center py-8">Loading...</div>;
  if (error) return <div className="text-red-600 text-center py-8">Error: {error}</div>;

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Bookings</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full border rounded">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-4 py-2 text-left w-12">#</th>
              <th className="px-4 py-2 text-left">Office</th>
              <th className="px-4 py-2 text-left">Email</th>
              <th className="px-4 py-2 text-left">Date</th>
              <th className="px-4 py-2 text-left">Time</th>
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking, idx) => {
              const rowNumber = pagination
                ? (pagination.itemsPerPage * (pagination.currentPage - 1)) + idx + 1
                : idx + 1;
              return (
                <tr
                  key={booking.id}
                  className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                >
                  <td className="px-4 py-2">{rowNumber}</td>
                  <td className="px-4 py-2">{booking.office.name}</td>
                  <td className="px-4 py-2">{booking.email}</td>
                  <td className="px-4 py-2">{booking.bookingDate}</td>
                  <td className="px-4 py-2">
                    {`${formatTime(booking.startTime)} - ${formatTime(booking.endTime)}`}
                  </td>
                  <td className="px-4 py-2">
                    <button
                      className="text-red-600 hover:underline"
                      onClick={() => handleDelete(booking.id)}
                      disabled={isDeleting}
                    >
                      {isDeleting ? 'Deleting...' : 'Delete'}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {pagination && (
        <div className="flex items-center justify-between mt-4">
          <div>
            <button
              className="px-3 py-1 rounded bg-gray-200 mr-2 disabled:opacity-50"
              onClick={() => setPage(pagination.currentPage - 1)}
              disabled={pagination.currentPage === 1}
            >
              Previous
            </button>
            <button
              className="px-3 py-1 rounded bg-gray-200 disabled:opacity-50"
              onClick={() => setPage(pagination.currentPage + 1)}
              disabled={pagination.currentPage === pagination.totalPages}
            >
              Next
            </button>
          </div>
          <div>
            <span className="mr-2">
              Page {pagination.currentPage} of {pagination.totalPages}
            </span>
            <select
              className="border rounded px-2 py-1"
              value={pagination.itemsPerPage}
              onChange={(e) => setLimit(Number(e.target.value))}
            >
              <option value={5}>5 per page</option>
              <option value={10}>10 per page</option>
              <option value={20}>20 per page</option>
            </select>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingsPage;
