import { LYRIC_LIST_ITEMS, IMAGE_DICT } from "@/Components/LyricList/data";
import { secondsToMM_SS } from "@/utils/time";
import { useNavigationState } from "@react-navigation/native";
import { useContext } from "react";
import { View, Image, ScrollView, Text, StyleSheet } from "react-native";
import { SongIdContext } from "../../utils/contexts";

export default function Info() {
  // 获取导航状态
  const navState = useNavigationState((state) => state);
  // 获取当前活跃Tab的名称
  const activeTab = navState?.routes[navState.index]?.name;
  const songId = useContext(SongIdContext);

  // 如果不是info标签页，不渲染内容
  if (activeTab !== "info") {
    return null;
  }

  // 查找当前歌曲数据
  const data = LYRIC_LIST_ITEMS.find((item) => item.id === songId);

  // 处理图片源
  const imageSrc = IMAGE_DICT[data?.cover ?? "default"]
    ? IMAGE_DICT[data?.cover ?? "default"]
    : IMAGE_DICT.default;

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.infoContainer}
        showsVerticalScrollIndicator={true}
        showsHorizontalScrollIndicator={false}
      >
        {/* 歌曲封面和基本信息行 */}
        <View style={styles.headerRow}>
          <View style={styles.coverContainer}>
            <Image
              style={styles.coverImage}
              resizeMode="stretch"
              source={imageSrc}
            />
          </View>

          <View style={styles.headerInfoContainer}>
            <View style={styles.infoRow}>
              <Text style={styles.label}>曲名</Text>
              <Text style={styles.value}>{data?.name}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>演唱</Text>
              <Text style={styles.value}>{data?.artist}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>专辑</Text>
              <Text style={styles.value}>{data?.singleName}</Text>
            </View>
          </View>
        </View>

        {/* 时长信息行 */}
        <View style={styles.infoRow}>
          <Text style={styles.label}>时长</Text>
          <Text style={styles.value}>
            {secondsToMM_SS(data?.duration ?? 0) ?? "-"}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    paddingTop: 72,
    boxSizing: "border-box",
  },

  infoContainer: {
    flex: 1,
    width: "100%",
    paddingHorizontal: 10,
  },

  headerRow: {
    flexDirection: "row",
    height: 124,
    paddingHorizontal: 10,
    marginBottom: 20,
  },

  coverContainer: {
    width: 116,
    height: 116,
    borderWidth: 2,
    borderColor: "#ff3b72",
    padding: 6,
    borderRadius: 4,
  },

  coverImage: {
    flex: 1,
    width: "100%",
    height: "100%",
  },

  headerInfoContainer: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "space-between",
    height: "100%",
  },

  infoRow: {
    display: "flex",
    flexDirection: "row",
    height: 36,
    paddingHorizontal: 10,
    alignItems: "center",
    // marginBottom: 20,
  },

  label: {
    backgroundColor: "#666666",
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 24,
    lineHeight: 24,
    color: "#ffffff",
  },

  value: {
    flex: 1,
    paddingHorizontal: 10,
    height: 24,
    lineHeight: 24,
  },
});
