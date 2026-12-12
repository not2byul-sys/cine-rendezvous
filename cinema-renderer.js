/* Three r128 scene adapter for browsers without a WebGL context.
 * Keep the same camera, scene, hit testing and game loop. Canvas mode uses
 * a smaller depth buffer, diffuse lighting and no GPU post-processing.
 */
const createCinemaRenderer = (() => {
  'use strict';
  const T = THREE;
  function create(options = {}) {
    const canvas = options.canvas || document.createElement('canvas');
    if (!options.canvas) canvas.style.display = 'block';
    // Same attributes and preference order as the vendored Three renderer.
    const attrs = { depth: true, stencil: true, ...options };
    delete attrs.canvas;
    for (const antialias of options.antialias ? [true, false] : [false]) {
      for (const api of ['webgl2', 'webgl', 'experimental-webgl']) {
        let context;
        try { context = canvas.getContext(api, { ...attrs, antialias }); } catch { continue; }
        if (context && !context.isContextLost()) {
          return new T.WebGLRenderer({ ...options, canvas, context, antialias });
        }
      }
    }
    return new CanvasRenderer(canvas);
  }

  const samples = new WeakMap();
  function pixels(map) {
    const im = map.image;
    if (!im) return null;
    const width = im.videoWidth || im.naturalWidth || im.width;
    const height = im.videoHeight || im.naturalHeight || im.height;
    if (!width || !height) return null;
    const version = im.videoWidth ? im.currentTime : map.version;
    const old = samples.get(map);
    if (old && old.version === version && old.image === im) return old.sample;
    const scale = Math.min(1, 768 / Math.max(width, height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    let sample = null;
    try {
      ctx.drawImage(im, 0, 0, canvas.width, canvas.height);
      sample = ctx.getImageData(0, 0, canvas.width, canvas.height);
    } catch { /* A cross-origin image without read access keeps its material colour. */ }
    samples.set(map, { image: im, version, sample });
    return sample;
  }

  // Screen coordinates, positive view depth, texture UV and light per vertex.
  const vertex = () => ({ x:0, y:0, z:0, u:0, v:0, light:1 });
  function cut(out, a, b, near) {
    const f = (near - a.z) / (b.z - a.z);
    out.x = a.x + f * (b.x - a.x);
    out.y = a.y + f * (b.y - a.y);
    out.z = near;
    out.u = a.u + f * (b.u - a.u);
    out.v = a.v + f * (b.v - a.v);
    out.light = a.light + f * (b.light - a.light);
  }
  class CanvasRenderer {
    constructor(canvas) {
      this.domElement = canvas;
      this.ctx = canvas.getContext('2d');
      this.isSoftwareRenderer = true;
      canvas.dataset.renderer = 'canvas';
      this.capabilities = { isWebGL2:false, getMaxAnisotropy:() => 1 };
      this.outputEncoding = T.LinearEncoding;
      this.clippingPlanes = [];
      this.clearColor = new T.Color(0);
      this.clearAlpha = 0;
      this.ratio = 1;
      this.size = new T.Vector2(canvas.width, canvas.height);
      this.vp = new T.Matrix4();
      this.mv = new T.Matrix4();
      this.normals = new T.Matrix3();
      this.frustum = new T.Frustum();
      this.sphere = new T.Sphere();
      this.instance = new T.Matrix4();
      this.tint = new T.Color();
      this.vertices = [];
      this.left = vertex();
      this.right = vertex();
      this.target = null;
      this.targets = new WeakMap();
      this.nextFrame = 0;
    }
    setClearColor(c, a = 1) { this.clearColor.set(c); this.clearAlpha = a; }
    getPixelRatio() { return this.ratio; }
    setPixelRatio(r) { this.ratio = r; this.setSize(this.size.x, this.size.y, false); }
    getSize(out) { return out.copy(this.size); }
    getDrawingBufferSize(out) { return out.set(this.domElement.width, this.domElement.height); }
    setSize(w, h, style = true) {
      this.size.set(w, h);
      const scale = Math.min(this.ratio, 960 / Math.max(w,h));
      const canvas = this.domElement;
      canvas.width = Math.max(1, Math.round(w * scale));
      canvas.height = Math.max(1, Math.round(h * scale));
      if (style) {
        canvas.style.width = w + 'px';
        canvas.style.height = h + 'px';
      }
      this.nextFrame = 0;
    }
    getRenderTarget() { return this.target; }
    setRenderTarget(t) {
      this.target = t;
      if (t && !this.targets.has(t)) {
        const cv = document.createElement('canvas');
        cv.width = t.width;
        cv.height = t.height;
        this.targets.set(t, cv.getContext('2d'));
      }
    }
    clear() {
      const ctx = this.target ? this.targets.get(this.target) : this.ctx;
      ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    }
    readRenderTargetPixels(t, x, y, w, h, out) {
      const { data } = this.targets.get(t).getImageData(x, t.height-y-h, w, h);
      for (let i = 0; i < h; i++) out.set(data.subarray(i*w*4, (i+1)*w*4), (h-i-1)*w*4);
    }
    dispose() { this.vertices.length = 0; this.frame = this.depth = null; }
    forceContextLoss() { /* Canvas 2D has no GPU context to release. */ }

    render(scene, camera) {
      const ctx = this.target ? this.targets.get(this.target) : this.ctx;
      const { width:w, height:h } = ctx.canvas;
      // Throttle only the world, never a portrait, still, or item thumbnail.
      if (!this.target && scene.background?.isColor && this.domElement.isConnected) {
        const now = performance.now();
        if (now < this.nextFrame) return;
        this.nextFrame = now + 1000 / 15;
      }
      if (!this.frame || this.frame.width !== w || this.frame.height !== h) {
        this.frame = ctx.createImageData(w,h);
        this.depth = new Float32Array(w*h);
      }
      this.w = w;
      this.h = h;
      this.depth.fill(0);
      const bg = scene.background?.isColor ? scene.background : this.clearColor;
      const a = bg === this.clearColor ? this.clearAlpha : 1;
      const data = this.frame.data;
      for (let i=0; i<data.length; i+=4) {
        data[i]=bg.r*255; data[i+1]=bg.g*255; data[i+2]=bg.b*255; data[i+3]=a*255;
      }
      if (scene.autoUpdate) scene.updateMatrixWorld();
      if (!camera.parent) camera.updateMatrixWorld();
      scene.onBeforeRender(this, scene, camera, this.target);
      this.vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
      this.frustum.setFromProjectionMatrix(this.vp);
      this.view = camera.matrixWorldInverse;
      this.near = camera.near;
      this.fx = camera.projectionMatrix.elements[0] * w * .5;
      this.fy = camera.projectionMatrix.elements[5] * h * .5;
      const translucent = [], sprites = [];
      scene.traverseVisible(o => {
        if (!camera.layers.test(o.layers)) return;
        if (o.isSprite) { if (o.material.visible && o.material.opacity > 0) sprites.push(o); return; }
        if (!o.isMesh) return;
        const g = o.geometry;
        if (!g.boundingSphere) g.computeBoundingSphere();
        if (o.isInstancedMesh) {
          for (let i=0; i<o.count; i++) {
            o.getMatrixAt(i, this.instance);
            this.instance.premultiply(o.matrixWorld);
            this.tint.set(0xffffff);
            if (o.instanceColor) o.getColorAt(i, this.tint);
            this.mesh(o, this.instance, this.tint);
          }
        } else if (o.material.transparent) translucent.push(o);
        else this.mesh(o, o.matrixWorld);
      });
      const depth = o => {
        const p = o.matrixWorld.elements, v = this.view.elements;
        return -(v[2]*p[12] + v[6]*p[13] + v[10]*p[14] + v[14]);
      };
      translucent.sort((a,b) => a.renderOrder-b.renderOrder || depth(b)-depth(a));
      for (const o of translucent) this.mesh(o, o.matrixWorld);
      ctx.putImageData(this.frame, 0, 0);
      sprites.sort((a,b) => a.renderOrder-b.renderOrder || depth(b)-depth(a));
      ctx.save();
      for (const o of sprites) this.sprite(ctx,o);
      ctx.restore();
    }
    sprite(ctx, o) {
      const mat = o.material, im = mat.map?.image;
      if (!im || !im.width || !im.height) return;
      const m = this.mv.multiplyMatrices(this.view,o.matrixWorld).elements, z = -m[14];
      if (z < this.near) return;
      const x = this.w*.5 + this.fx*m[12]/z, y = this.h*.5 - this.fy*m[13]/z;
      if (mat.depthTest && this.depth[Math.floor(y)*this.w+Math.floor(x)] > 1/(z-.03)) return;
      const k = mat.sizeAttenuation ? 1/z : 1;
      const w = Math.hypot(m[0],m[1],m[2])*this.fx*k, h = Math.hypot(m[4],m[5],m[6])*this.fy*k;
      ctx.globalAlpha = Math.min(1, mat.opacity);
      ctx.globalCompositeOperation = mat.blending === T.AdditiveBlending ? 'lighter' : 'source-over';
      ctx.drawImage(im, x-o.center.x*w, y-(1-o.center.y)*h, w, h);
    }

    mesh(o, world, tint) {
      const g = o.geometry;
      const sphere = this.sphere.copy(g.boundingSphere).applyMatrix4(world);
      if (!this.frustum.intersectsSphere(sphere)) return;
      const z = -sphere.center.applyMatrix4(this.view).z;
      if (this.fy*sphere.radius < .65*z) return;
      const {position:p, normal:n, uv} = g.attributes;
      const m = this.mv.multiplyMatrices(this.view,world).elements;
      const nm = this.normals.getNormalMatrix(this.mv).elements;
      const vs = this.vertices;
      while (vs.length < p.count) vs.push(vertex());
      for (let i=0; i<p.count; i++) {
        const a=vs[i], x=p.getX(i), y=p.getY(i), z=p.getZ(i);
        a.x = m[0]*x + m[4]*y + m[8]*z + m[12];
        a.y = m[1]*x + m[5]*y + m[9]*z + m[13];
        a.z = -(m[2]*x + m[6]*y + m[10]*z + m[14]);
        if (uv) { a.u=uv.getX(i); a.v=uv.getY(i); }
        if (n) {
          const nx=n.getX(i), ny=n.getY(i), nz=n.getZ(i);
          const dx=nm[0]*nx+nm[3]*ny+nm[6]*nz, dy=nm[1]*nx+nm[4]*ny+nm[7]*nz, dz=nm[2]*nx+nm[5]*ny+nm[8]*nz;
          const l = Math.sqrt(dx*dx+dy*dy+dz*dz) || 1;
          a.light = .67+.14*dy/l+.29*Math.max(0,(-.35*dx+.68*dy+.64*dz)/l);
        } else a.light=1;
      }
      if (Array.isArray(o.material)) {
        for (const gr of g.groups) this.draw(g,o.material[gr.materialIndex],tint,gr.start,gr.count);
      } else this.draw(g,o.material,tint,0,Infinity);
    }
    draw(g,mat,tint,first,count) {
      if (!mat?.visible || mat.opacity <= 0) return;
      const index = g.index?.array, vs = this.vertices;
      const start = Math.max(first,g.drawRange.start);
      const end = Math.min(first+count,g.drawRange.start+g.drawRange.count,index?.length ?? g.attributes.position.count);
      this.tex = mat.map && g.attributes.uv ? pixels(mat.map) : null;
      if (this.tex && mat.map.matrixAutoUpdate) mat.map.updateMatrix();
      this.r = (mat.color?.r ?? 1)*(tint?.r ?? 1);
      this.g = (mat.color?.g ?? 1)*(tint?.g ?? 1);
      this.b = (mat.color?.b ?? 1)*(tint?.b ?? 1);
      for (let i=start; i+2<end; i+=3) {
        const a=vs[index?index[i]:i], b=vs[index?index[i+1]:i+1], c=vs[index?index[i+2]:i+2];
        const near = this.near;
        if (a.z>=near && b.z>=near && c.z>=near) this.triangle(a,b,c,mat);
        else if (a.z>=near || b.z>=near || c.z>=near) {
          // Clip crossing triangles at the camera to keep floors and walls continuous.
          if ((b.z>=near)===(c.z>=near)) this.clip(a,b,c,mat);
          else if ((a.z>=near)===(c.z>=near)) this.clip(b,c,a,mat);
          else this.clip(c,a,b,mat);
        }
      }
    }
    clip(a,b,c,mat) {
      cut(this.left,a,b,this.near);
      cut(this.right,a,c,this.near);
      if (a.z>=this.near) this.triangle(a,this.left,this.right,mat);
      else {
        this.triangle(this.left,b,c,mat);
        this.triangle(this.left,c,this.right,mat);
      }
    }

    triangle(a,b,c,mat) {
      const w=this.w, h=this.h, iz0=1/a.z, iz1=1/b.z, iz2=1/c.z;
      const ax=w*.5+this.fx*a.x*iz0, ay=h*.5-this.fy*a.y*iz0;
      const bx=w*.5+this.fx*b.x*iz1, by=h*.5-this.fy*b.y*iz1;
      const cx=w*.5+this.fx*c.x*iz2, cy=h*.5-this.fy*c.y*iz2;
      const area=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);
      if (!area || (area>0 && mat.side===T.FrontSide) || (area<0 && mat.side===T.BackSide)) return;
      const l=Math.max(0,Math.ceil(Math.min(ax,bx,cx)-.5)), r=Math.min(w-1,Math.floor(Math.max(ax,bx,cx)-.5));
      const t=Math.max(0,Math.ceil(Math.min(ay,by,cy)-.5)), d=Math.min(h-1,Math.floor(Math.max(ay,by,cy)-.5));
      if (r<l || d<t) return;
      const tex=this.tex, map=mat.map, out=this.frame.data, depth=this.depth;
      const du=(cy-ay)/area, dv=(ay-by)/area, er=(mat.emissive?.r||0)*mat.emissiveIntensity||0;
      const eg=(mat.emissive?.g||0)*mat.emissiveIntensity||0, eb=(mat.emissive?.b||0)*mat.emissiveIntensity||0;
      for (let y=t; y<=d; y++) {
        let u=(l+.5-ax)*du-(y+.5-ay)*(cx-ax)/area;
        let v=(l+.5-ax)*dv+(y+.5-ay)*(bx-ax)/area;
        for (let x=l,k=y*w+l; x<=r; x++,k++,u+=du,v+=dv) {
          const s=1-u-v;
          if (u < -1e-7 || v < -1e-7 || s < -1e-7) continue;
          const iz=iz0*s+iz1*u+iz2*v;
          if (mat.depthTest && iz<depth[k]) continue;
          let red=255,green=255,blue=255,alpha=mat.opacity;
          if (tex) {
            const tu=(s*a.u*iz0+u*b.u*iz1+v*c.u*iz2)/iz;
            const tv=(s*a.v*iz0+u*b.v*iz1+v*c.v*iz2)/iz;
            const m=map.matrix.elements;
            let tx=m[0]*tu+m[3]*tv+m[6], ty=m[1]*tu+m[4]*tv+m[7];
            if (map.wrapS===T.RepeatWrapping) tx-=Math.floor(tx);
            if (map.wrapT===T.RepeatWrapping) ty-=Math.floor(ty);
            if (map.flipY) ty=1-ty;
            const col=Math.max(0,Math.min(tex.width-1,tx*tex.width|0));
            const row=Math.max(0,Math.min(tex.height-1,ty*tex.height|0));
            const j=4*(row*tex.width+col);
            red=tex.data[j]; green=tex.data[j+1]; blue=tex.data[j+2]; alpha*=tex.data[j+3]/255;
          }
          if (alpha < mat.alphaTest || alpha<=0) continue;
          if (mat.depthWrite) depth[k]=iz;
          const light=mat.isMeshBasicMaterial ? 1 : s*a.light+u*b.light+v*c.light;
          const i=k*4;
          if (!mat.transparent) alpha=1;
          const prev=(1-alpha)*out[i+3]/255, k0=alpha/(alpha+prev), k1=1-k0;
          out[i]=(red*this.r*light+er*255)*k0+out[i]*k1;
          out[i+1]=(green*this.g*light+eg*255)*k0+out[i+1]*k1;
          out[i+2]=(blue*this.b*light+eb*255)*k0+out[i+2]*k1;
          out[i+3]=(alpha+prev)*255;
        }
      }
    }
  }
  return create;
})();
