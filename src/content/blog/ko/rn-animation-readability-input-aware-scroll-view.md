---
title: "[WIP] [React Native] 애니메이션 코드 가독성 높이기 feat. input aware scroll view"
description: "작성 중인 글입니다."
pubDate: 2026-11-28
tags: [React Native]
project: bankx
draft: false
---

> 작성 중인 글입니다. 내용은 계속 채워질 예정입니다.

## 코드 예시

```tsx
import { useRef } from 'react';
import { TextInput, type TextInputProps } from 'react-native';
import Animated, {
  useAnimatedKeyboard,
  useAnimatedStyle,
} from 'react-native-reanimated';

type Props = TextInputProps & {
  /** 키보드 위로 남겨 둘 여백 */
  offset?: number;
};

export function InputAwareScrollView({ offset = 24, ...inputProps }: Props) {
  const inputRef = useRef<TextInput>(null);
  const keyboard = useAnimatedKeyboard();

  // 키보드 높이만큼 콘텐츠를 밀어 올린다.
  const animatedStyle = useAnimatedStyle(() => ({
    paddingBottom: keyboard.height.value + offset,
  }));

  return (
    <Animated.ScrollView
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={animatedStyle}
    >
      <TextInput ref={inputRef} {...inputProps} />
    </Animated.ScrollView>
  );
}
```
