// OKLCHカラーをHEXに変換する関数
export function oklchToHex(oklchString: string): string {
  try {
    // oklch(L C H) または oklch(L C H / A) 形式をパース
    const match = oklchString.match(/oklch\(([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.%]+))?\)/);
    if (!match) return '#000000';

    const L = parseFloat(match[1]);
    const C = parseFloat(match[2]);
    const H = parseFloat(match[3]);

    // 特殊なケース：グレースケール（彩度が0）
    if (C === 0) {
      const gray = Math.round(L * 255);
      const hex = gray.toString(16).padStart(2, '0');
      return `#${hex}${hex}${hex}`;
    }

    // OKLCHからOKLabへの変換
    const hueRad = (H * Math.PI) / 180;
    const a = C * Math.cos(hueRad);
    const b = C * Math.sin(hueRad);
    
    // OKLabからLinear RGBへの変換（正しい行列）
    const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
    const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
    const s_ = L - 0.0894841775 * a - 1.2914855480 * b;
    
    const l = l_ * l_ * l_;
    const m = m_ * m_ * m_;
    const s = s_ * s_ * s_;
    
    let r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
    let g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
    let blue = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s;
    
    // sRGBガンマ補正
    function gammaEncode(c: number): number {
      return c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1/2.4) - 0.055;
    }
    
    r = gammaEncode(r);
    g = gammaEncode(g);
    blue = gammaEncode(blue);
    
    // クランプして0-255に変換
    r = Math.max(0, Math.min(1, r));
    g = Math.max(0, Math.min(1, g));
    blue = Math.max(0, Math.min(1, blue));
    
    const rHex = Math.round(r * 255).toString(16).padStart(2, '0');
    const gHex = Math.round(g * 255).toString(16).padStart(2, '0');
    const bHex = Math.round(blue * 255).toString(16).padStart(2, '0');
    
    return `#${rHex}${gHex}${bHex}`;
  } catch (error) {
    console.error('OKLCH to HEX conversion error:', error);
    return '#000000';
  }
}

// HEXをOKLCHに変換する関数（簡易版）
export function hexToOklch(hex: string): string {
  try {
    // HEXをRGBに変換
    const r = parseInt(hex.slice(1, 3), 16) / 255;
    const g = parseInt(hex.slice(3, 5), 16) / 255;
    const b = parseInt(hex.slice(5, 7), 16) / 255;
    
    // Gamma除去
    const linearR = r > 0.04045 ? Math.pow((r + 0.055) / 1.055, 2.4) : r / 12.92;
    const linearG = g > 0.04045 ? Math.pow((g + 0.055) / 1.055, 2.4) : g / 12.92;
    const linearB = b > 0.04045 ? Math.pow((b + 0.055) / 1.055, 2.4) : b / 12.92;
    
    // Linear RGBからOKLabへ
    const l = 0.4122214708 * linearR + 0.5363325363 * linearG + 0.0514459929 * linearB;
    const m = 0.2119034982 * linearR + 0.6806995451 * linearG + 0.1073969566 * linearB;
    const s = 0.0883024619 * linearR + 0.2817188376 * linearG + 0.6299787005 * linearB;
    
    const l_ = Math.cbrt(l);
    const m_ = Math.cbrt(m);
    const s_ = Math.cbrt(s);
    
    const L = 0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_;
    const a = 1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_;
    const b_ = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_;
    
    // LabからLCHへ
    const C = Math.sqrt(a * a + b_ * b_);
    let H = Math.atan2(b_, a) * (180 / Math.PI);
    if (H < 0) H += 360;
    
    return `oklch(${L.toFixed(3)} ${C.toFixed(3)} ${H.toFixed(1)})`;
  } catch (error) {
    console.error('HEX to OKLCH conversion error:', error);
    return 'oklch(0.5 0 0)';
  }
}