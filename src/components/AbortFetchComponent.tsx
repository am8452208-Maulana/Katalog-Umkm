import { useState, useEffect } from 'react';

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

function AbortFetchComponent() {
  const [data, setData] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const abortController = new AbortController();

    const fetchData = async () => {
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/posts/1',
          { signal: abortController.signal }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result: Post = await response.json();
        setData(result);
      } catch (err: unknown) {
        if (err instanceof Error && err.name === 'AbortError') {
          console.log('Fetch dibatalkan');
        } else {
          setError(
            err instanceof Error
              ? err
              : new Error('Terjadi kesalahan')
          );
        }
      } finally {
        setLoading(false);
      }
    };

    void fetchData();

    return () => {
      abortController.abort();
      console.log('Permintaan dibatalkan saat cleanup.');
    };
  }, []);

  if (loading) {
    return <p>Memuat data (dengan pembatalan)...</p>;
  }

  if (error) {
    return <p>Terjadi kesalahan: {error.message}</p>;
  }

  if (!data) {
    return <p>Data tidak ditemukan.</p>;
  }

  return (
    <div>
      <h2>Data dari Fetch API (dengan AbortController)</h2>
      <h3>{data.title}</h3>
      <p>{data.body}</p>
    </div>
  );
}

export default AbortFetchComponent;