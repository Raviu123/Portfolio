import * as THREE from "three";

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export type BuildingStyle = "brick" | "glass" | "artdeco" | "soho";

export function createMatteRoadTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Matte dry NYC asphalt
    ctx.fillStyle = "#22242a";
    ctx.fillRect(0, 0, 512, 1024);

    // Subtle aggregate grain (kept compact for fast mobile startup)
    for (let i = 0; i < 1200; i++) {
      const x = seededRandom(i * 3) * 512;
      const y = seededRandom(i * 3 + 1) * 1024;
      const shade = 26 + Math.floor(seededRandom(i * 3 + 2) * 24);
      ctx.fillStyle = `rgb(${shade}, ${shade + 1}, ${shade + 4})`;
      ctx.fillRect(x, y, 2, 2);
    }

    // Subtle darker tire-wear tracks in both lanes
    ctx.fillStyle = "rgba(12, 13, 16, 0.25)";
    ctx.fillRect(92, 0, 44, 1024);
    ctx.fillRect(168, 0, 44, 1024);
    ctx.fillRect(300, 0, 44, 1024);
    ctx.fillRect(376, 0, 44, 1024);

    // NYC double yellow center divider
    ctx.fillStyle = "#eab308";
    ctx.fillRect(247, 0, 6, 1024);
    ctx.fillRect(259, 0, 6, 1024);

    // Crisp white lane/curb edge lines
    ctx.fillStyle = "rgba(241, 245, 249, 0.72)";
    ctx.fillRect(18, 0, 6, 1024);
    ctx.fillRect(488, 0, 6, 1024);

    // Periodic NYC crosswalk stripes
    ctx.fillStyle = "rgba(241, 245, 249, 0.65)";
    for (let x = 36; x < 476; x += 40) {
      ctx.fillRect(x, 48, 22, 76);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function createSidewalkTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#525661";
    ctx.fillRect(0, 0, 256, 512);

    // Concrete grain
    for (let i = 0; i < 600; i++) {
      const x = seededRandom(i * 5) * 256;
      const y = seededRandom(i * 5 + 1) * 512;
      const v = 70 + Math.floor(seededRandom(i * 5 + 2) * 30);
      ctx.fillStyle = `rgb(${v}, ${v + 2}, ${v + 5})`;
      ctx.fillRect(x, y, 2, 2);
    }

    // Concrete slab joints
    ctx.strokeStyle = "rgba(25, 27, 32, 0.45)";
    ctx.lineWidth = 2;
    for (let y = 0; y < 512; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(256, y);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(128, 0);
    ctx.lineTo(128, 512);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createBuildingFacadeTexture(
  style: BuildingStyle,
  seedOffset: number
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // 1. Base wall material
    if (style === "brick") {
      ctx.fillStyle = "#7c3f34";
      ctx.fillRect(0, 0, 512, 1024);
      // Brick courses
      for (let y = 0; y < 1024; y += 8) {
        ctx.fillStyle = y % 16 === 0 ? "rgba(45,18,14,0.22)" : "rgba(160,85,68,0.14)";
        ctx.fillRect(0, y, 512, 2);
      }
      for (let i = 0; i < 2000; i++) {
        const x = seededRandom(i * 7 + seedOffset) * 512;
        const y = seededRandom(i * 7 + 1 + seedOffset) * 1024;
        ctx.fillStyle =
          seededRandom(i * 7 + 2) > 0.5
            ? "rgba(60,25,20,0.25)"
            : "rgba(170,95,75,0.2)";
        ctx.fillRect(x, y, 10, 6);
      }
    } else if (style === "glass") {
      const grad = ctx.createLinearGradient(0, 0, 512, 1024);
      grad.addColorStop(0, "#1e3a5f");
      grad.addColorStop(0.5, "#2b5278");
      grad.addColorStop(1, "#162944");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 1024);
    } else if (style === "artdeco") {
      ctx.fillStyle = "#b5aa99";
      ctx.fillRect(0, 0, 512, 1024);
      // Vertical fluted limestone piers
      ctx.fillStyle = "rgba(70, 63, 55, 0.18)";
      for (let x = 0; x < 512; x += 64) {
        ctx.fillRect(x, 0, 12, 1024);
      }
    } else {
      // SoHo cast-iron / sandstone loft
      ctx.fillStyle = "#484d59";
      ctx.fillRect(0, 0, 512, 1024);
      ctx.fillStyle = "rgba(20, 22, 28, 0.25)";
      for (let x = 0; x < 512; x += 64) {
        ctx.fillRect(x, 0, 8, 1024);
      }
    }

    // 2. Ground-floor storefront level (bottom 110px of 1024)
    const groundY = 914;
    ctx.fillStyle = style === "glass" ? "#0f172a" : "#26232a";
    ctx.fillRect(0, groundY, 512, 110);

    // Storefront display windows
    for (let col = 0; col < 4; col++) {
      const sx = 20 + col * 124;
      const warm = seededRandom(col * 19 + seedOffset) > 0.3;
      const winGrad = ctx.createLinearGradient(sx, groundY + 18, sx, 1010);
      winGrad.addColorStop(0, warm ? "#fde68a" : "#93c5fd");
      winGrad.addColorStop(1, warm ? "#b45309" : "#1e3a8a");
      ctx.fillStyle = winGrad;
      ctx.fillRect(sx, groundY + 18, 96, 80);

      // Door/window mullions
      ctx.strokeStyle = "#111827";
      ctx.lineWidth = 4;
      ctx.strokeRect(sx, groundY + 18, 96, 80);
      ctx.beginPath();
      ctx.moveTo(sx + 48, groundY + 18);
      ctx.lineTo(sx + 48, groundY + 98);
      ctx.stroke();
    }

    // 3. Upper-floor architectural windows
    const rows = style === "glass" ? 14 : 11;
    const cols = style === "glass" ? 8 : 5;
    const topMargin = 26;
    const usableH = groundY - topMargin - 20;
    const rowH = usableH / rows;
    const colW = (512 - 40) / cols;

    for (let r = 0; r < rows; r++) {
      const wy = topMargin + r * rowH;

      // Horizontal stone/steel floor band
      if (style === "glass") {
        ctx.fillStyle = "#111b2b";
        ctx.fillRect(0, wy + rowH - 12, 512, 12);
      } else if (style === "brick" || style === "artdeco") {
        ctx.fillStyle =
          style === "brick" ? "rgba(214, 199, 180, 0.35)" : "rgba(95, 86, 75, 0.35)";
        ctx.fillRect(0, wy + rowH - 8, 512, 5);
      }

      for (let c = 0; c < cols; c++) {
        const wx = 24 + c * colW;
        const ww = style === "glass" ? colW - 8 : colW - 22;
        const wh = style === "glass" ? rowH - 16 : rowH - 22;

        const rnd = seededRandom(r * 31 + c * 17 + seedOffset);

        // Window lintel & sill for brick/artdeco/soho
        if (style !== "glass") {
          ctx.fillStyle = style === "brick" ? "#d6cbb9" : "#27272a";
          ctx.fillRect(wx - 3, wy - 5, ww + 6, 5); // Lintel
          ctx.fillRect(wx - 4, wy + wh, ww + 8, 5); // Sill
        }

        // Window glass gradient (dark interior vs sky reflection vs warm lit room)
        const glassGrad = ctx.createLinearGradient(wx, wy, wx, wy + wh);
        if (rnd > 0.78) {
          // Warm lit apartment/office
          glassGrad.addColorStop(0, "#fef3c7");
          glassGrad.addColorStop(1, "#d97706");
        } else if (rnd > 0.55) {
          // Sky reflection
          glassGrad.addColorStop(0, "#60a5fa");
          glassGrad.addColorStop(1, "#1e3a8a");
        } else {
          // Deep shaded glass
          glassGrad.addColorStop(0, "#1e293b");
          glassGrad.addColorStop(1, "#090d16");
        }

        ctx.fillStyle = glassGrad;
        ctx.fillRect(wx, wy, ww, wh);

        // Window sash / mullions
        ctx.strokeStyle = style === "glass" ? "#0f172a" : "#1f2937";
        ctx.lineWidth = style === "glass" ? 2 : 3;
        ctx.strokeRect(wx, wy, ww, wh);

        if (style !== "glass") {
          // Cross sash bars
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(wx, wy + wh * 0.5);
          ctx.lineTo(wx + ww, wy + wh * 0.5);
          ctx.moveTo(wx + ww * 0.5, wy);
          ctx.lineTo(wx + ww * 0.5, wy + wh);
          ctx.stroke();
        }
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}
