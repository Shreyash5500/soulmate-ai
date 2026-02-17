// src/components/Avatar3DView.tsx
// 3D Avatar Renderer - Snapchat Style Avatar Display

import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, {
    Circle,
    Defs,
    Ellipse,
    G,
    Line,
    Rect,
    Stop,
    LinearGradient as SvgLinearGradient,
} from 'react-native-svg';
import { Avatar3DCustomization, AVATAR_3D_OPTIONS } from '../data/avatars3D';

/*
 Component responsibility:
 - Render a stylized, SVG-based avatar preview driven by an `Avatar3DCustomization` object.
 - This component is purely presentational: it derives visuals from props and
   does not manage state or side-effects.

 Props explanation:
 - `customization` (optional): object describing chosen features (hair, eyes, skin, etc.).
 - `size` (optional): pixel size used for the square preview. Defaults to 400.

 Hooks used:
 - None. The component is intentionally a pure functional component to make
   re-render behavior predictable.

 Re-render triggers:
 - Re-renders occur when `customization` or `size` changes. Keep `customization`
   shallow to avoid unnecessary renders.

 Possible failure points:
 - Missing `AVATAR_3D_OPTIONS` keys for color lookups; in that case a fallback
   color is used to ensure rendering remains stable.

 Loading behavior:
 - If `customization` is not provided, a placeholder box is shown.

 Performance considerations:
 - SVG is used for portability across platforms. For high-performance or
   animated avatars consider migrating to a GPU-backed renderer.
*/

interface Avatar3DViewProps {
  customization?: Avatar3DCustomization;
  size?: number;
}

