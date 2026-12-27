import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import bg from "../assets/bg.jpg";

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Redirect if user accesses page directly without data
  useEffect(() => {
    if (!location.state) {
      navigate("/home");
    }
  }, [location, navigate]);

  if (!location.state) return null;

  // Destructure from state with safety fallbacks
  const { 
    playlistA = {}, 
    playlistB = {}, 
    common = [], 
    uniqueA = [], 
    uniqueB = [], 
    keywordSimilarity = 0 
  } = location.state;

  return (
    <div
      className="min-h-screen bg-cover bg-center text-white relative"
      style={{ backgroundImage: `url(${bg})` }}
    >
      {/* Dark Overlay for Readability */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

      <div className="relative z-10 flex flex-col items-center pt-24 pb-20">
        <h2 className="text-5xl font-bold mb-8 text-center">
          Comparison <span className="text-red-600">Results</span>
        </h2>

        {/* ⚠️ Subject Mismatch Alert */}
        {keywordSimilarity < 10 && (
          <div className="mb-12 px-8 py-6 w-full max-w-4xl bg-red-900/30 border-2 border-red-500 rounded-2xl shadow-[0_0_40px_rgba(239,68,68,0.3)] text-center animate-pulse">
            <h3 className="text-2xl font-bold text-red-400 mb-2">Subject Mismatch Alert</h3>
            <p className="text-red-300 text-lg">
              Warning: These playlists appear to cover entirely different subjects.
            </p>
          </div>
        )}

        {/* 📊 Quantitative Stats Grid */}
        <div className="grid md:grid-cols-2 gap-12 w-full max-w-6xl px-6">
          {[playlistA, playlistB].map((playlist, index) => (
            <div
              key={index}
              className="p-10 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_0_50px_rgba(255,0,0,0.1)] transition-transform hover:scale-[1.02]"
            >
              <h3 className="text-2xl mb-8 font-semibold uppercase tracking-wider">
                <span className="text-red-600">Playlist {index === 0 ? "A" : "B"}</span>{playlist?.channelName ? <span className="text-[#22c55e]">{` | ${playlist.channelName}`}</span> : ""}
              </h3>

              <div className="space-y-4 text-gray-300 text-lg">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-cyan-400 font-medium">Watch Time:</span> <span className="text-white">{playlist?.totalDuration || "0h 0m"}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-yellow-500 font-medium">Videos:</span> <span className="text-white">{playlist?.totalVideos ?? 0}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-cyan-400 font-medium">Total Views:</span> <span className="text-white">{playlist?.totalViews?.toLocaleString() ?? 0}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-yellow-500 font-medium">Like Ratio:</span> <span className="font-bold text-white">{playlist?.likeToViewRatio ?? "0.00"}%</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-cyan-400 font-medium">Engagement:</span> <span className="font-bold text-white">{playlist?.engagementScore ?? "0.00"}%</span>
                </div>
                
                {/* Speed Optimization Metrics */}
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-yellow-500 font-medium">At 1.5x Speed:</span> <span className="text-white font-bold">{playlist?.duration15x || "N/A"}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-cyan-500 font-medium">At 2x Speed:</span> <span className="text-white font-bold">{playlist?.duration2x || "N/A"}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 🏷️ NLP Topics Section */}
        <div className="mt-16 w-full max-w-6xl px-6 space-y-8">
          
          {/* Intersection (Common) */}
          <div className="p-10 rounded-3xl bg-white/5 backdrop-blur-xl border border-[#22c55e]/20 shadow-[0_0_60px_rgba(34,197,94,0.2)] flex flex-col items-center">
            <h3 className="text-3xl font-bold text-[#22c55e] mb-8 uppercase tracking-widest drop-shadow-[0_0_10px_rgba(34,197,94,0.5)]">Common Topics</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {common.length > 0 ? common.map((word, i) => (
                <span key={i} className="px-6 py-2.5 rounded-full bg-[#16a34a] text-white shadow-[0_0_15px_rgba(34,197,94,0.4)] text-sm font-semibold uppercase tracking-wider border border-[#22c55e]/30">
                  {word}
                </span>
              )) : <span className="text-gray-500/70 italic text-base">No overlap detected.</span>}
            </div>
          </div>

          {/* Differences (Unique) */}
          <div className="grid md:grid-cols-2 gap-8 text-center">
            <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-[10px] shadow-[0_0_30px_rgba(255,255,255,0.03)]">
               <h3 className="text-xl font-bold text-gray-300 mb-6 uppercase tracking-widest">Only in Playlist A</h3>
               <div className="flex flex-wrap justify-center gap-3">
                 {uniqueA.length > 0 ? uniqueA.map((word, i) => (
                   <span key={i} className="px-6 py-2.5 rounded-full bg-red-900/40 text-white text-sm font-bold uppercase tracking-wider border border-red-500/30 shadow-[0_0_12px_rgba(239,68,68,0.2)]">
                     {word}
                   </span>
                 )) : <span className="text-gray-600/60 italic text-sm">None detected</span>}
               </div>
            </div>
            <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-[10px] shadow-[0_0_30px_rgba(255,255,255,0.03)]">
               <h3 className="text-xl font-bold text-gray-300 mb-6 uppercase tracking-widest">Only in Playlist B</h3>
               <div className="flex flex-wrap justify-center gap-3">
                 {uniqueB.length > 0 ? uniqueB.map((word, i) => (
                   <span key={i} className="px-6 py-2.5 rounded-full bg-red-900/40 text-white text-sm font-bold uppercase tracking-wider border border-red-500/30 shadow-[0_0_12px_rgba(239,68,68,0.2)]">
                     {word}
                   </span>
                 )) : <span className="text-gray-600/60 italic text-sm">None detected</span>}
               </div>
            </div>
          </div>
        </div>

        {/* 🎯 Overall Similarity Score */}
        <div className="mt-16 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">Keyword Similarity</h3>
          <div className={`inline-block px-10 py-5 rounded-2xl border text-4xl font-bold shadow-2xl transition-all duration-500 ${
            keywordSimilarity > 40 
            ? "bg-green-600/20 border-green-500 text-green-400 shadow-[0_0_40px_rgba(34,197,94,0.3)]" 
            : "bg-red-600/20 border-red-500 text-red-400 shadow-[0_0_40px_rgba(255,0,0,0.3)]"
          }`}>
            {keywordSimilarity}%
          </div>
        </div>

        <button 
          onClick={() => navigate("/home")} 
          className="mt-16 px-12 py-4 bg-red-600 hover:bg-red-700 rounded-xl text-xl font-bold shadow-lg transform hover:-translate-y-1 transition-all active:scale-95"
        >
          Compare New Playlists
        </button>
      </div>
    </div>
  );
};

export default Results;