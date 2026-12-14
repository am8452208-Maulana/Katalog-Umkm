
import { useState, useEffect } from 'react';
import axios from 'axios';

interface ApiUser {
  id: number;
  name: string;
  email: string;
  address: {
    city: string;
  };
}

interface DisplayUser {
  id: number;
  name: string;
  email: string;
  city: string;
}

function UserListManipulated() {
  const [users, setUsers] = useState<DisplayUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get<ApiUser[]>(
          'https://jsonplaceholder.typicode.com/users'
        );

        const processedUsers: DisplayUser[] = response.data
          .map((user) => ({
            id: user.id,
            name: user.name,
            email: user.email,
            city: user.address.city,
          }))
          .filter((user) => user.city === 'Gwenborough');

        setUsers(processedUsers);
      } catch (err: unknown) {
        setError(
          err instanceof Error ? err : new Error('Terjadi kesalahan')
        );
      } finally {
        setLoading(false);
      }
    };

    void fetchUsers();
  }, []);

  if (loading) return <p>Memuat daftar pengguna...</p>;
  if (error) return <p>Terjadi kesalahan: {error.message}</p>;

  if (users.length === 0) {
    return <p>Tidak ada pengguna yang ditemukan di Gwenborough.</p>;
  }

  return (
    <div>
      <h2>Daftar Pengguna (Manipulasi Data)</h2>

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <strong>{user.name}</strong> ({user.email}) - {user.city}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserListManipulated;
