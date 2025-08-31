import React, { useState, useEffect, useRef, useContext } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
  Animated,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useKeyEvent } from "expo-key-event"; // 导入useKeyEvent
import { LYRIC_LIST_ITEMS } from "@/Components/LyricList/data";
import lyrics from "@/Components/LyricData/index";
import { SongIdContext } from "@/utils/contexts";
import { SongItem } from "./lyric";
import { useNavigationState } from "@react-navigation/native";

// 歌词数据类型定义
export interface Lyric {
  ja: string;
  zh: string;
}

// 歌词数据
const lyricsData: Lyric[] = [
  {
    ja: "さあ、飛（と）びだそう！明日（あした）のドア　ノックして",
    zh: "来吧 起飞吧！轻敲明日之门",
  },
  {
    ja: "解（と）き放（はな）つ　無敵（むてき）で最強（さいきょう）のうた！",
    zh: "解放这无敌最强的歌",
  },
  { ja: "In the name of BanG_Dream!", zh: "In the name of BanG_Dream!" },
  { ja: "Yes! BanG_Dream!", zh: "Yes! BanG_Dream!" },
  {
    ja: "下（した）を向（む）いて歩（ある）いていても　星（ほし）のかけら見（み）つけたら",
    zh: "就算低着头前行 只要跟随群星的碎片",
  },
  {
    ja: "きっと　いつか　キミに会（あ）いにいけるね",
    zh: "就一定某天能与你相遇",
  },
  {
    ja: "授業中（じゅぎょうちゅう）の窓（まど）の向（む）こうに　雲（くも）の切（き）れ間（ま）まぶしい",
    zh: "课堂中 窗外云间的阳光炫目",
  },
  {
    ja: "きっと　もっと　晴（は）れた空（そら）に会（あ）えるね　SHINE!",
    zh: "天空定能更加晴朗 SHINE!",
  },
  {
    ja: "いつか出会（であ）える夢（ゆめ）を信（しん）じて",
    zh: "抱着总能邂逅的梦想",
  },
  { ja: "ときどきドキドキときめいてる", zh: "心跳加速激动不已" },
  {
    ja: "ただ胸（むね）に秘（ひ）めている　あふれる思（おも）いを",
    zh: "只是将这满溢的感情 默默藏在心中",
  },
  {
    ja: "踏（ふ）みだすキミを待（ま）ち続（つづ）けてる",
    zh: "依然等待着踏出步伐的你",
  },
  { ja: "ときどきドキドキときめいてる", zh: "心跳加速激动不已" },
  {
    ja: "catch up! my wish! jump out! your wish!",
    zh: "catch up! my wish! jump out! your wish!",
  },
  { ja: "fly high!　勇気（ゆうき）だして", zh: "fly high!　鼓起勇气" },
  {
    ja: "さあ、飛（と）びだそう　明日（あした）のドア　ノックして",
    zh: "来吧 起飞吧！轻敲明日之门",
  },
  {
    ja: "解（と）き放（はな）つ　無敵（むてき）で最強（さいきょう）のうたを！",
    zh: "解放这首无敌最强的歌",
  },
  { ja: "キミだけの　ホントの声（こえ）きかせて", zh: "亲口唱出这只属于你的" },
  {
    ja: "夢（ゆめ）とキミが出会（であ）うメロディ♪",
    zh: "让你与梦想邂逅的旋律 ♪",
  },
  { ja: "In the name of BanG_Dream!", zh: "In the name of BanG_Dream!" },
  { ja: "Yes! BanG_Dream!", zh: "Yes! BanG_Dream!" },
  {
    ja: "上（うえ）を向（む）いて歩（ある）いてみたら　あの夏（なつ）を思（おも）いだす",
    zh: "只要抬起头前行 就会回忆起那个夏天",
  },
  {
    ja: "きっと　いつか　キミと走（はし）りだせるね",
    zh: "一定某天能与你一同前行",
  },
  {
    ja: "教室（きょうしつ）の机（つくえ）の上（うえ）に　刻（きざ）まれたキミの夢（ゆめ）",
    zh: "教室课桌上镌刻着的你的梦想",
  },
  {
    ja: "きっと　ずっと　遠（とお）くて眩（まぶ）しいから　FINE!",
    zh: "一定会永远在遥远的彼方闪耀 FINE!",
  },
  {
    ja: "交（か）わした約束（やくそく）が呼（よ）んでいる",
    zh: "践行相互许下的约定时",
  },
  { ja: "ドキドキステキにときめいてる", zh: "内心显现着美好的悸动" },
  {
    ja: "驚（おどろ）かせてもいいかな？　そろそろいいのかな？",
    zh: "给你一点惊喜可以吗？就要实现了吗？",
  },
  { ja: "きらきら輝（かがや）くキミを見（み）てる", zh: "看着闪耀着光芒的你" },
  { ja: "ステキなドキドキがとまらない", zh: "美好的悸动无法平息" },
  {
    ja: "catch up! my wish! jump out! your wish!",
    zh: "catch up! my wish! jump out! your wish!",
  },
  { ja: "fly high!　熱（あつ）くなれる", zh: "fly high!　就能绽放热情" },
  {
    ja: "ねえ、飛（と）びたとう　明日（あした）の空（そら）　めがけて",
    zh: "我们一起穿越明日的天空翱翔吧",
  },
  {
    ja: "解（と）き放（はな）つ　無敵（むてき）に最高（さいこう）のうたを！",
    zh: "解放这首无敌最强的歌",
  },
  { ja: "まっすぐにホントの声（こえ）きかせて", zh: "直接亲口唱出来那" },
  {
    ja: "夢（ゆめ）と歌（うた）を結（むす）ぶ　メロディ♪",
    zh: "饱含着梦想的歌曲的旋律♪",
  },
  { ja: "In the name of BanG_Dream!", zh: "In the name of BanG_Dream!" },
  { ja: "Yes! BanG_Dream!", zh: "Yes! BanG_Dream!" },
  {
    ja: "今（いま）、夢（ゆめ）を撃（う）ち抜（ぬ）く瞬間（しゅんかん）に",
    zh: "现在在这击破梦想的瞬间",
  },
  {
    ja: "ドキドキときめくキミを見（み）てる",
    zh: "看着让人心跳不已绽放光芒的你",
  },
  {
    ja: "輝（かがや）きとキラメキをその手（て）に抱（だ）きしめ",
    zh: "由你亲手怀抱着那绚丽的光芒",
  },
  {
    ja: "こんな日（ひ）が来（く）ることわかってた",
    zh: "我明白这一天终会到来",
  },
  {
    ja: "ドキドキときめくキミはいつか",
    zh: "终有一天与让人心跳不已绽放光芒的你",
  },
  {
    ja: "catch up! my wish! jump out! your wish!",
    zh: "catch up! my wish! jump out! your wish!",
  },
  { ja: "fly high!　強（つよ）くなれる", zh: "fly high!　就能变得坚强" },
  {
    ja: "さあ、飛（と）びだそう　明日（あした）のドア　ノックして",
    zh: "来吧 起飞吧！轻敲明日之门",
  },
  {
    ja: "解（と）き放（はな）つ　無敵（むてき）で最強（さいきょう）のうたを！",
    zh: "解放这首无敌最强的歌",
  },
  {
    ja: "キミだけに　ホントの声（こえ）きかせたい",
    zh: "这首你想亲口唱出的这只属于你的",
  },
  {
    ja: "夢（ゆめ）とキミを繋（つな）ぐ　メロディ♪",
    zh: "让你实现梦想的旋律 ♪",
  },
  { ja: "In the name of BanG_Dream!", zh: "In the name of BanG_Dream!" },
  { ja: "Yes! BanG_Dream!", zh: "Yes! BanG_Dream!" },
];

