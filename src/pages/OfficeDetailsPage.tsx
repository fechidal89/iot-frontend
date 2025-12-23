import { useParams } from 'react-router-dom';
import { useOffice } from '../hooks/useOffice';
import CreateBookingForm from '../components/CreateBookingForm';

const OfficeDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const { office, isLoading, error } = useOffice(id!);

  if (isLoading) return <div className="text-center py-8">Loading...</div>;
  if (error) return <div className="text-red-600 text-center py-8">Error: {error}</div>;
  if (!office) return <div className="text-center py-8">Office not found</div>;

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Office Details Card */}
      <div className="bg-white rounded-xl shadow p-8 flex flex-col items-center">
        <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center mb-4">
          <span className="text-3xl font-bold text-blue-600">{office.name[0]}</span>
        </div>
        <h2 className="text-2xl font-bold mb-2 text-center">{office.name}</h2>
        <div className="w-full mt-4">
          <dl className="divide-y divide-gray-200">
            <div className="py-2 flex justify-between">
              <dt className="font-medium text-gray-500">Reference</dt>
              <dd className="text-gray-900">{office.reference || <span className="italic text-gray-400">N/A</span>}</dd>
            </div>
            <div className="py-2 flex justify-between">
              <dt className="font-medium text-gray-500">Capacity</dt>
              <dd className="text-gray-900">{office.capacity}</dd>
            </div>
            <div className="py-2 flex justify-between">
              <dt className="font-medium text-gray-500">Site</dt>
              <dd className="text-gray-900">{office.site.name}</dd>
            </div>
            <div className="py-2">
              <dt className="font-medium text-gray-500 mb-1">Description</dt>
              <dd className="text-gray-900">{office.description || <span className="italic text-gray-400">N/A</span>}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Booking Form Card */}
      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="text-xl font-semibold mb-4">Book this Office</h3>
        <div className="w-full">
          <CreateBookingForm officeId={office.id} />
        </div>
      </div>
    </div>
  );
};

export default OfficeDetailsPage;
