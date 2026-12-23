import{t as e}from"./three.module-BGJV0_GO.js";import{$r as t,Ar as n,Dr as r,E as i,Fa as a,Fi as o,G as s,Ii as c,Q as l,Qa as ee,Qi as te,Qn as u,Rn as ne,St as d,U as f,Wr as re,Xt as ie,Yt as p,_r as m,ar as ae,bt as oe,do as h,dr as se,ea as ce,ir as le,ka as g,kr as ue,ma as _,no as v,or as y,pa as de,qa as b,ro as x,ta as S,tr as fe}from"./three.core-Dp-eO7LC.js";import{n as C,t as pe}from"./Pass-CKpvEJMp.js";import{t as me}from"./ShaderPass-Kp0xVpu0.js";import{m as w,p as he,r as T}from"./materials-DS33wOat.js";import{wt as ge}from"./ground-BFYPu7jY.js";import{n as _e}from"./season-lRMzwnwe.js";var E={type:`change`},D={type:`start`},O={type:`end`},k=new c,ve=new n,ye=Math.cos(70*fe.DEG2RAD),A=new x,j=2*Math.PI,M={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},N=1e-6,be=class extends l{constructor(e,t=null){super(e,t),this.state=M.NONE,this.target=new x,this.cursor=new x,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:u.ROTATE,MIDDLE:u.DOLLY,RIGHT:u.PAN},this.touches={ONE:g.ROTATE,TWO:g.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new x,this._lastQuaternion=new re,this._lastTargetPosition=new x,this._quat=new re().setFromUnitVectors(e.up,new x(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new _,this._sphericalDelta=new _,this._scale=1,this._panOffset=new x,this._rotateStart=new v,this._rotateEnd=new v,this._rotateDelta=new v,this._panStart=new v,this._panEnd=new v,this._panDelta=new v,this._dollyStart=new v,this._dollyEnd=new v,this._dollyDelta=new v,this._dollyDirection=new x,this._mouse=new v,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=F.bind(this),this._onPointerDown=P.bind(this),this._onPointerUp=I.bind(this),this._onContextMenu=B.bind(this),this._onMouseWheel=R.bind(this),this._onKeyDown=Se.bind(this),this._onTouchStart=z.bind(this),this._onTouchMove=Ce.bind(this),this._onMouseDown=L.bind(this),this._onMouseMove=xe.bind(this),this._interceptControlDown=we.bind(this),this._interceptControlUp=Te.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=M.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents();let e=this.domElement.getRootNode();e.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),e.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(E),this.update(),this.state=M.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;A.copy(t).sub(this.target),A.applyQuaternion(this._quat),this._spherical.setFromVector3(A),this.autoRotate&&this.state===M.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=j:n>Math.PI&&(n-=j),r<-Math.PI?r+=j:r>Math.PI&&(r-=j),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(A.setFromSpherical(this._spherical),A.applyQuaternion(this._quatInverse),t.copy(this.target).add(A),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=A.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new x(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new x(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=A.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(k.origin.copy(this.object.position),k.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(k.direction))<ye?this.object.lookAt(this.target):(ve.setFromNormalAndCoplanarPoint(this.object.up,this.target),k.intersectPlane(ve,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>N||8*(1-this._lastQuaternion.dot(this.object.quaternion))>N||this._lastTargetPosition.distanceToSquared(this.target)>N?(this.dispatchEvent(E),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?j/60/60*this.autoRotateSpeed:j/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){A.setFromMatrixColumn(t,0),A.multiplyScalar(-e),this._panOffset.add(A)}_panUp(e,t){this.screenSpacePanning===!0?A.setFromMatrixColumn(t,1):(A.setFromMatrixColumn(t,0),A.crossVectors(this.object.up,A)),A.multiplyScalar(e),this._panOffset.add(A)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;A.copy(r).sub(this.target);let i=A.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(j*this._rotateDelta.x/t.clientHeight),this._rotateUp(j*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(j*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-j*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(j*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-j*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(j*this._rotateDelta.x/t.clientHeight),this._rotateUp(j*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new v,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function P(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function F(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function I(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(O),this.state=M.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function L(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case u.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=M.DOLLY;break;case u.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=M.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=M.ROTATE}break;case u.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=M.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=M.PAN}break;default:this.state=M.NONE}this.state!==M.NONE&&this.dispatchEvent(D)}function xe(e){switch(this.state){case M.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case M.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case M.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function R(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===M.NONE&&(e.preventDefault(),this.dispatchEvent(D),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(O))}function Se(e){this.enabled!==!1&&this._handleKeyDown(e)}function z(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case g.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=M.TOUCH_ROTATE;break;case g.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=M.TOUCH_PAN;break;default:this.state=M.NONE}break;case 2:switch(this.touches.TWO){case g.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=M.TOUCH_DOLLY_PAN;break;case g.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=M.TOUCH_DOLLY_ROTATE;break;default:this.state=M.NONE}break;default:this.state=M.NONE}this.state!==M.NONE&&this.dispatchEvent(D)}function Ce(e){switch(this._trackPointer(e),this.state){case M.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case M.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case M.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case M.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=M.NONE}}function B(e){this.enabled!==!1&&e.preventDefault()}function we(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function Te(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var Ee={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},V=class extends C{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},De=class extends C{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Oe=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new v);this._width=n.width,this._height=n.height,t=new h(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:p}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new me(Ee),this.copyPass.material.blending=0,this.timer=new a}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}V!==void 0&&(r instanceof V?n=!0:r instanceof De&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new v);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},ke=class extends C{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new f}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},H={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},Ae=class extends C{constructor(){super(),this.isOutputPass=!0,this.uniforms=b.clone(H.uniforms),this.material=new o({name:H.name,uniforms:this.uniforms,vertexShader:H.vertexShader,fragmentShader:H.fragmentShader}),this._fsQuad=new pe(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},s.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},U=new URLSearchParams(location.search),W=U.has(`lite`)?U.get(`lite`)!==`0`:!U.has(`shot`)&&matchMedia(`(pointer: coarse)`).matches&&Math.min(screen.width,screen.height)<700,G=[`map`,`alphaMap`,`normalMap`,`bumpMap`,`emissiveMap`,`roughnessMap`,`aoMap`],K=new WeakSet;function q(e,t){e.traverse(e=>{let n=e;n.isMesh&&t(n,Array.isArray(n.material)?n.material:[n.material])})}function J(e){q(e,(e,t)=>{for(let e of t)for(let t of G){let n=e[t]?.image;if(!(n instanceof HTMLCanvasElement)||K.has(n))continue;K.add(n);let{width:r,height:i}=n,a=Math.min(.5,1024/Math.max(r,i));if(Math.max(r,i)<=512)continue;let o=Math.max(1,Math.round(r*a)),s=Math.max(1,Math.round(i*a)),c=document.createElement(`canvas`);c.width=o,c.height=s;let l=c.getContext(`2d`);l.imageSmoothingQuality=`high`,l.drawImage(n,0,0,o,s),n.width=o,n.height=s,n.getContext(`2d`).drawImage(c,0,0),c.width=c.height=0}})}var Y=function(){this.array=null};function je(e,t){let n=new Set;q(t,e=>{let t=e.geometry;if(e.isInstancedMesh&&(e.computeBoundingSphere(),e.computeBoundingBox()),!n.has(t)&&(n.add(t),t.computeBoundingBox(),t.computeBoundingSphere(),!(t.attributes.position.count<3e3)))for(let e of[...Object.values(t.attributes),t.index])e&&!e.isInterleavedBufferAttribute&&e.onUpload(Y)});let i=new h(1,1),a=new ce,o=new r(-900,900,900,-900,1,3e3);o.position.set(0,1500,0),o.lookAt(0,0,0),o.layers.enableAll(),a.overrideMaterial=new y;let s=e.shadowMap.autoUpdate,c=t.parent;e.shadowMap.autoUpdate=!1,a.add(t),e.setRenderTarget(i),e.render(a,o),e.setRenderTarget(null),a.remove(t),c?.add(t),e.shadowMap.autoUpdate=s,i.dispose(),a.overrideMaterial.dispose()}function X(e,t){J(t),je(e,t)}function Me(e,t){let n=new Set,r=new Set;q(t,(e,t)=>{for(let e of t)for(let t of G){let r=e[t];r?.image instanceof HTMLCanvasElement&&n.add(r)}});for(let t of n)t.anisotropy=Math.min(t.anisotropy,4),e.initTexture(t),r.add(t.image);for(let e of r)e.width=e.height=0}var Ne=new Map;function Pe(n,o={}){let s=new e({antialias:!W,powerPreference:`high-performance`,preserveDrawingBuffer:!!o.preserveDrawingBuffer}),c=()=>Math.min(window.devicePixelRatio,2,Math.sqrt((W?9e5:21e5)/(window.innerWidth*window.innerHeight)));s.setPixelRatio(c()),s.setSize(window.innerWidth,window.innerHeight),s.shadowMap.enabled=!0,s.shadowMap.type=1,s.toneMapping=7,s.toneMappingExposure=1,s.outputColorSpace=te,n.appendChild(s.domElement);let l=new ce;l.background=new f(w.skyHorizon);let u=new de(3e3,32,16),re=new S({side:1,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new f(w.skyTop)},uHor:{value:new f(w.skyHorizon)}},vertexShader:`varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`uniform vec3 uTop, uHor; varying vec3 vP;
      void main(){ float t = smoothstep(-0.05, 0.55, vP.y); gl_FragColor = vec4(mix(uHor, uTop, t), 1.0); }`}),g=new ae(u,re);g.layers.set(1),g.renderOrder=-1,l.add(g);let _=new ue(32,window.innerWidth/window.innerHeight,.5,4e3);_.layers.enable(1),g.onBeforeRender=()=>g.position.copy(_.position);let y=new be(_,s.domElement);y.enableDamping=!0,y.dampingFactor=.06,y.minDistance=2,y.maxDistance=1100,y.maxPolarAngle=Math.PI*.62,y.screenSpacePanning=!0;let b=new ie(15660543,12104346,1.35);l.add(b);let C=new d(16774368,2.3);C.position.copy(T.uSunDirWorld.value).multiplyScalar(400),C.castShadow=!0,C.shadow.mapSize.set(W?2048:4096,W?2048:4096);let E=C.shadow.camera;E.left=-210,E.right=210,E.top=210,E.bottom=-210,E.near=10,E.far=900,C.shadow.bias=-3e-4,C.shadow.normalBias=.05,l.add(C,C.target);let D=[],O=new v;s.getDrawingBufferSize(O);let k=new h(O.x,O.y,{type:p});k.depthTexture=new oe(O.x,O.y),k.depthTexture.type=ee;let ve=new se,ye=_.clone(),A=new Oe(s);A.addPass(new ke(l,_));let j=new me({uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},uRes:{value:O.clone()},uNear:{value:_.near},uFar:{value:_.far},uInk:{value:new f(w.outline)},uThick:{value:1.2},uFocus:{value:60}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
      uniform sampler2D tDiffuse, tNormal, tDepth; uniform vec2 uRes; uniform float uNear, uFar, uThick, uFocus; uniform vec3 uInk;
      varying vec2 vUv;
      float lin(float d){ float z = d * 2.0 - 1.0; return (2.0 * uNear * uFar) / (uFar + uNear - z * (uFar - uNear)); }
      void main(){
        vec4 base = texture2D(tDiffuse, vUv);
        vec2 px = uThick / uRes;
        float d0 = lin(texture2D(tDepth, vUv).r);
        vec4 g0 = texture2D(tNormal, vUv); vec3 n0 = g0.xyz;
        float leaf = 1.0 - smoothstep(0.1, 0.2, abs(g0.a - 0.5)); // 枝叶片（core/leafCards.ts 写 a = 0.5）：叶缘墨线减淡，随距离消失
        float dEdge = 0.0, nEdge = 0.0;
        vec2 offs[4]; offs[0]=vec2(px.x,0.); offs[1]=vec2(-px.x,0.); offs[2]=vec2(0.,px.y); offs[3]=vec2(0.,-px.y);
        for (int i = 0; i < 4; i++) {
          float d = lin(texture2D(tDepth, vUv + offs[i]).r);
          dEdge += max(0.0, d - d0);
          vec3 n = texture2D(tNormal, vUv + offs[i]).xyz;
          nEdge += length(n - n0);
        }
        float dThr = 0.012 * d0 + 0.05;
        float e = max(smoothstep(dThr, dThr * 2.0, dEdge), smoothstep(0.55, 0.9, nEdge));
        if (texture2D(tDepth, vUv).r >= 0.99999) e = 0.0;
        float fade = 1.0 - 0.7 * smoothstep(uFocus * 1.2, uFocus * 2.6, d0);
        e *= mix(1.0, 0.55 * (1.0 - smoothstep(12.0, 45.0, d0)), leaf);
        vec3 ink = mix(base.rgb * 0.45, uInk, 0.55 * (1.0 - 0.8 * leaf));
        gl_FragColor = vec4(mix(base.rgb, ink, e * 0.85 * fade), base.a);
      }`}),M=new v(Math.max(1,Math.ceil(O.x/2)),Math.max(1,Math.ceil(O.y/2))),N={type:p,format:t,minFilter:m,magFilter:m,depthBuffer:!1},P=new h(M.x,M.y,N),F=new h(M.x,M.y,N),I=new h(O.x,O.y,{...N,format:t});T.tAO.value=I.texture;let L=`void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }`,xe=new S({uniforms:{tDepth:{value:k.depthTexture},tNormal:{value:k.texture},uProj:{value:_.projectionMatrix},uProjInv:{value:_.projectionMatrixInverse},uRes:{value:O},uRadius:T.uAORadius,uMinPx:T.uAOMinPx,uContactR:{value:.22},uShape:T.uAOShape,uContactOn:T.uContact},vertexShader:L,fragmentShader:`
      uniform sampler2D tDepth, tNormal; uniform mat4 uProj, uProjInv; uniform vec2 uRes; uniform float uRadius, uMinPx, uContactR, uShape, uContactOn;
      vec3 vpos(ivec2 p, float d) { vec4 v = uProjInv * vec4((vec2(p) + 0.5) / uRes * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return v.xyz / v.w; }
      void main(){
        ivec2 hp = ivec2(gl_FragCoord.xy), lim = ivec2(uRes) - 1;
        ivec2 p = min(hp * 2, lim);
        float d = texelFetch(tDepth, p, 0).r;
        if (d >= 0.99999) { gl_FragColor = vec4(0.0, 1e4, 0.0, 1.0); return; }
        vec3 P = vpos(p, d), P0 = P;
        vec3 N = normalize(texelFetch(tNormal, p, 0).xyz * 2.0 - 1.0);
        float z = -P.z;
        float pxm = uProj[1][1] * 0.5 * uRes.y / z;      // 每米多少像素
        float R = uRadius, rpx = R * pxm;
        float maxPx = 0.12 * uRes.y;
        if (rpx < uMinPx) { rpx = uMinPx; R = rpx / pxm; }   // 远处：半径至少几像素（全景里楼脚、檐下）
        if (rpx > maxPx) { rpx = maxPx; R = rpx / pxm; }     // 贴脸时限制屏幕半径（缓存与噪点）
        P += N * (0.015 * R);                                 // 沿法线微抬（按半径比例）：平地掠射角不因深度量化自遮
        float ign = fract(52.9829189 * fract(dot(vec2(hp), vec2(0.06711056, 0.00583715))));
        float occ = 0.0;
        // 仰角门槛：第一轮 0.12（约 7°）。台阶整段是约 27° 的斜面、半径 1 m 跨好几级 → 每个点都"被上面的台阶挡住"，
        // A3A1 正门台阶间接光只剩约一半（AO ≈ 0.5），照片里台阶是均匀的浅灰蓝。门槛提到 0.3（约 17°）并按 1/(1 − 门槛) 归一：
        // 陡的遮挡（墙脚、凳脚、檐下，c ≈ 0.7–1）基本不变，缓坡 / 台阶斜面（c ≈ 0.5）减到约 2/3。
        float hb = 0.12 + 0.18 * uShape, hk = 0.88 / (1.0 - hb);
        for (int i = 0; i < 12; i++) {
          float a = (float(i) + ign) / 12.0;
          float ang = float(i) * 2.39996 + ign * 6.2831853;
          float r = rpx * (0.08 + 0.92 * a * a);
          ivec2 q = clamp(p + ivec2(round(vec2(cos(ang), sin(ang)) * r)), ivec2(0), lim);
          float dq = texelFetch(tDepth, q, 0).r;
          if (dq >= 0.99999) continue;
          vec3 v = vpos(q, dq) - P;
          float vv = dot(v, v);
          float c = dot(v, N) * inversesqrt(vv + 1e-6);
          // 低矮遮挡（高出切平面 < 约 0.5 R：台阶踢面 0.15 m、整段台阶斜面、路缘）按高度减权 —— 每级台阶内角都被下一级踢面算一次、叠起来整片发暗；
          // 这些近处小凹角改由下面的接触阴影画一道细线
          float hw = mix(1.0, smoothstep(0.08, 0.5, dot(v, N) / R), uShape);
          occ += max(c - hb, 0.0) * hk * hw * (1.0 - smoothstep(0.35, 1.0, vv / (R * R))); // 半径内大半等权，边缘淡出（超出半径的前景不算 → 无黑晕）
        }
        // 接触阴影：约 uContactR 米内的近场遮蔽（石凳 / 长凳 / 花盆 / 电话亭脚下、墙脚）。主采样按半径 1 m 分布，近处样本太少 → 另取 6 个。
        // 远处（半径不到 1.5 半分辨率像素）不算，否则每条棱都描一圈
        float cocc = 0.0;
        float rcp = uContactR * pxm * 0.5;                    // 半分辨率像素
        if (rcp > 1.5 && uContactOn > 0.0) {
          rcp = min(rcp, maxPx);
          float Rc = 2.0 * rcp / pxm;
          vec3 Pc = P0 + N * (0.04 * Rc);
          for (int i = 0; i < 6; i++) {
            float a = (float(i) + fract(ign + 0.37)) / 6.0;
            float ang = float(i) * 2.39996 + ign * 4.1 + 1.3;
            ivec2 q = clamp(p + ivec2(round(vec2(cos(ang), sin(ang)) * rcp * 2.0 * (0.25 + 0.75 * a))), ivec2(0), lim);
            float dq = texelFetch(tDepth, q, 0).r;
            if (dq >= 0.99999) continue;
            vec3 v = vpos(q, dq) - Pc;
            float vv = dot(v, v);
            float c = dot(v, N) * inversesqrt(vv + 1e-6);
            cocc += max(c - 0.25, 0.0) * (1.0 - smoothstep(0.5, 1.0, vv / (Rc * Rc)));
          }
          cocc /= 6.0 * 0.75;
        }
        gl_FragColor = vec4(occ / (12.0 * 0.88), z, cocc, 1.0);
      }`,depthTest:!1,depthWrite:!1}),R=new S({uniforms:{tAO:{value:null},uDir:{value:new v(1,0)},uSize:{value:M}},vertexShader:L,fragmentShader:`
      uniform sampler2D tAO; uniform vec2 uDir, uSize;
      void main(){
        ivec2 p = ivec2(gl_FragCoord.xy), lim = ivec2(uSize) - 1;
        vec3 c = texelFetch(tAO, p, 0).rgb;
        float s = c.r, sc = c.b, ws = 1.0, wc = 1.0, tol = 0.02 * c.g + 0.05;
        for (int i = -4; i <= 4; i++) {
          if (i == 0) continue;
          vec3 t = texelFetch(tAO, clamp(p + ivec2(uDir * float(i)), ivec2(0), lim), 0).rgb;
          float w = exp(-float(i * i) / 12.5) * max(0.0, 1.0 - abs(t.g - c.g) / tol);
          s += t.r * w; ws += w;
          if (abs(i) <= 2) { sc += t.b * w; wc += w; } // 接触阴影只做窄模糊（保持细线）
        }
        gl_FragColor = vec4(s / ws, c.g, sc / wc, 1.0);
      }`,depthTest:!1,depthWrite:!1}),Se=new S({uniforms:{tAO:{value:P.texture},tDepth:{value:k.depthTexture},tNormal:{value:k.texture},uSize:{value:M},uRes:{value:O},uNear:{value:_.near},uFar:{value:_.far},uInt:T.uAOIntensity,uContactK:{value:6}},vertexShader:L,fragmentShader:`
      uniform sampler2D tAO, tDepth, tNormal; uniform vec2 uSize, uRes; uniform float uNear, uFar, uInt, uContactK;
      float linz(float d) { return (2.0 * uNear * uFar) / (uFar + uNear - (d * 2.0 - 1.0) * (uFar - uNear)); }
      void main(){
        ivec2 X = ivec2(gl_FragCoord.xy);
        float d = texelFetch(tDepth, X, 0).r;
        if (d >= 0.99999) { gl_FragColor = vec4(1.0, 1e4, 0.0, 0.0); return; }
        float z = (2.0 * uNear * uFar) / (uFar + uNear - (d * 2.0 - 1.0) * (uFar - uNear));
        ivec2 i0 = X / 2, lim = ivec2(uSize) - 1;
        vec2 f = vec2(X - i0 * 2) * 0.5;
        float s = 0.0, sc = 0.0, ws = 0.0;
        for (int k = 0; k < 4; k++) {
          ivec2 o = ivec2(k & 1, k >> 1);
          vec3 t = texelFetch(tAO, min(i0 + o, lim), 0).rgb;
          float b = (o.x == 1 ? f.x : 1.0 - f.x) * (o.y == 1 ? f.y : 1.0 - f.y) + 0.02;
          float w = b / (abs(t.g - z) + 0.004 * z + 0.01);
          s += t.r * w; sc += t.b * w; ws += w;
        }
        float occ = s / ws;
        // 枝叶片（法线图 a = 0.5）：面片互相穿插，屏幕空间遮蔽会在每丛中心糊出黑斑 → 只留三成（冠内暗部由 core/leafCards.ts 按冠内深度给）
        float leaf = 1.0 - smoothstep(0.1, 0.2, abs(texelFetch(tNormal, X, 0).a - 0.5));
        occ *= 1.0 - 0.7 * leaf;
        float cont = (1.0 - leaf) * clamp(sc / ws * uContactK, 0.0, 1.0) * (1.0 - smoothstep(30.0, 70.0, z));
        // 凸棱：左右 / 上下 2 像素处视空间法线之差（凸棱处法线向外张开 → 正）；深度跳变（轮廓）处不算。只在近处用（远处一律 2 像素宽会把每条小棱都描亮）
        ivec2 lim2 = ivec2(uRes) - 1, dx = ivec2(2, 0), dy = ivec2(0, 2);
        ivec2 xl = clamp(X - dx, ivec2(0), lim2), xr = clamp(X + dx, ivec2(0), lim2), yd = clamp(X - dy, ivec2(0), lim2), yu = clamp(X + dy, ivec2(0), lim2);
        float tolz = 0.02 * z + 0.03;
        float ok = step(abs(linz(texelFetch(tDepth, xl, 0).r) - z), tolz) * step(abs(linz(texelFetch(tDepth, xr, 0).r) - z), tolz)
                 * step(abs(linz(texelFetch(tDepth, yd, 0).r) - z), tolz) * step(abs(linz(texelFetch(tDepth, yu, 0).r) - z), tolz);
        float cv = (texelFetch(tNormal, xr, 0).x - texelFetch(tNormal, xl, 0).x) + (texelFetch(tNormal, yu, 0).y - texelFetch(tNormal, yd, 0).y);
        cv = clamp(cv * 2.0, -1.0, 1.0) * ok * (1.0 - leaf) * (1.0 - smoothstep(25.0, 60.0, z));
        gl_FragColor = vec4(1.0 - 0.5 * (1.0 - exp(-1.6 * occ * uInt)), z, cv, cont * 0.55); // 最多压到一半：直线减会把墙角、管边、石缝压成黑糊糊的晕（1871、BD64、6F19 照片里只有淡影）
      }`,depthTest:!1,depthWrite:!1}),z=new pe(xe);function Ce(){T.uAOOn.value<1.5&&(T.uAOOn.value=+(T.uAOIntensity.value>0)),T.uAOOn.value&&(Se.uniforms.uNear.value=_.near,Se.uniforms.uFar.value=_.far,z.material=xe,s.setRenderTarget(P),z.render(s),z.material=R,R.uniforms.tAO.value=P.texture,R.uniforms.uDir.value.set(1,0),s.setRenderTarget(F),z.render(s),R.uniforms.tAO.value=F.texture,R.uniforms.uDir.value.set(0,1),s.setRenderTarget(P),z.render(s),z.material=Se,s.setRenderTarget(I),z.render(s))}let B=W?512:1024,we={type:p,minFilter:m,magFilter:m},Te=new h(B,B,{...we,depthBuffer:!0}),Ee=new h(B,B,{...we,depthBuffer:!0}),V={type:p,minFilter:ne,magFilter:ne,depthBuffer:!1},De=new h(B,B,V),H=new h(B,B,V),U=new h(B,B,V),G=new S({uniforms:{tSrc:{value:null},uDir:{value:new v(1,0)},uAll:{value:0}},vertexShader:L,fragmentShader:`
      uniform sampler2D tSrc; uniform vec2 uDir; uniform float uAll;
      void main(){
        ivec2 p = ivec2(gl_FragCoord.xy), lim = ivec2(${B} - 1);
        vec4 c = texelFetch(tSrc, p, 0);
        vec4 s = vec4(0.0); float ws = 0.0;
        for (int i = -6; i <= 6; i++) {
          vec4 t = texelFetch(tSrc, clamp(p + ivec2(uDir * float(i * 2)), ivec2(0), lim), 0);
          float w = exp(-float(i * i) / 18.0);
          s += t * w; ws += w;
        }
        s /= ws;
        gl_FragColor = uAll > 0.5 ? s : vec4(c.r, s.g, c.b, c.a); // 四象限图全模糊（墙前取样点落在壁柱 / 凹进里也不出条纹）
      }`,depthTest:!1,depthWrite:!1});T.tSkyVis.value=De.texture,T.tSkyVisQ.value=H.texture;let K=new S({side:2,vertexShader:`varying float vY; void main(){ vec4 w = vec4(position, 1.0);
#ifdef USE_INSTANCING
      w = instanceMatrix * w;
#endif
#ifdef USE_BATCHING
      w = batchingMatrix * w;
#endif
      w = modelMatrix * w; vY = w.y; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying float vY; uniform float uLeaf; void main(){ gl_FragColor = vec4(vY, uLeaf, 0.0, 1.0); }`,uniforms:{uLeaf:{value:0}}}),q=K.clone();q.uniforms.uLeaf.value=1,q.depthFunc=3;let J=new S({uniforms:{tH:{value:Te.texture},tG:{value:Ee.texture},uTexel:{value:.4},uMode:{value:0}},vertexShader:L,fragmentShader:`
      uniform sampler2D tH, tG; uniform float uTexel, uMode;
      const int N = ${B};
      float hAt(ivec2 p) { vec4 h = texelFetch(tH, clamp(p, ivec2(0), ivec2(N - 1)), 0); return h.a > 0.5 ? h.r : -1e4; }
      float leafAt(ivec2 p) { return texelFetch(tH, clamp(p, ivec2(0), ivec2(N - 1)), 0).g; }
      const float TC = 0.12;                         // 树冠透过的天光比例（缝隙）
      float gAt(ivec2 p, float h) { vec4 g = texelFetch(tG, clamp(p, ivec2(0), ivec2(N - 1)), 0); return g.a > 0.5 ? g.r : h; }
      void main(){
        ivec2 p = ivec2(gl_FragCoord.xy);
        float H = hAt(p);
        if (H < -1e3) { gl_FragColor = uMode > 0.5 ? vec4(1.0) : vec4(-1e4, 1.0, -1e4, 1.0); return; }
        float G = gAt(p, H);
        bool cov = H - G > 2.0;
        float lf = leafAt(p);
        float hb = clamp(0.45 * (H - G), 1.5, 5.0);
        float yr = H + 0.1;
        vec4 q = vec4(0.0), qw = vec4(0.0);
        float under = 0.0;
        for (int i = 0; i < 16; i++) {
          float ang = (float(i) + 0.5) * 0.3926991;
          vec2 dv = vec2(cos(ang), sin(ang));       // 纹理 +x = 世界 +x（东），纹理 +y = 世界 −z（北）
          float m = 0.0, dex = -1.0;
          for (int j = 0; j < 14; j++) {
            float d = 0.4 * pow(1.38, float(j));    // 0.4 … 26 m
            ivec2 qp = p + ivec2(round(dv * d / uTexel));
            float hq = hAt(qp);
            float dh = hq - yr;
            if (dh > 0.0) m = max(m, dh * dh / (dh * dh + d * d) * (1.0 - TC * leafAt(qp))); // sin² 仰角 = 这一方位切片被挡掉的余弦加权份额（树冠打折）
            if (cov && dex < 0.0 && hq - gAt(qp, hq) < 2.0) dex = d;
          }
          float v = 1.0 - m;
          // 象限权重：E = +x、N = +y、W = −x、S = −y（各方向按 cos 分到相邻象限）
          vec4 w = max(vec4(dv.x, dv.y, -dv.x, -dv.y), 0.0);
          q += w * v; qw += w;
          float de = dex < 0.0 ? 30.0 : dex;
          under += hb * hb / (hb * hb + de * de);    // 从冠下净空漏进来的那条地平带（sin² 仰角）
        }
        if (uMode > 0.5) { gl_FragColor = q / qw; return; }
        float t0 = mix(0.05, TC, lf);                // 冠下：缝隙透光（楼的雨棚 / 挑檐几乎不透）+ 冠下净空漏进来的侧光
        float vU = cov ? t0 + (1.0 - t0) * under / 16.0 : (q.x + q.y + q.z + q.w) / (qw.x + qw.y + qw.z + qw.w);
        gl_FragColor = vec4(H, vU, G, 1.0);
      }`,depthTest:!1,depthWrite:!1}),Y=!0,je=-1,X=!0,Me=!1,Pe=-1,Fe=-1,Ie=-1,Le=-1,Re=typeof location<`u`&&/[?&]shot\b/.test(location.search),ze=new x,Be=new x;function Ve(){let e=_.position.distanceTo(y.target)>200,t=C.shadow.camera.right,n=X||Re||!e||!Me||$.frames<10||$.frames%3==0||Pe!==l.children.length||Fe!==t||Ie!==C.intensity||Le!==C.shadow.intensity||!ze.equals(T.uSunDirWorld.value)||Be.distanceTo(y.target)>5,r=W&&(X||$.frames<10||Pe!==l.children.length||Fe!==t||Ie!==C.intensity||Le!==C.shadow.intensity||!ze.equals(T.uSunDirWorld.value)||Be.distanceTo(y.target)>t*.1);return W&&!r?!1:(Me=e,n&&(X=!1,Pe=l.children.length,Fe=t,Ie=C.intensity,Le=C.shadow.intensity,ze.copy(T.uSunDirWorld.value),Be.copy(y.target)),n)}_e(()=>{Y=X=!0});let He=0,Ue=0;typeof window<`u`&&(window.__skyVis={get count(){return He},get ms(){return Ue},redo:()=>{Y=!0}});function We(){Y=!1,He++;let e=performance.now(),t=s.getRenderTarget(),n=s.getClearColor(new f),a=s.getClearAlpha(),o=l.background,c=s.shadowMap.autoUpdate,ee=[],te=[],u=[],ne=s.autoClear;try{let t=new i,n=new i;l.traverseVisible(e=>{let r=e;if(e.userData.noSnowShelter===!0||e.layers.isEnabled(0)&&(e.isLine||e.isPoints||e.isSprite)||e.name.startsWith(`tod_`)){ee.push(e);return}if(!r.isMesh||!e.layers.isEnabled(0)||e===g)return;let i=Array.isArray(r.material)?r.material:[r.material];i.some(e=>e.userData.leafKind)&&u.push(r),i.some(e=>e.allowOverride===!1)&&(te.push([r,r.material]),r.material=K),n.setFromObject(e),isFinite(n.min.x)&&n.max.x-n.min.x<2e3&&t.union(n)});for(let e of ee)e.visible=!1;if(t.isEmpty())return;let a=t.getSize(new x),o=t.getCenter(new x),c=Math.max(a.x,a.z)/2+2,d=new r(-c,c,c,-c,1,a.y+40);d.position.set(o.x,t.max.y+20,o.z),d.up.set(0,0,-1),d.lookAt(o.x,t.min.y,o.z),d.updateMatrixWorld(),d.layers.set(0),T.uSkyVisRect.value.set(o.x-c,o.z+c,2*c,2*c),J.uniforms.uTexel.value=2*c/B,l.background=null,s.shadowMap.autoUpdate=!1,s.setClearColor(0,0),l.overrideMaterial=K,s.setRenderTarget(Te),s.clear(),s.render(l,d),l.overrideMaterial=null,s.autoClear=!1;for(let e of u){let t=e.material;e.material=q,s.render(e,d),e.material=t}s.autoClear=ne,l.overrideMaterial=K,s.setRenderTarget(Ee),s.clear();let f=l.getObjectByName(`terrain`);f?.visible&&s.render(f,d),l.overrideMaterial=null,z.material=J,J.uniforms.uMode.value=0,s.setRenderTarget(De),z.render(s),J.uniforms.uMode.value=1,s.setRenderTarget(H),z.render(s),z.material=G;for(let[e,t]of[[De,0],[H,1]])G.uniforms.uAll.value=t,G.uniforms.tSrc.value=e.texture,G.uniforms.uDir.value.set(1,0),s.setRenderTarget(U),z.render(s),G.uniforms.tSrc.value=U.texture,G.uniforms.uDir.value.set(0,1),s.setRenderTarget(e),z.render(s);T.uSkyVisOn.value=1,s.getContext().finish(),Ue=performance.now()-e}finally{for(let[e,t]of te)e.material=t;for(let e of ee)e.visible=!0;s.autoClear=ne,l.overrideMaterial=null,l.background=o,s.shadowMap.autoUpdate=c,s.setClearColor(n,a),s.setRenderTarget(t)}}j.uniforms.tNormal.value=k.texture,j.uniforms.tDepth.value=k.depthTexture,A.addPass(j);let Ge=new me({uniforms:{tDiffuse:{value:null},uLift:{value:new f(w.haze)},uRes:{value:O.clone()}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`uniform sampler2D tDiffuse; uniform vec3 uLift; uniform vec2 uRes; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
      void main(){
        vec4 c = texture2D(tDiffuse, vUv);
        vec3 col = mix(c.rgb, uLift, 0.04);
        vec2 px = vUv * uRes;
        float grain = n(px * 0.9) * 0.5 + n(px * 0.23) * 0.5;
        col *= 1.0 - 0.025 * (grain - 0.5);
        float v = smoothstep(1.35, 0.45, length(vUv - 0.5));
        col = mix(col * 0.95, col, v);
        gl_FragColor = vec4(col, c.a);
      }`});A.addPass(Ge),A.addPass(new Ae);function Ke(){let e=window.innerWidth,t=window.innerHeight;_.aspect=e/t,_.updateProjectionMatrix();let n=c();s.getPixelRatio()!==n&&(s.setPixelRatio(n),A.setPixelRatio(n)),s.setSize(e,t),A.setSize(e,t),s.getDrawingBufferSize(O),k.setSize(O.x,O.y),M.set(Math.max(1,Math.ceil(O.x/2)),Math.max(1,Math.ceil(O.y/2))),P.setSize(M.x,M.y),F.setSize(M.x,M.y),I.setSize(O.x,O.y),j.uniforms.uRes.value.copy(O),Ge.uniforms.uRes.value.copy(O)}window.addEventListener(`resize`,Ke);let Z=T.uSunDirWorld.value,qe=new le().lookAt(Z,new x,new x(0,1,0)),Je=qe.clone().invert(),Q=new x,Ye=-1,Xe=Z.clone();function Ze(){Xe.equals(Z)||(Xe.copy(Z),qe.lookAt(Z,new x,Math.abs(Z.y)>.999?new x(0,0,1):new x(0,1,0)),Je.copy(qe).invert());let e=_.position.distanceTo(y.target),t=fe.clamp(e*1.1,25,210);Math.abs(t-Ye)>Ye*.08&&(Ye=t,E.left=-t,E.right=t,E.top=t,E.bottom=-t,E.updateProjectionMatrix());let n=2*Ye/C.shadow.mapSize.x;Q.copy(y.target).applyMatrix4(Je),Q.x=Math.round(Q.x/n)*n,Q.y=Math.round(Q.y/n)*n,Q.applyMatrix4(qe),C.target.position.copy(Q),C.position.copy(Q).addScaledVector(Z,400),C.target.updateMatrixWorld()}let Qe=0,$e=new x;if(W)for(let e of[`pointerdown`,`pointermove`,`pointerup`,`touchmove`,`wheel`,`input`,`resize`,`keydown`])window.addEventListener(e,()=>{Qe=performance.now()},{passive:!0});let et=new a,tt=new x,$={scene:l,camera:_,renderer:s,controls:y,sun:C,hemi:b,sky:g,frames:0,post:{ink:j.uniforms.uInk.value,lift:Ge.uniforms.uLift.value},gbuf:{normal:k.texture,depth:k.depthTexture,size:O,mat:ve},composer:A,passes:{outline:j,grade:Ge},shared:T,onUpdate(e){D.push(e)},start(){s.setAnimationLoop(()=>{et.update();let e=Math.min(et.getDelta(),.05),t=et.getElapsed();T.uTime.value=t;let n=y.update();if(W){let e=performance.now();if((n||$.frames<12||T.uSunDirWorld.value.distanceToSquared($e)>1e-10)&&(Qe=e,$e.copy(T.uSunDirWorld.value)),e-Qe>1500)return}let r=ge(_.position.x,_.position.z);_.position.y<r+.4&&_.position.y>r-.5&&(_.position.y=r+.4),j.uniforms.uFocus.value=_.position.distanceTo(y.target),j.uniforms.uNear.value=_.near,j.uniforms.uFar.value=_.far;for(let n of D)try{n(e,t)}catch(e){console.error(e),D.splice(D.indexOf(n),1)}Ze(),_.updateMatrixWorld(),tt.copy(T.uSunDirWorld.value).transformDirection(_.matrixWorldInverse),T.uSunDirView.value.copy(tt),ye.copy(_),ye.layers.set(0);let i=l.background;l.background=null,l.overrideMaterial=ve,s.setRenderTarget(k),s.setClearColor(0,0),s.clear(),s.shadowMap.autoUpdate=!1;for(let[e,t]of Ne)e.userData.gbufPrev=e.material,e.material=t;s.render(l,ye);for(let e of Ne.keys())e.material=e.userData.gbufPrev;s.shadowMap.autoUpdate=!0,l.overrideMaterial=null,l.background=i,l.children.length!==je&&(je=l.children.length,Y=!0),Y&&We(),Ce(),he(C,b),s.setRenderTarget(null),s.shadowMap.autoUpdate=Ve(),A.render(e),s.shadowMap.autoUpdate=!0,$.frames++})}};return $}export{X as a,Me as i,Pe as n,W as r,Ne as t};