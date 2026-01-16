import { Bookmark } from "lucide-react";

export default function Top({ src }) {
  return (
    <div className="top">
      <img src={src} alt="profile" />
      <button className="bookmark-btn">
        save <Bookmark size={16} />
      </button>
    </div>
  );
}
