import { useState } from 'react';
import { createOffice } from '../services/api';
import type { OfficeDto } from '../types/dto';

interface CreateOfficeFormProps {
  siteId: string;
}

const CreateOfficeForm = ({ siteId }: CreateOfficeFormProps) => {
  const [name, setName] = useState('');
  const [capacity, setCapacity] = useState('');
  const [reference, setReference] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const isFormValid =
    name.trim() !== '' &&
    capacity.trim() !== '' &&
    !isNaN(Number(capacity)) &&
    Number(capacity) > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setIsLoading(true);
    try {
      await createOffice({
        name,
        capacity: Number(capacity),
        reference: reference.trim() || undefined,
        description: description.trim() || undefined,
        site: { id: siteId }
      } as OfficeDto);
      setName('');
      setCapacity('');
      setReference('');
      setDescription('');
      setSuccess(true);
    } catch (err: any) {
      setError(err?.message || 'Failed to create office');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-6">
      <h4 className="text-lg font-semibold mb-2">Add Office</h4>
      {success && <div className="bg-green-100 text-green-800 px-4 py-2 rounded text-sm">Office created!</div>}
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
        <label className="block font-medium mb-1">Capacity</label>
        <input
          className="border rounded px-3 py-2 w-full"
          type="number"
          min={1}
          value={capacity}
          onChange={e => setCapacity(e.target.value)}
          required
        />
      </div>
      <div>
        <label className="block font-medium mb-1">Reference</label>
        <input
          className="border rounded px-3 py-2 w-full"
          value={reference}
          onChange={e => setReference(e.target.value)}
        />
      </div>
      <div>
        <label className="block font-medium mb-1">Description</label>
        <textarea
          className="border rounded px-3 py-2 w-full"
          value={description}
          onChange={e => setDescription(e.target.value)}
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
          {isLoading ? 'Creating...' : 'Add Office'}
        </button>
      </div>
    </form>
  );
};

export default CreateOfficeForm;
