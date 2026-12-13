/* Coordinated small-angle head turns from one texture. Hair and face share
   a volume; the upper neck follows and tapers smoothly to the fixed collar. */
window.createHeadMotion = function(image, canvas, face) {
  const textureImage=location.protocol==='file:' && window.portfolioOfflineArt?.character ? new Image() : image;
  if(textureImage!==image) textureImage.src=window.portfolioOfflineArt.character;
  const gl=canvas.getContext('webgl',{alpha:true,premultipliedAlpha:false,antialias:true,depth:false});
  if(!gl)return null;
  const vertex=`
    attribute vec2 aPoint; uniform vec2 uSize; uniform vec2 uPose; varying vec2 vUv;
    void main(){
      vec2 p=aPoint;
      vec2 r=vec2((p.x-512.0)/185.0,(p.y-230.0)/260.0);
      float dome=sqrt(max(0.0,1.0-dot(r,r)));
      vec2 nosePoint=vec2((p.x-512.0)/36.0,(p.y-320.0)/70.0);
      float nose=30.0*exp(-dot(nosePoint,nosePoint));
      float z=55.0*dome+nose;
      float w=(1.0-smoothstep(0.9,1.15,abs(r.x)))*(1.0-smoothstep(390.0,510.0,p.y));
      float yaw=uPose.x*0.24, pitch=uPose.y*0.14;
      p.x+=w*((p.x-512.0)*(cos(yaw)-1.0)+z*sin(yaw));
      p.y+=w*((p.y-230.0)*(cos(pitch)-1.0)+z*sin(pitch));
      gl_Position=vec4(p.x/uSize.x*2.0-1.0,1.0-p.y/uSize.y*2.0,0,1);
      vUv=aPoint/uSize;
    }`;
  const fragment=`precision mediump float; uniform sampler2D uImage; varying vec2 vUv; void main(){gl_FragColor=texture2D(uImage,vUv);}`;
  function shader(kind,source){const s=gl.createShader(kind);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){gl.deleteShader(s);return null;}return s;}
  const vs=shader(gl.VERTEX_SHADER,vertex),fs=shader(gl.FRAGMENT_SHADER,fragment);if(!vs||!fs)return null;
  const program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null;
  gl.useProgram(program);
  const size=gl.getUniformLocation(program,'uSize'),pose=gl.getUniformLocation(program,'uPose'),point=gl.getAttribLocation(program,'aPoint');
  const buffer=gl.createBuffer(),texture=gl.createTexture();
  const eyes=[{node:face.querySelector('.face-eye-left'),cx:463.5,cy:256},{node:face.querySelector('.face-eye-right'),cx:564,cy:256}];
  let ready=false,x=0,y=0,count=0;
  const smooth=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t);};
  function project(px,py){
    const rx=(px-512)/185,ry=(py-230)/260;
    const z=55*Math.sqrt(Math.max(0,1-rx*rx-ry*ry))+30*Math.exp(-(((px-512)/36)**2)-((py-320)/70)**2);
    const w=(1-smooth(.9,1.15,Math.abs(rx)))*(1-smooth(390,510,py));
    return [px+w*((px-512)*(Math.cos(x*.24)-1)+z*Math.sin(x*.24)),py+w*((py-230)*(Math.cos(y*.14)-1)+z*Math.sin(y*.14))];
  }
  function draw(){
    if(!ready)return;
    gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.enableVertexAttribArray(point);gl.vertexAttribPointer(point,2,gl.FLOAT,false,0,0);
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texture);gl.uniform2f(size,canvas.width,canvas.height);gl.uniform2f(pose,x,y);
    gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,count);
    // Each eye follows the local face surface, including its foreshortening.
    for(const eye of eyes){
      const p=project(eye.cx,eye.cy),dx=project(eye.cx+.5,eye.cy),dy=project(eye.cx,eye.cy+.5);
      const a=(dx[0]-p[0])*2,b=(dx[1]-p[1])*2,c=(dy[0]-p[0])*2,d=(dy[1]-p[1])*2;
      eye.node.setAttribute('transform',`matrix(${a} ${b} ${c} ${d} ${p[0]-a*eye.cx-c*eye.cy} ${p[1]-b*eye.cx-d*eye.cy})`);
    }
    canvas.dataset.pose=`${x.toFixed(3)},${y.toFixed(3)}`;
  }
  function prepare(){
    if(!textureImage.naturalWidth)return;canvas.width=textureImage.naturalWidth;canvas.height=textureImage.naturalHeight;
    const vertices=[],cols=64,rows=128;
    for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
      const x0=col*canvas.width/cols,x1=(col+1)*canvas.width/cols,y0=row*canvas.height/rows,y1=(row+1)*canvas.height/rows;
      vertices.push(x0,y0,x1,y0,x0,y1,x0,y1,x1,y0,x1,y1);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);count=vertices.length/2;
    gl.bindTexture(gl.TEXTURE_2D,texture);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,textureImage);}catch{return;}
    ready=true;draw();image.parentElement.classList.add('head-motion-ready');
  }
  if(textureImage.complete)prepare();else textureImage.addEventListener('load',prepare,{once:true});
  canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();ready=false;image.parentElement.classList.remove('head-motion-ready');eyes.forEach(e=>e.node.removeAttribute('transform'));});
  return {update(nx,ny,elapsed){if(!ready)return false;const ease=1-Math.exp(-elapsed/210);x+=(nx-x)*ease;y+=(ny-y)*ease;draw();return Math.abs(nx-x)+Math.abs(ny-y)>.002;},reset(){x=0;y=0;draw();eyes.forEach(e=>e.node.removeAttribute('transform'));}};
};
