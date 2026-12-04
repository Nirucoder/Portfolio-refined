"use client";

import React from "react";

interface SmoothScrollProps {
  children: React.ReactNode;
  isInsideModal?: boolean;
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  return <>{children}</>;
}
