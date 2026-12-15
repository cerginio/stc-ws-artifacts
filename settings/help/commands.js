/**
 * Generate an SVG "keycap" with centered text and auto font size by label length.
 * Returns an SVG string.
 */
function keycapSvg(label, opts = {}) {
    const o = {
      // keycap sizing
      height: 36,
      minWidth: 36,          // minimum width (good for single letters)
      paddingX: 14,          // horizontal padding
      radius: 10,
  
      // style
      stroke: "#111",
      strokeWidth: 2,
      fill: "none",          // or "#fff"
      textFill: "#111",
      fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
      fontWeight: 600,
  
      // typography
      maxFont: 16,
      minFont: 10,
  
      // tweak how width scales with characters (approx)
      charWidthFactor: 0.62, // average glyph width in "em" (roughly)
      ...opts
    };
  
    const text = String(label);
  
    // Choose a base width based on text length. Good for Ctrl/Shift/etc.
    // width ≈ padding*2 + (textLen * maxFont * factor)
    const approxTextW = text.length * o.maxFont * o.charWidthFactor;
    const width = Math.max(o.minWidth, Math.ceil(o.paddingX * 2 + approxTextW));
  
    // Font sizing heuristic: shrink a bit as length grows
    // 1–2 chars => near maxFont, longer => scale down but clamp to minFont
    const scale = Math.min(1, 5 / Math.max(5, text.length + 1)); // gentle falloff
    let fontSize = Math.round(o.maxFont * (0.85 + 0.15 * scale));
    // Additional shrink for very long labels
    if (text.length >= 6) fontSize -= 1;
    if (text.length >= 9) fontSize -= 1;
    fontSize = Math.max(o.minFont, Math.min(o.maxFont, fontSize));
  
    const w = width;
    const h = o.height;
  
    // Use dominant-baseline + text-anchor for true centering in SVG
    return `
  <svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${escapeXml(text)}">
    <rect x="${o.strokeWidth / 2}" y="${o.strokeWidth / 2}"
          width="${w - o.strokeWidth}" height="${h - o.strokeWidth}"
          rx="${o.radius}" ry="${o.radius}"
          fill="${o.fill}" stroke="${o.stroke}" stroke-width="${o.strokeWidth}"/>
    <text x="${w / 2}" y="${h / 2}"
          fill="${o.textFill}"
          font-family="${o.fontFamily}"
          font-size="${fontSize}"
          font-weight="${o.fontWeight}"
          text-anchor="middle"
          dominant-baseline="middle">
      ${escapeXml(text)}
    </text>
  </svg>`.trim();
  }
  
  function escapeXml(s) {
    return s.replace(/[<>&'"]/g, c => ({
      "<":"&lt;", ">":"&gt;", "&":"&amp;", "'":"&apos;", "\"":"&quot;"
    }[c]));
  }
  
  // Example:
//   console.log(keycapSvg("A"));
//   console.log(keycapSvg("Ctrl"));
//   console.log(keycapSvg("Shift"));
  

