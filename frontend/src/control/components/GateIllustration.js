import React from "react";
import Svg, { Rect, Line, Circle, Path } from "react-native-svg";

export function GateIllustration({ isOpen }) {
  return (
    <Svg width="190" height="155" viewBox="0 0 190 155">
      <Rect x="17" y="12" width="145" height="122" rx="5" fill="#192A40" stroke="#9EB5CC" strokeWidth="5" />
      <Rect x="27" y="24" width="93" height="99" fill="#263D56" stroke="#050C17" strokeWidth="4" />
      {[40, 56, 72, 88, 104].map((x) => (
        <Line key={x} x1={x} y1="28" x2={x} y2="119" stroke="#9EB5CC" strokeWidth="5" />
      ))}
      <Rect x={isOpen ? "126" : "120"} y="18" width="12" height="112" fill="#AABBD1" />
      <Path d="M47 74 L72 53 L72 66 L105 66 L105 82 L72 82 L72 95 Z" fill="#42D392" stroke="#07101A" strokeWidth="4" strokeLinejoin="round" />
      <Path d="M150 74 L126 53 L126 66 L105 66 L105 82 L126 82 L126 95 Z" fill="#42D392" stroke="#07101A" strokeWidth="4" strokeLinejoin="round" />
      <Rect x="8" y="135" width="164" height="10" rx="3" fill="#AABBD1" stroke="#050C17" strokeWidth="3" />
      <Circle cx="34" cy="130" r="9" fill="#263D56" stroke="#050C17" strokeWidth="3" />
      <Circle cx="34" cy="130" r="3" fill="#42D392" />
    </Svg>
  );
}