const LyricsNavigator: React.FC = () => {
  const [currentLine, setCurrentLine] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);
  const scrollViewRef = useRef<ScrollView>(null);
  const insets = useSafeAreaInsets();
  const lineScale = new Animated.Value(1);
  const lineOpacity = new Animated.Value(0.7);
  const { width } = Dimensions.get("window");
  const navState = useNavigationState((state) => state);
  const activeTab = navState?.routes[navState.index]?.name;

  // 使用useKeyEvent的手动控制模式
  const { keyEvent, startListening, stopListening } = useKeyEvent(true);

  // 跳转到下一行
  const goToNextLine = () => {
    const nextLine = (currentLine + 1) % lyricsData.length;
    setCurrentLine(nextLine);
    scrollToLine(nextLine);
    animateCurrentLine();
  };

  // 跳转到上一行
  const goToPreviousLine = () => {
    const prevLine = (currentLine - 1 + lyricsData.length) % lyricsData.length;
    setCurrentLine(prevLine);
    scrollToLine(prevLine);
    animateCurrentLine();
  };

  // 滚动到指定行
  const scrollToLine = (index: number) => {
    if (scrollViewRef.current) {
      const yOffset = index * 98; // 估算每行高度
      scrollViewRef.current.scrollTo({
        y: yOffset - 200, // 调整偏移使当前行居中
        animated: true,
      });
    }
  };

  // 当前行动画效果
  const animateCurrentLine = () => {
    Animated.sequence([
      Animated.timing(lineScale, {
        toValue: 1.1,
        duration: 300,
        useNativeDriver: false,
      }),
      Animated.timing(lineScale, {
        toValue: 1,
        duration: 300,
        useNativeDriver: false,
      }),
    ]).start();

    Animated.sequence([
      Animated.timing(lineOpacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: false,
      }),
      Animated.timing(lineOpacity, {
        toValue: 0.7,
        duration: 300,
        useNativeDriver: false,
      }),
    ]).start();
  };

  // 处理按键事件
  useEffect(() => {
    console.log(keyEvent);
    if (!keyEvent) return;

    // 音量减键 - 上一行
    if (keyEvent.key === "VolumeDown") {
      // keyEvent.preventDefault();
      goToPreviousLine();
    }
    // 音量加键 - 下一行
    else if (keyEvent.key === "VolumeUp") {
      // keyEvent.preventDefault();
      goToNextLine();
    }
  }, [keyEvent]);

  // 切换自动播放状态
  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
  };

  // 自动播放逻辑
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      goToNextLine();
    }, 2000);

    return () => clearInterval(interval);
  }, [currentLine, isAutoPlaying]);
  const songId = useContext(SongIdContext);
  if (activeTab !== "yingYuan") {
    return null;
  }
  const songData = (LYRIC_LIST_ITEMS as SongItem[]).find(
    (item) => item.id === songId
  );
  if (!songData) return null;

  const lyric = (lyrics as Record<string, Lyric[]>)[songData.name];
  if (!lyric) return null;

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top + 30,
          paddingBottom: insets.bottom,
          paddingLeft: insets.left,
          paddingRight: insets.right,
        },
      ]}
    >
      <Text style={styles.title}>BanG Dream! 歌词</Text>

      {/* 控制按钮区域 */}
      <View style={styles.controls}>
        <Text style={styles.controlButton} onPress={goToPreviousLine}>
          上一行
        </Text>
        <Text style={styles.controlButton} onPress={toggleAutoPlay}>
          {isAutoPlaying ? "暂停" : "播放"}
        </Text>

        <Text style={styles.controlButton} onPress={goToNextLine}>
          下一行
        </Text>
      </View>

      <ScrollView
        ref={scrollViewRef}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        onTouchStart={() => setIsAutoPlaying(false)} // 触摸时暂停自动播放
      >
        {lyric.map((item, index) => (
          <View
            key={index}
            style={[
              styles.lineContainer,
              {
                borderWidth: 2,
                borderColor: index === currentLine ? "#ff3b72" : "transparent",
                width: width * 0.9,
              },
            ]}
          >
            <Animated.Text
              style={[
                styles.japaneseText,
                index === currentLine && {
                  transform: [{ scale: lineScale }],
                  opacity: lineOpacity,
                  fontWeight: "bold",
                  color: "#FF6B6B",
                },
              ]}
            >
              {item.ja}
            </Animated.Text>
            <Animated.Text
              style={[
                styles.chineseText,
                index === currentLine && {
                  transform: [{ scale: lineScale }],
                  opacity: lineOpacity,
                  fontWeight: "bold",
                  color: "#4ECDC4",
                },
              ]}
            >
              {item.zh}
            </Animated.Text>
            <View style={styles.separator} />
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          {"音量键已启用，可切换歌词"} {keyEvent?.key}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff00",
    padding: 16,
  },
  title: {
    color: "#333333",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
  controls: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 16,
    paddingHorizontal: 8,
    flexWrap: "wrap",
  },
  controlButton: {
    color: "#4ECDC4",
    fontSize: 14,
    padding: 8,
    fontWeight: "bold",
    borderRadius: 4,
    backgroundColor: "rgba(78, 205, 196, 0.1)",
    margin: 4,
  },
  listeningActive: {
    backgroundColor: "rgba(78, 205, 196, 0.3)",
  },
  scrollContent: {
    alignItems: "center",
    paddingBottom: 100,
  },
  lineContainer: {
    padding: 12,
    marginVertical: 4,
    borderRadius: 8,
    height: 90,
  },
  japaneseText: {
    color: "#333333",
    fontSize: 16,
    marginBottom: 4,
    textAlign: "center",
    opacity: 0.7,
  },
  chineseText: {
    color: "#333333",
    fontSize: 14,
    textAlign: "center",
    opacity: 0.7,
  },
  separator: {
    height: 1,
    width: "60%",
    backgroundColor: "rgba(0,0,0,0.1)",
    marginVertical: 8,
    alignSelf: "center",
  },
  footer: {
    position: "absolute",
    bottom: 20,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  footerText: {
    color: "rgba(51, 51, 51, 0.7)",
    fontSize: 12,
  },
});

export default LyricsNavigator;
