import { useParams } from 'react-router-dom';
import { useSite } from '../hooks/useSite';
import { useOffices } from '../hooks/useOffices';
import CreateOfficeForm from '../components/CreateOfficeForm';

const SiteDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const { site, isLoading, error } = useSite(id!);
  const { offices, isLoading: officesLoading, error: officesError } = useOffices();
  const filteredOffices = offices.filter((office) => office.site.id === id);

  if (isLoading) return <div className="text-center py-8">Loading...</div>;
  if (error || !site) return <div className="text-red-600 text-center py-8">Site not found</div>;

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white rounded-xl shadow p-8">
        <h2 className="text-2xl font-bold mb-2">{site.name}</h2>
        <div className="mb-2">
          <span className="font-semibold">Location:</span>{' '}
          <span className="text-gray-700">
            {site.location
              ? `${site.location.coordinates[0]}, ${site.location.coordinates[1]}`
              : 'N/A'}
          </span>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="text-xl font-semibold mb-4">Offices</h3>
        {officesLoading ? (
          <div>Loading offices...</div>
        ) : officesError ? (
          <div className="text-red-600">Error loading offices</div>
        ) : (
          <table className="min-w-full border rounded mb-4">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-2 text-left w-12">#</th>
                <th className="px-4 py-2 text-left">Name</th>
                <th className="px-4 py-2 text-left">Capacity</th>
              </tr>
            </thead>
            <tbody>
              {filteredOffices.map((office, idx) => (
                <tr key={office.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-4 py-2">{idx + 1}</td>
                  <td className="px-4 py-2">{office.name}</td>
                  <td className="px-4 py-2">{office.capacity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <CreateOfficeForm siteId={site.id} />
      </div>
    </div>
  );
};

export default SiteDetailsPage;
