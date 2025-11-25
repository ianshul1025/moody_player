import { useState } from "react";
import FacialExpression from "./components/FacialExpression";
import MoodSongs from "./components/MoodSongs";
import ThemeController from "./components/ThemeController"; 
import "./index.css";

function App() {
  const [Songs, setSongs] = useState([
    { title: "test_title", artist: "test_artist", url: "test_url" },
    { title: "test_title", artist: "test_artist", url: "test_url" },
    { title: "test_title", artist: "test_artist", url: "test_url" },
  ]);

  return (
    <div className="min-h-screen bg-base-200 relative">
      <div className="absolute top-6 right-6 z-50">
        <ThemeController />
      </div>

      <FacialExpression setSongs={setSongs} />
      <MoodSongs Songs={Songs} />

      <figure className=" mt-30 diff aspect-video" tabIndex={0}>
  <div className="diff-item-1" role="img" tabIndex={0}>
    <div className="bg-[#F43098] text-primary-content grid place-content-center text-9xl font-black">
      KEEP CALM
    </div>
  </div>
  <div className="diff-item-2" role="img">
    <div className="bg-base-200 grid place-content-center text-9xl font-black">BE HAPPY</div>
  </div>
  <div className="diff-resizer"></div>
</figure>
    </div>
  );
}

export default App;
