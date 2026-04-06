import{r as l,j as e}from"./index-CvwgpQnw.js";import{o as G,p as _,U as T,q as V,r as A,s as E,n as p,_ as h,t as R,v as U,V as m,C as j,j as L,k as O,O as B,l as v,m as g}from"./OrbitControls-DyOj3rLp.js";function Y(s,i,t,n){var a;return a=class extends G{constructor(o){super({vertexShader:i,fragmentShader:t,...o});for(const r in s)this.uniforms[r]=new _(s[r]),Object.defineProperty(this,r,{get(){return this.uniforms[r].value},set(c){this.uniforms[r].value=c}});this.uniforms=T.clone(this.uniforms)}},a.key=V.generateUUID(),a}const H=()=>parseInt(A.replace(/\D+/g,"")),W=H(),X=Y({cellSize:.5,sectionSize:1,fadeDistance:100,fadeStrength:1,fadeFrom:1,cellThickness:.5,sectionThickness:1,cellColor:new j,sectionColor:new j,infiniteGrid:!1,followCamera:!1,worldCamProjPosition:new m,worldPlanePosition:new m},`
    varying vec3 localPosition;
    varying vec4 worldPosition;

    uniform vec3 worldCamProjPosition;
    uniform vec3 worldPlanePosition;
    uniform float fadeDistance;
    uniform bool infiniteGrid;
    uniform bool followCamera;

    void main() {
      localPosition = position.xzy;
      if (infiniteGrid) localPosition *= 1.0 + fadeDistance;
      
      worldPosition = modelMatrix * vec4(localPosition, 1.0);
      if (followCamera) {
        worldPosition.xyz += (worldCamProjPosition - worldPlanePosition);
        localPosition = (inverse(modelMatrix) * worldPosition).xyz;
      }

      gl_Position = projectionMatrix * viewMatrix * worldPosition;
    }
  `,`
    varying vec3 localPosition;
    varying vec4 worldPosition;

    uniform vec3 worldCamProjPosition;
    uniform float cellSize;
    uniform float sectionSize;
    uniform vec3 cellColor;
    uniform vec3 sectionColor;
    uniform float fadeDistance;
    uniform float fadeStrength;
    uniform float fadeFrom;
    uniform float cellThickness;
    uniform float sectionThickness;

    float getGrid(float size, float thickness) {
      vec2 r = localPosition.xz / size;
      vec2 grid = abs(fract(r - 0.5) - 0.5) / fwidth(r);
      float line = min(grid.x, grid.y) + 1.0 - thickness;
      return 1.0 - min(line, 1.0);
    }

    void main() {
      float g1 = getGrid(cellSize, cellThickness);
      float g2 = getGrid(sectionSize, sectionThickness);

      vec3 from = worldCamProjPosition*vec3(fadeFrom);
      float dist = distance(from, worldPosition.xyz);
      float d = 1.0 - min(dist / fadeDistance, 1.0);
      vec3 color = mix(cellColor, sectionColor, min(1.0, sectionThickness * g2));

      gl_FragColor = vec4(color, (g1 + g2) * pow(d, fadeStrength));
      gl_FragColor.a = mix(0.75 * gl_FragColor.a, gl_FragColor.a, g2);
      if (gl_FragColor.a <= 0.0) discard;

      #include <tonemapping_fragment>
      #include <${W>=154?"colorspace_fragment":"encodings_fragment"}>
    }
  `),Z=l.forwardRef(({args:s,cellColor:i="#000000",sectionColor:t="#2080ff",cellSize:n=.5,sectionSize:a=1,followCamera:o=!1,infiniteGrid:r=!1,fadeDistance:c=100,fadeStrength:d=1,fadeFrom:y=1,cellThickness:P=.5,sectionThickness:w=1,side:C=R,...z},F)=>{E({GridMaterial:X});const f=l.useRef(null);l.useImperativeHandle(F,()=>f.current,[]);const u=new U,M=new m(0,1,0),S=new m(0,0,0);p(D=>{u.setFromNormalAndCoplanarPoint(M,S).applyMatrix4(f.current.matrixWorld);const x=f.current.material,N=x.uniforms.worldCamProjPosition,I=x.uniforms.worldPlanePosition;u.projectPoint(D.camera.position,N.value),I.value.set(0,0,0).applyMatrix4(f.current.matrixWorld)});const b={cellSize:n,sectionSize:a,cellColor:i,sectionColor:t,cellThickness:P,sectionThickness:w},k={fadeDistance:c,fadeStrength:d,fadeFrom:y,infiniteGrid:r,followCamera:o};return l.createElement("mesh",h({ref:f,frustumCulled:!1},z),l.createElement("gridMaterial",h({transparent:!0,"extensions-derivatives":!0,side:C},b,k)),l.createElement("planeGeometry",{args:s}))});function ie({scenario:s}){const[i,t]=l.useState(0),[n,a]=l.useState(!1);l.useEffect(()=>{if(!n)return;const r=setInterval(()=>{t(c=>{const d=c+1;return d>=s.sensorData.length?0:d})},1e3/30);return()=>clearInterval(r)},[n,s.sensorData.length]);const o=s.sensorData[i];return e.jsxs("div",{className:"sensor-viz",children:[e.jsxs("div",{className:"viz-controls",children:[e.jsx("button",{onClick:()=>a(!n),children:n?"Pause":"Play"}),e.jsx("input",{type:"range",min:"0",max:s.sensorData.length-1,value:i,onChange:r=>t(parseInt(r.target.value)),className:"frame-slider"}),e.jsxs("span",{className:"frame-counter",children:["Frame ",i," / ",s.sensorData.length]})]}),e.jsx("div",{className:"viz-canvas",children:e.jsxs(L,{children:[e.jsx(O,{makeDefault:!0,position:[10,10,10]}),e.jsx(B,{}),e.jsx("ambientLight",{intensity:.4}),e.jsx("directionalLight",{position:[10,10,5],intensity:1}),e.jsx("pointLight",{position:[-10,-10,-5],intensity:.5}),e.jsx(Z,{args:[100,100],cellSize:1,cellThickness:.5,cellColor:"#6b7280",sectionSize:5,sectionThickness:1,sectionColor:"#3b82f6",fadeDistance:50,fadeStrength:1,followCamera:!1}),e.jsx(q,{position:o.telemetry.position,orientation:o.telemetry.orientation}),e.jsx($,{points:o.lidar,position:o.telemetry.position}),e.jsx(J,{scenario:s,currentFrame:i}),e.jsx(K,{position:o.telemetry.position,velocity:o.telemetry.velocity})]})}),e.jsx("div",{className:"viz-info",children:e.jsx(Q,{telemetry:o.telemetry})})]})}function q({position:s,orientation:i}){const t=l.useRef();return p(()=>{t.current&&t.current.rotation.set(i.roll,i.yaw,i.pitch)}),e.jsxs("group",{position:[s.x,s.z,s.y],children:[e.jsxs("mesh",{ref:t,children:[e.jsx("boxGeometry",{args:[1,.5,1.5]}),e.jsx("meshStandardMaterial",{color:"#3b82f6"})]}),e.jsxs("mesh",{position:[0,0,.8],children:[e.jsx("coneGeometry",{args:[.2,.4,8]}),e.jsx("meshStandardMaterial",{color:"#ef4444"})]})]})}function $({points:s,position:i}){const t=l.useMemo(()=>{const n=new v,a=new Float32Array(s.length*3),o=new Float32Array(s.length*3);return s.forEach((r,c)=>{a[c*3]=r.x,a[c*3+1]=r.z,a[c*3+2]=r.y;const d=r.intensity;o[c*3]=d,o[c*3+1]=d*.5+.5,o[c*3+2]=1-d*.5}),n.setAttribute("position",new g(a,3)),n.setAttribute("color",new g(o,3)),n},[s]);return e.jsxs("points",{position:[i.x,0,i.y],children:[e.jsx("primitive",{object:t,attach:"geometry"}),e.jsx("pointsMaterial",{size:.05,vertexColors:!0,transparent:!0,opacity:.6,sizeAttenuation:!0})]})}function J({scenario:s,currentFrame:i}){const t=l.useMemo(()=>s.sensorData.slice(0,i+1).map(a=>{const o=a.telemetry.position;return new m(o.x,o.z,o.y)}),[s,i]),n=l.useMemo(()=>t.length<2?null:new v().setFromPoints(t),[t]);return n?e.jsx("line",{geometry:n,children:e.jsx("lineBasicMaterial",{color:"#10b981",linewidth:2})}):null}function K({position:s,velocity:i}){const t=l.useMemo(()=>{const n=i.linear;return new m(n,0,0)},[i]);return e.jsx("arrowHelper",{args:[t.normalize(),new m(s.x,s.z,s.y),i.linear*.5,16776960,.3,.2]})}function Q({telemetry:s}){return e.jsxs("div",{className:"telemetry-grid",children:[e.jsxs("div",{className:"telemetry-section",children:[e.jsx("h4",{children:"Position"}),e.jsxs("div",{className:"telemetry-values",children:[e.jsxs("span",{children:["X: ",s.position.x.toFixed(2),"m"]}),e.jsxs("span",{children:["Y: ",s.position.y.toFixed(2),"m"]}),e.jsxs("span",{children:["Z: ",s.position.z.toFixed(2),"m"]})]})]}),e.jsxs("div",{className:"telemetry-section",children:[e.jsx("h4",{children:"Velocity"}),e.jsxs("div",{className:"telemetry-values",children:[e.jsxs("span",{children:["Linear: ",s.velocity.linear.toFixed(2)," m/s"]}),e.jsxs("span",{children:["Angular: ",s.velocity.angular.toFixed(3)," rad/s"]})]})]}),e.jsxs("div",{className:"telemetry-section",children:[e.jsx("h4",{children:"Acceleration"}),e.jsxs("div",{className:"telemetry-values",children:[e.jsxs("span",{children:["X: ",s.acceleration.x.toFixed(3)," m/s²"]}),e.jsxs("span",{children:["Y: ",s.acceleration.y.toFixed(3)," m/s²"]}),e.jsxs("span",{children:["Z: ",s.acceleration.z.toFixed(3)," m/s²"]})]})]}),e.jsxs("div",{className:"telemetry-section",children:[e.jsx("h4",{children:"Orientation"}),e.jsxs("div",{className:"telemetry-values",children:[e.jsxs("span",{children:["Roll: ",(s.orientation.roll*180/Math.PI).toFixed(1),"°"]}),e.jsxs("span",{children:["Pitch: ",(s.orientation.pitch*180/Math.PI).toFixed(1),"°"]}),e.jsxs("span",{children:["Yaw: ",(s.orientation.yaw*180/Math.PI).toFixed(1),"°"]})]})]})]})}export{ie as default};
//# sourceMappingURL=SensorVisualization3D-z5KBEYxS.js.map
