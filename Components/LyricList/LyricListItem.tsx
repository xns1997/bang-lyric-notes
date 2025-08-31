import { LyricListItemInfo } from "@/types/lyric";
import {
  View,
  Image,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from "react-native";
import { IMAGE_DICT } from "./data";
import { useRouter } from "expo-router";

export default function LyricListItem(data: LyricListItemInfo) {
  const router = useRouter();

  if (!data) return null;

  const { name, artist, album, duration, id, cover, createdAt } = data;

  return (
    <TouchableOpacity
      onPress={() => {
        router.push(`/${id}/info`);
      }}
      activeOpacity={0.8}
      style={{ ...styles.container, marginBlock: 16 }}
    >
      <View style={styles.container}>
        {/* 左侧封面图 */}
        <View style={styles.leftContainer}>
          <Image
            style={styles.coverImage}
            source={
              (IMAGE_DICT[cover] as any) ??
              require("./album_cover/Poppin-Party-Logo-SVG-Digital-Download-Poppin-Party-Logo-SVG-Vector-Download-File-300x300.jpg")
            }
            resizeMode="cover"
          />
        </View>

        {/* 中间信息区域 */}
        <View style={styles.mainContainer}>
          <Text style={styles.nameText} numberOfLines={1}>
            {name}
          </Text>
          <Text style={styles.artistText} numberOfLines={1}>
            {artist}
          </Text>
          <Text style={styles.dateText} numberOfLines={1}>
            {createdAt}
          </Text>
        </View>

        {/* 右侧预留区域 */}
        <View style={styles.rightContainer} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 88,
    backgroundColor: "rgba(255, 255, 255, 0.6)",
    // marginVertical: 4,
    flexDirection: "row",
    borderRadius: 4,
    shadowColor: "#000",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 2, height: 2 },
        shadowOpacity: 0.13,
        shadowRadius: 4,
      },
      android: {
        elevation: -2,
        // 修复安卓可能出现的边框问题
        borderWidth: 0,
        borderColor: "transparent",
      },
      web: {
        boxShadow: "0 2px 4px rgba(0, 0, 0, 0.13)",
      },
    }),
    overflow: "hidden",
    width: "100%",
    padding: 0,
  },

  leftContainer: {
    width: 88,
  },

  coverImage: {
    height: 88,
    width: 88,
  },

  mainContainer: {
    flex: 1,
    // paddingBlock: 6,
    paddingInline: 8,
    justifyContent: "center",
    height: 88,
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#ffffff00",
  },

  nameText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#ff387c",
    lineHeight: 22,
    height: 24,
    marginBottom: 4,
    textShadowColor: "#ffffff",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 1,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0, 0, 0, 0.13)",
    // backgroundColor: "#000",
    // paddingBottom: 2,
  },

  artistText: {
    fontSize: 14,
    color: "#333333",
    lineHeight: 18,
    marginBottom: 2,
  },

  dateText: {
    fontSize: 14,
    color: "#333333",
    lineHeight: 18,
  },

  rightContainer: {
    // 右侧预留区域，可根据需要添加内容
  },
});
