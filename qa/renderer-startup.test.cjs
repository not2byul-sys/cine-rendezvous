// Run with node --test qa/renderer-startup.test.cjs
const {test} = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const vm = require('node:vm');
const fs = require('node:fs');
const THREE = require('../vendor/three.min.js');
const source = fs.readFileSync(path.join(__dirname, '../cinema-renderer.js'), 'utf8');
function factory(three = THREE) {
  return vm.runInNewContext(source + '\ncreateCinemaRenderer', {THREE:three, performance});
}
test('a working GPU is reused. A rejected antialias setting can recover on the same canvas', () => {
  const Renderer = class { constructor(opts) {this.opts=opts;} };
  for (const allowAA of [true,false]) {
    const gl={isContextLost:()=>false};
    const canvas={getContext(api, attrs) {
      assert.notEqual(api,'2d');
      return api==='webgl2' && (!attrs.antialias || allowAA) ? gl : null;
    }};
    const r=factory({...THREE,WebGLRenderer:Renderer})({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true});
    assert.equal(r.opts.context,gl);
    assert.equal(r.opts.canvas,canvas);
    assert.equal(r.opts.antialias,allowAA);
    assert.equal(r.opts.preserveDrawingBuffer,true);
  }
});
test('no WebGL: real Three scene draws, respects depth, camera rotation and a transparent background', () => {
  let frame;
  const ctx={
    save(){}, restore(){},
    createImageData(width,height){return {width,height,data:new Uint8ClampedArray(width*height*4)};},
    putImageData(f){frame=f;}
  };
  const canvas=ctx.canvas={width:80,height:80,dataset:{},getContext:kind=>kind==='2d'?ctx:null};
  const r=factory()({canvas,alpha:true});
  const scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(50,1,.1,100);
  const cube=(z,color)=>{
    const obj=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshBasicMaterial({color}));
    obj.position.z=z;
    scene.add(obj);
    return obj;
  };
  const front=cube(-3,0xdc3710);
  cube(-4,0x1266bf);
  const pixel=(x,y)=>Array.from(frame.data.subarray((y*frame.width+x)*4,(y*frame.width+x+1)*4));
  r.render(scene,cam);
  assert.deepEqual(pixel(40,40),[220,55,16,255]);
  assert.deepEqual(pixel(0,0),[0,0,0,0]);
  front.position.x=2;
  r.render(scene,cam);
  assert.deepEqual(pixel(40,40),[18,102,191,255]);
  cam.rotation.y=Math.PI;
  r.render(scene,cam);
  assert.deepEqual(pixel(40,40),[0,0,0,0]);
});
