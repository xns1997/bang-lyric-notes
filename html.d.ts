import React from "react";

// 扩展 JSX  intrinsic 元素类型，添加 ruby 相关标签
declare namespace JSX {
  interface IntrinsicElements {
    // ruby 标签：包含注音的容器
    ruby: React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement>,
      HTMLElement
    >;
    // rb 标签：需要注音的文字（如汉字）
    rb: React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
    // rt 标签：注音内容（如假名、拼音）
    rt: React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
  }
}
