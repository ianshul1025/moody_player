import React, { useState } from "react";
import "./MoodSongs.css";

const MoodSongs = ({ Songs }) => {
  const [isPlaying, setIsPlaying] = useState(null);
  const [likedSongs, setLikedSongs] = useState([]); // ✅ track liked songs

  const handlePlayPause = (index) => {
    setIsPlaying(isPlaying === index ? null : index);
  };

  // ✅ Like / Unlike logic
  const toggleLike = (index) => {
    setLikedSongs((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  };

  return (
    <div className="max-w-3xl mx-auto mt-8 px-4 sm:px-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base sm:text-lg font-semibold flex items-center gap-2">
          <div className="badge badge-outline badge-secondary text-xs sm:text-sm py-3">
            Recommended Songs
          </div>
        </h2>
        <span className="text-[11px] sm:text-xs opacity-70 italic">
          *Based on your current mood
        </span>
      </div>

      <ul className="list bg-base-100 rounded-xl shadow-sm overflow-hidden divide-y divide-base-200">
        {Songs.map((song, index) => (
          <li
            key={index}
            className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 p-2 sm:p-3 hover:bg-base-200 transition-all duration-200 ${
              isPlaying === index ? "bg-base-200/70" : ""
            }`}
          >
            {/* Song Info */}
            <div className="flex items-start sm:items-center gap-3 flex-1">
              <img
                src={
                  song.cover ||
                  "https://images.unsplash.com/photo-1589740706488-e8d45a82f88e?auto=format&fit=crop&w=300&q=80"
                }
                alt={song.title}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg object-cover border border-base-300"
              />

              <div className="flex flex-col justify-center">
                <h3 className="font-semibold text-sm leading-tight line-clamp-1">
                  {song.title}
                </h3>
                <p className="text-[11px] uppercase font-medium opacity-70 tracking-wide">
                  {song.artist}
                </p>
              </div>
            </div>

            {isPlaying === index && (
              <audio
                src={song.audio}
                style={{ display: "none" }}
                autoPlay
                onEnded={() => setIsPlaying(null)}
              />
            )}

            <div className="flex items-center justify-end gap-1 sm:gap-2 w-full sm:w-auto">
              <button
                onClick={() => handlePlayPause(index)}
                className="btn btn-square btn-xs sm:btn-sm btn-ghost"
                title={isPlaying === index ? "Pause" : "Play"}
              >
                {isPlaying === index ? (
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                  >
                    <rect x="6" y="4" width="4" height="16"></rect>
                    <rect x="14" y="4" width="4" height="16"></rect>
                  </svg>
                ) : (
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                  >
                    <polygon points="5 3 19 12 5 21 5 3"></polygon>
                  </svg>
                )}
              </button>

              <button
                onClick={() => toggleLike(index)}
                className={`btn btn-square btn-xs sm:btn-sm btn-ghost transition ${
                  likedSongs.includes(index)
                    ? "text-error scale-105"
                    : "opacity-70 hover:opacity-100"
                }`}
                title={
                  likedSongs.includes(index)
                    ? "Unlike"
                    : "Add to Favorites"
                }
              >
                {likedSongs.includes(index) ? (
            
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 fill-error"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 6 3.99 4 6.5 4c1.74 0 3.41 1.01 4.13 2.58h.74C13.09 5.01 14.76 4 16.5 4 19 4 21 6 21 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                    />
                  </svg>
                ) : (
                  
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
                  </svg>
                )}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MoodSongs;
