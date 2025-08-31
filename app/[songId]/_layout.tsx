import { View, ImageBackground, StyleSheet, Image, Text } from "react-native";
import { Tabs, useLocalSearchParams } from "expo-router";
import BackButton from "@/Components/SongPage/BackButton"; // 假设你的BackButton组件路径
import "./index.css";
import { SongIdContext } from "../../utils/contexts";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
// 自定义图片 Tab 图标组件
const CustomImageTabIcon = ({
  source,
  focused,
  size = 36,
}: {
  source: any;
  focused: boolean;
  size: number;
}) => (
  <Image
    source={source}
    style={{
      width: size,
      height: size,
      // 可选：根据选中状态添加透明度变化
      opacity: focused ? 1 : 0.7,
    }}
    resizeMode="contain" // 保持图片比例
  />
);

// 自定义 Tab 标签组件
const TabLabel = ({ title, focused }: { title: string; focused: boolean }) => (
  <Text
    style={[
      styles.tabLabel,
      {
        color: focused ? "#ff387c" : "#666666",
        fontWeight: focused ? "bold" : "normal",
      },
    ]}
  >
    {title}
  </Text>
);
export default function SongIDLayout() {
  const { songId } = useLocalSearchParams<{ songId: string }>();
  const insets = useSafeAreaInsets();

  // console.log("songId", songId);
  const SongID = SongIdContext;
  return (
    <SongID.Provider value={songId}>
      <SafeAreaView
        style={{
          ...styles.container,
          position: "absolute",
          top: -insets.top,
          left: -insets.left,
          right: -insets.right,
          bottom: -insets.bottom,
        }}
      >
        {/* 背景图 - 重复平铺 */}
        <ImageBackground
          style={styles.background}
          imageStyle={styles.backgroundImage}
          resizeMode="repeat"
          source={require("@/assets/images/kv-slide-loading-bg.png")}
        />

        {/* 可选的遮罩层 - 如果需要调整背景图亮度/色调 */}
        <View style={styles.overlay} />

        {/* Tab导航 */}
        <Tabs
          screenOptions={{
            headerShown: false,
            // 确保Tab内容区域透明
            sceneStyle: {
              backgroundColor: "transparent",
              padding: 0,
              flex: 1, // 让内容占满可用空间
            },
            // 优化Tab栏样式
            tabBarStyle: {
              backgroundColor: "rgba(255, 255, 255, 1)", // 半透明背景
              borderTopWidth: 0, // 移除顶部边框
            },
          }}
        >
          {/* 信息Tab */}
          <Tabs.Screen
            name="info"
            options={{
              title: "信息",
              tabBarIcon: ({ focused }) => (
                <CustomImageTabIcon
                  focused={focused}
                  source={require("@/assets/images/areaItemRes00031.png")}
                  size={36}
                />
              ),
              tabBarLabel: ({ focused }) => (
                <TabLabel title="信息" focused={focused} />
              ),
            }}
          ></Tabs.Screen>

          {/* 歌词Tab */}
          <Tabs.Screen
            name="lyric"
            options={{
              title: "歌词",
              tabBarIcon: ({ focused }) => (
                <CustomImageTabIcon
                  focused={focused}
                  source={require("@/assets/images/areaItemRes00081.png")}
                  size={36}
                />
              ),
              tabBarLabel: ({ focused }) => (
                <TabLabel title="歌词" focused={focused} />
              ),
            }}
          ></Tabs.Screen>
          <Tabs.Screen
            name="yingYuan"
            options={{
              title: "应援",
              tabBarIcon: ({ focused }) => (
                <CustomImageTabIcon
                  focused={focused}
                  source={require("@/assets/images/areaItemRes00081.png")}
                  size={36}
                />
              ),
              tabBarLabel: ({ focused }) => (
                <TabLabel title="应援" focused={focused} />
              ),
            }}
          ></Tabs.Screen>
        </Tabs>

        {/* 返回按钮 - 确保在最上层 */}
        <BackButton />
      </SafeAreaView>
    </SongID.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // 占满全屏
    position: "relative",
  },
  background: {
    ...StyleSheet.absoluteFillObject, // 等同于position:absolute; top:0; left:0; right:0; bottom:0
  },
  backgroundImage: {
    width: "100%",
    height: "100%",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject, // 可选的遮罩层，增强文字可读性
  },
  backButton: {
    position: "absolute",
    top: 40, // 适配状态栏高度
    left: 20,
    zIndex: 100, // 确保在最上层
  },
  tabLabel: {
    fontSize: 12,
    // marginTop: 4,
  },
});
