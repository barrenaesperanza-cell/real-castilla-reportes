import Svg, { Path } from "react-native-svg";

const paths: Record<string, string> = {
  home: "M3 10l9-7 9 7v10H3z M9 20v-7h6v7",
  list: "M8 5h12v16H4V5h4 M8 3h8v5H8z M8 12h8m-8 4h8",
  person: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21a8 8 0 0 1 16 0",
  plus: "M12 5v14M5 12h14",
  arrow: "m9 5 7 7-7 7",
  back: "m15 5-7 7 7 7",
  lamp: "M9 18h6m-5 3h4 M8 14a6 6 0 1 1 8 0l-1 2H9z",
  gate: "M3 21V5m18 16V5M3 8h18M3 18h18M8 8v10m4-10v10m4-10v10",
  tree: "M12 22v-6 M6 16a4 4 0 0 1-2-7 4 4 0 0 1 5-4 4 4 0 0 1 7 0 4 4 0 0 1 4 5 4 4 0 0 1-3 6z",
  trash: "M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7",
  sound: "M3 9h4l5-4v14l-5-4H3z M16 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12",
  shield: "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z M8 13v-3l4-3 4 3v5H8z",
};

export function Icon({
  name,
  size = 22,
  color = "#1F2933",
}: {
  name: string;
  size?: number;
  color?: string;
}) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Path d={paths[name]} />
    </Svg>
  );
}
