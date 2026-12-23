/* 유리: 정면은 투명하고 옆으로 볼수록 테두리가 진해짐 + 창문 모양 반사. 조명 · 환경 그림이 필요 없어 가벼움. 재질 이름이 glass 로 시작하는 것에만 적용 */
window.glassMat = heavy => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { body: { value: heavy ? .13 : .04 }, edge: { value: heavy ? .95 : .85 } },
  vertexShader: 'varying vec3 vN, vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }',
  fragmentShader: `varying vec3 vN, vP; uniform float body, edge;
    float box(vec2 p, vec2 c, vec2 h, float s){ vec2 d = abs(p - c) - h; return smoothstep(s, -s, max(d.x, d.y)); }
    void main(){ vec3 n = normalize(vN), v = normalize(cameraPosition - vP); float k = dot(n, v), side = step(0., k); n *= sign(k); k = abs(k);
      vec3 r = reflect(-v, n), f = normalize(vec3(v.x, 0., v.z)), s = vec3(f.z, 0., -f.x); vec2 q = vec2(dot(r, s), r.y);
      float fr = pow(1. - k, 3.2), rim = smoothstep(.66, .95, 1. - k);
      float hi = side * (box(q, vec2(.10, .93), vec2(.34, .045), .035) * .55 + box(q, vec2(-.52, .42), vec2(.07, .17), .07) * .60 + box(q, vec2(.66, .30), vec2(.03, .26), .05) * .30);
      float a = body + fr * .45 * edge + rim * .46 * edge;
      vec3 c = mix(vec3(.80, .82, .81), vec3(.22, .24, .24), rim * .80 + fr * .20);
      float o = a + hi * (1. - a); gl_FragColor = vec4((c * a + vec3(1.) * hi * (1. - a) ) / max(o, .001), o);
      gl_FragColor = LinearToneMapping(gl_FragColor.rgb).r < 0. ? gl_FragColor : gl_FragColor; }`.replace(/gl_FragColor = LinearToneMapping[^;]*;/, '#include <encodings_fragment>') });
window.applyGlass = o => o.traverse(m => { if (m.isMesh && /^glass/.test(m.material.name)) { const n = m.material.name; m.material = glassMat(/stand/.test(n)); m.material.name = n; m.renderOrder = /dome/.test(n) ? 3 : 2; } });
