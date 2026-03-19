import { useEffect, useMemo, useState } from "react";
import axios from "axios";

export default function FakePostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [userFilter, setUserFilter] = useState("all");

  const loadPosts = () => {
    setLoading(true);
    setError("");

    axios
      .get("https://dummyjson.com/posts")
      .then((res) => {
        setPosts(res.data.posts ?? []);
      })
      .catch((err) => {
        setError(err?.message ?? "Failed to load posts");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const userIds = useMemo(() => {
    const ids = Array.from(new Set(posts.map((p) => p.userId))).sort((a, b) => a - b);
    return ids;
  }, [posts]);

  const filteredPosts = useMemo(() => {
    if (userFilter === "all") return posts;
    const userId = Number(userFilter);
    return posts.filter((p) => p.userId === userId);
  }, [posts, userFilter]);

  return (
    <div className="page">
      <h1>Fake Posts</h1>

      <div className="toolbar">
        <button type="button" className="btn" onClick={loadPosts} disabled={loading}>
          Refresh
        </button>

        <label className="labelInline">
          Filter by user:
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="select"
          >
            <option value="all">All</option>
            {userIds.map((id) => (
              <option key={id} value={id}>
                {id}
              </option>
            ))}
          </select>
        </label>
      </div>

      {loading && <p className="loading">Loading posts…</p>}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      {!loading && !error && (
        <div className="tableWrapper">
          <table className="dataTable">
            <thead>
              <tr>
                <th>Title</th>
                <th>Body</th>
                <th>User ID</th>
              </tr>
            </thead>
            <tbody>
              {filteredPosts.map((post) => (
                <tr key={post.id}>
                  <td>{post.title}</td>
                  <td>{post.body}</td>
                  <td>{post.userId}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
