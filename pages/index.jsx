import { useEffect, useState } from "react";

const getCache = () => {
  const cache =
    typeof window !== "undefined" ? localStorage.getItem("cache") : null;
  return cache ? cache.split(",").filter(Boolean) : [];
};

const IndexPage = () => {
  const [links, setLinks] = useState([]);

  useEffect(() => {
    setLinks(getCache());
  }, []);

  return (
    <main>
      <h1>Notes</h1>
      <p>A tiny realtime notepad/pastebin.</p>
      <button onClick={() => (window.location = "/api/create")}>
        Create page
      </button>
      <div className="recent-links">
        {links.length > 0 && <h2>Recently Created Pages</h2>}
        <ul>
          {links.map((link) => (
            <li key={link}>
              <a href={link}>{link.slice(1)}</a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
};

export default IndexPage;
