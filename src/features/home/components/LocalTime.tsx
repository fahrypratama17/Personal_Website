"use client";

import { useGrid } from "../hooks/useGrid";

const LocalTime = () => {
  const { time } = useGrid();

  return <>{time} WIB</>;
};

export default LocalTime;
