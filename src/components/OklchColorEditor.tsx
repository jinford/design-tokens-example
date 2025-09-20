import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/common/Card';
import { Label } from '@/components/ui/label';
import { oklchToHex } from '@/utils/colors';

interface OklchColorEditorProps {
  initialColor: string;
  label: string;
  onColorChange: (color: string) => void;
}

export const OklchColorEditor: React.FC<OklchColorEditorProps> = ({
  initialColor,
  label,
  onColorChange,
}) => {
  // OKLCHの値を解析
  const parseOklch = (oklchString: string) => {
    const match = oklchString.match(/oklch\(([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.%]+))?\)/);
    if (!match) return { l: 0.5, c: 0, h: 0 };
    return {
      l: parseFloat(match[1]),
      c: parseFloat(match[2]),
      h: parseFloat(match[3]),
    };
  };

  const initial = parseOklch(initialColor);
  const [lightness, setLightness] = useState(initial.l);
  const [chroma, setChroma] = useState(initial.c);
  const [hue, setHue] = useState(initial.h);

  const currentOklch = `oklch(${lightness.toFixed(3)} ${chroma.toFixed(3)} ${hue.toFixed(1)})`;
  const hexColor = oklchToHex(currentOklch);

  // initialColorが変更されたら、スライダーの値を更新
  useEffect(() => {
    const newValues = parseOklch(initialColor);
    setLightness(newValues.l);
    setChroma(newValues.c);
    setHue(newValues.h);
  }, [initialColor]);

  useEffect(() => {
    onColorChange(currentOklch);
  }, [lightness, chroma, hue]);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div>
          <Label className="text-sm font-medium">{label}</Label>
          <p className="text-xs text-muted-foreground mt-1">{currentOklch}</p>
          <p className="text-xs text-muted-foreground">{hexColor}</p>
        </div>
        <div
          className="w-16 h-16 rounded-lg border-2 border-border"
          style={{ backgroundColor: hexColor }}
        />
      </div>
      
      <div className="space-y-3">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor={`${label}-lightness`} className="text-xs">
              明度 (L)
            </Label>
            <span className="text-xs text-muted-foreground">{lightness.toFixed(2)}</span>
          </div>
          <input
            id={`${label}-lightness`}
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={lightness}
            onChange={(e) => setLightness(parseFloat(e.target.value))}
            className="w-full h-2 bg-gradient-to-r from-black to-white rounded-lg appearance-none cursor-pointer slider"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor={`${label}-chroma`} className="text-xs">
              彩度 (C)
            </Label>
            <span className="text-xs text-muted-foreground">{chroma.toFixed(2)}</span>
          </div>
          <input
            id={`${label}-chroma`}
            type="range"
            min="0"
            max="0.4"
            step="0.01"
            value={chroma}
            onChange={(e) => setChroma(parseFloat(e.target.value))}
            className="w-full h-2 bg-gradient-to-r from-gray-400 to-blue-500 rounded-lg appearance-none cursor-pointer slider"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor={`${label}-hue`} className="text-xs">
              色相 (H)
            </Label>
            <span className="text-xs text-muted-foreground">{hue.toFixed(0)}°</span>
          </div>
          <input
            id={`${label}-hue`}
            type="range"
            min="0"
            max="360"
            step="1"
            value={hue}
            onChange={(e) => setHue(parseFloat(e.target.value))}
            className="w-full h-2 rounded-lg appearance-none cursor-pointer slider"
            style={{
              background: `linear-gradient(to right, 
                hsl(0, 100%, 50%), 
                hsl(60, 100%, 50%), 
                hsl(120, 100%, 50%), 
                hsl(180, 100%, 50%), 
                hsl(240, 100%, 50%), 
                hsl(300, 100%, 50%), 
                hsl(360, 100%, 50%))`
            }}
          />
        </div>
      </div>
    </div>
  );
};