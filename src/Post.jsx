import React from 'react'
import { useQuery } from '@tanstack/react-query'

function Post() {
  const { data, isLoading, isFetching, isError } = useQuery({
    queryKey: ['images'],
    queryFn: async () => {
      console.log("Fetching images from API....")
      const res = await fetch('https://picsum.photos/v2/list?page=2&limit=10')
      if (!res.ok) throw new Error("Network response was not ok");
      return res.json();
    },
    staleTime: 10000,
  });

  if (isLoading) return <p>Loading images.....</p>;
  if (isError) return <p>Error loading images!...</p>;

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Picsum Gallery</h2>
      {isFetching && <p>Refetching in background.....</p>}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "15px",
          marginTop: "20px"
        }}
      >
        {data.map((img) => (
          <div key={img.id} style={{ border: "1px solid #ccc", borderRadius: "8px", overflow: "hidden" }}>
            <img
              src={img.download_url}
              alt={img.author}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
            />
            <p style={{ textAlign: "center", margin: "5px 0" }}>{img.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Post;
