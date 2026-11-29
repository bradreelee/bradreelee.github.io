---
title: "[WIP] [React Native] Making Animation Code More Readable feat. Input-Aware ScrollView"
description: "This post is a work in progress."
pubDate: 2026-11-28
tags: [React Native]
project: bankx
draft: false
---

> This post is a work in progress. More content is coming.

## Code example

```tsx
import { useRef } from 'react';
import { TextInput, type TextInputProps } from 'react-native';
import Animated, {
  useAnimatedKeyboard,
  useAnimatedStyle,
} from 'react-native-reanimated';

type Props = TextInputProps & {
  /** Space to keep above the keyboard */
  offset?: number;
};

export function InputAwareScrollView({ offset = 24, ...inputProps }: Props) {
  const inputRef = useRef<TextInput>(null);
  const keyboard = useAnimatedKeyboard();

  // Push the content up by the keyboard height.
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