const data =
{
    "layer_tile_scale_slider": {
        "state": 1,
        "icon": "<svg viewBox=\"0 0 48 48\" id=\"line-width\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <rect x=\"4\" y=\"40\" width=\"40\" height=\"2\" rx=\"1\" ry=\"1\"></rect>\n            <rect x=\"4\" y=\"31\" width=\"40\" height=\"4\" rx=\"1\" ry=\"1\"></rect>\n            <rect x=\"4\" y=\"20\" width=\"40\" height=\"6\" rx=\"1\" ry=\"1\"></rect>\n            <rect x=\"4\" y=\"7\" width=\"40\" height=\"8\" rx=\"1\" ry=\"1\"></rect>\n\n        </svg>",
        "title": "line width / tile size (relative)",
        "desc": "line width / tile size (x0.5-10)",
        "tag": [
            "top-main"
        ]
    },
    "burn_frame": {
        "icon": "<svg viewBox=\"0 0 24 24\" id=\"fire-effect\" fill=\"none\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M5.926 20.574a7.26 7.26 0 0 0 3.039 1.511c.107.035.179-.105.107-.175-2.395-2.285-1.079-4.758-.107-5.873.693-.796 1.68-2.107 1.608-3.865 0-.176.18-.317.322-.211 1.359.703 2.288 2.25 2.538 3.515.394-.386.537-.984.537-1.511 0-.176.214-.317.393-.176 1.287 1.16 3.503 5.097-.072 8.19-.071.071 0 .212.072.177a8.761 8.761 0 0 0 3.003-1.442c5.827-4.5 2.037-12.48-.43-15.116-.321-.317-.893-.106-.893.351-.036.95-.322 2.004-1.072 2.707-.572-2.39-2.478-5.105-5.195-6.441-.357-.176-.786.105-.75.492.07 3.27-2.063 5.352-3.922 8.059-1.645 2.425-2.717 6.89.822 9.808z\" fill=\"red\"></path>\n        </svg>",
        "title": "burn drawings",
        "desc": "gamify: burn drawings",
        "tag": [
            "effects"
        ]
    },
    "shatter_frame": {
        "icon": "<svg viewBox=\"0 0 512 512\" id=\"hammer-effect\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M280.16,242.79l-26.11-26.12a32,32,0,0,0-5.14-.12L27.38,384.08c-6.61,6.23-10.95,14.17-11.35,23.06a32.11,32.11,0,0,0,9.21,23.94l39,39.43a.46.46,0,0,0,.07.07A32.29,32.29,0,0,0,87,480l1.18,0c8.89-.33,16.85-4.5,23.17-11.17l168.7-180.7A32,32,0,0,0,280.16,242.79Z\"></path>\n            <path d=\"M490,190l-.31-.31-34.27-33.92a21.46,21.46,0,0,0-15.28-6.26,21.89,21.89,0,0,0-12.79,4.14c0-.43.06-.85.09-1.22.45-6.5,1.15-16.32-5.2-25.22a258,258,0,0,0-24.8-28.74.6.6,0,0,0-.08-.08c-13.32-13.12-42.31-37.83-86.72-55.94A139.55,139.55,0,0,0,257.56,32C226,32,202,46.24,192.81,54.68A119.92,119.92,0,0,0,178.63,70.9a16,16,0,0,0,18.65,24.34,74.45,74.45,0,0,1,8.58-2.63,63.46,63.46,0,0,1,18.45-1.15C237.5,92.55,253.1,99.1,260,104.55c11.7,9.41,17.33,22.09,18.26,41.09.18,3.82-7.72,18.14-20,34.48a16,16,0,0,0,1.45,21l34.41,34.41a16,16,0,0,0,22,.62c9.73-8.69,24.55-21.79,29.73-25,7.69-4.73,13.19-5.64,14.7-5.8a19.18,19.18,0,0,1,11.29,2.38,1.24,1.24,0,0,1-.31.95l-1.82,1.73-.3.28a21.52,21.52,0,0,0,.05,30.54l34.26,33.91A21.45,21.45,0,0,0,419,281.39a21.7,21.7,0,0,0,15.22-6.2l55.5-54.82c.19-.19.38-.39.56-.59A21.87,21.87,0,0,0,490,190Z\"></path>\n        </svg>",
        "title": "crush down drawings",
        "desc": "gamify: crush down drawings",
        "tag": [
            "effects"
        ]
    },
    "coloring_apply": {
        "state": false,
        "icon": "<svg viewBox=\"0 0 24 24\" id=\"coloring-grayscale\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M6.5 4l5.5 6 5.5-6zm2.273 1h6.454L12 8.52zM23 20v-8H1v8zM2 19v-6h20v6z\"></path>\n            <path opacity=\".5\" d=\"M8 13h8v6H8z\"></path>\n            <path opacity=\".25\" d=\"M8 19H2v-6h6z\"></path>\n            <path opacity=\".75\" d=\"M22 19h-6v-6h6z\"></path>\n            <path fill=\"none\" d=\"M0 0h24v24H0z\"></path>\n        </svg>",
        "title": "coloring and blur with folding",
        "desc": "gamify: coloring and blur with folding",
        "tag": [
            "effects"
        ]
    },
    "framing_apply": {
        "state": false,
        "icon": "<svg viewBox=\"0 -960 960 960\" id=\"framing\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm0-80h640v-480H160v480Zm80-80h480v-320H240v320Zm-80 80v-480 480Z\"></path>\n        </svg>",
        "title": "surround frame with a border",
        "desc": "surround frame with a colored border",
        "tag": [
            "effects"
        ]
    },
    "toggle_gamify_settings_panel": {
        "icon": "<svg viewBox=\"0 0 960 960\" id=\"toggle-bottom-panel\" fill=\"#5f6368\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n             <style>\n                #toggle-bottom-panel #pivot.set180 {\n                    transform: rotate(180deg) translate(-960px, 0);\n                }\n\n                #toggle-bottom-panel #pivot.set0 {\n                    transform: translate(0, 960px);\n                }\n            </style>\n            <g id=\"pivot\" class=\"set0\">\n                <path d=\"m480-500 160-160H320l160 160Zm280-340q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560ZM200-320v120h560v-120H200Zm560-80v-360H200v360h560Zm-560 80v120-120Z\"></path>\n            </g>\n        </svg>",
        "title": "show gamification tools panel",
        "desc": "toggle gamification tools settings panel",
        "tag": [
            "gamify-settings-framing"
        ]
    },
    "gray_scale_filter_value_slider": {
        "state": 0.5,
        "icon": "<svg viewBox=\"0 0 24 24\" id=\"coloring-grayscale\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M6.5 4l5.5 6 5.5-6zm2.273 1h6.454L12 8.52zM23 20v-8H1v8zM2 19v-6h20v6z\"></path>\n            <path opacity=\".5\" d=\"M8 13h8v6H8z\"></path>\n            <path opacity=\".25\" d=\"M8 19H2v-6h6z\"></path>\n            <path opacity=\".75\" d=\"M22 19h-6v-6h6z\"></path>\n            <path fill=\"none\" d=\"M0 0h24v24H0z\"></path>\n        </svg>",
        "title": "grey scale coloring",
        "desc": "grey scale coloring",
        "tag": [
            "gamify-settings-coloring"
        ]
    },
    "blur_filter_value_slider": {
        "state": 2,
        "icon": "<svg viewBox=\"0 -960 960 960\" id=\"coloring-blur\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M120-380q-8 0-14-6t-6-14q0-8 6-14t14-6q8 0 14 6t6 14q0 8-6 14t-14 6Zm0-160q-8 0-14-6t-6-14q0-8 6-14t14-6q8 0 14 6t6 14q0 8-6 14t-14 6Zm120 340q-17 0-28.5-11.5T200-240q0-17 11.5-28.5T240-280q17 0 28.5 11.5T280-240q0 17-11.5 28.5T240-200Zm0-160q-17 0-28.5-11.5T200-400q0-17 11.5-28.5T240-440q17 0 28.5 11.5T280-400q0 17-11.5 28.5T240-360Zm0-160q-17 0-28.5-11.5T200-560q0-17 11.5-28.5T240-600q17 0 28.5 11.5T280-560q0 17-11.5 28.5T240-520Zm0-160q-17 0-28.5-11.5T200-720q0-17 11.5-28.5T240-760q17 0 28.5 11.5T280-720q0 17-11.5 28.5T240-680Zm160 340q-25 0-42.5-17.5T340-400q0-25 17.5-42.5T400-460q25 0 42.5 17.5T460-400q0 25-17.5 42.5T400-340Zm0-160q-25 0-42.5-17.5T340-560q0-25 17.5-42.5T400-620q25 0 42.5 17.5T460-560q0 25-17.5 42.5T400-500Zm0 300q-17 0-28.5-11.5T360-240q0-17 11.5-28.5T400-280q17 0 28.5 11.5T440-240q0 17-11.5 28.5T400-200Zm0-480q-17 0-28.5-11.5T360-720q0-17 11.5-28.5T400-760q17 0 28.5 11.5T440-720q0 17-11.5 28.5T400-680Zm0 580q-8 0-14-6t-6-14q0-8 6-14t14-6q8 0 14 6t6 14q0 8-6 14t-14 6Zm0-720q-8 0-14-6t-6-14q0-8 6-14t14-6q8 0 14 6t6 14q0 8-6 14t-14 6Zm160 480q-25 0-42.5-17.5T500-400q0-25 17.5-42.5T560-460q25 0 42.5 17.5T620-400q0 25-17.5 42.5T560-340Zm0-160q-25 0-42.5-17.5T500-560q0-25 17.5-42.5T560-620q25 0 42.5 17.5T620-560q0 25-17.5 42.5T560-500Zm0 300q-17 0-28.5-11.5T520-240q0-17 11.5-28.5T560-280q17 0 28.5 11.5T600-240q0 17-11.5 28.5T560-200Zm0-480q-17 0-28.5-11.5T520-720q0-17 11.5-28.5T560-760q17 0 28.5 11.5T600-720q0 17-11.5 28.5T560-680Zm0 580q-8 0-14-6t-6-14q0-8 6-14t14-6q8 0 14 6t6 14q0 8-6 14t-14 6Zm0-720q-8 0-14-6t-6-14q0-8 6-14t14-6q8 0 14 6t6 14q0 8-6 14t-14 6Zm160 620q-17 0-28.5-11.5T680-240q0-17 11.5-28.5T720-280q17 0 28.5 11.5T760-240q0 17-11.5 28.5T720-200Zm0-160q-17 0-28.5-11.5T680-400q0-17 11.5-28.5T720-440q17 0 28.5 11.5T760-400q0 17-11.5 28.5T720-360Zm0-160q-17 0-28.5-11.5T680-560q0-17 11.5-28.5T720-600q17 0 28.5 11.5T760-560q0 17-11.5 28.5T720-520Zm0-160q-17 0-28.5-11.5T680-720q0-17 11.5-28.5T720-760q17 0 28.5 11.5T760-720q0 17-11.5 28.5T720-680Zm120 300q-8 0-14-6t-6-14q0-8 6-14t14-6q8 0 14 6t6 14q0 8-6 14t-14 6Zm0-160q-8 0-14-6t-6-14q0-8 6-14t14-6q8 0 14 6t6 14q0 8-6 14t-14 6Z\"></path>\n        </svg>",
        "title": "blur coloring",
        "desc": "blur coloring",
        "tag": [
            "gamify-settings-coloring"
        ]
    },
    "color_hue_rotation_filter_value_slider": {
        "state": 180,
        "icon": "<svg viewBox=\"0 0 512 512\" id=\"rgb\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path style=\"fill:#009CBD;\" d=\"M154.53,333.552c0,0.32-0.024,0.64-0.024,0.96c0,72.808,42.36,135.568,103.456,164.444  c-22.972,10.86-48.584,16.96-75.604,16.96c-98.896,0-179.064-81.22-179.064-181.408c0-58.54,27.392-110.568,69.872-143.736  C76.17,250.64,107.85,302.8,154.53,333.552z\"></path>\n            <path style=\"fill:#E22B2E;\" d=\"M512.63,334.516c0,100.188-80.168,181.408-179.064,181.408c-27.024,0-52.632-6.1-75.604-16.96  c61.096-28.88,103.456-91.636,103.456-164.444c0-3.148-0.08-6.264-0.236-9.372c42.248-32.988,69.548-84.632,69.844-142.776  C480.138,214.712,512.63,270.752,512.63,334.516z\"></path>\n            <path style=\"fill:#F57826;\" d=\"M154.506,334.516c0-0.32,0.024-0.64,0.024-0.96c28.056,18.484,61.508,29.26,97.464,29.26  c41.116,0,78.964-14.076,109.192-37.672c0.164,3.104,0.24,6.232,0.24,9.372c0,72.808-42.364,135.568-103.456,164.444  C196.866,470.076,154.506,407.32,154.506,334.516z\"></path>\n            <path style=\"fill:#00B199;\" d=\"M257.962,170.064c-22.972-10.86-48.584-16.96-75.604-16.96c-41.116,0-78.96,14.072-109.192,37.672  c-0.152-3.104-0.236-6.228-0.236-9.368C72.93,81.22,153.094,0,251.994,0c98.904,0,179.068,81.216,179.068,181.408  c0,0.32-0.024,0.636-0.024,0.956c-28.056-18.484-61.508-29.26-97.468-29.26C306.546,153.104,280.934,159.204,257.962,170.064z\"></path>\n            <path style=\"fill:#68DBEF;\" d=\"M257.962,170.064c-60.832,28.752-103.068,91.088-103.432,163.492  c-46.68-30.752-78.36-82.916-81.364-142.772c30.232-23.6,68.076-37.672,109.192-37.672  C209.378,153.104,234.99,159.204,257.962,170.064z\"></path>\n            <path style=\"fill:#FDDF68;\" d=\"M361.186,325.14c-3.456-68.8-44.756-127.444-103.224-155.08c22.972-10.86,48.584-16.96,75.604-16.96  c35.96,0,69.416,10.776,97.46,29.26C430.73,240.508,403.43,292.152,361.186,325.14z\"></path>\n            <path style=\"fill:#FFFFFF;\" d=\"M154.53,333.552c0.364-72.4,42.6-134.736,103.432-163.488c58.464,27.636,99.76,86.28,103.224,155.08  c-30.228,23.596-68.076,37.672-109.192,37.672C216.038,362.816,182.574,352.04,154.53,333.552z\"></path>\n        </svg>",
        "title": "hue rotation",
        "desc": "hue rotation",
        "tag": [
            "gamify-settings-coloring"
        ]
    },
    "coloring_set_color_filtering": {
        "icon": "<svg viewBox=\"0 0 1080 1080\" id=\"color-filters\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <g transform=\"matrix(1.61 0 0 1.61 722.83 722.83)\">\n            <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(255,41,112); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-361.6, -361.6)\" d=\"M 496 465.6 C 496 482.40000000000003 482.4 496 465.6 496 L 257.6 496 C 240.8 496 227.20000000000002 482.4 227.20000000000002 465.6 L 227.20000000000002 257.6 C 227.20000000000002 240.8 240.8 227.20000000000002 257.6 227.20000000000002 L 465.6 227.20000000000002 C 482.40000000000003 227.20000000000002 496 240.8 496 257.6 L 496 465.6 z\" stroke-linecap=\"round\"></path>\n            </g>\n            <g transform=\"matrix(1.61 0 0 1.61 722.83 722.83)\">\n            <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(209,2,87); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-361.6, -361.6)\" d=\"M 465.6 227.2 C 482.40000000000003 227.2 496 240.79999999999998 496 257.59999999999997 L 496 465.59999999999997 C 496 482.4 482.4 495.99999999999994 465.6 495.99999999999994 L 257.6 495.99999999999994 C 240.8 495.99999999999994 227.20000000000002 482.3999999999999 227.20000000000002 465.59999999999997\" stroke-linecap=\"round\"></path>\n            </g>\n            <g transform=\"matrix(1.61 0 0 1.61 539.61 539.61)\">\n            <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(83,73,183); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-248, -248)\" d=\"M 382.4 352 C 382.4 368.8 368.79999999999995 382.4 352 382.4 L 144 382.4 C 127.2 382.4 113.6 368.79999999999995 113.6 352 L 113.6 144 C 113.6 127.2 127.19999999999999 113.6 144 113.6 L 352 113.6 C 368.8 113.6 382.4 127.19999999999999 382.4 144 L 382.4 352 z\" stroke-linecap=\"round\"></path>\n            </g>\n            <g transform=\"matrix(1.61 0 0 1.61 466.84 466.84)\">\n            <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(59,56,165); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-202.8, -202.8)\" d=\"M 171.2 113.6 L 113.6 171.2 L 113.6 292 L 261.6 292 C 278.40000000000003 292 292 278.4 292 261.6 L 292 113.60000000000002 L 171.2 113.60000000000002 z\" stroke-linecap=\"round\"></path>\n            </g>\n            <g transform=\"matrix(1.61 0 0 1.61 540 540)\">\n            <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(59,56,165); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-248, -248)\" d=\"M 352 113.6 C 368.8 113.6 382.4 127.19999999999999 382.4 144 L 382.4 352 C 382.4 368.8 368.79999999999995 382.4 352 382.4 L 144 382.4 C 127.2 382.4 113.6 368.79999999999995 113.6 352\" stroke-linecap=\"round\"></path>\n            </g>\n            <g transform=\"matrix(1.61 0 0 1.61 646.2 646.2)\">\n            <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(209,2,87); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-314, -314)\" d=\"M 274.4 227.2 L 227.2 274.4 L 227.2 400.79999999999995 L 370.4 400.79999999999995 C 387.2 400.79999999999995 400.79999999999995 387.19999999999993 400.79999999999995 370.4 L 400.79999999999995 227.2 L 274.4 227.2 z\" stroke-linecap=\"round\"></path>\n            </g>\n            <g transform=\"matrix(1.61 0 0 1.61 631.39 631.39)\">\n            <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(55,22,127); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-304.8, -304.8)\" d=\"M 257.6 227.2 C 240.8 227.2 227.20000000000002 240.79999999999998 227.20000000000002 257.59999999999997 L 227.20000000000002 382.4 L 352 382.4 C 368.8 382.4 382.4 368.79999999999995 382.4 352 L 382.4 227.2 L 257.6 227.2 z\" stroke-linecap=\"round\"></path>\n            </g>\n            <g transform=\"matrix(1.61 0 0 1.61 356.38 356.38)\">\n            <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(67,206,90); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-134.4, -134.4)\" d=\"M 268.8 238.4 C 268.8 255.20000000000002 255.20000000000002 268.8 238.4 268.8 L 30.400000000000006 268.8 C 13.6 268.8 0 255.2 0 238.4 L 0 30.400000000000006 C 0 13.6 13.6 0 30.4 0 L 238.4 0 C 255.20000000000002 0 268.8 13.6 268.8 30.4 L 268.8 238.4 z\" stroke-linecap=\"round\"></path>\n            </g>\n            <g transform=\"matrix(1.61 0 0 1.61 356.38 356.38)\">\n            <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(4,182,2); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-134.4, -134.4)\" d=\"M 238.4 0 C 255.20000000000002 0 268.8 13.6 268.8 30.4 L 268.8 238.4 C 268.8 255.20000000000002 255.20000000000002 268.8 238.4 268.8 L 30.400000000000006 268.8 C 13.6 268.8 0 255.2 0 238.4\" stroke-linecap=\"round\"></path>\n            </g>\n        </svg>",
        "title": "color filter",
        "desc": "color filter (red, green, blue)",
        "tag": [
            "gamify-settings-coloring"
        ]
    },
    "fold_image": {
        "state": false,
        "icon": "<svg viewBox=\"0 0 480 480\" id=\"fold-image\" fill=\"#5f6368\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n             <style>\n                #fold-image #pivot.set90 {\n                    transform: rotate(90deg);\n                    transform-origin: 50% 50%;\n                }\n            </style>\n\n            <g id=\"pivot\">\n                <g transform=\"scale(-1,1)  translate(-480,0)\">\n                    <path d=\"M98.632,79.565c-6.6,0-12,5.4-12,12s5.4,12,12,12s12-5.4,12-12S105.332,79.565,98.632,79.565z\"></path>\n                    <path d=\"M145.532,79.565c-6.6,0-12,5.4-12,12s5.4,12,12,12s12-5.4,12-12S152.132,79.565,145.532,79.565z\"></path>\n                    <path d=\"M192.432,79.565c-6.6,0-12,5.4-12,12s5.4,12,12,12s12-5.4,12-12S199.032,79.565,192.432,79.565z\"></path>\n                    <path d=\"M51.832,79.565c-3.2,0-6.3,1.3-8.5,3.5s-3.5,5.3-3.5,8.5s1.3,6.3,3.5,8.5s5.3,3.5,8.5,3.5s6.3-1.3,8.5-3.5    s3.5-5.3,3.5-8.5s-1.3-6.3-3.5-8.5C58.032,80.865,54.932,79.565,51.832,79.565z\"></path>\n                    <circle cx=\"51.832\" cy=\"138.465\" r=\"12\"></circle>\n                    <path d=\"M51.832,173.465c-6.6,0-12,5.4-12,12s5.4,12,12,12s12-5.4,12-12C63.832,178.865,58.432,173.465,51.832,173.465z\"></path>\n                    <path d=\"M51.832,361.265c-6.6,0-12,5.4-12,12s5.4,12,12,12s12-5.4,12-12S58.432,361.265,51.832,361.265z\"></path>\n                    <path d=\"M51.832,314.365c-6.6,0-12,5.4-12,12s5.4,12,12,12s12-5.4,12-12C63.832,319.665,58.432,314.365,51.832,314.365z\"></path>\n                    <path d=\"M51.832,408.265c-6.6,0-12,5.4-12,12s5.4,12,12,12s12-5.4,12-12S58.432,408.265,51.832,408.265z\"></path>\n                    <path d=\"M51.832,220.465c-6.6,0-12,5.4-12,12s5.4,12,12,12s12-5.4,12-12C63.832,225.765,58.432,220.465,51.832,220.465z\"></path>\n                    <path d=\"M51.832,267.365c-6.6,0-12,5.4-12,12s5.4,12,12,12s12-5.4,12-12C63.832,272.765,58.432,267.365,51.832,267.365z\"></path>\n                    <path d=\"M51.832,455.165c-3.2,0-6.3,1.3-8.5,3.5s-3.5,5.3-3.5,8.5s1.3,6.3,3.5,8.5s5.3,3.5,8.5,3.5s6.3-1.3,8.5-3.5    s3.5-5.3,3.5-8.5s-1.3-6.3-3.5-8.5C58.032,456.465,54.932,455.165,51.832,455.165z\"></path>\n                    <path d=\"M192.432,455.165c-6.6,0-12,5.4-12,12s5.4,12,12,12s12-5.4,12-12S199.032,455.165,192.432,455.165z\"></path>\n                    <path d=\"M98.632,455.165c-6.6,0-12,5.4-12,12s5.4,12,12,12s12-5.4,12-12S105.332,455.165,98.632,455.165z\"></path>\n                    <path d=\"M145.532,455.165c-6.6,0-12,5.4-12,12s5.4,12,12,12s12-5.4,12-12S152.132,455.165,145.532,455.165z\"></path>\n                    <path d=\"M427.432,79.565h-67.6v-67.6c0-4.5-2.5-8.7-6.6-10.7c-4-2-8.9-1.6-12.5,1l-108.2,79.6c-3.1,2.3-4.9,5.8-4.9,9.7v375.7    c0,6.6,5.4,12,12,12h187.8c6.6,0,12-5.4,12-12v-375.7C439.432,84.965,434.132,79.565,427.432,79.565z M251.632,97.665l84.2-62    v345.8l-84.2,61.7V97.665z M415.432,455.165h-139.6l79.1-57.9c3.1-2.3,4.9-5.9,4.9-9.7v-284h55.6L415.432,455.165L415.432,455.165    z\"></path>\n                </g>\n                <g id=\"left-arrow\" transform=\"scale(18,18) translate(1,4)\" style=\"fill: rgb(44, 169, 188);\">\n                    <path d=\"M5,2A1,1,0,0,1,6,3V5.33A9,9,0,0,1,21,12a1,1,0,0,1-2,0A7,7,0,0,0,7.14,7H10a1,1,0,0,1,0,2H5A1,1,0,0,1,4,8V3A1,1,0,0,1,5,2Z\"></path>\n                </g>\n            </g>\n        </svg>",
        "title": "fold image",
        "desc": "fold image (tap and hold image to fold)",
        "tag": [
            "gamify-settings-folding"
        ]
    },
    "unfold_image": {
        "state": false,
        "icon": "<svg viewBox=\"0 0 480 480\" id=\"unfold-image\" fill=\"#5f6368\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n             <style>\n                #unfold-image #pivot.set90 {\n                    transform: rotate(90deg);\n                    transform-origin: center;\n                }\n            </style>\n            <g id=\"pivot\">\n                <g transform=\"scale(-1,1)  translate(-480,0)\">\n                    <path d=\"M98.632,79.565c-6.6,0-12,5.4-12,12s5.4,12,12,12s12-5.4,12-12S105.332,79.565,98.632,79.565z\"></path>\n                    <path d=\"M145.532,79.565c-6.6,0-12,5.4-12,12s5.4,12,12,12s12-5.4,12-12S152.132,79.565,145.532,79.565z\"></path>\n                    <path d=\"M192.432,79.565c-6.6,0-12,5.4-12,12s5.4,12,12,12s12-5.4,12-12S199.032,79.565,192.432,79.565z\"></path>\n                    <path d=\"M51.832,79.565c-3.2,0-6.3,1.3-8.5,3.5s-3.5,5.3-3.5,8.5s1.3,6.3,3.5,8.5s5.3,3.5,8.5,3.5s6.3-1.3,8.5-3.5    s3.5-5.3,3.5-8.5s-1.3-6.3-3.5-8.5C58.032,80.865,54.932,79.565,51.832,79.565z\"></path>\n                    <circle cx=\"51.832\" cy=\"138.465\" r=\"12\"></circle>\n                    <path d=\"M51.832,173.465c-6.6,0-12,5.4-12,12s5.4,12,12,12s12-5.4,12-12C63.832,178.865,58.432,173.465,51.832,173.465z\"></path>\n                    <path d=\"M51.832,361.265c-6.6,0-12,5.4-12,12s5.4,12,12,12s12-5.4,12-12S58.432,361.265,51.832,361.265z\"></path>\n                    <path d=\"M51.832,314.365c-6.6,0-12,5.4-12,12s5.4,12,12,12s12-5.4,12-12C63.832,319.665,58.432,314.365,51.832,314.365z\"></path>\n                    <path d=\"M51.832,408.265c-6.6,0-12,5.4-12,12s5.4,12,12,12s12-5.4,12-12S58.432,408.265,51.832,408.265z\"></path>\n                    <path d=\"M51.832,220.465c-6.6,0-12,5.4-12,12s5.4,12,12,12s12-5.4,12-12C63.832,225.765,58.432,220.465,51.832,220.465z\"></path>\n                    <path d=\"M51.832,267.365c-6.6,0-12,5.4-12,12s5.4,12,12,12s12-5.4,12-12C63.832,272.765,58.432,267.365,51.832,267.365z\"></path>\n                    <path d=\"M51.832,455.165c-3.2,0-6.3,1.3-8.5,3.5s-3.5,5.3-3.5,8.5s1.3,6.3,3.5,8.5s5.3,3.5,8.5,3.5s6.3-1.3,8.5-3.5    s3.5-5.3,3.5-8.5s-1.3-6.3-3.5-8.5C58.032,456.465,54.932,455.165,51.832,455.165z\"></path>\n                    <path d=\"M192.432,455.165c-6.6,0-12,5.4-12,12s5.4,12,12,12s12-5.4,12-12S199.032,455.165,192.432,455.165z\"></path>\n                    <path d=\"M98.632,455.165c-6.6,0-12,5.4-12,12s5.4,12,12,12s12-5.4,12-12S105.332,455.165,98.632,455.165z\"></path>\n                    <path d=\"M145.532,455.165c-6.6,0-12,5.4-12,12s5.4,12,12,12s12-5.4,12-12S152.132,455.165,145.532,455.165z\"></path>\n                    <path d=\"M427.432,79.565h-67.6v-67.6c0-4.5-2.5-8.7-6.6-10.7c-4-2-8.9-1.6-12.5,1l-108.2,79.6c-3.1,2.3-4.9,5.8-4.9,9.7v375.7    c0,6.6,5.4,12,12,12h187.8c6.6,0,12-5.4,12-12v-375.7C439.432,84.965,434.132,79.565,427.432,79.565z M251.632,97.665l84.2-62    v345.8l-84.2,61.7V97.665z M415.432,455.165h-139.6l79.1-57.9c3.1-2.3,4.9-5.9,4.9-9.7v-284h55.6L415.432,455.165L415.432,455.165    z\"></path>\n                </g>     \n                <g id=\"right-arrow\" transform=\"scale(-18,18) translate(-26,4)\" style=\"fill: rgb(217 96 155);\">\n                    <path d=\"M5,2A1,1,0,0,1,6,3V5.33A9,9,0,0,1,21,12a1,1,0,0,1-2,0A7,7,0,0,0,7.14,7H10a1,1,0,0,1,0,2H5A1,1,0,0,1,4,8V3A1,1,0,0,1,5,2Z\"></path>\n                </g>\n            </g>\n\n        </svg>",
        "title": "unfold image",
        "desc": "unfold image (tap and hold image to unfold)",
        "tag": [
            "gamify-settings-folding"
        ]
    },
    "framing_size_slider": {
        "state": 20,
        "icon": "<svg viewBox=\"0 -960 960 960\" id=\"framing\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm0-80h640v-480H160v480Zm80-80h480v-320H240v320Zm-80 80v-480 480Z\"></path>\n        </svg>",
        "title": "framing size",
        "desc": "framing size value",
        "tag": [
            "gamify-settings-framing"
        ]
    },
    "framing_set_color": {
        "state": "#000000",
        "icon": "<svg viewBox=\"0 0 1080 1080\" id=\"framing-color\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <g transform=\"matrix(0.61 0 0 0.61 820.01 231.43)\" fill=\"#5f6368\">\n                <path transform=\" translate(-479.5, 479.5)\" d=\"M 120 -120 L 120 -310 L 478 -668 L 420 -724 L 478 -780 L 554 -704 L 678 -828 Q 683 -833 690.5 -836 Q 698 -839 706 -839 Q 714 -839 721 -836 Q 728 -833 734 -828 L 828 -734 Q 833 -728 836 -721 Q 839 -714 839 -706 Q 839 -698 836 -690.5 Q 833 -683 828 -678 L 705 -555 L 781 -477 L 724 -420 L 668 -478 L 310 -120 L 120 -120 Z M 200 -200 L 278 -200 L 610 -534 L 534 -610 L 200 -278 L 200 -200 Z M 647 -610 L 743 -706 L 706 -743 L 610 -647 L 647 -610 Z M 647 -610 L 610 -647 L 647 -610 Z\" stroke-linecap=\"round\"></path>\n            </g>\n            <g transform=\"matrix(0.92 0 0 0.92 584.52 740.39)\">\n                <path transform=\" translate(-480, 480)\" d=\"M 160 -160 Q 127 -160 103.5 -183.5 Q 80 -207 80 -240 L 80 -720 Q 80 -753 103.5 -776.5 Q 127 -800 160 -800 L 800 -800 Q 833 -800 856.5 -776.5 Q 880 -753 880 -720 L 880 -240 Q 880 -207 856.5 -183.5 Q 833 -160 800 -160 L 160 -160 Z M 160 -240 L 800 -240 L 800 -720 L 160 -720 L 160 -240 Z M 160 -240 L 160 -720 L 160 -240 Z\" stroke-linecap=\"round\"></path>\n            </g>\n        </svg>",
        "title": "framing set color",
        "desc": "framing set color",
        "tag": [
            "gamify-settings-framing"
        ]
    },
    "toggle_frame_speech_editor": {
        "state": false,
        "icon": "<svg viewBox=\"0 0 400 400\" id=\"speech-bubbles\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M360.283,117.049h-72.777v-40.94c0-18.165-14.774-32.944-32.936-32.944H32.936C14.774,43.165,0,57.944,0,76.109v126.252  c0,18.161,14.774,32.936,32.936,32.936h16.87v33.378c0,3.06,1.858,5.813,4.696,6.956c0.908,0.366,1.859,0.544,2.802,0.544  c2,0,3.963-0.801,5.405-2.299l37.138-38.58h5.867v40.944c0,18.163,14.776,32.939,32.938,32.939h154.723l37.141,38.578  c1.442,1.498,3.405,2.299,5.405,2.299c0.942,0,1.894-0.178,2.803-0.544c2.837-1.144,4.695-3.896,4.695-6.956v-33.376h16.864  c18.162,0,32.938-14.776,32.938-32.939V149.988C393.222,131.825,378.445,117.049,360.283,117.049z M105.714,149.988v70.309h-9.058  c-2.039,0-3.989,0.83-5.403,2.299L64.806,250.07v-22.273c0-4.142-3.357-7.5-7.5-7.5h-24.37c-9.89,0-17.936-8.046-17.936-17.936  V76.109c0-9.894,8.046-17.944,17.936-17.944H254.57c9.89,0,17.936,8.05,17.936,17.944v40.94H138.652  C120.49,117.049,105.714,131.825,105.714,149.988z M378.222,276.24c0,9.892-8.047,17.939-17.938,17.939h-24.364  c-4.143,0-7.5,3.358-7.5,7.5v22.272l-26.45-27.474c-1.414-1.469-3.365-2.298-5.403-2.298H138.652  c-9.892,0-17.938-8.047-17.938-17.939V149.988c0-9.892,8.047-17.939,17.938-17.939h221.631c9.892,0,17.938,8.047,17.938,17.939  V276.24z\"></path>\n        </svg>",
        "title": "add speech bubble",
        "desc": "add speech bubble",
        "tag": [
            "top-ext",
            "cbt-emo"
        ]
    },
    "toggle_frame_thermometer": {
        "state": false,
        "icon": "<svg viewBox=\"0 0 16 16\" id=\"thermometer-16px\" stroke-width=\"2px\" stroke=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n        <path d=\"M30,3a3,3,0,0,0-6,0V9.359A4,4,0,0,0,26.071,15.9,4.223,4.223,0,0,0,27,16a4,4,0,0,0,3-6.64ZM28.871,14.346a3.032,3.032,0,0,1-2.579.573A3,3,0,0,1,24.857,9.9.5.5,0,0,0,25,9.556V3a2,2,0,0,1,4,0V9.556a.5.5,0,0,0,.143.349,3,3,0,0,1-.272,4.441ZM31,2.5a.5.5,0,0,1,.5-.5h2a.5.5,0,0,1,0,1h-2A.5.5,0,0,1,31,2.5Zm3,3a.5.5,0,0,1-.5.5h-2a.5.5,0,0,1,0-1h2A.5.5,0,0,1,34,5.5Zm0,3a.5.5,0,0,1-.5.5h-2a.5.5,0,0,1,0-1h2A.5.5,0,0,1,34,8.5ZM29,12a2,2,0,1,1-3-1.723V7a1,1,0,0,1,2,0v3.277A1.994,1.994,0,0,1,29,12Z\" transform=\"translate(-22.999)\"></path>\n        </svg>",
        "title": "add thermometer and set emotions temperature",
        "desc": "add thermometer and set emotions temperature",
        "tag": [
            "top-ext",
            "cbt-emo"
        ]
    },
    "portal_frame_set_aura": {
        "state": false,
        "icon": "<svg viewBox=\"0 0 512 512\" id=\"aura\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path fill=\"#10699c\" d=\"M320.938 13.28c-16.646 34.584-38.466 60.157-63.094 60.157-24.522 0-47.035-25.275-63.656-59.593.366 39.358-9.71 90.884-30.938 105.125-21.228 14.24-49.64-12.002-78.844-32.126 17.455 34.04 42.095 67.5 29.78 92.28-12.21 24.576-59.172 35.96-92.874 35.626 29.338 19.29 78.842 45.803 78.844 74.188.002 28.384-49.504 53.71-78.844 73 33.702-.333 80.663 11.612 92.876 36.187 12.227 24.61-9.03 56.31-33.75 85.563 44.826-15.413 65.142-5.735 85.374 10.812h31.75c-42.74-35.413-72.062-107.828-72.062-191.563-.002-118.62 58.92-214.906 131.406-214.906 72.488 0 131.406 96.29 131.406 214.907 0 83.74-29.317 156.153-72.062 191.563h27.313c19.847-14.62 39.796-25.65 89.687-9.28-26.233-30.264-42.2-62.484-29.97-87.095 12.257-24.665 56.658-36.612 90.533-36.188-29.4-19.297-75.344-44.584-75.344-73 0-28.415 45.943-54.89 75.342-74.187-33.874.424-78.273-10.962-90.53-35.625-12.315-24.78 9.982-58.24 27.437-92.28-29.202 20.12-57.583 46.385-78.845 32.124-21.262-14.263-31.382-66.13-30.938-105.69zm-68.97 93.75c-19.56 2.543-37.343 25.564-37.343 55.407 0 16.447 5.67 30.986 14 41.032l10.156 12.218-15.593 2.937c-10.815 2.035-18.743 7.737-25.53 17.063-6.79 9.325-11.984 22.344-15.626 37.343-6.585 27.128-8.078 60.24-8.31 89.47h36.093l.656 8.656 9.124 122.563h76.187l8.095-122.5.563-8.72h34.375c-.026-29.592-.44-63.166-6.407-90.5-3.295-15.095-8.287-28.096-15.156-37.313-6.87-9.216-15.133-14.897-27.28-16.78l-15.94-2.47 10.064-12.593c7.97-9.996 13.375-24.36 13.375-40.406-.002-31.817-19.884-55.313-41.44-55.313-2.54 0-3.96-.103-4.03-.094h-.03z\"></path>\n        </svg>",
        "title": "set frame emotional tone color",
        "desc": "set frame emotional tone color, drawing as background spot ",
        "tag": [
            "effects",
            "cbt-emo"
        ]
    },
    "toggle_story_single_visible_frame": {
        "state": "all visible",
        "icon": "<svg viewBox=\"0 0 612 612\" id=\"eye\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M288 80c-65.2 0-118.8 29.6-159.9 67.7C89.6 183.5 63 226 49.4 256c13.6 30 40.2 72.5 78.6 108.3C169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256c-13.6-30-40.2-72.5-78.6-108.3C406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1c3.3 7.9 3.3 16.7 0 24.6c-14.9 35.7-46.2 87.7-93 131.1C433.5 443.2 368.8 480 288 480s-145.5-36.8-192.6-80.6C48.6 356 17.3 304 2.5 268.3c-3.3-7.9-3.3-16.7 0-24.6C17.3 208 48.6 156 95.4 112.6zM288 336c44.2 0 80-35.8 80-80s-35.8-80-80-80c-.7 0-1.3 0-2 0c1.3 5.1 2 10.5 2 16c0 35.3-28.7 64-64 64c-5.5 0-10.9-.7-16-2c0 .7 0 1.3 0 2c0 44.2 35.8 80 80 80zm0-208a128 128 0 1 1 0 256 128 128 0 1 1 0-256z\"></path>\n        </svg>",
        "title": "show single frame",
        "desc": "show selected frame only, hide other frames",
        "tag": [
            "top-ext",
            "cbt-emo"
        ]
    },
    "toggle_story_frame_on_top": {
        "state": false,
        "icon": "<svg viewBox=\"0 0 1080 1080\" id=\"eclipse\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n\n            <g transform=\"matrix(1.79 0 0 1.79 488.91 190.68)\">\n            <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(255,151,55); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-228.18, -61.59)\" d=\"M 228.179 95.365 C 223.613 95.365 219.912 91.664 219.912 87.098 L 219.912 36.091 C 219.912 31.525000000000002 223.613 27.824 228.179 27.824 C 232.745 27.824 236.446 31.525000000000002 236.446 36.091 L 236.446 87.098 C 236.446 91.664 232.743 95.365 228.179 95.365 z\" stroke-linecap=\"round\"></path>\n            </g>\n            <g transform=\"matrix(1.79 0 0 1.79 488.91 889.32)\">\n            <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(255,151,55); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-228.18, -450.41)\" d=\"M 228.179 484.18 C 223.613 484.18 219.912 480.479 219.912 475.913 L 219.912 424.906 C 219.912 420.34000000000003 223.613 416.639 228.179 416.639 C 232.745 416.639 236.446 420.34000000000003 236.446 424.906 L 236.446 475.913 C 236.446 480.479 232.743 484.18 228.179 484.18 z\" stroke-linecap=\"round\"></path>\n            </g>\n            <g transform=\"matrix(1.79 0 0 1.79 241.86 293.02)\">\n            <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(255,151,55); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-90.71, -118.53)\" d=\"M 108.745 144.836 C 106.629 144.836 104.513 144.02900000000002 102.899 142.41400000000002 L 66.833 106.34700000000001 C 63.604 103.11800000000001 63.604 97.88400000000001 66.833 94.656 C 70.063 91.427 75.297 91.426 78.525 94.656 L 114.59200000000001 130.724 C 117.82100000000001 133.953 117.82100000000001 139.18699999999998 114.59200000000001 142.415 C 112.976 144.029 110.86 144.836 108.745 144.836 z\" stroke-linecap=\"round\"></path>\n            </g>\n            <g transform=\"matrix(1.79 0 0 1.79 139.52 540.07)\">\n            <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(255,151,55); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-33.77, -256)\" d=\"M 59.274 264.269 L 8.267 264.269 C 3.7009999999999996 264.269 0 260.568 0 256.002 C 0 251.436 3.701 247.735 8.267 247.735 L 59.274 247.735 C 63.84 247.735 67.541 251.436 67.541 256.002 C 67.541 260.568 63.84 264.269 59.274 264.269 z\" stroke-linecap=\"round\"></path>\n            </g>\n            <g transform=\"matrix(1.79 0 0 1.79 241.86 787.04)\">\n            <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(255,151,55); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-90.71, -393.47)\" d=\"M 72.679 419.771 C 70.56400000000001 419.771 68.447 418.964 66.833 417.349 C 63.604 414.12 63.604 408.887 66.833 405.658 L 102.9 369.59000000000003 C 106.13000000000001 366.362 111.363 366.36 114.59200000000001 369.59000000000003 C 117.82100000000001 372.819 117.82100000000001 378.052 114.59200000000001 381.281 L 78.525 417.349 C 76.909 418.963 74.793 419.771 72.679 419.771 z\" stroke-linecap=\"round\"></path>\n            </g>\n            <g transform=\"matrix(1.79 0 0 1.79 314.21 237.49)\">\n            <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(255,151,55); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-130.97, -87.64)\" d=\"M 143.734 117.995 C 140.877 117.995 138.098 116.512 136.567 113.85900000000001 L 111.06400000000001 69.685 C 108.781 65.73100000000001 110.13600000000001 60.675000000000004 114.09 58.392 C 118.045 56.107 123.101 57.464000000000006 125.38300000000001 61.418000000000006 L 150.88600000000002 105.59200000000001 C 153.169 109.546 151.81400000000002 114.60200000000002 147.86 116.88500000000002 C 146.559 117.638 145.137 117.995 143.734 117.995 z\" stroke-linecap=\"round\"></path>\n            </g>\n            <g transform=\"matrix(1.79 0 0 1.79 151.43 449.65)\">\n            <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(255,151,55); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-40.39, -205.69)\" d=\"M 65.034 220.556 C 64.325 220.556 63.605000000000004 220.465 62.889 220.27300000000002 L 13.621000000000002 207.07100000000003 C 9.211000000000002 205.88900000000004 6.594000000000002 201.35600000000002 7.7760000000000025 196.94600000000003 C 8.957000000000003 192.53600000000003 13.492000000000003 189.92100000000002 17.901000000000003 191.10100000000003 L 67.16900000000001 204.30300000000003 C 71.57900000000001 205.485 74.19600000000001 210.01800000000003 73.01400000000001 214.42800000000003 C 72.025 218.12 68.684 220.556 65.034 220.556 z\" stroke-linecap=\"round\"></path>\n            </g>\n            <g transform=\"matrix(1.79 0 0 1.79 186.33 714.69)\">\n            <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(255,151,55); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-59.82, -353.21)\" d=\"M 37.737 374.226 C 34.88 374.226 32.102000000000004 372.743 30.57 370.091 C 28.287 366.137 29.642 361.081 33.596000000000004 358.798 L 77.769 333.294 C 81.723 331.01 86.78 332.366 89.06200000000001 336.32 C 91.34500000000001 340.274 89.99000000000001 345.33 86.03600000000002 347.613 L 41.863000000000014 373.117 C 40.562 373.869 39.14 374.226 37.737 374.226 z\" stroke-linecap=\"round\"></path>\n            </g>\n            <g transform=\"matrix(1.79 0 0 1.79 398.48 877.42)\">\n            <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(255,151,55); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-177.86, -443.79)\" d=\"M 171.267 476.69 C 170.558 476.69 169.838 476.599 169.12199999999999 476.407 C 164.712 475.22499999999997 162.095 470.692 163.277 466.28299999999996 L 176.47799999999998 417.013 C 177.659 412.60299999999995 182.19099999999997 409.983 186.60299999999998 411.167 C 191.01299999999998 412.349 193.62999999999997 416.88199999999995 192.44799999999998 421.292 L 179.24599999999998 470.56199999999995 C 178.258 474.254 174.916 476.69 171.267 476.69 z\" stroke-linecap=\"round\"></path>\n            </g>\n            <g transform=\"matrix(1.79 0 0 1.79 579.3 202.59)\">\n            <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(255,151,55); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-278.5, -68.22)\" d=\"M 271.9 101.122 C 271.191 101.122 270.471 101.029 269.756 100.839 C 265.34499999999997 99.657 262.72799999999995 95.124 263.909 90.714 L 277.111 41.445 C 278.293 37.034 282.831 34.42 287.236 35.599000000000004 C 291.647 36.781000000000006 294.264 41.31400000000001 293.08299999999997 45.724000000000004 L 279.881 94.993 C 278.891 98.686 275.549 101.122 271.9 101.122 z\" stroke-linecap=\"round\"></path>\n            </g>\n            <g transform=\"matrix(1.79 0 0 1.79 735.42 540.11)\">\n            <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(87,140,173); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-363.93, -256)\" d=\"M 510.122 232.412 C 506.716 211.139 498.78000000000003 191.383 487.332 174.15800000000002 C 486.87 173.46200000000002 486.402 172.77100000000002 485.928 172.084 C 483.904 169.14600000000002 481.777 166.287 479.551 163.508 C 476.133 159.24200000000002 472.493 155.163 468.632 151.30200000000002 L 468.63100000000003 151.30100000000002 C 460.809 143.48000000000002 452.11300000000006 136.537 442.70700000000005 130.616 C 442.386 130.41400000000002 442.0640000000001 130.21400000000003 441.74100000000004 130.014 C 439.028 128.334 436.25500000000005 126.739 433.42900000000003 125.23500000000001 C 433.093 125.055 432.75800000000004 124.87800000000001 432.41900000000004 124.70100000000001 C 429.58000000000004 123.21700000000001 426.687 121.82300000000001 423.74300000000005 120.52100000000002 C 423.39200000000005 120.36600000000001 423.04100000000005 120.21200000000002 422.68800000000005 120.06000000000002 C 419.73400000000004 118.78100000000002 416.73100000000005 117.59600000000002 413.68000000000006 116.50900000000001 C 413.3140000000001 116.37800000000001 412.94800000000004 116.25000000000001 412.5810000000001 116.12200000000001 C 409.52200000000005 115.05800000000002 406.4170000000001 114.09200000000001 403.2710000000001 113.22600000000001 C 402.8900000000001 113.12100000000001 402.51200000000006 113.01900000000002 402.13000000000005 112.91700000000002 C 398.97600000000006 112.07700000000001 395.78100000000006 111.34000000000002 392.54900000000004 110.70600000000002 C 392.15600000000006 110.62900000000002 391.76000000000005 110.55300000000001 391.36400000000003 110.47900000000001 C 388.12600000000003 109.87300000000002 384.85100000000006 109.37100000000001 381.54200000000003 108.97900000000001 C 381.134 108.93 380.72700000000003 108.88400000000001 380.31800000000004 108.83900000000001 C 377.00500000000005 108.47400000000002 373.65900000000005 108.21800000000002 370.28400000000005 108.07600000000001 C 369.86300000000006 108.058 369.44200000000006 108.042 369.02000000000004 108.027 C 367.32900000000006 107.97 365.634 107.93 363.92900000000003 107.93 L 363.92900000000003 107.93 L 363.92800000000005 107.93 C 362.22300000000007 107.93 360.5280000000001 107.97000000000001 358.83700000000005 108.027 C 358.41600000000005 108.041 357.994 108.057 357.57400000000007 108.07600000000001 C 354.20000000000005 108.218 350.8520000000001 108.474 347.53900000000004 108.83900000000001 C 347.13100000000003 108.88400000000001 346.72200000000004 108.93 346.31500000000005 108.97900000000001 C 343.00600000000003 109.37100000000001 339.7300000000001 109.87300000000002 336.49300000000005 110.47900000000001 C 336.09700000000004 110.55300000000001 335.70200000000006 110.62900000000002 335.30800000000005 110.70600000000002 C 332.07500000000005 111.34000000000002 328.88100000000003 112.07700000000001 325.72800000000007 112.91700000000002 C 325.3470000000001 113.01800000000001 324.96600000000007 113.12100000000001 324.58700000000005 113.22600000000001 C 321.44000000000005 114.09100000000001 318.33500000000004 115.058 315.27600000000007 116.12200000000001 C 314.90900000000005 116.25000000000001 314.54300000000006 116.37800000000001 314.1770000000001 116.50900000000001 C 311.12700000000007 117.59700000000001 308.1240000000001 118.78200000000001 305.1700000000001 120.06000000000002 C 304.81700000000006 120.21200000000002 304.4650000000001 120.36600000000001 304.11300000000006 120.52200000000002 C 301.1700000000001 121.82400000000003 298.27700000000004 123.21700000000001 295.43800000000005 124.70200000000003 C 295.10100000000006 124.87800000000003 294.76500000000004 125.05600000000003 294.42800000000005 125.23500000000003 C 291.60100000000006 126.74000000000002 288.83000000000004 128.33500000000004 286.11500000000007 130.01400000000004 C 285.79300000000006 130.21400000000003 285.47100000000006 130.41400000000004 285.15100000000007 130.61600000000004 C 275.74700000000007 136.53700000000003 267.0490000000001 143.47900000000004 259.2270000000001 151.30100000000004 L 259.2260000000001 151.30200000000005 C 255.36500000000012 155.16300000000004 251.7240000000001 159.24300000000005 248.3070000000001 163.50800000000004 C 246.0800000000001 166.28700000000003 243.9540000000001 169.14700000000005 241.9300000000001 172.08400000000003 C 241.4560000000001 172.77200000000002 240.98800000000008 173.46300000000002 240.5250000000001 174.15800000000004 C 229.0780000000001 191.38300000000004 221.1430000000001 211.14100000000005 217.7360000000001 232.41200000000003 C 216.5060000000001 240.09600000000003 215.85800000000012 247.97300000000004 215.85800000000012 256.00300000000004 C 215.85800000000012 277.725 220.53600000000012 298.355 228.9390000000001 316.939 C 252.1690000000001 368.321 303.87400000000014 404.07500000000005 363.9310000000001 404.07500000000005 L 363.9320000000001 404.07500000000005 L 363.9320000000001 404.07500000000005 C 426.5440000000001 404.07500000000005 480.0780000000001 365.21400000000006 501.73400000000004 310.297 C 508.36300000000006 293.485 512.004 275.17 512.004 256.00300000000004 C 512 247.972 511.352 240.094 510.122 232.412 z\" stroke-linecap=\"round\"></path>\n            </g>\n            <g transform=\"matrix(1.79 0 0 1.79 607.33 539.68)\">\n            <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(35,31,32); fill-rule: nonzero; opacity: 0.1;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-294.19, -256)\" d=\"M 246.151 316.938 C 237.74800000000002 298.354 233.072 277.724 233.072 256.002 C 233.072 247.972 233.72 240.09400000000002 234.95 232.411 C 238.356 211.138 246.292 191.382 257.739 174.157 C 258.202 173.461 258.66999999999996 172.77 259.14399999999995 172.083 C 261.16799999999995 169.145 263.29499999999996 166.286 265.52099999999996 163.507 C 268.93899999999996 159.241 272.57899999999995 155.162 276.43999999999994 151.30100000000002 L 276.4409999999999 151.3 C 284.2629999999999 143.479 292.95899999999995 136.536 302.3639999999999 130.615 C 302.68499999999995 130.413 303.0069999999999 130.21300000000002 303.3279999999999 130.013 C 306.0419999999999 128.333 308.8139999999999 126.738 311.6409999999999 125.23400000000001 C 311.9769999999999 125.054 312.3119999999999 124.87700000000001 312.6509999999999 124.70100000000001 C 315.4889999999999 123.21700000000001 318.3829999999999 121.82300000000001 321.3259999999999 120.52100000000002 C 321.6779999999999 120.36600000000001 322.0299999999999 120.21100000000001 322.3819999999999 120.05900000000001 C 325.3369999999999 118.78000000000002 328.3399999999999 117.59500000000001 331.3899999999999 116.50800000000001 C 331.75599999999986 116.37700000000001 332.1219999999999 116.24900000000001 332.48899999999986 116.12100000000001 C 335.5479999999999 115.05700000000002 338.65299999999985 114.09100000000001 341.79899999999986 113.22500000000001 C 342.17899999999986 113.12 342.5579999999999 113.01800000000001 342.9399999999999 112.91600000000001 C 346.0939999999999 112.07600000000001 349.2889999999999 111.33900000000001 352.5209999999999 110.70500000000001 C 352.9139999999999 110.62800000000001 353.3099999999999 110.552 353.7059999999999 110.47800000000001 C 356.9439999999999 109.87200000000001 360.2189999999999 109.37 363.5279999999999 108.97800000000001 C 363.9349999999999 108.929 364.3429999999999 108.88300000000001 364.7519999999999 108.83800000000001 C 367.3249999999999 108.555 369.9229999999999 108.35700000000001 372.5339999999999 108.209 C 371.78199999999987 108.166 371.0359999999999 108.108 370.2809999999999 108.07600000000001 C 369.8599999999999 108.058 369.4389999999999 108.042 369.0169999999999 108.028 C 367.3259999999999 107.971 365.63099999999986 107.93100000000001 363.9259999999999 107.93100000000001 L 363.9259999999999 107.93100000000001 L 363.9249999999999 107.93100000000001 C 362.2199999999999 107.93100000000001 360.5249999999999 107.97100000000002 358.8339999999999 108.028 C 358.4129999999999 108.042 357.9909999999999 108.058 357.5709999999999 108.07600000000001 C 354.1969999999999 108.218 350.84899999999993 108.474 347.5359999999999 108.83900000000001 C 347.1279999999999 108.88400000000001 346.7189999999999 108.93 346.3129999999999 108.97900000000001 C 343.00399999999985 109.37100000000001 339.7279999999999 109.87300000000002 336.4909999999999 110.47900000000001 C 336.09499999999986 110.55300000000001 335.6999999999999 110.62900000000002 335.30599999999987 110.70600000000002 C 332.07299999999987 111.34000000000002 328.87899999999985 112.07700000000001 325.7259999999999 112.91700000000002 C 325.3449999999999 113.01800000000001 324.9639999999999 113.12100000000001 324.58499999999987 113.22600000000001 C 321.4379999999999 114.09100000000001 318.33299999999986 115.058 315.2739999999999 116.12200000000001 C 314.90699999999987 116.25000000000001 314.5409999999999 116.37800000000001 314.1749999999999 116.50900000000001 C 311.1249999999999 117.59700000000001 308.1229999999999 118.78200000000001 305.1679999999999 120.06000000000002 C 304.8149999999999 120.21200000000002 304.4629999999999 120.36600000000001 304.1109999999999 120.52200000000002 C 301.1679999999999 121.82400000000003 298.27499999999986 123.21700000000001 295.43599999999986 124.70200000000003 C 295.0989999999999 124.87800000000003 294.76299999999986 125.05600000000003 294.4259999999999 125.23500000000003 C 291.5989999999999 126.74000000000002 288.82799999999986 128.33500000000004 286.1129999999999 130.01400000000004 C 285.7909999999999 130.21400000000003 285.4689999999999 130.41400000000004 285.1489999999999 130.61600000000004 C 275.7449999999999 136.53700000000003 267.0469999999999 143.47900000000004 259.2249999999999 151.30100000000004 L 259.22399999999993 151.30200000000005 C 255.36299999999994 155.16300000000004 251.72199999999992 159.24300000000005 248.30499999999992 163.50800000000004 C 246.07799999999992 166.28700000000003 243.9519999999999 169.14700000000005 241.9279999999999 172.08400000000003 C 241.45399999999992 172.77200000000002 240.9859999999999 173.46300000000002 240.5229999999999 174.15800000000004 C 229.0759999999999 191.38300000000004 221.1409999999999 211.14100000000005 217.73399999999992 232.41200000000003 C 216.50399999999993 240.09600000000003 215.85599999999994 247.97300000000004 215.85599999999994 256.00300000000004 C 215.85599999999994 277.725 220.53399999999993 298.355 228.93699999999993 316.939 C 252.16699999999992 368.321 303.87199999999996 404.07500000000005 363.9289999999999 404.07500000000005 L 363.9299999999999 404.07500000000005 L 363.9299999999999 404.07500000000005 C 366.8149999999999 404.07500000000005 369.67399999999986 403.96500000000003 372.5179999999999 403.802 C 316.17 400.56 268.262 365.84 246.151 316.938 z\" stroke-linecap=\"round\"></path>\n            </g>\n            <g transform=\"matrix(1.79 0 0 1.79 901.96 695.04)\">\n            <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(144,200,236); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-458.11, -342.3)\" d=\"M 501.904 309.837 C 492.609 301.631 480.409 296.64099999999996 467.03499999999997 296.64099999999996 C 437.921 296.64099999999996 414.318 320.24399999999997 414.318 349.35799999999995 C 414.318 364.6089999999999 420.803 378.3399999999999 431.154 387.96599999999995 C 463.311 371.551 488.67 343.73 501.904 309.837 z\" stroke-linecap=\"round\"></path>\n            </g>\n            <g transform=\"matrix(1.79 0 0 1.79 908.1 462.41)\">\n            <circle style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(144,200,236); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" cx=\"0\" cy=\"0\" r=\"19.951\"></circle>\n            </g>\n            <g transform=\"matrix(1.79 0 0 1.79 737.2 695.16)\">\n            <circle style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(144,200,236); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" cx=\"0\" cy=\"0\" r=\"7.647\"></circle>\n            </g>\n            <g transform=\"matrix(1.79 0 0 1.79 753.84 483.41)\">\n            <circle style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(144,200,236); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" cx=\"0\" cy=\"0\" r=\"25.949\"></circle>\n            </g>\n            <g transform=\"matrix(1.79 0 0 1.79 818.16 368.37)\">\n            <circle style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(144,200,236); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" cx=\"0\" cy=\"0\" r=\"16.741\"></circle>\n            </g>\n            <g transform=\"matrix(7.29 0 0 7.29 482.48 536.08)\" id=\"01fcaf79-dcc1-4fde-89cd-d4745b7a488e\">\n            <circle style=\"stroke: rgb(0,0,0); stroke-width: 0; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(255,151,55); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" cx=\"0\" cy=\"0\" r=\"35\"></circle>\n            </g>\n            <g transform=\"matrix(2.01 0 0 2.01 362.29 540.11)\">\n            <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(35,31,32); fill-rule: nonzero; opacity: 0.1;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-169.17, -256)\" d=\"M 118.774 256.002 C 118.774 188.966 170.87 134.104 236.785 129.67600000000002 C 233.94 129.484 231.072 129.37800000000001 228.179 129.37800000000001 C 158.247 129.37800000000001 101.557 186.07100000000003 101.557 256.002 C 101.557 325.933 158.247 382.625 228.179 382.625 C 231.072 382.625 233.941 382.519 236.785 382.327 C 170.87 377.9 118.774 323.038 118.774 256.002 z\" stroke-linecap=\"round\"></path>\n            </g>\n            <g transform=\"matrix(1.63 0.74 -0.74 1.63 718.99 264.36)\">\n            <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(255,151,55); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-278.5, -68.22)\" d=\"M 271.9 101.122 C 271.191 101.122 270.471 101.029 269.756 100.839 C 265.34499999999997 99.657 262.72799999999995 95.124 263.909 90.714 L 277.111 41.445 C 278.293 37.034 282.831 34.42 287.236 35.599000000000004 C 291.647 36.781000000000006 294.264 41.31400000000001 293.08299999999997 45.724000000000004 L 279.881 94.993 C 278.891 98.686 275.549 101.122 271.9 101.122 z\" stroke-linecap=\"round\"></path>\n            </g>\n            <g transform=\"matrix(1.52 -0.95 0.95 1.52 659.76 842.09)\">\n            <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(255,151,55); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-228.18, -450.41)\" d=\"M 228.179 484.18 C 223.613 484.18 219.912 480.479 219.912 475.913 L 219.912 424.906 C 219.912 420.34000000000003 223.613 416.639 228.179 416.639 C 232.745 416.639 236.446 420.34000000000003 236.446 424.906 L 236.446 475.913 C 236.446 480.479 232.743 484.18 228.179 484.18 z\" stroke-linecap=\"round\"></path>\n            </g>\n            <g transform=\"matrix(1.34 -1.19 1.19 1.34 726.85 789.82)\">\n            <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(255,151,55); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-228.18, -450.41)\" d=\"M 228.179 484.18 C 223.613 484.18 219.912 480.479 219.912 475.913 L 219.912 424.906 C 219.912 420.34000000000003 223.613 416.639 228.179 416.639 C 232.745 416.639 236.446 420.34000000000003 236.446 424.906 L 236.446 475.913 C 236.446 480.479 232.743 484.18 228.179 484.18 z\" stroke-linecap=\"round\"></path>\n            </g>\n            <g transform=\"matrix(1.39 1.13 -1.13 1.39 778.29 323.67)\">\n            <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(255,151,55); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-278.5, -68.22)\" d=\"M 271.9 101.122 C 271.191 101.122 270.471 101.029 269.756 100.839 C 265.34499999999997 99.657 262.72799999999995 95.124 263.909 90.714 L 277.111 41.445 C 278.293 37.034 282.831 34.42 287.236 35.599000000000004 C 291.647 36.781000000000006 294.264 41.31400000000001 293.08299999999997 45.724000000000004 L 279.881 94.993 C 278.891 98.686 275.549 101.122 271.9 101.122 z\" stroke-linecap=\"round\"></path>\n            </g>\n            </svg>",
        "title": "show single frame",
        "desc": "show selected frame only, hide other frames",
        "tag": [
            "effects",
            "cbt-emo"
        ]
    },
    "portal_toggle": {
        "state": false,
        "icon": "<svg viewBox=\"0 0 512 512\" id=\"portal\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path fill=\"#10699c\" d=\"M298.736 21.016c-99.298 0-195.928 104.647-215.83 233.736-7.074 45.887-3.493 88.68 8.512 124.787-4.082-6.407-7.92-13.09-11.467-20.034-16.516-32.335-24.627-65.378-25-96.272-11.74 36.254-8.083 82.47 14.482 126.643 27.7 54.227 81.563 91.94 139.87 97.502 5.658.725 11.447 1.108 17.364 1.108 99.298 0 195.93-104.647 215.83-233.736 9.28-60.196.23-115.072-22.133-156.506 21.625 21.867 36.56 45.786 44.617 69.496.623-30.408-14.064-65.766-44.21-95.806-33.718-33.598-77.227-50.91-114.995-50.723-2.328-.118-4.67-.197-7.04-.197zm-5.6 36.357c40.223 0 73.65 20.342 95.702 53.533 15.915 42.888 12.51 108.315.98 147.858-16.02 54.944-40.598 96.035-79.77 126.107-41.79 32.084-98.447 24.39-115.874-5.798-1.365-2.363-2.487-4.832-3.38-7.385 11.724 14.06 38.188 14.944 61.817 1.3 25.48-14.71 38.003-40.727 27.968-58.108-10.036-17.384-38.826-19.548-64.307-4.837-9.83 5.676-17.72 13.037-23.14 20.934.507-1.295 1.043-2.59 1.626-3.88-18.687 24.49-24.562 52.126-12.848 72.417 38.702 45.923 98.07 25.503 140.746-6.426 37.95-28.392 72.32-73.55 89.356-131.988 1.265-4.34 2.416-8.677 3.467-13.008-.286 2.218-.59 4.442-.934 6.678-16.807 109.02-98.412 197.396-182.272 197.396-35.644 0-65.954-15.975-87.74-42.71-26.492-48.396-15.988-142.083 4.675-185.15 26.745-55.742 66.133-122.77 134.324-116.804 46.03 4.027 63.098 58.637 39.128 116.22-8.61 20.685-21.192 39.314-36.21 54.313 24.91-16.6 46.72-42.13 59.572-73 23.97-57.583 6.94-113.422-39.13-116.805-85.737-6.296-137.638 58.55-177.542 128.485-9.21 19.9-16.182 40.35-20.977 60.707.494-7.435 1.312-14.99 2.493-22.652C127.67 145.75 209.275 57.373 293.135 57.373z\"></path>\n        </svg>",
        "title": "portal gamificator",
        "desc": "portal gamificator: teleport selected frame to center of the stage ",
        "tag": [
            "effects"
        ]
    },
    "portal_pin_to_outer_next": {
        "icon": "<svg viewBox=\"0 0 1080 1080\" id=\"portal-pin\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n\n            <g transform=\"matrix(1.32 0 0 1.32 541.38 541.24)\">\n                <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill-rule: nonzero; opacity: 1;\" transform=\" translate(-480, 440)\" d=\"M 254 -80 L 224 -110 L 224 -283 L 80 -283 L 80 -351 L 142 -462 L 142 -574 L 80 -574 L 80 -634 L 428 -634 L 428 -574 L 366 -574 L 366 -462 L 428 -351 L 428 -283 L 284 -283 L 284 -110 L 254 -80 Z M 491 -160 L 491 -220 L 820 -220 L 820 -740 L 80 -740 Q 80 -765 97.63 -782.5 Q 115.25 -800 140 -800 L 820 -800 Q 844 -800 862 -782 Q 880 -764 880 -740 L 880 -220 Q 880 -196 862 -178 Q 844 -160 820 -160 L 491 -160 Z M 144 -343 L 363 -343 L 306 -445 L 306 -574 L 202 -574 L 202 -445 L 144 -343 Z M 254 -343 Z\" stroke-linecap=\"round\"></path>\n            </g>\n            <g transform=\"matrix(1.21 0 0 1.21 711.41 469.49)\" id=\"portal\">\n                <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(16,105,156); fill-rule: nonzero; opacity: 1;\" transform=\" translate(-256.71, -254.75)\" d=\"M 298.736 21.016 C 199.438 21.016 102.80799999999999 125.66300000000001 82.90599999999998 254.75199999999998 C 75.83199999999998 300.639 79.41299999999998 343.432 91.41799999999998 379.539 C 87.33599999999998 373.132 83.49799999999998 366.449 79.95099999999998 359.505 C 63.43499999999998 327.17 55.323999999999984 294.127 54.95099999999998 263.233 C 43.21099999999998 299.487 46.86799999999998 345.703 69.43299999999998 389.876 C 97.13299999999998 444.10299999999995 150.99599999999998 481.816 209.303 487.378 C 214.96099999999998 488.103 220.75 488.486 226.667 488.486 C 325.96500000000003 488.486 422.597 383.839 442.497 254.75 C 451.777 194.554 442.72700000000003 139.678 420.36400000000003 98.244 C 441.98900000000003 120.111 456.92400000000004 144.03 464.98100000000005 167.74 C 465.60400000000004 137.332 450.91700000000003 101.974 420.7710000000001 71.93400000000001 C 387.05300000000005 38.33600000000001 343.5440000000001 21.024000000000015 305.77600000000007 21.211000000000013 C 303.4480000000001 21.093000000000014 301.10600000000005 21.014000000000014 298.73600000000005 21.014000000000014 z M 293.13599999999997 57.373 C 333.359 57.373 366.78599999999994 77.715 388.83799999999997 110.906 C 404.753 153.794 401.34799999999996 219.221 389.818 258.764 C 373.798 313.708 349.21999999999997 354.799 310.048 384.871 C 268.258 416.955 211.601 409.26099999999997 194.174 379.073 C 192.809 376.71 191.687 374.241 190.794 371.688 C 202.518 385.748 228.98200000000003 386.632 252.61100000000002 372.988 C 278.091 358.278 290.61400000000003 332.261 280.579 314.88 C 270.543 297.496 241.75300000000001 295.332 216.272 310.043 C 206.44199999999998 315.719 198.552 323.08 193.132 330.97700000000003 C 193.639 329.682 194.175 328.38700000000006 194.758 327.09700000000004 C 176.071 351.58700000000005 170.196 379.223 181.91 399.514 C 220.612 445.437 279.98 425.017 322.656 393.088 C 360.606 364.696 394.976 319.538 412.012 261.1 C 413.277 256.76000000000005 414.428 252.42300000000003 415.479 248.092 C 415.193 250.31 414.889 252.53400000000002 414.54499999999996 254.77 C 397.73799999999994 363.79 316.1329999999999 452.166 232.27299999999997 452.166 C 196.62899999999996 452.166 166.31899999999996 436.191 144.53299999999996 409.456 C 118.04099999999995 361.06 128.54499999999996 267.37300000000005 149.20799999999997 224.306 C 175.95299999999997 168.56400000000002 215.34099999999995 101.53600000000002 283.532 107.50200000000001 C 329.562 111.52900000000001 346.63 166.139 322.65999999999997 223.722 C 314.04999999999995 244.407 301.46799999999996 263.036 286.45 278.035 C 311.36 261.435 333.16999999999996 235.90500000000003 346.022 205.03500000000003 C 369.99199999999996 147.45200000000003 352.962 91.61300000000003 306.892 88.23000000000002 C 221.155 81.93400000000001 169.254 146.78000000000003 129.35 216.71500000000003 C 120.13999999999999 236.61500000000004 113.16799999999999 257.06500000000005 108.37299999999999 277.422 C 108.86699999999999 269.987 109.68499999999999 262.432 110.86599999999999 254.77000000000004 C 127.67 145.75 209.275 57.373 293.135 57.373 z\" stroke-linecap=\"round\"></path>\n            </g>\n        </svg>",
        "title": "pin selected frame to parent frame",
        "desc": "pin selected frame to parent frame",
        "tag": [
            "effects"
        ]
    },
    "toggle_effects_bar": {
        "state": false,
        "icon": "<svg viewBox=\"0 -960 960 960\" id=\"gamify-effects\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M189-160q-60 0-102.5-43T42-307q0-9 1-18t3-18l84-336q14-54 57-87.5t98-33.5h390q55 0 98 33.5t57 87.5l84 336q2 9 3.5 18.5T919-306q0 61-43.5 103.5T771-160q-42 0-78-22t-54-60l-28-58q-5-10-15-15t-21-5H385q-11 0-21 5t-15 15l-28 58q-18 38-54 60t-78 22Zm3-80q19 0 34.5-10t23.5-27l28-57q15-31 44-48.5t63-17.5h190q34 0 63 18t45 48l28 57q8 17 23.5 27t34.5 10q28 0 48-18.5t21-46.5q0 1-2-19l-84-335q-7-27-28-44t-49-17H285q-28 0-49.5 17T208-659l-84 335q-2 6-2 18 0 28 20.5 47t49.5 19Zm348-280q17 0 28.5-11.5T580-560q0-17-11.5-28.5T540-600q-17 0-28.5 11.5T500-560q0 17 11.5 28.5T540-520Zm80-80q17 0 28.5-11.5T660-640q0-17-11.5-28.5T620-680q-17 0-28.5 11.5T580-640q0 17 11.5 28.5T620-600Zm0 160q17 0 28.5-11.5T660-480q0-17-11.5-28.5T620-520q-17 0-28.5 11.5T580-480q0 17 11.5 28.5T620-440Zm80-80q17 0 28.5-11.5T740-560q0-17-11.5-28.5T700-600q-17 0-28.5 11.5T660-560q0 17 11.5 28.5T700-520Zm-360 60q13 0 21.5-8.5T370-490v-40h40q13 0 21.5-8.5T440-560q0-13-8.5-21.5T410-590h-40v-40q0-13-8.5-21.5T340-660q-13 0-21.5 8.5T310-630v40h-40q-13 0-21.5 8.5T240-560q0 13 8.5 21.5T270-530h40v40q0 13 8.5 21.5T340-460Zm140-20Z\"></path>\n        </svg>",
        "title": "gamification panel",
        "desc": "toggle gamification panel",
        "tag": [
            "effects"
        ]
    },
    "basic_background_black_white_toggle": {
        "state": "white on white",
        "icon": "<svg viewBox=\"0 0 512 512\" id=\"background\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path transform=\"scale(0.9,0.9) translate(20,20)\" stroke-width=\"1px\" d=\"M448 256c0-106-86-192-192-192V448c106 0 192-86 192-192zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256z\"></path>\n        </svg>",
        "title": "background",
        "desc": "canvas background: black / white",
        "tag": [
            "top-main"
        ]
    },
    "add_frame": {
        "state": " 2 ",
        "icon": "<svg viewBox=\"0 -960 960 960\" id=\"add-frame\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n                <path d=\"M 400 -80 L 120 -80 Q 87 -80 63.5 -103.5 Q 40 -127 40 -160 L 40 -400 L 120 -400 L 120 -160 L 400 -160 L 400 -80 Z M 560 -80 L 560 -160 L 840 -160 L 840 -400 L 920 -400 L 920 -160 Q 920 -127 896.5 -103.5 Q 873 -80 840 -80 L 560 -80 Z M 40 -560 L 40 -800 Q 40 -833 63.5 -856.5 Q 87 -880 120 -880 L 400 -880 L 400 -800 L 120 -800 L 120 -560 L 40 -560 Z M 840 -560 L 840 -800 L 560 -800 L 560 -880 L 840 -880 Q 873 -880 896.5 -856.5 Q 920 -833 920 -800 L 920 -560 L 840 -560 Z\" stroke-linecap=\"round\">\n                </path>\n                <path class=\"icon-scale-center\" fill=\"#0084ff\" d=\"M446.67-446.67H200v-66.66h246.67V-760h66.66v246.67H760v66.66H513.33V-200h-66.66v-246.67Z\"></path>\n            </svg>",
        "title": "add frame",
        "desc": "add frame",
        "tag": [
            "top-main",
            "tf-cbt"
        ]
    },
    "delete_selected_frame_content": {
        "state": " 2 ",
        "icon": "<svg viewBox=\"0 -960 960 960\" id=\"delete-frame\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n                <path d=\"M 400 -80 L 120 -80 Q 87 -80 63.5 -103.5 Q 40 -127 40 -160 L 40 -400 L 120 -400 L 120 -160 L 400 -160 L 400 -80 Z M 560 -80 L 560 -160 L 840 -160 L 840 -400 L 920 -400 L 920 -160 Q 920 -127 896.5 -103.5 Q 873 -80 840 -80 L 560 -80 Z M 40 -560 L 40 -800 Q 40 -833 63.5 -856.5 Q 87 -880 120 -880 L 400 -880 L 400 -800 L 120 -800 L 120 -560 L 40 -560 Z M 840 -560 L 840 -800 L 560 -800 L 560 -880 L 840 -880 Q 873 -880 896.5 -856.5 Q 920 -833 920 -800 L 920 -560 L 840 -560 Z\" stroke-linecap=\"round\">\n                </path>\n                <path class=\"icon-scale-center\" fill=\"#0084ff\" d=\"M200-446.67v-66.66h560v66.66H200Z\"></path>\n            </svg>",
        "title": "delete selected frame",
        "desc": "delete selected frame with content",
        "tag": [
            "top-main",
            "tf-cbt"
        ]
    },
    "editor_draw_mode_toggle": {
        "state": "foreground ⊻",
        "icon": "<svg viewBox=\"0 0 24 24\" id=\"pen\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <style>\n                #pen #pivot.set90 {\n                    transform: rotate(90deg);\n                    transform-origin: 50% 50%;              \n                }    \n            </style>\n\n        <g id=\"pivot\" class=\"\">\n            <path fill=\"none\" stroke=\"black\" transform=\"translate(0,0)\" d=\"M15.4998 5.49994L18.3282 8.32837M3 20.9997L3.04745 20.6675C3.21536 19.4922 3.29932 18.9045 3.49029 18.3558C3.65975 17.8689 3.89124 17.4059 4.17906 16.9783C4.50341 16.4963 4.92319 16.0765 5.76274 15.237L17.4107 3.58896C18.1918 2.80791 19.4581 2.80791 20.2392 3.58896C21.0202 4.37001 21.0202 5.63634 20.2392 6.41739L8.37744 18.2791C7.61579 19.0408 7.23497 19.4216 6.8012 19.7244C6.41618 19.9932 6.00093 20.2159 5.56398 20.3879C5.07171 20.5817 4.54375 20.6882 3.48793 20.9012L3 20.9997Z\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>\n            </g>\n        </svg>",
        "title": "draw",
        "desc": "draw, if drawing mode enabled then switch on which side of canvas to draw: back or front",
        "tag": [
            "top-main",
            "tf-cbt"
        ]
    },
    "editor_hard_erase_mode_toggle": {
        "state": false,
        "icon": "<svg viewBox=\"0 0 600 600\" id=\"eraser\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M497.941 273.941c18.745-18.745 18.745-49.137 0-67.882l-160-160c-18.745-18.745-49.136-18.746-67.883 0l-256 256c-18.745 18.745-18.745 49.137 0 67.882l96 96A48.004 48.004 0 0 0 144 480h356c6.627 0 12-5.373 12-12v-40c0-6.627-5.373-12-12-12H355.883l142.058-142.059zm-302.627-62.627l137.373 137.373L265.373 416H150.628l-80-80 124.686-124.686z\">\n            </path>\n        </svg>",
        "title": "erase",
        "desc": "erase drawings",
        "tag": [
            "top-main",
            "tf-cbt"
        ]
    },
    "editor_move_mode_toggle": {
        "state": false,
        "icon": "<svg viewBox=\"0 0 512 512\" id=\"move\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M278.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-64 64c-9.2 9.2-11.9 22.9-6.9 34.9s16.6 19.8 29.6 19.8h32v96H128V192c0-12.9-7.8-24.6-19.8-29.6s-25.7-2.2-34.9 6.9l-64 64c-12.5 12.5-12.5 32.8 0 45.3l64 64c9.2 9.2 22.9 11.9 34.9 6.9s19.8-16.6 19.8-29.6V288h96v96H192c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l64 64c12.5 12.5 32.8 12.5 45.3 0l64-64c9.2-9.2 11.9-22.9 6.9-34.9s-16.6-19.8-29.6-19.8H288V288h96v32c0 12.9 7.8 24.6 19.8 29.6s25.7 2.2 34.9-6.9l64-64c12.5-12.5 12.5-32.8 0-45.3l-64-64c-9.2-9.2-22.9-11.9-34.9-6.9s-19.8 16.6-19.8 29.6v32H288V128h32c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-64-64z\"></path>\n        </svg>",
        "title": "move",
        "desc": "move drawings, selected frame, all the whole canvas",
        "tag": [
            "top-main",
            "tf-cbt"
        ]
    },
    "clear_all_layers": {
        "icon": "<svg viewBox=\"0 0 512 512\" id=\"trash\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M135.2 17.7C140.6 6.8 151.7 0 163.8 0H284.2c12.1 0 23.2 6.8 28.6 17.7L320 32h96c17.7 0 32 14.3 32 32s-14.3 32-32 32H32C14.3 96 0 81.7 0 64S14.3 32 32 32h96l7.2-14.3zM32 128H416V448c0 35.3-28.7 64-64 64H96c-35.3 0-64-28.7-64-64V128zm96 64c-8.8 0-16 7.2-16 16V432c0 8.8 7.2 16 16 16s16-7.2 16-16V208c0-8.8-7.2-16-16-16zm96 0c-8.8 0-16 7.2-16 16V432c0 8.8 7.2 16 16 16s16-7.2 16-16V208c0-8.8-7.2-16-16-16zm96 0c-8.8 0-16 7.2-16 16V432c0 8.8 7.2 16 16 16s16-7.2 16-16V208c0-8.8-7.2-16-16-16z\"></path>\n        </svg>",
        "title": "clear all",
        "desc": "clear all frames with drawings",
        "tag": [
            "top-main"
        ]
    },
    "toggle_player_panel": {
        "state": true,
        "icon": "<svg viewBox=\"0 0 24 24\" id=\"camera-play\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path stroke-width=\"0.1px\" d=\"M17 10.5V7C17 6.73478 16.8946 6.48043 16.7071 6.29289C16.5196 6.10536 16.2652 6 16 6H4C3.73478 6 3.48043 6.10536 3.29289 6.29289C3.10536 6.48043 3 6.73478 3 7V17C3 17.2652 3.10536 17.5196 3.29289 17.7071C3.48043 17.8946 3.73478 18 4 18H16C16.2652 18 16.5196 17.8946 16.7071 17.7071C16.8946 17.5196 17 17.2652 17 17V13.5L21 17.5V6.5L17 10.5ZM15 16H5V8H15V16Z\">\n            </path>\n            <path fill=\"green\" stroke=\"green\" d=\"M8.00003 9V15L12.5 12L8.00003 9Z\"></path>\n        </svg>",
        "title": "player",
        "desc": "player panel",
        "tag": []
    },
    "toggle_effects_panel": {
        "state": true,
        "icon": "<svg viewBox=\"0 0 24 24\" id=\"fire-effect\" fill=\"none\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M5.926 20.574a7.26 7.26 0 0 0 3.039 1.511c.107.035.179-.105.107-.175-2.395-2.285-1.079-4.758-.107-5.873.693-.796 1.68-2.107 1.608-3.865 0-.176.18-.317.322-.211 1.359.703 2.288 2.25 2.538 3.515.394-.386.537-.984.537-1.511 0-.176.214-.317.393-.176 1.287 1.16 3.503 5.097-.072 8.19-.071.071 0 .212.072.177a8.761 8.761 0 0 0 3.003-1.442c5.827-4.5 2.037-12.48-.43-15.116-.321-.317-.893-.106-.893.351-.036.95-.322 2.004-1.072 2.707-.572-2.39-2.478-5.105-5.195-6.441-.357-.176-.786.105-.75.492.07 3.27-2.063 5.352-3.922 8.059-1.645 2.425-2.717 6.89.822 9.808z\" fill=\"red\"></path>\n        </svg>",
        "title": "effects",
        "desc": "effects panel",
        "tag": []
    },
    "legacy_editor_draw_mode_toggle": {
        "state": "foreground ⊻",
        "icon": "<svg viewBox=\"0 0 24 24\" id=\"pen\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <style>\n                #pen #pivot.set90 {\n                    transform: rotate(90deg);\n                    transform-origin: 50% 50%;              \n                }    \n            </style>\n\n        <g id=\"pivot\" class=\"\">\n            <path fill=\"none\" stroke=\"black\" transform=\"translate(0,0)\" d=\"M15.4998 5.49994L18.3282 8.32837M3 20.9997L3.04745 20.6675C3.21536 19.4922 3.29932 18.9045 3.49029 18.3558C3.65975 17.8689 3.89124 17.4059 4.17906 16.9783C4.50341 16.4963 4.92319 16.0765 5.76274 15.237L17.4107 3.58896C18.1918 2.80791 19.4581 2.80791 20.2392 3.58896C21.0202 4.37001 21.0202 5.63634 20.2392 6.41739L8.37744 18.2791C7.61579 19.0408 7.23497 19.4216 6.8012 19.7244C6.41618 19.9932 6.00093 20.2159 5.56398 20.3879C5.07171 20.5817 4.54375 20.6882 3.48793 20.9012L3 20.9997Z\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>\n            </g>\n        </svg>",
        "title": "draw",
        "desc": "draw, if drawing mode enabled then switch on which side of canvas to draw: back or front",
        "tag": []
    },
    "history_back": {
        "state": "nothing to rollback",
        "icon": "<svg viewBox=\"0 0 800 800\" id=\"step-back\" fill=\"none\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n        <path d=\"M166.667 566.667V500C166.667 334.315 293.519 200 450 200C606.48 200 733.333 334.315 733.333 500\" stroke=\"black\" stroke-width=\"66.6667\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>\n        <path d=\"M166.667 566.667V500C166.667 334.315 293.52 200 450 200C606.481 200 733.334 334.315 733.334 500\" stroke=\"black\" stroke-width=\"66.6667\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>\n        <path d=\"M266.666 500L166.667 600L66.6665 500\" stroke=\"black\" stroke-width=\"66.6667\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>\n        </svg>",
        "title": "step back",
        "desc": "step back added drawings",
        "tag": [
            "top-main"
        ]
    },
    "frames_to_comic_grid": {
        "state": false,
        "icon": "<svg viewBox=\"0 0 52 52\" id=\"new-expo\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M14.5,4h-9C4.7,4,4,4.7,4,5.5v17C4,23.3,4.7,24,5.5,24h9c0.8,0,1.5-0.7,1.5-1.5v-17C16,4.7,15.3,4,14.5,4z\"></path>\n            <path d=\"M30.5,4h-9C20.7,4,20,4.7,20,5.5v17c0,0.8,0.7,1.5,1.5,1.5h9c0.8,0,1.5-0.7,1.5-1.5v-17  C32,4.7,31.3,4,30.5,4z\"></path>\n            <path d=\"M46.5,4h-9C36.7,4,36,4.7,36,5.5v17c0,0.8,0.7,1.5,1.5,1.5h9c0.8,0,1.5-0.7,1.5-1.5v-17  C48,4.7,47.3,4,46.5,4z\"></path>\n            <path d=\"M14.5,28h-9C4.7,28,4,28.7,4,29.5v17C4,47.3,4.7,48,5.5,48h9c0.8,0,1.5-0.7,1.5-1.5v-17  C16,28.7,15.3,28,14.5,28z\"></path>\n            <path d=\"M30.5,28h-9c-0.8,0-1.5,0.7-1.5,1.5v17c0,0.8,0.7,1.5,1.5,1.5h9c0.8,0,1.5-0.7,1.5-1.5v-17  C32,28.7,31.3,28,30.5,28z\"></path>\n            <path d=\"M46.5,28h-9c-0.8,0-1.5,0.7-1.5,1.5v17c0,0.8,0.7,1.5,1.5,1.5h9c0.8,0,1.5-0.7,1.5-1.5v-17  C48,28.7,47.3,28,46.5,28z\"></path>\n        </svg>",
        "title": "align story as grid",
        "desc": "align story as grid, all frames fit to screen and give full overview",
        "tag": [
            "top-main"
        ]
    },
    "expand_selected_or_max_size_frame_to_zone": {
        "state": false,
        "icon": "<svg viewBox=\"0 0 38 38\" id=\"work-zone-vert\" transform=\"scale(0.9,0.9) translate(4,4)\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <g transform=\"rotate(90, 19, 19),scale(1,1)\">\n                <path d=\"M0,0v25.366h35V0H0z M32.879,23.245H2.121V2.121h30.758V23.245z\"></path>\n                <rect x=\"1\" y=\"28.283\" width=\"6.545\" height=\"9.717\"></rect>\n                <rect x=\"26.455\" y=\"28.283\" width=\"6.545\" height=\"9.717\"></rect>\n                <rect x=\"13.727\" y=\"28.283\" width=\"6.546\" height=\"9.717\"></rect>\n            </g>\n        </svg>",
        "title": "align story as presentation",
        "desc": "pin selected frame, align story as presentation",
        "tag": [
            "top-main"
        ]
    },
    "new_strip_exposition": {
        "state": 2,
        "icon": "<svg viewBox=\"0 0 52 52\" id=\"new-expo\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M14.5,4h-9C4.7,4,4,4.7,4,5.5v17C4,23.3,4.7,24,5.5,24h9c0.8,0,1.5-0.7,1.5-1.5v-17C16,4.7,15.3,4,14.5,4z\"></path>\n            <path d=\"M30.5,4h-9C20.7,4,20,4.7,20,5.5v17c0,0.8,0.7,1.5,1.5,1.5h9c0.8,0,1.5-0.7,1.5-1.5v-17  C32,4.7,31.3,4,30.5,4z\"></path>\n            <path d=\"M46.5,4h-9C36.7,4,36,4.7,36,5.5v17c0,0.8,0.7,1.5,1.5,1.5h9c0.8,0,1.5-0.7,1.5-1.5v-17  C48,4.7,47.3,4,46.5,4z\"></path>\n            <path d=\"M14.5,28h-9C4.7,28,4,28.7,4,29.5v17C4,47.3,4.7,48,5.5,48h9c0.8,0,1.5-0.7,1.5-1.5v-17  C16,28.7,15.3,28,14.5,28z\"></path>\n            <path d=\"M30.5,28h-9c-0.8,0-1.5,0.7-1.5,1.5v17c0,0.8,0.7,1.5,1.5,1.5h9c0.8,0,1.5-0.7,1.5-1.5v-17  C32,28.7,31.3,28,30.5,28z\"></path>\n            <path d=\"M46.5,28h-9c-0.8,0-1.5,0.7-1.5,1.5v17c0,0.8,0.7,1.5,1.5,1.5h9c0.8,0,1.5-0.7,1.5-1.5v-17  C48,28.7,47.3,28,46.5,28z\"></path>\n        </svg>",
        "title": "new strip exposition",
        "desc": "new strip exposition",
        "tag": []
    },
    "delete_all_frames": {
        "icon": "<svg viewBox=\"0 -960 960 960\" id=\"delete-frame\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n                <path d=\"M 400 -80 L 120 -80 Q 87 -80 63.5 -103.5 Q 40 -127 40 -160 L 40 -400 L 120 -400 L 120 -160 L 400 -160 L 400 -80 Z M 560 -80 L 560 -160 L 840 -160 L 840 -400 L 920 -400 L 920 -160 Q 920 -127 896.5 -103.5 Q 873 -80 840 -80 L 560 -80 Z M 40 -560 L 40 -800 Q 40 -833 63.5 -856.5 Q 87 -880 120 -880 L 400 -880 L 400 -800 L 120 -800 L 120 -560 L 40 -560 Z M 840 -560 L 840 -800 L 560 -800 L 560 -880 L 840 -880 Q 873 -880 896.5 -856.5 Q 920 -833 920 -800 L 920 -560 L 840 -560 Z\" stroke-linecap=\"round\">\n                </path>\n                <path class=\"icon-scale-center\" fill=\"#0084ff\" d=\"M200-446.67v-66.66h560v66.66H200Z\"></path>\n            </svg>",
        "title": "delete all frames",
        "desc": "delete all frames with their content",
        "tag": []
    },
    "switch_exposition_direction": {
        "state": "x",
        "icon": "<svg viewBox=\"0 0 465 465\" id=\"strip-direction-x\" fill=\"none\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n<path d=\"M292 49.0001L292.125 225.764L172.125 225.898L172 49.1349L292 49.0001Z\" fill=\"#010002\"></path>\n<path d=\"M464 48.9473L464.125 225.526L344.125 225.66L344 49.0821L464 48.9473Z\" fill=\"#010002\"></path>\n<path d=\"M20.4057 361.271L440.543 365.608M440.543 365.608L335.915 302.253M440.543 365.608L335.103 426.794\" stroke=\"#0084FF\" stroke-width=\"30\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>\n<path d=\"M120 49L120.125 225.584L0.125193 225.719L-1.68994e-05 49.1348L120 49Z\" fill=\"#010002\"></path>\n\n</svg>",
        "title": "strip direction",
        "desc": "switch story strip orientation (x or y axis)",
        "tag": [
            "top-main"
        ]
    },
    "frames_to_strip_exposition": {
        "state": true,
        "icon": "<svg viewBox=\"0 0 465 464\" id=\"strip-x\" fill=\"none\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n<path d=\"M173 145.053L172.875 321.816L292.874 321.951L293 145.187L173 145.053Z\" fill=\"#010002\"></path>\n<path d=\"M0.999718 145L0.874512 321.578L120.874 321.713L121 145.135L0.999718 145Z\" fill=\"#010002\"></path>\n<path d=\"M345 145.104L344.875 321.688L464.875 321.823L465 145.239L345 145.104Z\" fill=\"#010002\"></path>\n\n</svg>",
        "title": "align story as strip",
        "desc": "align story as strip",
        "tag": [
            "top-main",
            "cbt-emo"
        ]
    },
    "toggle_story_animation": {
        "state": true,
        "icon": "<svg viewBox=\"0 0 512 512\" id=\"circle\" fill=\"#0f97dba3\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512z\"></path>\n        </svg>",
        "title": "toggle story animation",
        "desc": "toggle story animation",
        "tag": []
    },
    "focus_on_frame_collection": {
        "state": false,
        "icon": "<svg viewBox=\"0 0 512 512\" id=\"circle\" fill=\"#0f97dba3\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512z\"></path>\n        </svg>",
        "title": "focus on frame",
        "desc": "focus on frame (second tap will fit frame to the screen)",
        "tag": [
            "frames-navigation"
        ]
    },
    "clone_selected_frame": {
        "icon": "<svg viewBox=\"0 -960 960 960\" id=\"clone-selected-frame\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n                <path d=\"M186.67-120q-27 0-46.84-19.83Q120-159.67 120-186.67v-260h66.67v260h260V-120h-260Zm326.66 0v-66.67h260v-260H840v260q0 27-19.83 46.84Q800.33-120 773.33-120h-260ZM238-272l118.67-154.67 92 124.67 128-167.33 148 197.33H238ZM120-513.33v-260q0-27 19.83-46.84Q159.67-840 186.67-840h260v66.67h-260v260H120Zm653.33 0v-260h-260V-840h260q27 0 46.84 19.83Q840-800.33 840-773.33v260h-66.67Zm-150.66-53.34q-24.27 0-40.14-15.86-15.86-15.87-15.86-40.14 0-24.26 15.86-40.13 15.87-15.87 40.14-15.87 24.26 0 40.13 15.87 15.87 15.87 15.87 40.13 0 24.27-15.87 40.14-15.87 15.86-40.13 15.86Z\"></path>\n                <path fill=\"#0084ff\" transform=\"translate(150, 150) \" d=\"M186.67-120q-27 0-46.84-19.83Q120-159.67 120-186.67v-260h66.67v260h260V-120h-260Zm326.66 0v-66.67h260v-260H840v260q0 27-19.83 46.84Q800.33-120 773.33-120h-260ZM238-272l118.67-154.67 92 124.67 128-167.33 148 197.33H238ZM120-513.33v-260q0-27 19.83-46.84Q159.67-840 186.67-840h260v66.67h-260v260H120Zm653.33 0v-260h-260V-840h260q27 0 46.84 19.83Q840-800.33 840-773.33v260h-66.67Zm-150.66-53.34q-24.27 0-40.14-15.86-15.86-15.87-15.86-40.14 0-24.26 15.86-40.13 15.87-15.87 40.14-15.87 24.26 0 40.13 15.87 15.87 15.87 15.87 40.13 0 24.27-15.87 40.14-15.87 15.86-40.13 15.86Z\"></path>\n            </svg>",
        "title": "clone selected frame",
        "desc": "clone selected frame content",
        "tag": [
            "top-ext",
            "cbt-emo"
        ]
    },
    "flip_frame": {
        "state": "on canvas",
        "icon": "<svg viewBox=\"0 -960 960 960\" id=\"flip\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M360-120H200q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h160v80H200v560h160v80Zm80 80v-880h80v880h-80Zm160-80v-80h80v80h-80Zm0-640v-80h80v80h-80Zm160 640v-80h80q0 33-23.5 56.5T760-120Zm0-160v-80h80v80h-80Zm0-160v-80h80v80h-80Zm0-160v-80h80v80h-80Zm0-160v-80q33 0 56.5 23.5T840-760h-80Z\"></path>\n        </svg>",
        "title": "flip horizontally",
        "desc": "flip horizontally drawings (selected frame or globaly all free drawings)",
        "tag": [
            "top-ext"
        ]
    },
    "united_frames_toggle": {
        "state": false,
        "icon": "<svg viewBox=\"0 0 465 465\" id=\"clip-strip\" fill=\"none\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n<path d=\"M233 172.068L73 172L72.7742 292L232.774 292.068L233 172.068Z\" fill=\"#010002\"></path>\n<path d=\"M233 0.0677391L73 0L72.7742 120L232.774 120.068L233 0.0677391Z\" fill=\"#010002\"></path>\n<path d=\"M233 344.068L73 344L72.7742 464L232.774 464.068L233 344.068Z\" fill=\"#010002\"></path>\n<path d=\"M394.342 157.048L396.902 334.907C397.203 356.495 379.904 374.41 358.318 374.862C336.725 375.304 318.911 358.101 318.599 336.506L316.698 93.3715C316.179 57.3223 344.957 27.5218 381.002 26.7821C417.039 26.0339 446.676 54.6537 447.186 90.6945L449.078 331.215C449.804 381.681 409.475 423.443 359.051 424.441C308.564 425.485 267.094 385.439 266.367 334.974L263.836 159.744\" stroke=\"#0084FF\" stroke-width=\"25\" stroke-linecap=\"square\"></path>\n</svg>",
        "title": "group frames as one monolith block",
        "desc": "group story frames as one monolith comic strip block",
        "tag": [
            "top-ext"
        ]
    },
    "change_frames_orientation": {
        "state": "landscape",
        "icon": "<svg viewBox=\"0 0 16 16\" id=\"orientation-switch\" stroke-width=\"2px\" stroke=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n            <g transform=\"scale(0.8,0.8)\">\n                <path d=\"M11 2.1c2 0 3 1.3 3 2.9h-1l1.5 2 1.5-2h-1c0-2.2-2-3.9-4-3.9v-1.1l-2 1.5 2 1.5v-0.9z\"></path>\n                <path d=\"M9 9h6v6h-7v-15h-8v16h16v-8h-7v1zM7 8h-1v1h1v6h-6v-14h6v7z\"></path>\n                <path d=\"M2 8h1v1h-1v-1z\"></path>\n                <path d=\"M4 8h1v1h-1v-1z\"></path>\n            </g>\n        </svg>",
        "title": "change frames orientation",
        "desc": "change frames orientation (for all or for selected only)",
        "tag": [
            "top-ext"
        ]
    },
    "frames_new_order_strip_exposition": {
        "state": 2,
        "icon": "<svg viewBox=\"0 0 1080 1080\" id=\"preserve-new-order\" xml:space=\"preserve\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n        <path d=\"M166.458 628.419V436L63 452.281V490.937H112.471V628.419H63V671.08H215.929V628.419H166.458Z\" fill=\"#FF3006\"></path>\n        <path d=\"M133.012 1032.15L132.553 1030.29L162.413 996.141C181.815 973.889 195.12 956.889 202.35 945.6C209.569 934.313 213.182 921.209 213.182 906.518C213.182 884.692 206.385 867.44 192.801 854.867C179.212 842.31 160.292 836 136.045 836C113.212 836 94.8721 843.466 81.03 858.423C67.1879 873.379 60.5182 891.385 61.027 912.894L61.3336 913.624H111.342V913.629C111.342 904.147 113.541 894.443 117.936 887.577C122.332 880.707 128.368 877.389 136.047 877.389C144.633 877.389 151.076 880.104 155.372 885.424C159.663 890.752 161.812 897.916 161.812 906.862C161.812 913.144 159.689 920.559 155.447 929.072C151.205 937.591 143.761 947.286 134.764 958.147L63.0112 1036.74V1070.07H215.955V1032.15H133.012Z\" fill=\"#FF3006\"></path>\n        <path d=\"M212.303 171.247C205.632 161.922 196.387 155.005 184.566 150.427C194.971 145.42 203.284 138.475 209.496 129.587C215.712 120.697 218.816 110.974 218.816 100.441C218.816 79.2502 211.641 62.8789 197.297 51.3274C182.952 39.7693 163.807 34 139.858 34C119.246 34 101.718 39.75 87.269 51.252C72.82 62.7541 65.8969 78.5912 66.5058 97.1181L66.8124 98.9055H116.523C116.523 89.4235 119.042 86.471 124.097 82.4224C129.149 78.3737 135.011 75.9424 141.677 75.9424C150.165 75.9424 156.629 78.2358 161.079 83.2428C165.524 88.2498 167.745 94.3163 167.745 101.666C167.745 110.929 165.27 118.61 160.323 123.828C155.37 129.049 148.3 132.092 139.104 132.092H115.096V170.018H139.104C149.311 170.018 157.215 173.194 162.824 178.356C168.433 183.522 171.237 192.048 171.237 203.331C171.237 211.428 168.556 218.283 163.208 223.606C157.851 228.93 150.676 231.66 141.683 231.66C133.802 231.66 127.114 228.081 121.602 223.027C116.091 217.973 113.343 212.683 113.343 203.201H63.3243L63.0239 205.249C62.5191 226.972 70.0185 244.104 85.528 255.55C101.038 266.994 119.148 272.991 139.858 272.991C163.907 272.991 183.659 267.037 199.119 254.843C214.58 242.654 222.304 225.973 222.304 204.677C222.304 191.684 218.975 180.568 212.303 171.247Z\" fill=\"#FF3006\"></path>\n        <path d=\"M980.633 229.228V33L875 49.6031V89.0245H925.511V229.228H875V272.735H1031.14V229.228H980.633Z\" fill=\"#0084FF\"></path>\n        <path d=\"M948.526 631.032L948.057 629.137L978.545 594.312C998.355 571.619 1011.94 554.282 1019.32 542.77C1026.69 531.26 1030.38 517.896 1030.38 502.914C1030.38 480.656 1023.44 463.062 1009.57 450.241C995.697 437.435 976.379 431 951.622 431C928.309 431 909.584 438.614 895.451 453.867C881.318 469.119 874.508 487.481 875.028 509.417L875.341 510.161H926.4V510.166C926.4 500.496 928.645 490.6 933.133 483.598C937.621 476.593 943.784 473.208 951.624 473.208C960.391 473.208 966.97 475.978 971.355 481.402C975.737 486.836 977.931 494.142 977.931 503.265C977.931 509.671 975.764 517.233 971.432 525.914C967.101 534.602 959.5 544.49 950.314 555.565L877.053 635.717V669.709H1033.21V631.032H948.526Z\" fill=\"#0084FF\"></path>\n        <path d=\"M1027.44 965.965C1020.63 956.455 1011.19 949.401 999.122 944.732C1009.75 939.626 1018.23 932.543 1024.58 923.48C1030.92 914.414 1034.09 904.498 1034.09 893.756C1034.09 872.146 1026.77 855.451 1012.12 843.67C997.473 831.884 977.926 826 953.474 826C932.429 826 914.532 831.864 899.779 843.594C885.026 855.323 877.958 871.474 878.58 890.368L878.892 892.191H929.648C929.648 882.521 932.22 879.51 937.382 875.381C942.539 871.252 948.525 868.773 955.331 868.773C963.998 868.773 970.597 871.112 975.141 876.218C979.679 881.324 981.947 887.51 981.947 895.006C981.947 904.452 979.42 912.286 974.369 917.607C969.312 922.93 962.093 926.034 952.704 926.034H928.191V964.711H952.704C963.125 964.711 971.196 967.95 976.923 973.214C982.65 978.483 985.512 987.177 985.512 998.683C985.512 1006.94 982.775 1013.93 977.315 1019.36C971.844 1024.79 964.519 1027.57 955.337 1027.57C947.29 1027.57 940.461 1023.92 934.834 1018.77C929.207 1013.61 926.401 1008.22 926.401 998.551H875.331L875.024 1000.64C874.509 1022.79 882.166 1040.26 898.002 1051.94C913.837 1063.61 932.329 1069.72 953.474 1069.72C978.028 1069.72 998.195 1063.65 1013.98 1051.22C1029.77 1038.79 1037.65 1021.77 1037.65 1000.06C1037.65 986.806 1034.25 975.47 1027.44 965.965Z\" fill=\"#0084FF\"></path>\n        <path d=\"M361 671.104L719.089 671.357L719.362 428.254L361.273 428L361 671.104Z\" fill=\"#010002\"></path>\n        <path d=\"M361 1070.1L718.714 1070.36L718.987 827.254L361.273 827L361 1070.1Z\" fill=\"#010002\"></path>\n        <path d=\"M361 273.103L718.725 273.357L718.998 30.2536L361.273 30L361 273.103Z\" fill=\"#010002\"></path>\n        </svg>",
        "title": "apply frames new order",
        "desc": "apply frames new order (frames preserve changed order)",
        "tag": [
            "top-ext"
        ]
    },
    "basic_load_json_file": {
        "icon": "<svg viewBox=\"0 0 512 512\" id=\"load-from-file\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <g transform=\"scale(22,22) translate(-0.5,0)\">\n                <path d=\"M18.437,20.937H5.563a2.372,2.372,0,0,1-2.5-2.211v-11a2.372,2.372,0,0,1,2.5-2.212h.462a.5.5,0,0,1,0,1H5.563a1.381,1.381,0,0,0-1.5,1.212v11a1.38,1.38,0,0,0,1.5,1.211H18.437a1.38,1.38,0,0,0,1.5-1.211v-11a1.381,1.381,0,0,0-1.5-1.212h-.462a.5.5,0,0,1,0-1h.462a2.372,2.372,0,0,1,2.5,2.212v11A2.372,2.372,0,0,1,18.437,20.937Z\">\n                </path>\n                <path d=\"M8.645,6.213l3-3a.5.5,0,0,1,.35-.15.508.508,0,0,1,.36.15l3,3a.5.5,0,0,1-.71.71l-2.14-2.14v8.47a.508.508,0,0,1-.5.5.5.5,0,0,1-.5-.5V4.763l-2.15,2.16a.5.5,0,0,1-.71-.71Z\">\n                </path>\n            </g>\n        </svg>",
        "title": "load model from json file",
        "desc": "load model from json file",
        "tag": [
            "top-ext"
        ]
    },
    "basic_save_json_file": {
        "icon": "<svg viewBox=\"0 0 512 512\" id=\"save-to-file\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <g transform=\"scale(22,22) translate(-0.5,0)\">\n                <path d=\"M18.437,20.948H5.563a2.372,2.372,0,0,1-2.5-2.21v-11a2.372,2.372,0,0,1,2.5-2.211h.462a.5.5,0,0,1,0,1H5.563a1.38,1.38,0,0,0-1.5,1.211v11a1.38,1.38,0,0,0,1.5,1.21H18.437a1.38,1.38,0,0,0,1.5-1.21v-11a1.38,1.38,0,0,0-1.5-1.211h-.462a.5.5,0,0,1,0-1h.462a2.372,2.372,0,0,1,2.5,2.211v11A2.372,2.372,0,0,1,18.437,20.948Z\">\n                </path>\n                <path d=\"M15.355,10.592l-3,3a.5.5,0,0,1-.35.15.508.508,0,0,1-.36-.15l-3-3a.5.5,0,0,1,.71-.71l2.14,2.139V3.552a.508.508,0,0,1,.5-.5.5.5,0,0,1,.5.5v8.49l2.15-2.16a.5.5,0,0,1,.71.71Z\">\n                </path>\n            </g>\n        </svg>",
        "title": "save model to json file",
        "desc": "save model to json file",
        "tag": [
            "top-ext"
        ]
    },
    "reverse_strip_exposition": {
        "state": false,
        "icon": "<svg viewBox=\"0 0 24 24\" id=\"player-reversed\" fill=\"none\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path stroke=\"#000000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M11 18h3.75a5.25 5.25 0 100-10.5H5M7.5 4L4 7.5 7.5 11\"></path>\n        </svg>",
        "title": "reverse story play",
        "desc": "change story playing direction",
        "tag": [
            "player",
            "tf-cbt"
        ]
    },
    "toggle_play_strip_exposition": {
        "state": false,
        "icon": "<svg viewBox=\"0 0 24 24\" id=\"player-playing-pause\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path fill=\"#10a810\" transform=\"translate(-3,-1)\" d=\"M8.286 3.407A1.5 1.5 0 0 0 6 4.684v14.632a1.5 1.5 0 0 0 2.286 1.277l11.888-7.316a1.5 1.5 0 0 0 0-2.555L8.286 3.407z\"></path>\n            <path fill=\"#0787d1\" transform=\"scale(0.4,0.4) translate(33,33)\" d=\"M8,7h6v18H8V7z M18,7v18h6V7H18z\"></path>\n        </svg>",
        "title": "play/pause story strip",
        "desc": "play/pause story strip",
        "tag": [
            "player",
            "tf-cbt"
        ]
    },
    "set_speed_of_play_strip_exposition": {
        "state": 1,
        "icon": "<svg viewBox=\"0 0 24 24\" id=\"player-play\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path fill=\"green\" d=\"M8.286 3.407A1.5 1.5 0 0 0 6 4.684v14.632a1.5 1.5 0 0 0 2.286 1.277l11.888-7.316a1.5 1.5 0 0 0 0-2.555L8.286 3.407z\"></path>\n        </svg>",
        "title": "player speed",
        "desc": "player speed",
        "tag": [
            "player",
            "tf-cbt"
        ]
    },
    "next_action_strip_exposition": {
        "icon": "<svg viewBox=\"0 0 24 24\" id=\"player-forward\" style=\"stroke: none;\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M3 5.625C3 4.6 4.167 4.01 4.992 4.619L12 9.787V5.625c0-1.025 1.167-1.615 1.992-1.006l8.371 6.174a1.5 1.5 0 0 1 0 2.414l-8.371 6.174c-.825.609-1.992.02-1.992-1.006v-4.163l-7.008 5.169C4.167 19.99 3 19.401 3 18.375V5.625z\" fill=\"#000000\"></path>\n        </svg>",
        "title": "fast forward",
        "desc": "fast forward story playing",
        "tag": [
            "player",
            "tf-cbt"
        ]
    },
    "stop_strip_exposition": {
        "icon": "<svg viewBox=\"0 0 24 24\" id=\"player-stop\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path fill=\"red\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M4 18a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12z\"></path>\n        </svg>",
        "title": "stop story strip",
        "desc": "stop story playing",
        "tag": [
            "player",
            "tf-cbt"
        ]
    },
    "show_more_topext_tools_toggle": {
        "state": "less",
        "icon": "<svg viewBox=\"0 -960 960 960\" id=\"more-horizontal\" fill=\"#5f6368\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M240-400q-33 0-56.5-23.5T160-480q0-33 23.5-56.5T240-560q33 0 56.5 23.5T320-480q0 33-23.5 56.5T240-400Zm240 0q-33 0-56.5-23.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 33-23.5 56.5T480-400Zm240 0q-33 0-56.5-23.5T640-480q0-33 23.5-56.5T720-560q33 0 56.5 23.5T800-480q0 33-23.5 56.5T720-400Z\"></path>\n        </svg>",
        "title": "show more",
        "desc": "show more extended tools",
        "tag": [
            "top-ext"
        ]
    },
    "show_more_effects_tools_toggle": {
        "state": "less",
        "icon": "<svg viewBox=\"0 -960 960 960\" id=\"more-horizontal\" fill=\"#5f6368\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M240-400q-33 0-56.5-23.5T160-480q0-33 23.5-56.5T240-560q33 0 56.5 23.5T320-480q0 33-23.5 56.5T240-400Zm240 0q-33 0-56.5-23.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 33-23.5 56.5T480-400Zm240 0q-33 0-56.5-23.5T640-480q0-33 23.5-56.5T720-560q33 0 56.5 23.5T800-480q0 33-23.5 56.5T720-400Z\"></path>\n        </svg>",
        "title": "show more",
        "desc": "show more gamification tools",
        "tag": [
            "effects"
        ]
    },
    "show_more_cbt_emo_tools_toggle": {
        "state": "less",
        "icon": "<svg viewBox=\"0 -960 960 960\" id=\"more-horizontal\" fill=\"#5f6368\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M240-400q-33 0-56.5-23.5T160-480q0-33 23.5-56.5T240-560q33 0 56.5 23.5T320-480q0 33-23.5 56.5T240-400Zm240 0q-33 0-56.5-23.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 33-23.5 56.5T480-400Zm240 0q-33 0-56.5-23.5T640-480q0-33 23.5-56.5T720-560q33 0 56.5 23.5T800-480q0 33-23.5 56.5T720-400Z\"></path>\n        </svg>",
        "title": "show more",
        "desc": "show more gamification tools",
        "tag": [
            "cbt-emo"
        ]
    },
    "show_more_player_tools_toggle": {
        "state": "less",
        "icon": "<svg viewBox=\"0 -960 960 960\" id=\"more-vertical\" fill=\"#5f6368\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M480-160q-33 0-56.5-23.5T400-240q0-33 23.5-56.5T480-320q33 0 56.5 23.5T560-240q0 33-23.5 56.5T480-160Zm0-240q-33 0-56.5-23.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 33-23.5 56.5T480-400Zm0-240q-33 0-56.5-23.5T400-720q0-33 23.5-56.5T480-800q33 0 56.5 23.5T560-720q0 33-23.5 56.5T480-640Z\"></path>\n        </svg>",
        "title": "show more",
        "desc": "show more story player buttons",
        "tag": [
            "player"
        ]
    },
    "show_more_tfcbt_tools_toggle": {
        "state": "less",
        "icon": "<svg viewBox=\"0 -960 960 960\" id=\"more-vertical\" fill=\"#5f6368\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M480-160q-33 0-56.5-23.5T400-240q0-33 23.5-56.5T480-320q33 0 56.5 23.5T560-240q0 33-23.5 56.5T480-160Zm0-240q-33 0-56.5-23.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 33-23.5 56.5T480-400Zm0-240q-33 0-56.5-23.5T400-720q0-33 23.5-56.5T480-800q33 0 56.5 23.5T560-720q0 33-23.5 56.5T480-640Z\"></path>\n        </svg>",
        "title": "show more",
        "desc": "show more story player buttons",
        "tag": [
            "tf-cbt"
        ]
    },
    "show_more_topmain_tools_toggle": {
        "state": "less",
        "icon": "<svg viewBox=\"0 -960 960 960\" id=\"more-vertical\" fill=\"#5f6368\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M480-160q-33 0-56.5-23.5T400-240q0-33 23.5-56.5T480-320q33 0 56.5 23.5T560-240q0 33-23.5 56.5T480-160Zm0-240q-33 0-56.5-23.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 33-23.5 56.5T480-400Zm0-240q-33 0-56.5-23.5T400-720q0-33 23.5-56.5T480-800q33 0 56.5 23.5T560-720q0 33-23.5 56.5T480-640Z\"></path>\n        </svg>",
        "title": "show more",
        "desc": "show more story drawing tools",
        "tag": [
            "top-main"
        ]
    },
    "random_color_toggle": {
        "state": false,
        "icon": "<svg viewBox=\"0 0 512 512\" id=\"multi-color\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path style=\"fill:#AC92EB;\" d=\"M10.654,383.913C4.765,383.913,0,388.693,0,394.582v106.647c0,5.89,4.765,10.654,10.654,10.654  h490.543c5.904,0,10.686-4.765,10.686-10.654V394.582c0-5.889-4.781-10.669-10.686-10.669H10.654z\"></path>\n            <path style=\"fill:#5D9CEC;\" d=\"M498.198,326.16l-40.834-98.524c-2.249-5.437-8.498-8.03-13.934-5.765L0.001,405.547v55.487  l21.058,50.848h56.612L492.42,340.093C497.855,337.845,500.448,331.612,498.198,326.16z\"></path>\n            <path style=\"fill:#4FC2E9;\" d=\"M0.001,473.547l38.335,38.335h51.488l328.675-328.659c4.154-4.171,4.154-10.919,0-15.09  l-75.421-75.405c-4.155-4.171-10.903-4.171-15.074,0L0.001,420.747V473.547z\"></path>\n            <path style=\"fill:#48CFAD;\" d=\"M0.001,490.654l51.238,21.229h55.487L290.403,68.438c2.265-5.436-0.312-11.685-5.765-13.934  l-98.524-40.803c-5.436-2.265-11.685,0.328-13.934,5.765L0.001,435.181V490.654z\"></path>\n            <path style=\"fill:#A0D468;\" d=\"M0.001,501.228c0,5.89,4.765,10.654,10.654,10.654h106.632c5.905,0,10.685-4.765,10.685-10.654V10.67  c0-5.89-4.78-10.67-10.685-10.67H10.654C4.765,0.001,0,4.781,0,10.67v490.558H0.001z\"></path>\n        </svg>",
        "title": "random color brush",
        "desc": "toggle random color brush",
        "tag": [
            "palette-bar"
        ]
    },
    "color_mixer_panel_toggle": {
        "state": false,
        "icon": "<svg viewBox=\"0 0 24 24\" id=\"palette\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n            <defs>\n                <style>\n                    .cls-2 {\n                        fill: none;\n                        stroke: black;\n                        stroke-miterlimit: 10;\n                        stroke-width: 1.92px;\n                    }\n                </style>\n            </defs>\n            <g data-name=\"roll brush\">\n                <circle class=\"cls-2\" cx=\"5.73\" cy=\"13.45\" r=\"0.48\"></circle>\n                <circle class=\"cls-2\" cx=\"7.65\" cy=\"18.24\" r=\"0.48\"></circle>\n                <circle class=\"cls-2\" cx=\"6.69\" cy=\"8.65\" r=\"0.48\"></circle>\n                <circle class=\"cls-2\" cx=\"10.52\" cy=\"5.78\" r=\"0.48\"></circle>\n                <circle class=\"cls-2\" cx=\"15.32\" cy=\"6.74\" r=\"0.48\"></circle>\n                <circle class=\"cls-2\" cx=\"18.2\" cy=\"10.57\" r=\"0.48\"></circle>\n                <path class=\"cls-2\" d=\"M22.51,11.86a4.87,4.87,0,0,1-4.86,4.95H16.18a4.28,4.28,0,0,0-3.57,1.91l-1.15,1.72a4.74,4.74,0,0,1-4,2.12h0a4.61,4.61,0,0,1-3.87-2A13.07,13.07,0,0,1,1.41,13.3V12a10.55,10.55,0,0,1,21.1-.15Z\">\n                </path>\n            </g>\n        </svg>",
        "title": "color mixer",
        "desc": "toggle color mixer panel",
        "tag": []
    },
    "palette_saturation_to_frame_toggle": {
        "state": false,
        "icon": "<svg viewBox=\"0 0 1080 1080\" id=\"frame-saturation\" stroke=\"none\" stroke-width=\"2px\" xmlns=\"http://www.w3.org/2000/svg\">\n\n            <g transform=\"matrix(1.13 0 0 1.13 540 540)\" id=\"_frame\">\n                <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;\" transform=\" translate(-480, 480)\" d=\"M 400 -80 L 120 -80 Q 87 -80 63.5 -103.5 Q 40 -127 40 -160 L 40 -400 L 120 -400 L 120 -160 L 400 -160 L 400 -80 Z M 560 -80 L 560 -160 L 840 -160 L 840 -400 L 920 -400 L 920 -160 Q 920 -127 896.5 -103.5 Q 873 -80 840 -80 L 560 -80 Z M 40 -560 L 40 -800 Q 40 -833 63.5 -856.5 Q 87 -880 120 -880 L 400 -880 L 400 -800 L 120 -800 L 120 -560 L 40 -560 Z M 840 -560 L 840 -800 L 560 -800 L 560 -880 L 840 -880 Q 873 -880 896.5 -856.5 Q 920 -833 920 -800 L 920 -560 L 840 -560 Z\" stroke-linecap=\"round\"></path>\n            </g>\n            <g transform=\"matrix(30.16 0 0 30.16 540 540)\" id=\"_saturation\">\n                <g style=\"\">\n                    <g transform=\"matrix(1 0 0 1 0 0)\">\n                        <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-12, -12)\" d=\"M 6.5 4 L 12 10 L 17.5 4 z M 8.773 5 L 15.227 5 L 12 8.52 z M 23 20 L 23 12 L 1 12 L 1 20 z M 2 19 L 2 13 L 22 13 L 22 19 z\" stroke-linecap=\"round\"></path>\n                    </g>\n                    <g transform=\"matrix(1 0 0 1 0 4)\">\n                        <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 0.5;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-12, -16)\" d=\"M 8 13 L 16 13 L 16 19 L 8 19 z\" stroke-linecap=\"round\"></path>\n                    </g>\n                    <g transform=\"matrix(1 0 0 1 -7 4)\">\n                        <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 0.25;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-5, -16)\" d=\"M 8 19 L 2 19 L 2 13 L 8 13 z\" stroke-linecap=\"round\"></path>\n                    </g>\n                    <g transform=\"matrix(1 0 0 1 7 4)\">\n                        <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 0.75;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-19, -16)\" d=\"M 22 19 L 16 19 L 16 13 L 22 13 z\" stroke-linecap=\"round\"></path>\n                    </g>\n                    <g transform=\"matrix(1 0 0 1 0 0)\">\n                        <path style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-dashoffset: 0; stroke-linejoin: miter; stroke-miterlimit: 4; fill: none; fill-rule: nonzero; opacity: 1;\" vector-effect=\"non-scaling-stroke\" transform=\" translate(-12, -12)\" d=\"M 0 0 L 24 0 L 24 24 L 0 24 z\" stroke-linecap=\"round\"></path>\n                    </g>\n                </g>\n            </g>\n\n        </svg>",
        "title": "frame saturation",
        "desc": "if enabled then palette saturation changes applying to frame colors",
        "tag": [
            "palette-bar"
        ]
    }
}