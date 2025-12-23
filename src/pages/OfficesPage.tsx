
import { useOffices } from '../hooks/useOffices';
import { Link } from 'react-router-dom';

const OfficesPage = () => {
  const { offices, isLoading, error } = useOffices();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Offices</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Capacity</th>
            <th>Site</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {offices.map((office) => (
            <tr key={office.id}>
              <td>{office.id}</td>
              <td>{office.name}</td>
              <td>{office.capacity}</td>
              <td>{office.site.name}</td>
              <td>
                <Link to={`/offices/${office.id}`}>View</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OfficesPage;
