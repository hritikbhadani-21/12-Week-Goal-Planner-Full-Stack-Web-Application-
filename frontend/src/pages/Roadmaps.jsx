import { useState, useEffect } from "react";
import { generateRoadmap, getRoadmaps } from "../services/api";

const Roadmaps = () => {
  const [topic, setTopic] = useState("");
  const [duration, setDuration] = useState(12);
  const [loading, setLoading] = useState(false);
  const [roadmaps, setRoadmaps] = useState([]);

  useEffect(() => {
    fetchRoadmaps();
  }, []);

  const fetchRoadmaps = async () => {
    try {
      const res = await getRoadmaps();
      setRoadmaps(res.data || []); // safe check
    } catch (err) {
      console.error("Error fetching roadmaps:", err);
    }
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await generateRoadmap({ topic, duration });
      await fetchRoadmaps(); // reload list
      setTopic("");
      setDuration(12);
    } catch (err) {
      console.error("Error generating roadmap:", err);
      alert("Failed to generate roadmap.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6">AI Roadmaps</h2>

      {/* Form to Generate */}
      <form onSubmit={handleGenerate} className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Enter topic (e.g. Web Development)"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="p-2 border rounded w-1/2"
        />
        <select
          value={duration}
          onChange={(e) => setDuration(Number(e.target.value))}
          className="p-2 border rounded"
        >
          {[4, 8, 12].map((d) => (
            <option key={d} value={d}>
              {d} weeks
            </option>
          ))}
        </select>
        <button
          type="submit"
          disabled={loading}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          {loading ? "Generating..." : "Generate"}
        </button>
      </form>

      {/* Roadmaps List */}
      <div className="space-y-4">
        {roadmaps.length === 0 && <p>No roadmaps yet. Generate one above!</p>}
        {roadmaps.map((roadmap) => (
          <div key={roadmap._id} className="border rounded p-4 shadow">
            <h3 className="text-xl font-semibold mb-2">
              {roadmap.topic} ({roadmap.duration} weeks)
            </h3>
            <ul className="list-disc pl-6">
              {roadmap.plan.map((week, idx) => (
                <li key={idx} className="mb-1">
                  <strong>Week {idx + 1}:</strong> {week}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Roadmaps;
