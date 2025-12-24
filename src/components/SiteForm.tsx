import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createSite } from '../services/api';

const SiteForm = () => {
  const [name, setName] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const isFormValid =
    name.trim() !== '' &&
    latitude.trim() !== '' &&
    longitude.trim() !== '' &&
    !isNaN(Number(latitude)) &&
    !isNaN(Number(longitude));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      await createSite({
        name,
        location: {
          type: 'Point',
          coordinates: [parseFloat(longitude), parseFloat(latitude)],
        },
      });
      navigate('/sites');
    } catch (err: any) {
      setError(err?.message || 'Failed to create site');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {error && <div className="text-red-600">{error}</div>}
      <div>
        <label className="block font-medium mb-1">Name</label>
        <input
          className="border rounded px-3 py-2 w-full"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
      </div>
      <div>
        <label className="block font-medium mb-1">Latitude</label>
        <input
          className="border rounded px-3 py-2 w-full"
          type="number"
          value={latitude}
          onChange={e => setLatitude(e.target.value)}
          required
        />
      </div>
      <div>
        <label className="block font-medium mb-1">Longitude</label>
        <input
          className="border rounded px-3 py-2 w-full"
          type="number"
          value={longitude}
          onChange={e => setLongitude(e.target.value)}
          required
        />
      </div>
      <div className="flex justify-end">
        <button
          type="submit"
          className={`px-6 py-2 rounded font-semibold transition ${
            isFormValid && !isLoading
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
          disabled={!isFormValid || isLoading}
        >
          {isLoading ? 'Creating...' : 'Create Site'}
        </button>
      </div>
    </form>
  );
};

export default SiteForm;
