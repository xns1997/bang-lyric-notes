import LyricList from "@/Components/LyricList/LyricList";
import { Image, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import * as ScreenOrientation from "expo-screen-orientation";

import { useEffect, useState } from "react";

export default function Index() {
  const insets = useSafeAreaInsets();
  const [orientation, setOrientation] =
    useState<ScreenOrientation.Orientation>(0);
  ScreenOrientation.getOrientationAsync().then((orientation) => {
    setOrientation(orientation);
  });
  const handleOrientationChange = (
    event: ScreenOrientation.OrientationChangeEvent
  ) => {
    console.log("当前方向:", event.orientationInfo.orientation);
    setOrientation(event.orientationInfo.orientation);
    // 可根据方向执行不同逻辑（如布局调整）
  };
  useEffect(() => {
    // 注册事件监听，并保存返回的订阅ID（用于后续移除）
    const subscriptionId = ScreenOrientation.addOrientationChangeListener(
      handleOrientationChange
    );

    // 组件卸载时移除事件监听
    return () => {
      ScreenOrientation.removeOrientationChangeListener(subscriptionId);
    };
  });
  function screenIsHorizontal() {
    return orientation === 3 || orientation === 4;
  }

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundImage: "transparent",
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
        position: "absolute",
        top: -insets.top,
        left: -insets.left,
        right: -insets.right,
        bottom: -insets.bottom,
      }}
    >
      <LinearGradient
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        colors={["#ff608dbb", "#ff96b6bb"]}
        style={{
          flex: 1,
          display: "flex",
          flexDirection: screenIsHorizontal() ? "row" : "column",
        }}
      >
        <Image
          style={{
            width: screenIsHorizontal() ? "50%" : "100%",
            height: screenIsHorizontal() ? "100%" : "24%",
          }}
          resizeMode="cover"
          source={
            screenIsHorizontal()
              ? require("@/assets/images/9bb43918-b260-4a81-b36f-e999081fb8f3.jpg")
              : require("@/assets/images/a55a28f5-0fd0-4c7f-a2d3-87b9fbc6d027.jpg")
          }
        />
        <View
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <LyricList />
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}
