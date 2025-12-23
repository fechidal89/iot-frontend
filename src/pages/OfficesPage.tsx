import { useOffices } from '../hooks/useOffices';
import { Link } from 'react-router-dom';

const OfficesPage = () => {
  const { offices, isLoading, error } = useOffices();

  if (isLoading) return <div className="text-center py-8">Loading...</div>;
  if (error) return <div className="text-red-600 text-center py-8">Error: {error}</div>;

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Offices</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full border rounded">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-4 py-2 text-left w-12">#</th>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Capacity</th>
              <th className="px-4 py-2 text-left">Site</th>
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {offices.map((office, idx) => (
              <tr
                key={office.id}
                className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
              >
                <td className="px-4 py-2">{idx + 1}</td>
                <td className="px-4 py-2">{office.name}</td>
                <td className="px-4 py-2">{office.capacity}</td>
                <td className="px-4 py-2">{office.site.name}</td>
                <td className="px-4 py-2">
                  <Link
                    to={`/offices/${office.id}`}
                    className="text-blue-600 hover:underline mr-2"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OfficesPage;
