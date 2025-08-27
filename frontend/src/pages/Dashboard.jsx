import { useState, useEffect } from "react";
import { generateRoadmap, fetchRoadmaps } from "../services/api";

export default function Dashboard() {
  const [topic, setTopic] = useState("");
  const [roadmaps, setRoadmaps] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch saved roadmaps when page loads
  useEffect(() => {
    const loadRoadmaps = async () => {
      try {
        const data = await fetchRoadmaps();
        setRoadmaps(data);
      } catch (err) {
        console.error(err);
      }
    };
    loadRoadmaps();
  }, []);

  // Generate AI roadmap
  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const newRoadmap = await generateRoadmap(topic);
      setRoadmaps((prev) => [newRoadmap, ...prev]); // add on top
      setTopic("");
    } catch (err) {
      setError("Failed to generate roadmap.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Title */}
        <h1 className="text-3xl font-bold mb-6">📌 Dashboard</h1>

        {/* Generate Roadmap Form */}
        <form onSubmit={handleGenerate} className="flex gap-4 mb-8">
          <input
            type="text"
            placeholder="Enter a topic (e.g., Learn React, DS Algo)"
            className="flex-1 border rounded-lg p-3"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Generating..." : "Generate"}
          </button>
        </form>

        {/* Error Message */}
        {error && <p className="text-red-500 mb-4">{error}</p>}

        {/* Saved Roadmaps */}
        <h2 className="text-2xl font-semibold mb-4">📚 Your Roadmaps</h2>
        <div className="grid grid-cols-1 gap-6">
          {roadmaps.length > 0 ? (
            roadmaps.map((roadmap, index) => (
              <div
                key={roadmap._id || index}
                className="bg-white shadow-md rounded-xl p-6"
              >
                <h3 className="text-xl font-bold mb-2">{roadmap.title}</h3>
                <ul className="list-disc pl-5 space-y-1 text-gray-700">
                  {roadmap.steps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ul>
              </div>
            ))
          ) : (
            <p className="text-gray-500">No roadmaps yet. Generate one above 👆</p>
          )}
        </div>
      </div>
    </div>
  );
}
