/* 유리: 정면은 투명, 옆으로 갈수록 흰 띠 → 진한 테두리 선(밝은 벽 · 어두운 나무 앞 모두 보이게) + 창문 모양 반사. 조명 · 환경 그림이 필요 없어 가벼움. 재질 이름이 glass 로 시작하는 것에만 적용 */
window.glassMat = heavy => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { body: { value: heavy ? .20 : .07 }, edge: { value: heavy ? .95 : .85 } },
  vertexShader: 'varying vec3 vN, vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }',
  fragmentShader: `varying vec3 vN, vP; uniform float body, edge;
    float box(vec2 p, vec2 c, vec2 h, float s){ vec2 d = abs(p - c) - h; return smoothstep(s, -s, max(d.x, d.y)); }
    void main(){ vec3 n = normalize(vN), v = normalize(cameraPosition - vP); float k = dot(n, v), side = step(0., k); n *= sign(k); k = abs(k);
      vec3 r = reflect(-v, n), f = normalize(vec3(v.x, 0., v.z)), s = vec3(f.z, 0., -f.x); vec2 q = vec2(dot(r, s), r.y);
      float t = 1. - k, line = smoothstep(.80, .97, t), band = smoothstep(.36, .70, t) * (1. - smoothstep(.74, .92, t));
      float hi = side * (box(q, vec2(.10, .92), vec2(.38, .055), .035) * .70 + box(q, vec2(-.52, .42), vec2(.10, .22), .06) * .78 + box(q, vec2(.64, .32), vec2(.045, .30), .05) * .50);
      float a = body + band * .30 * edge + line * .66 * edge;
      vec3 c = mix(vec3(.96, .98, .97), vec3(.30, .33, .33), line);
      float o = a + hi * (1. - a); gl_FragColor = vec4((c * a + vec3(1.) * hi * (1. - a) ) / max(o, .001), o);
      gl_FragColor = LinearToneMapping(gl_FragColor.rgb).r < 0. ? gl_FragColor : gl_FragColor; }`.replace(/gl_FragColor = LinearToneMapping[^;]*;/, '#include <encodings_fragment>') });
window.applyGlass = o => o.traverse(m => { if (m.isMesh && /^glass/.test(m.material.name)) { const n = m.material.name; m.material = glassMat(/stand/.test(n)); m.material.name = n; m.renderOrder = /dome/.test(n) ? 3 : 2; } });
