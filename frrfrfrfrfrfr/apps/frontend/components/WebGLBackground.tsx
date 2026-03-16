"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float u_time;
  uniform vec2 u_resolution;
  
  varying vec2 vUv;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy) );
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m*m*m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 st = gl_FragCoord.xy/u_resolution.xy;
    float aspect = u_resolution.x/u_resolution.y;
    st.x *= aspect;

    // Dark Luxury Palette: Obsidian · Erotic Crimson · Liquid Gold
    vec3 obsidian   = vec3(0.020, 0.018, 0.018); // Near-black base
    vec3 charcoal   = vec3(0.045, 0.040, 0.040); // Charcoal depth
    vec3 crimson    = vec3(0.545, 0.047, 0.133); // Erotic Crimson #8B0F22
    vec3 gold       = vec3(0.490, 0.400, 0.188); // Liquid Gold #7D6630

    float time = u_time * 0.06; // Very slow — cinematic
    
    vec2 p = st * 0.4;
    float n1 = snoise(p + vec2(time * 0.07, time * 0.04));
    float n2 = snoise(p * 1.8 - vec2(time * 0.05, n1 * 0.3));
    float n3 = snoise(p * 3.5 + n2 * 0.6);
    
    // Base: near-pure obsidian with subtle warmth
    vec3 color = mix(obsidian, charcoal, clamp(n1 * 0.3 + 0.5, 0.0, 1.0));
    
    // Erotic Crimson — very faint, like a blush under skin
    float crimsonGlow = pow(max(0.0, smoothstep(0.2, 1.0, n2)), 5.0);
    color = mix(color, crimson, crimsonGlow * 0.035);
    
    // Liquid Gold — even fainter, warmth at the edge
    float goldGlow = pow(max(0.0, smoothstep(0.3, 0.9, n3)), 6.0);
    color = mix(color, gold, goldGlow * 0.020);

    // Deep vignette — private, cinematic
    float vignette = 1.0 - smoothstep(0.2, 1.2, length(vUv - 0.5) * 1.4);
    color *= vignette;
    
    gl_FragColor = vec4(color, 1.0);
  }
`;

const ShaderPlane = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const sizeRef = useRef({ w: 1000, h: 1000 });

  const uniforms = useMemo(
    () => ({
      u_time: { value: 0 },
      u_resolution: { value: new THREE.Vector2(1000, 1000) },
    }),
    [],
  );

  // Track viewport size via resize observer instead of reading window on every frame
  useEffect(() => {
    const updateSize = () => {
      sizeRef.current = { w: window.innerWidth, h: window.innerHeight };
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  useFrame(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.u_time.value = performance.now() / 1000;
      materialRef.current.uniforms.u_resolution.value.set(
        sizeRef.current.w,
        sizeRef.current.h,
      );
    }
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
};

export const WebGLBackground = () => {
  return (
    <div className="fixed inset-0 z-[-1] bg-background">
      <Canvas
        camera={{ position: [0, 0, 1] }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          stencil: false,
          depth: false,
        }}
        dpr={[1, 2]}
      >
        <ShaderPlane />
      </Canvas>
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-[rgba(5,5,5,0.35)] via-60% to-background" />
    </div>
  );
};
