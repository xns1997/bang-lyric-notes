export interface LyricListItemInfo {
  id: string; // 唯一标识，如"1st"、"2nd"
  name: string; // 歌曲名称
  artist: string; // 艺术家，如"Poppin'Party"
  cover: string; // 封面图片URL，原数据为空可留空字符串
  duration: number; // 时长(秒)，原数据为空可设为0
  createdAt: string; // 创建时间，如"2015年10月11日"
  album?: string; // 所属专辑，原数据显示为单曲可留空
  singleId?: string; // 单曲ID，原数据为空可留空字符串
  singleName?: string;
  // 新增字段，根据实际数据补充
  highestRank?: string; // 最高排名，如"52位"
  tracks?: string[]; // 包含的曲目列表
  specifications?: Record<string, string>; // 唱片规格，如{"生产限定盘": "BRMM-10030"}
  bluRayContent?: string; // Blu-ray内容，如"《Yes! BanG_Dream!》动画MV"
  //作曲，编曲，作词
  composer?: string;
  arranger?: string;
  lyricist?: string;
  alias?: string[];
  translatedNames?: string[];
}
