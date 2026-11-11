"use client";

import { useEffect, useState } from "react";
import Confetti from "react-confetti";

export default function ConfettiBurst() {
  const [size, setSize] = useState(null);

  useEffect(() => {
    setSize({ width: window.innerWidth, height: window.innerHeight });
    const timer = setTimeout(() => setSize(null), 7000);
    return () => clearTimeout(timer);
  }, []);

  return size && <Confetti {...size} recycle={false} />;
}
