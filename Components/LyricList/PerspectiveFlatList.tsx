import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  View,
  Animated,
  FlatList,
  Dimensions,
  StyleSheet,
  ListRenderItem,
  ViewToken,
  NativeScrollEvent,
  NativeSyntheticEvent,
} from "react-native";

const { width, height } = Dimensions.get("window");

interface PerspectiveFlatListProps<T>
  extends React.ComponentProps<typeof FlatList<T>> {
  // 中间项的放大比例
  centerScale?: number;
  // 边缘项的最小比例
  edgeScale?: number;
  // 中间项的不透明度
  centerOpacity?: number;
  // 边缘项的最小不透明度
  edgeOpacity?: number;
  // 项之间的视觉间距影响范围
  perspectiveRange?: number;
  // 当中心项改变时的回调
  onCenterItemChanged?: (item: T, index: number) => void;
}

const PerspectiveFlatList = <T extends { [Key: string]: any }>({
  data,
  renderItem,
  keyExtractor = (item) => item.key,
  getItemLayout,
  initialScrollIndex = 0,
  centerScale = 1,
  edgeScale = 0.5,
  centerOpacity = 1,
  edgeOpacity = 0.3,
  perspectiveRange = 2,
  onCenterItemChanged,
  ...props
}: PerspectiveFlatListProps<T>) => {
  // 跟踪滚动位置的动画值
  const scrollY = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef<FlatList<T>>(null);
  const [centerIndex, setCenterIndex] = useState(initialScrollIndex as number);
  const itemHeights = useRef<number[]>([]).current;

  // 计算每项的高度（默认50）
  const getItemHeight = useCallback(
    (index: number) => {
      if (getItemLayout) {
        return getItemLayout(data, index).length;
      }
      return itemHeights[index] || 50;
    },
    [getItemLayout, data]
  );

  // 计算总偏移量
  const getOffsetForIndex = (index: number) => {
    let offset = 0;
    for (let i = 0; i < index; i++) {
      offset += getItemHeight(i);
    }
    return offset;
  };

  // 处理滚动事件
  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
    { useNativeDriver: true, listener: handleScrollListener }
  );

  // 监听滚动以确定中心项
  function handleScrollListener(
    event: NativeSyntheticEvent<NativeScrollEvent>
  ) {
    const contentOffsetY = event.nativeEvent.contentOffset.y;
    const viewportCenterY = contentOffsetY + height / 2;

    // 找到最接近视口中心的项
    let cumulativeHeight = 0;
    let closestIndex = 0;
    let minDistance = Infinity;
    if (!data) return;

    for (let i = 0; i < data.length; i++) {
      const itemHeight = getItemHeight(i);
      const itemCenterY = cumulativeHeight + itemHeight / 2;
      const distance = Math.abs(itemCenterY - viewportCenterY);

      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = i;
      }

      cumulativeHeight += itemHeight;
      if (cumulativeHeight > viewportCenterY + minDistance) break;
    }

    if (closestIndex !== centerIndex) {
      setCenterIndex(closestIndex);
      onCenterItemChanged &&
        data[closestIndex] &&
        onCenterItemChanged(data[closestIndex], closestIndex);
    }
  }

  // 处理项目布局变化
  const handleViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken<T>[] }) => {
      viewableItems.forEach(({ item, index, itemLayout }) => {
        if (
          index !== null &&
          itemLayout &&
          itemHeights[index] !== itemLayout.height
        ) {
          itemHeights[index] = itemLayout.height;
        }
      });
    },
    []
  );

  // 初始滚动到指定索引
  useEffect(() => {
    if (
      !!initialScrollIndex &&
      initialScrollIndex >= 0 &&
      data &&
      data.length > (initialScrollIndex || 0)
    ) {
      const offset =
        getOffsetForIndex(initialScrollIndex) -
        (height - getItemHeight(initialScrollIndex)) / 2;
      flatListRef.current?.scrollToOffset({
        offset: Math.max(0, offset),
        animated: false,
      });
    }
  }, [data, initialScrollIndex, getItemHeight]);

  // 渲染带有透视效果的项目
  const renderPerspectiveItem: ListRenderItem<T> = ({ item, index }) => {
    // 计算当前项的位置范围
    const itemHeight = getItemHeight(index);
    const itemOffset = getOffsetForIndex(index);

    // 创建输入范围，定义缩放变化的区间
    const inputRange: number[] = [];
    const scaleOutputRange: number[] = [];
    const opacityOutputRange: number[] = [];

    // 为范围内的每个位置创建插值点
    for (let i = -perspectiveRange; i <= perspectiveRange; i++) {
      const rangeIndex = index + i;
      const rangeOffset = getOffsetForIndex(rangeIndex);
      inputRange.push(rangeOffset);

      // 距离中心越远，缩放和透明度越低
      const distance = Math.abs(i);
      const scale =
        centerScale - (centerScale - edgeScale) * (distance / perspectiveRange);
      const opacity =
        centerOpacity -
        (centerOpacity - edgeOpacity) * (distance / perspectiveRange);

      scaleOutputRange.push(scale);
      opacityOutputRange.push(opacity);
    }

    // 计算缩放和透明度动画值
    const scale = scrollY.interpolate({
      inputRange,
      outputRange: scaleOutputRange,
      extrapolate: "clamp",
    });

    const opacity = scrollY.interpolate({
      inputRange,
      outputRange: opacityOutputRange,
      extrapolate: "clamp",
    });

    // 获取用户定义的项目渲染
    const userItem = renderItem({ item, index });

    // 如果用户返回的是一个元素，包装它
    if (React.isValidElement(userItem)) {
      return (
        <Animated.View
          style={[
            {
              transform: [{ scale }],
              opacity,
              width: "100%",
              alignItems: "center",
              zIndex: perspectiveRange - Math.abs(index - centerIndex),
            },
          ]}
        >
          {userItem}
        </Animated.View>
      );
    }

    return userItem;
  };

  return (
    <FlatList<T>
      ref={flatListRef}
      data={data}
      renderItem={renderPerspectiveItem}
      keyExtractor={keyExtractor}
      getItemLayout={
        getItemLayout ||
        ((_, index) => ({
          length: getItemHeight(index),
          offset: getOffsetForIndex(index),
          index,
        }))
      }
      onScroll={handleScroll as any}
      onViewableItemsChanged={handleViewableItemsChanged}
      initialScrollIndex={initialScrollIndex}
      showsVerticalScrollIndicator={props.showsVerticalScrollIndicator ?? false}
      {...props}
    />
  );
};

export default PerspectiveFlatList;