export default function Avatar3DView({ customization, size = 400 }: Avatar3DViewProps) {
  // Simple placeholder when no customization is provided
  if (!customization) {
    return (
      <View style={[styles.container, { width: size, height: size }]}>
        <View style={styles.placeholder} />
      </View>
    );
  }

  // Helper: map option ids to their configured colors. Provides a stable
  // fallback to avoid runtime exceptions when an option id is missing.
  const getColor = (type: string, value: string): string => {
    const options = AVATAR_3D_OPTIONS[type as keyof typeof AVATAR_3D_OPTIONS] as any[];
    const option = options?.find((o: any) => o.id === value);
    return option?.color || '#f4a460';
  };

  const skinColor = getColor('skinTone', customization.skinTone);
  const hairColor = getColor('hairColor', customization.hairColor);
  const eyeColor = getColor('eyeColor', customization.eyeColor);
  const mouthColor = getColor('mouthColor', customization.mouthColor);
  const clothingColor = getColor('clothingColor', customization.clothingColor);

  // Calculate responsive dimensions
  const center = size / 2;
  const faceSize = size * 0.45;
  const faceY = size * 0.25;

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Defs>
          <SvgLinearGradient id="skinGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={skinColor} stopOpacity={0.9} />
            <Stop offset="100%" stopColor={skinColor} stopOpacity={1} />
          </SvgLinearGradient>
          <SvgLinearGradient id="hairGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor={hairColor} stopOpacity={1} />
            <Stop offset="100%" stopColor={hairColor} stopOpacity={0.8} />
          </SvgLinearGradient>
        </Defs>

        {/* Clothing */}
        <G>
          {customization.clothing === 'tshirt' && (
            <>
              <Ellipse cx={center} cy={faceY + faceSize + 15} rx={faceSize * 0.35} ry={20} fill={skinColor} />
              <Rect
                x={center - faceSize * 0.5}
                y={faceY + faceSize + 10}
                width={faceSize}
                height={size * 0.3}
                fill={clothingColor}
                rx={15}
              />
            </>
          )}

          {customization.clothing === 'hoodie' && (
            <>
              <Rect
                x={center - faceSize * 0.55}
                y={faceY - faceSize * 0.3}
                width={faceSize * 1.1}
                height={size * 0.4}
                fill={clothingColor}
                rx={25}
              />
              <Ellipse cx={center} cy={faceY + 20} rx={faceSize * 0.4} ry={faceSize * 0.35} fill={skinColor} />
            </>
          )}

          {customization.clothing === 'dress' && (
            <Rect
              x={center - faceSize * 0.5}
              y={faceY + faceSize + 10}
              width={faceSize}
              height={size * 0.35}
              fill={clothingColor}
              rx={20}
            />
          )}
        </G>

        {/* Hair */}
        <G>
          {customization.hairStyle === 'long' && (
            <Ellipse cx={center} cy={faceY - faceSize * 0.2} rx={faceSize * 0.55} ry={faceSize * 0.7} fill="url(#hairGradient)" />
          )}

          {customization.hairStyle === 'short' && (
            <Ellipse cx={center} cy={faceY - faceSize * 0.15} rx={faceSize * 0.45} ry={faceSize * 0.35} fill="url(#hairGradient)" />
          )}

          {customization.hairStyle === 'curly' && (
            <>
              <Circle cx={center - faceSize * 0.15} cy={faceY - faceSize * 0.35} r={faceSize * 0.2} fill="url(#hairGradient)" />
              <Circle cx={center + faceSize * 0.15} cy={faceY - faceSize * 0.35} r={faceSize * 0.2} fill="url(#hairGradient)" />
              <Circle cx={center} cy={faceY - faceSize * 0.45} r={faceSize * 0.22} fill="url(#hairGradient)" />
              <Ellipse cx={center} cy={faceY - faceSize * 0.1} rx={faceSize * 0.45} ry={faceSize * 0.3} fill="url(#hairGradient)" />
            </>
          )}

          {customization.hairStyle === 'afro' && (
            <Circle cx={center} cy={faceY - faceSize * 0.15} r={faceSize * 0.52} fill="url(#hairGradient)" opacity={0.8} />
          )}

          {customization.hairStyle === 'bob' && (
            <Ellipse cx={center} cy={faceY + faceSize * 0.2} rx={faceSize * 0.42} ry={faceSize * 0.5} fill="url(#hairGradient)" />
          )}
        </G>

        {/* Face */}
        <G>
          {customization.faceShape === 'oval' && (
            <Ellipse cx={center} cy={faceY} rx={faceSize * 0.45} ry={faceSize * 0.5} fill="url(#skinGradient)" />
          )}

          {customization.faceShape === 'round' && (
            <Circle cx={center} cy={faceY} r={faceSize * 0.45} fill="url(#skinGradient)" />
          )}

          {customization.faceShape === 'square' && (
            <Rect
              x={center - faceSize * 0.45}
              y={faceY - faceSize * 0.4}
              width={faceSize * 0.9}
              height={faceSize * 0.8}
              rx={10}
              fill="url(#skinGradient)"
            />
          )}

          {customization.faceShape === 'heart' && (
            <>
              <Circle cx={center - faceSize * 0.15} cy={faceY - faceSize * 0.2} r={faceSize * 0.25} fill="url(#skinGradient)" />
              <Circle cx={center + faceSize * 0.15} cy={faceY - faceSize * 0.2} r={faceSize * 0.25} fill="url(#skinGradient)" />
              <Ellipse cx={center} cy={faceY + faceSize * 0.15} rx={faceSize * 0.45} ry={faceSize * 0.35} fill="url(#skinGradient)" />
            </>
          )}
        </G>

        {/* Eyes */}
        <G>
          <Ellipse cx={center - faceSize * 0.18} cy={faceY - faceSize * 0.08} rx={faceSize * 0.08} ry={faceSize * 0.12} fill="white" />
          <Circle cx={center - faceSize * 0.18} cy={faceY - faceSize * 0.08} r={faceSize * 0.05} fill={eyeColor} />
          <Circle cx={center - faceSize * 0.15} cy={faceY - faceSize * 0.1} r={faceSize * 0.02} fill="black" />

          <Ellipse cx={center + faceSize * 0.18} cy={faceY - faceSize * 0.08} rx={faceSize * 0.08} ry={faceSize * 0.12} fill="white" />
          <Circle cx={center + faceSize * 0.18} cy={faceY - faceSize * 0.08} r={faceSize * 0.05} fill={eyeColor} />
          <Circle cx={center + faceSize * 0.21} cy={faceY - faceSize * 0.1} r={faceSize * 0.02} fill="black" />

          <Ellipse cx={center - faceSize * 0.18} cy={faceY - faceSize * 0.22} rx={faceSize * 0.08} ry={faceSize * 0.04} fill={hairColor} />
          <Ellipse cx={center + faceSize * 0.18} cy={faceY - faceSize * 0.22} rx={faceSize * 0.08} ry={faceSize * 0.04} fill={hairColor} />
        </G>

        {/* Nose */}
        <G>
          {customization.noseStyle === 'button' && (
            <Circle cx={center} cy={faceY + faceSize * 0.05} r={faceSize * 0.04} fill={skinColor} opacity={0.8} />
          )}

          {customization.noseStyle === 'pointed' && (
            <Ellipse cx={center} cy={faceY + faceSize * 0.06} rx={faceSize * 0.03} ry={faceSize * 0.06} fill={skinColor} opacity={0.7} />
          )}

          {customization.noseStyle === 'wide' && (
            <Ellipse cx={center} cy={faceY + faceSize * 0.05} rx={faceSize * 0.08} ry={faceSize * 0.06} fill={skinColor} opacity={0.6} />
          )}

          {customization.noseStyle === 'round' && (
            <Circle cx={center} cy={faceY + faceSize * 0.05} r={faceSize * 0.055} fill={skinColor} opacity={0.7} />
          )}

          {customization.noseStyle === 'straight' && (
            <Rect x={center - faceSize * 0.02} y={faceY} width={faceSize * 0.04} height={faceSize * 0.1} fill={skinColor} opacity={0.6} />
          )}
        </G>

        {/* Mouth */}
        <G>
          {customization.mouthStyle === 'smile' && (
            <Ellipse cx={center} cy={faceY + faceSize * 0.3} rx={faceSize * 0.12} ry={faceSize * 0.08} fill={mouthColor} />
          )}

          {customization.mouthStyle === 'grin' && (
            <Ellipse cx={center} cy={faceY + faceSize * 0.32} rx={faceSize * 0.15} ry={faceSize * 0.1} fill={mouthColor} opacity={0.8} />
          )}

          {customization.mouthStyle === 'neutral' && (
            <Rect x={center - faceSize * 0.12} y={faceY + faceSize * 0.27} width={faceSize * 0.24} height={3} fill={mouthColor} rx={2} />
          )}

          {customization.mouthStyle === 'laughing' && (
            <>
              <Ellipse cx={center} cy={faceY + faceSize * 0.32} rx={faceSize * 0.14} ry={faceSize * 0.09} fill={mouthColor} />
              <Rect x={center - faceSize * 0.08} y={faceY + faceSize * 0.3} width={faceSize * 0.05} height={faceSize * 0.04} fill="#999" />
              <Rect x={center + faceSize * 0.03} y={faceY + faceSize * 0.3} width={faceSize * 0.05} height={faceSize * 0.04} fill="#999" />
            </>
          )}

          {customization.mouthStyle === 'tongue' && (
            <>
              <Ellipse cx={center} cy={faceY + faceSize * 0.28} rx={faceSize * 0.1} ry={faceSize * 0.06} fill={mouthColor} />
              <Ellipse cx={center} cy={faceY + faceSize * 0.36} rx={faceSize * 0.08} ry={faceSize * 0.06} fill="#dc143c" />
            </>
          )}

          {customization.mouthStyle === 'surprised' && (
            <Circle cx={center} cy={faceY + faceSize * 0.3} r={faceSize * 0.08} fill="none" stroke={mouthColor} strokeWidth={3} />
          )}

          {customization.mouthStyle === 'sad' && (
            <Rect x={center - faceSize * 0.12} y={faceY + faceSize * 0.32} width={faceSize * 0.24} height={3} fill={mouthColor} rx={2} />
          )}
        </G>

        {/* Accessories */}
        <G>
          {customization.accessories === 'glasses' && (
            <>
              <Rect x={center - faceSize * 0.28} y={faceY - faceSize * 0.15} width={faceSize * 0.16} height={faceSize * 0.12} rx={4} fill="none" stroke="#333" strokeWidth={2} />
              <Rect x={center + faceSize * 0.12} y={faceY - faceSize * 0.15} width={faceSize * 0.16} height={faceSize * 0.12} rx={4} fill="none" stroke="#333" strokeWidth={2} />
              <Line x1={center - faceSize * 0.12} y1={faceY - faceSize * 0.09} x2={center + faceSize * 0.12} y2={faceY - faceSize * 0.09} stroke="#333" strokeWidth={2} />
            </>
          )}

          {customization.accessories === 'sunglasses' && (
            <>
              <Rect x={center - faceSize * 0.28} y={faceY - faceSize * 0.15} width={faceSize * 0.16} height={faceSize * 0.12} rx={4} fill="#333" opacity={0.7} stroke="#000" strokeWidth={2} />
              <Rect x={center + faceSize * 0.12} y={faceY - faceSize * 0.15} width={faceSize * 0.16} height={faceSize * 0.12} rx={4} fill="#333" opacity={0.7} stroke="#000" strokeWidth={2} />
              <Line x1={center - faceSize * 0.12} y1={faceY - faceSize * 0.09} x2={center + faceSize * 0.12} y2={faceY - faceSize * 0.09} stroke="#000" strokeWidth={2} />
            </>
          )}

          {customization.accessories === 'crown' && (
            <>
              <Rect x={center - faceSize * 0.35} y={faceY - faceSize * 0.5} width={faceSize * 0.7} height={faceSize * 0.15} fill="#FFD700" stroke="#DAA520" strokeWidth={2} rx={5} />
              <Circle cx={center - faceSize * 0.2} cy={faceY - faceSize * 0.65} r={5} fill="#FF0000" />
              <Circle cx={center} cy={faceY - faceSize * 0.68} r={6} fill="#FF0000" />
              <Circle cx={center + faceSize * 0.2} cy={faceY - faceSize * 0.65} r={5} fill="#FF0000" />
            </>
          )}

          {customization.accessories === 'mask' && (
            <Rect x={center - faceSize * 0.3} y={faceY} width={faceSize * 0.6} height={faceSize * 0.2} fill="#FFF" stroke="#333" strokeWidth={2} rx={8} opacity={0.8} />
          )}
        </G>

        {/* Facial Hair */}
        {customization.facialHair !== 'none' && (
          <G>
            {customization.facialHair === 'light-beard' && (
              <Ellipse cx={center} cy={faceY + faceSize * 0.25} rx={faceSize * 0.1} ry={faceSize * 0.06} fill="#999" opacity={0.5} />
            )}

            {customization.facialHair === 'full-beard' && (
              <Ellipse cx={center} cy={faceY + faceSize * 0.25} rx={faceSize * 0.15} ry={faceSize * 0.1} fill="#555" opacity={0.6} />
            )}

            {customization.facialHair === 'mustache' && (
              <Ellipse cx={center} cy={faceY + faceSize * 0.22} rx={faceSize * 0.13} ry={faceSize * 0.05} fill="#333" />
            )}

            {customization.facialHair === 'goatee' && (
              <Circle cx={center} cy={faceY + faceSize * 0.28} r={faceSize * 0.06} fill="#333" />
            )}

            {customization.facialHair === 'stubble' && (
              <Ellipse cx={center} cy={faceY + faceSize * 0.25} rx={faceSize * 0.12} ry={faceSize * 0.07} fill="#777" opacity={0.4} />
            )}
          </G>
        )}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  placeholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 16,
  },
});
