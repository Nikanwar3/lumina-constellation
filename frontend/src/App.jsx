import React, { useState, useEffect } from "react";
import axios from "axios";
import Constellation from "./components/Constellation";
import { Plus, Star } from "lucide-react";

function App() {
  const [graphData, setGraphData] = useState({ nodes: [], links: [] });
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    story: "",
    photoUrl: "",
    inspiredBy: ""
  });

  const fetchConstellation = async () => {
    try {
      const res = await axios.get("http://localhost:5001/api/stars");
      setGraphData(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error loading constellation", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConstellation();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5001/api/stars", formData);
      setShowModal(false);
      setFormData({ name: "", story: "", photoUrl: "", inspiredBy: "" });
      fetchConstellation(); // Refresh the graph
    } catch (error) {
      console.error("Error adding star", error);
    }
  };

  return (
    <div className="w-screen h-screen relative bg-[#0A0A1A] text-white overflow-hidden">

      {/* Header Overlay */}
      <div className="absolute top-0 left-0 w-full p-6 z-10 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent pointer-events-none">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3 tracking-wider text-indigo-300 pointer-events-auto">
            <Star className="w-8 h-8 text-yellow-400 fill-yellow-400" />
            LUMINA
          </h1>
          <p className="text-indigo-200/60 mt-1 text-sm pointer-events-auto">The Constellation of Inspiration</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="pointer-events-auto flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 transition-colors px-6 py-3 rounded-full font-medium shadow-[0_0_20px_rgba(79,70,229,0.4)]"
        >
          <Plus className="w-5 h-5" />
          Add a Star
        </button>
      </div>

      {/* Physics Graph Canvas */}
      {!loading && <Constellation data={graphData} />}

      {/* Loading State */}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="animate-pulse text-indigo-300 tracking-widest text-xl">MAPPING CONSTELLATION...</div>
        </div>
      )}

      {/* Add node modal */}
      {showModal && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md">
          <div className="frosted-glass p-8 rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-semibold mb-6 text-indigo-300">New Constellation Node</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs uppercase text-indigo-300 mb-1">Name of the Woman</label>
                <input
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-indigo-950/40 border border-indigo-500/30 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-400"
                  placeholder="e.g., Ada Lovelace"
                />
              </div>

              <div>
                <label className="block text-xs uppercase text-indigo-300 mb-1">Her Impact / Story</label>
                <textarea
                  required
                  value={formData.story}
                  onChange={(e) => setFormData({ ...formData, story: e.target.value })}
                  className="w-full bg-indigo-950/40 border border-indigo-500/30 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-400 min-h-[100px]"
                  placeholder="How did she change the world or inspire you?"
                />
              </div>

              <div>
                <label className="block text-xs uppercase text-indigo-300 mb-1">Photo URL (Optional)</label>
                <input
                  value={formData.photoUrl}
                  onChange={(e) => setFormData({ ...formData, photoUrl: e.target.value })}
                  className="w-full bg-indigo-950/40 border border-indigo-500/30 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-400"
                  placeholder="https://..."
                />
              </div>

              <div>
                <label className="block text-xs uppercase text-indigo-300 mb-1">Who inspired her? (Link inside graph)</label>
                <select
                  value={formData.inspiredBy}
                  onChange={(e) => setFormData({ ...formData, inspiredBy: e.target.value })}
                  className="w-full bg-indigo-950/80 border border-indigo-500/30 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-400"
                >
                  <option value="">-- Start a new tree branch --</option>
                  {graphData.nodes.map(node => (
                    <option key={node.id} value={node.id}>{node.name}</option>
                  ))}
                </select>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3 border border-indigo-500/30 rounded-lg hover:bg-white/5 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors font-medium shadow-lg shadow-indigo-500/20"
                >
                  Create Star
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
