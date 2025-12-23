
import { useParams } from 'react-router-dom';
import { useOffice } from '../hooks/useOffice';
import CreateBookingForm from '../components/CreateBookingForm';

const OfficeDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const { office, isLoading, error } = useOffice(id!);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!office) return <div>Office not found</div>;

  return (
    <div>
      <h2>{office.name}</h2>
      <p><strong>ID:</strong> {office.id}</p>
      <p><strong>Reference:</strong> {office.reference || 'N/A'}</p>
      <p><strong>Capacity:</strong> {office.capacity}</p>
      <p><strong>Description:</strong> {office.description || 'N/A'}</p>
      <p><strong>Site:</strong> {office.site.name}</p>

      <hr />

      <h3>Book this Office</h3>
      <CreateBookingForm officeId={office.id} />
    </div>
  );
};

export default OfficeDetailsPage;
