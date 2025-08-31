import { FlatList, View, StyleSheet } from "react-native";
import LyricListItem from "./LyricListItem";
import { LYRIC_LIST_ITEMS } from "./data";
import Svg, {
  Defs,
  RadialGradient,
  Stop,
  Pattern,
  Circle,
  Rect,
} from "react-native-svg";

import "./index.css";
export default function LyricList() {
  const data = LYRIC_LIST_ITEMS;
  // 圆点间距（对应CSS的background-size）
  const PATTERN_SIZE = 15;
  // 圆点大小
  const DOT_SIZE = 3;
  // 交错偏移量（通常为间距的一半）
  const OFFSET = PATTERN_SIZE / 2;
  return (
    <View
      style={{
        ...styles.container,
      }}
    >
      {/* SVG背景层 */}
      <Svg width="100%" height="100%" style={styles.svgBackground}>
        <Defs>
          {/* 圆点渐变定义 */}
          <RadialGradient
            id="staggeredDotGradient"
            cx="50%"
            cy="50%"
            r="50%"
            fx="50%"
            fy="50%"
          >
            <Stop offset="0%" stopColor="#FFCCDB88" stopOpacity="1" />
            <Stop offset="100%" stopColor="#FFCCDB88" stopOpacity="1" />
          </RadialGradient>

          {/* 交错图案定义 */}
          <Pattern
            id="staggeredPattern"
            width={PATTERN_SIZE}
            height={PATTERN_SIZE * 2} // 高度设为两倍间距，容纳两行
            patternUnits="userSpaceOnUse"
          >
            {/* 第一行圆点（无偏移） */}
            <Circle
              cx={DOT_SIZE}
              cy={DOT_SIZE}
              r={DOT_SIZE}
              fill="url(#staggeredDotGradient)"
            />

            {/* 第二行圆点（水平偏移OFFSET） */}
            <Circle
              cx={DOT_SIZE + OFFSET}
              cy={DOT_SIZE + PATTERN_SIZE} // 垂直位置下移一个间距
              r={DOT_SIZE}
              fill="url(#staggeredDotGradient)"
            />
          </Pattern>
        </Defs>

        {/* 用交错图案填充整个区域 */}
        <Rect width="100%" height="100%" fill="url(#staggeredPattern)" />
      </Svg>
      <FlatList
        style={{
          paddingBlockStart: 8,
          paddingLeft: 20,
          paddingRight: 20,
          ...styles.content,
        }}
        data={data}
        renderItem={({ item }) => {
          return (
            <LyricListItem
              id={item.id}
              name={item.name}
              artist={item.artist}
              cover={item.cover}
              duration={item.duration}
              createdAt={item.createdAt}
            />
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: 0,
    position: "relative",
  },
  svgBackground: {
    position: "absolute",
    top: 0,
    left: 0,
    height: "100%",
  },
  content: {
    position: "absolute",
    top: 0,
    left: 0,
    // 确保内容在背景之上
    zIndex: 1,
    height: "100%",
    width: "100%",
    backgroundColor: "#ffffff00",
  },
});
