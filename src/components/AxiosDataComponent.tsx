
import { useState, useEffect } from 'react';
import axios from 'axios';

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
}

function AxiosDataComponent() {
  const [data, setData] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get<User>(
          'https://jsonplaceholder.typicode.com/users/1'
        );
        setData(response.data);
      } catch (err: unknown) {
        setError(
          err instanceof Error ? err : new Error('Terjadi kesalahan')
        );
      } finally {
        setLoading(false);
      }
    };

    void fetchData();
  }, []);

  if (loading) return <p>Memuat data pengguna...</p>;
  if (error) return <p>Terjadi kesalahan: {error.message}</p>;
  if (!data) return <p>Data pengguna tidak ditemukan.</p>;

  return (
    <div>
      <h2>Data dari Axios</h2>
      <h3>{data.name}</h3>
      <p>Email: {data.email}</p>
      <p>Telepon: {data.phone}</p>
    </div>
  );
}

export default AxiosDataComponent;
