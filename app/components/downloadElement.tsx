import { useState, useEffect } from 'react';

export default function DownloadElement() {
    const [url, setUrl] = useState<string | null>(null);
  return (
    <div>
      <input type="text" placeholder="URL to album..." ></input>
    </div>
  );
}
