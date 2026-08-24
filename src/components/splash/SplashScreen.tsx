/**
 * SplashScreen.tsx
 *
 * Splash funcional da Unicare, usando o vetor REAL extraído de UnicareLogo4.ai
 * (paths em logoPaths.ts, mesma estrutura de camadas do .aep: U N I C A R E + ícone).
 *
 * Animação (replicando a lógica das camadas do After Effects):
 *  1. Fundo verde (#01905C) entra com fade + scale sutil
 *  2. Cada letra do wordmark revela em stagger: opacity 0→1, translateY, scale
 *  3. Ícone (a seta/pino) entra por último com bounce (spring overshoot)
 *  4. onFinish() dispara quando a animação termina — plugue na navegação
 */

import React, { useEffect } from 'react';
import { StyleSheet, Dimensions, View, StatusBar, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedProps,
  withTiming,
  withDelay,
  withSpring,
  withSequence,
  Easing,
  runOnJS,
  SharedValue,
} from 'react-native-reanimated';
import Svg, { Path, G } from 'react-native-svg';
import {
  BG_PATH,
  WORDMARK_LETTERS,
  ICON_PATH,
  LOGO_VIEWBOX,
  BRAND_GREEN,
  ICON_CENTER,
} from './UnicareLogo';

const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedG = Animated.createAnimatedComponent(G);

const { width: SCREEN_W } = Dimensions.get('window');

const LOGO_W = Math.min(340, SCREEN_W * 0.76);
const LOGO_H = LOGO_W * (560 / 960); // mantém proporção original do .ai (960x560)

const LETTER_STAGGER_MS = 55;
const LETTER_DURATION_MS = 300;
const BG_DURATION_MS = 350;
const ICON_DELAY_AFTER_LETTERS_MS = 50;

type Props = {
  onFinish?: () => void;
};

export default function SplashScreen({ onFinish }: Props) {
  const bgOpacity = useSharedValue(0);
  const bgScale = useSharedValue(1.05);

  // um shared value de progresso (0→1) por letra (grupo de paths)
  const letterProgress = WORDMARK_LETTERS.map(() => useSharedValue(0));

  const iconOpacity = useSharedValue(0);
  const iconScale = useSharedValue(0.25);

  const finishedRef = React.useRef(false);

  const triggerFinish = React.useCallback(() => {
    if (!finishedRef.current) {
      finishedRef.current = true;
      if (onFinish) {
        onFinish();
      }
    }
  }, [onFinish]);

  useEffect(() => {
    // Safety fallback timeout to ensure screen transitions at a pleasant medium duration (~1.6s)
    const timeout = setTimeout(() => {
      triggerFinish();
    }, 1650);

    bgOpacity.value = withTiming(1, {
      duration: BG_DURATION_MS,
      easing: Easing.out(Easing.quad),
    });
    bgScale.value = withTiming(1, {
      duration: BG_DURATION_MS,
      easing: Easing.out(Easing.quad),
    });

    WORDMARK_LETTERS.forEach((_, i) => {
      const delay = BG_DURATION_MS * 0.3 + i * LETTER_STAGGER_MS;
      letterProgress[i].value = withDelay(
        delay,
        withTiming(1, { duration: LETTER_DURATION_MS, easing: Easing.out(Easing.cubic) })
      );
    });

    const lastLetterDelay =
      BG_DURATION_MS * 0.3 + (WORDMARK_LETTERS.length - 1) * LETTER_STAGGER_MS + LETTER_DURATION_MS;
    const iconDelay = lastLetterDelay + ICON_DELAY_AFTER_LETTERS_MS;

    iconOpacity.value = withDelay(iconDelay, withTiming(1, { duration: 200 }));
    iconScale.value = withDelay(
      iconDelay,
      withSequence(
        withSpring(1.15, { damping: 10, stiffness: 200 }),
        withSpring(1, { damping: 14, stiffness: 180 }, (finished) => {
          if (finished) {
            // Pequeno hold agradável de 400ms para contemplar a marca antes de avançar
            setTimeout(() => {
              runOnJS(triggerFinish)();
            }, 400);
          }
        })
      )
    );

    return () => clearTimeout(timeout);
  }, [triggerFinish]);

  const bgStyle = useAnimatedStyle(() => ({
    opacity: bgOpacity.value,
    transform: [{ scale: bgScale.value }],
  }));

  return (
    <Pressable style={styles.container} onPress={triggerFinish}>
      <StatusBar barStyle="light-content" backgroundColor={BRAND_GREEN} translucent />
      <Animated.View style={[styles.logoWrapper, bgStyle]}>
        <Svg width={LOGO_W} height={LOGO_H} viewBox={LOGO_VIEWBOX} style={styles.svg}>
          {/* Fundo do Logo */}
          <Path d={BG_PATH} fill={BRAND_GREEN} />

          {/* Letras do Wordmark em Stagger */}
          {WORDMARK_LETTERS.map((letter, i) => (
            <AnimatedLetterGroup
              key={letter.id}
              letter={letter}
              progress={letterProgress[i]}
            />
          ))}

          {/* Ícone com Bounce / Spring */}
          <AnimatedIconGroup
            opacity={iconOpacity}
            scale={iconScale}
          />
        </Svg>
      </Animated.View>
    </Pressable>
  );
}

/** Grupo de uma letra animada com opacidade e elevação sutil */
function AnimatedLetterGroup({
  letter,
  progress,
}: {
  letter: (typeof WORDMARK_LETTERS)[0];
  progress: SharedValue<number>;
}) {
  const animatedProps = useAnimatedProps(() => {
    const translateY = (1 - progress.value) * 12;
    const scale = 0.85 + progress.value * 0.15;
    return {
      opacity: progress.value,
      transform: [
        { translateX: letter.centerX },
        { translateY: letter.centerY + translateY },
        { scale },
        { translateX: -letter.centerX },
        { translateY: -letter.centerY },
      ] as any,
    };
  });

  return (
    <AnimatedG animatedProps={animatedProps}>
      {letter.paths.map((d, j) => (
        <Path key={`${letter.id}-${j}`} d={d} fill="#FFFFFF" />
      ))}
    </AnimatedG>
  );
}

/** Ícone animado com escala a partir do seu centro */
function AnimatedIconGroup({
  opacity,
  scale,
}: {
  opacity: SharedValue<number>;
  scale: SharedValue<number>;
}) {
  const animatedProps = useAnimatedProps(() => {
    return {
      opacity: opacity.value,
      transform: [
        { translateX: ICON_CENTER.x },
        { translateY: ICON_CENTER.y },
        { scale: scale.value },
        { translateX: -ICON_CENTER.x },
        { translateY: -ICON_CENTER.y },
      ] as any,
    };
  });

  return (
    <AnimatedG animatedProps={animatedProps}>
      <Path d={ICON_PATH} fill="#FFFFFF" />
    </AnimatedG>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BRAND_GREEN,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoWrapper: {
    width: LOGO_W,
    height: LOGO_H,
    alignItems: 'center',
    justifyContent: 'center',
  },
  svg: {
    width: '100%',
    height: '100%',
  },
});
