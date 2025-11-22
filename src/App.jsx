import React, { useState } from 'react'
import Post from './Post'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'  // ✅ Add this import

const client = new QueryClient()

function App() {
  const [showImages, setShowImages] = useState(true);

  return (
    <QueryClientProvider client={client}>
      <div>
        <button onClick={() => setShowImages((prev) => !prev)}>
          {showImages ? "Hide Images" : "Show Images"}
        </button>

        {showImages && <Post />}
      </div>

      {/* ✅ Devtools added here */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}

export default App
