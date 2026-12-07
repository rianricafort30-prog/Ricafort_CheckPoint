"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [favorited, setFavorited] = useState(false);

  return (
    <button
      type="button"
      className="button button-primary"
      aria-pressed={favorited}
      onClick={() => setFavorited((current) => !current)}
    >
      {favorited ? "Favorited" : "Add to favorites"}
    </button>
  );
}
