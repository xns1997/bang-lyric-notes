import React, { useContext, useRef, useEffect } from "react";
import { useNavigationState } from "@react-navigation/native";
import {
  ColorValue,
  Text,
  View,
  StyleSheet,
  ScrollView,
  Platform,
  Dimensions, // 新增：获取设备尺寸
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import MaskedView from "@react-native-masked-view/masked-view";

// 导入数据和上下文
import { LYRIC_LIST_ITEMS } from "@/Components/LyricList/data";
import { LYRICS } from "@/Components/LyricList/lyrics";
import { SongIdContext } from "../../utils/contexts";

// 类型定义保持不变...
interface SingerColorMap {
  [key: string]: ColorValue;
}

interface LyricPhrase {
  text?: string;
  pronunciation?: string;
  singers?: string[];
}

export interface LyricRow {
  japanese: LyricPhrase[];
  chinese?: LyricPhrase[] | string;
  singers?: string[];
}

export interface LyricData {
  title: string;
  performer: string;
  lyrics: LyricRow[];
}

export interface SongItem {
  id: string | number;
  name: string;
}

// 歌手颜色映射保持不变
const singerColors: SingerColorMap = {
  户山香澄: "#FF5522",
  花园多惠: "#0067B7",
  牛込里美: "#FF55BB",
  山吹沙绫: "#FFCC11",
  市谷有咲: "#AA66DD",
};

// 工具函数：处理发音文本保持不变
const formatPronunciation = (pronunciation?: string) => {
  return pronunciation?.replace(/[（）]/g, "") ?? "";
};

// 修复日语歌词项组件
const JapaneseLyricItem: React.FC<{
  col: LyricPhrase;
  colors: ColorValue[] | [ColorValue, ColorValue, ...ColorValue[]];
}> = ({ col, colors }) => {
  const containerRef = useRef<View>(null);
  const [contentWidth, setContentWidth] = React.useState(0);

  // 测量文本宽度用于渐变背景
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.measure((x, y, width) => {
        setContentWidth(width);
      });
    }
  }, [col.text, col.pronunciation]);

  if (colors.length <= 1) {
    const color = colors[0];
    return (
      <View ref={containerRef} style={styles.lyricItemContainer}>
        <Text style={[styles.pronunciationText, { color }]}>
          {formatPronunciation(col.pronunciation)}
        </Text>
        <Text
          style={[
            styles.lyricText,
            { color, fontWeight: color !== "#000000" ? "bold" : "normal" },
          ]}
        >
          {col.text ?? ""}
        </Text>
      </View>
    );
  }

  // 针对Web和移动平台分别处理
  const gradientStyle =
    Platform.OS === "web"
      ? { width: contentWidth, ...styles.gradientBackground }
      : styles.gradientBackground;

  return (
    <View style={{ position: "relative" }}>
      <View ref={containerRef} style={[styles.lyricItemContainer]}>
        <Text
          style={[
            styles.pronunciationText,
            { color: "#00000000", userSelect: "none" },
          ]}
        >
          {formatPronunciation(col.pronunciation)}
        </Text>
        <Text
          style={[styles.lyricText, { color: "#00000000", userSelect: "none" }]}
        >
          {col.text ?? ""}
        </Text>
      </View>
      <MaskedView
        style={{
          height: "100%",
          width: "100%",
          position: "absolute",
          top: 0,
          left: 0,
        }}
        maskElement={
          <View
            style={{
              // Transparent background because mask is based off alpha channel.
              backgroundColor: "transparent",
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Text style={styles.pronunciationText}>
              {formatPronunciation(col.pronunciation)}
            </Text>
            <Text style={styles.lyricText}>{col.text ?? ""}</Text>
          </View>
        }
      >
        <LinearGradient
          colors={colors as [ColorValue, ColorValue, ...ColorValue[]]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={gradientStyle}
        />
      </MaskedView>
    </View>
  );
};

// 中文歌词项保持不变
const ChineseLyricItem: React.FC<{
  col: LyricPhrase;
  colors: ColorValue[];
}> = ({ col, colors }) => (
  <View
    style={{
      ...styles.lyricItemContainer,
      marginBottom: col.text === "" ? 0 : 10,
    }}
  >
    <Text style={styles.chinesePronunciationText}>
      {formatPronunciation(col.pronunciation)}
    </Text>

    <Text style={styles.chineseLyricText}>{col.text ?? ""}</Text>
  </View>
);

// 主组件保持不变，直到样式部分
export default function Lyric() {
  // 获取屏幕宽度用于响应式布局
  const { width: screenWidth } = Dimensions.get("window");

  // 原有逻辑保持不变...
  const navState = useNavigationState((state) => state);
  const activeTab = navState?.routes[navState.index]?.name;
  const songId = useContext(SongIdContext);

  if (activeTab !== "lyric" || !songId) {
    return null;
  }

  const songData = (LYRIC_LIST_ITEMS as SongItem[]).find(
    (item) => item.id === songId
  );
  if (!songData) return null;

  const lyric = (LYRICS as LyricData[]).find(
    (item) => item.title === songData.name
  );
  if (!lyric) return null;

  // 渲染函数保持不变...
  const renderTitleView = () => (
    <View style={styles.titleContainer}>
      <View style={styles.titleBox}>
        <Text style={styles.titleText}>{lyric.title}</Text>
      </View>
      <View style={styles.performerContainer}>
        <Text style={styles.performerText}>{lyric.performer}</Text>
      </View>
    </View>
  );

  const renderLyricRows = () =>
    lyric.lyrics.map((row: LyricRow, i: number) => {
      const baseColor: ColorValue = "#000000";
      let rowColors: ColorValue[] = [];

      if (row.singers?.length) {
        rowColors = row.singers.map(
          (singer) => singerColors[singer] ?? "#FF5522"
        );
      }

      const jaItems = row.japanese.map((col: LyricPhrase, j: number) => {
        const colors: ColorValue[] | [ColorValue, ColorValue, ...ColorValue[]] =
          col.singers?.length
            ? col.singers.map((singer) => singerColors[singer] || "#FF5522")
            : [baseColor];
        return (
          <JapaneseLyricItem key={`ja-${i}-${j}`} col={col} colors={colors} />
        );
      });

      const renderChineseLyrics = () => {
        if (Array.isArray(row.chinese) && typeof row.chinese !== "string") {
          const chineseItems = row.chinese.map(
            (col: LyricPhrase, j: number) => {
              let colors: ColorValue[] = ["#ffffff00", "#ffffff00"];

              if (Array.isArray(col.singers) && col.singers.length) {
                colors =
                  col.singers.length === 1
                    ? Array(2).fill(singerColors[col.singers[0]] || "#FF5522")
                    : col.singers.map(
                        (singer) => singerColors[singer] || "#FF5522"
                      );
              }

              return (
                <ChineseLyricItem
                  key={`zh-${i}-${j}`}
                  col={col}
                  colors={colors}
                />
              );
            }
          );

          return (
            <View style={styles.chineseLyricsContainer}>{chineseItems}</View>
          );
        }

        return (
          <Text style={styles.simpleChineseText}>{row.chinese ?? ""}</Text>
        );
      };

      return (
        <View
          key={`row-${i}`}
          style={{
            ...styles.lyricRowContainer,
            marginBottom: jaItems.length === 0 ? 0 : 6,
          }}
        >
          <View style={[styles.lyricLine]}>{jaItems}</View>
          <View style={styles.lyricLine}>{renderChineseLyrics()}</View>
        </View>
      );
    });

  return (
    <View style={styles.pageContainer}>
      <ScrollView
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={true}
      >
        {renderTitleView()}
        {renderLyricRows()}
      </ScrollView>
    </View>
  );
}

// 更新样式表
const styles = StyleSheet.create({
  // 原有样式保持不变...
  pageContainer: {
    paddingTop: 60,
    height: "100%",
    boxSizing: "border-box",
  },
  scrollContainer: {
    flex: 1,
    paddingTop: 10,
  },
  titleContainer: {
    paddingHorizontal: 10,
    marginBottom: 16,
  },
  titleBox: {
    borderWidth: 4,
    borderColor: "#FFFFFF",
    marginBottom: 16,
    backgroundColor: "#FF3B72",
    borderRadius: 22,
    height: 44,
    shadowColor: "#222222",
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
    justifyContent: "center",
  },
  titleText: {
    fontSize: 18,
    height: 36,
    lineHeight: 36,
    color: "#ffffff",
    paddingHorizontal: 10,
    textAlign: "center",
    fontWeight: "bold",
  },
  performerContainer: {
    marginBottom: 16,
  },
  performerText: {
    fontSize: 16,
    color: "#666666",
    textAlign: "center",
    fontWeight: "bold",
  },
  lyricRowContainer: {
    // marginBottom: 24,
  },
  lyricLine: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 12,
    // 新增：确保内容不溢出
    flexWrap: "wrap",
    paddingHorizontal: 16,
  },
  lyricItemContainer: {
    flexDirection: "column",
    // 新增：确保文本有足够空间
    minWidth: "auto",
    marginHorizontal: 1,
  },
  pronunciationText: {
    textAlign: "center",
    fontSize: 12,
    lineHeight: 16,
    height: 16,
  },
  lyricText: {
    textAlign: "center",
    fontSize: 16,
    lineHeight: 20,
    height: 20,
  },
  chineseLyricsContainer: {
    flexDirection: "row",
  },
  chinesePronunciationText: {
    color: "black",
    textAlign: "center",
    fontSize: 12,
    lineHeight: 16,
    height: 16,
  },
  chineseLyricText: {
    color: "black",
    textAlign: "center",
    fontSize: 16,
    lineHeight: 20,
    height: 20,
  },
  simpleChineseText: {
    fontSize: 16,
    lineHeight: 20,
    color: "#000000",
  },
  maskedContainer: {
    flexDirection: "row",
    height: 100,
    marginBottom: 20,
  },
  maskedSegment: {
    flex: 1,
    height: "100%",
  },
  maskElementContainer: {
    backgroundColor: "transparent",
    justifyContent: "center",
    alignItems: "center",
  },
  maskText: {
    fontSize: 60,
    color: "black",
    fontWeight: "bold",
  },
  gradientBackground: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  // 新增：MaskedView容器样式
  maskedViewWrapper: {
    flexDirection: "column",
    width: "auto",
  },
});
