"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [favorite, setFavorite] = useState(false);

  return (
    <button onClick={() => setFavorite(!favorite)}>
      {favorite ? "Favorited" : "Add to favorites"}
    </button>
  );
}