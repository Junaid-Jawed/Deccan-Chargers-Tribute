import * as T from 'three';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';


function enforceDevicePolicy() {
      const isMobilePhone = /Android|webOS|iPhone|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      if (isMobilePhone) {
            document.querySelector('.sorry').classList.add('active');
            document.body.classList.add('mobile-locked');
            throw new Error("Mobile hardware detected. WebGL rendering sequence aborted.");
      }
}


enforceDevicePolicy();



lucide.createIcons();


const scene=new T.Scene();

const camera=new T.PerspectiveCamera(45,window.innerWidth/window.innerHeight,0.0001,1000);
camera.position.z=7.3;
camera.position.x=2.6;
camera.lookAt(0,0.1,0);
const cameraGrp=new T.Group();
cameraGrp.add(camera);
scene.add(cameraGrp)


//=======================================textures loading=====================================
const textureLoader=new T.TextureLoader();
const imageRussel=textureLoader.load('./assets/images/wp9880162-ipl-kkr-team-wallpapers.jpg')
imageRussel.colorSpace=T.SRGBColorSpace;

const totalPlates=7;
const radius=1;
const angleSpacing=(2*Math.PI)/totalPlates;

const points=[];
for(let i=0;i<5;i++){
      points.push(new T.Vector2(5, i*0.5))
}
const geometry=new T.LatheGeometry(points,40,0,(2*Math.PI)/totalPlates*0.92);
const material=new T.MeshStandardMaterial({
      side:T.DoubleSide,
      roughness:0.3,
      metalness:0.86,
      map:imageRussel});
const disc1=new T.Mesh(geometry,material);

// --------------------------------------------lightssssss-------------------------------------------------
const spotLight = new T.SpotLight(0xffffff, 38, 5, Math.PI/4,0.1,0);
spotLight.position.set(2.6, 2, 5.5);
const spotLightTarget = new T.Object3D();
spotLightTarget.position.set(2.2, 0, 5);
scene.add(spotLightTarget);
spotLight.target = spotLightTarget;
scene.add(spotLight);
const ambientLight=new T.AmbientLight(0xffffff,2)
scene.add(ambientLight)
const sec4SpotlightTarget=new T.Object3D()
sec4SpotlightTarget.position.set(-0.3,-0.3,3);
scene.add(sec4SpotlightTarget)
const sec4Spotlight=new T.SpotLight(0xffffff,293,3.5,Math.PI/8,0.2);
sec4Spotlight.position.set(-0.3,2.8,3);
sec4Spotlight.target=sec4SpotlightTarget;

scene.add(sec4Spotlight)
const directionalLight=new T.DirectionalLight(0xffffff,0)
directionalLight.position.set(3,.3,0)
scene.add(directionalLight)
//--------------------------------------------------------------------------------------------------------------
//cursor magic 
let cursor={x:0,y:0}
window.addEventListener('mousemove',(event)=>{
      cursor.x=((event.clientX/window.innerWidth)-0.5)*0.07;
      cursor.y=-(event.clientY/window.innerHeight-0.5)*0.07;
})

//Rotating carousel
const disc2=disc1.clone();
disc2.material=disc2.material.clone();
const dhoniIMG=textureLoader.load('./assets/images/858975-ipl-2021-final-in-picture-csk-vs-kkr-chennai-super-kings-storm-to-fourth-title.jpg');
dhoniIMG.colorSpace=T.SRGBColorSpace;
disc2.material.map=dhoniIMG;
disc2.material.needsUpdate=true;

const disc3=disc1.clone();
disc3.material=disc3.material.clone();
const rrImage=textureLoader.load('./assets/images/wp8938659-ipl-rr-wallpapers.jpg');
rrImage.colorSpace=T.SRGBColorSpace;
disc3.material.map=rrImage;

const disc4=disc1.clone();
disc4.material=disc4.material.clone();
const srhImage=textureLoader.load('./assets/images/wp4880058-david-warner-ipl-wallpapers.jpg');
srhImage.colorSpace=T.SRGBColorSpace;
disc4.material.map=srhImage;

const disc5=disc1.clone();
disc5.material=disc5.material.clone();
const miImage=textureLoader.load('./assets/images/wp8769634-mumbai-indians-team-wallpapers.jpg');
miImage.colorSpace=T.SRGBColorSpace;
disc5.material.map=miImage;

const disc6=disc1.clone();
disc6.material=disc6.material.clone();
const rcbImage=textureLoader.load('./assets/images/wp15801250-rcb-trophy-wallpapers.jpg');
rcbImage.colorSpace=T.SRGBColorSpace;
disc6.material.map=rcbImage;

const disc7=disc1.clone();
disc7.material=disc7.material.clone();
const gtImage=textureLoader.load('./assets/images/wp11073289-gujrat-titans-wallpapers.jpg')
gtImage.colorSpace=T.SRGBColorSpace;
disc7.material.map=gtImage;

const discArray=[disc1,disc2,disc3,disc4,disc5,disc6,disc7];
const pivotGroup=new T.Group();
pivotGroup.position.set(0,0,0);
pivotGroup.position.y=-0.8;

const pivotGrpMaxProultra$k=new T.Group();

pivotGrpMaxProultra$k.add(pivotGroup);
// pivotGrpMaxProultra$k.rotation.y=Math.PI/2-0.1;
pivotGrpMaxProultra$k.rotation.z=-0.1;
scene.add(pivotGrpMaxProultra$k)


discArray.forEach((plate,index)=>{
            const angle= index *angleSpacing;
            
            // plate.position.x=Math.cos(angle)*radius;
            // plate.position.z=Math.sin(angle)*radius;
            // plate.rotation.y=-angle+Math.PI/2;
            plate.position.set(0,0,0);
            plate.rotation.y=angle;
            pivotGroup.add(plate)
}
)



const canvas=document.querySelector('canvas');
const renderer=new T.WebGLRenderer({
      canvas:canvas,
      antialias:true,
      alpha:true,
      physicallyCorrectLights: true
});
renderer.setSize(window.innerWidth,window.innerHeight);

renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
window.addEventListener('resize', () => {
      
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

//========================gsap scroll magic===================================================================

gsap.to(pivotGrpMaxProultra$k.position,{
      y:2,
      scrollTrigger:{
            trigger:'#sec-two',
            start:'top bottom',
            end:'center bottom',
            scrub:1,
            onLeave:()=>{
                  pivotGrpMaxProultra$k.visible=false;
},
            onEnterBack:()=>{
                  pivotGrpMaxProultra$k.visible=true;
            }
      }
})



//=========================================================================================================
//=========================================Section 3 gsap magic============================================



const adamImage=textureLoader.load('./assets/images/Carousel-bg/185144_imgupscaler.ai_General_2K.jpg')
adamImage.colorSpace=T.SRGBColorSpace;
const plate1=new T.Mesh(
      new T.PlaneGeometry(2,2,82,82),
      new T.MeshBasicMaterial({map:adamImage})
)
plate1.position.set(5.5,-4,0)
scene.add(plate1);

const sharmaImage=textureLoader.load('./assets/images/Carousel-bg/sharma_1397995c_imgupscaler.ai_Enhancer_2K.jpg');
sharmaImage.colorSpace=T.SRGBColorSpace;
const plate2=new T.Mesh(
      new T.PlaneGeometry(2,2,82,82),
      new T.MeshBasicMaterial({map:sharmaImage})
)
plate2.position.set(5.5,-4,0)
scene.add(plate2);

const steynImage=textureLoader.load('./assets/images/Carousel-bg/cricket-ind-rsa_2d8faf02-e95a-11e7-ad70-11504944e689_1639648438649.jpg')
steynImage.colorSpace=T.SRGBColorSpace;
const plate3=new T.Mesh(
      new T.PlaneGeometry(2,2,82,82),
      new T.MeshBasicMaterial({map:steynImage})
)
plate3.position.set(5.5,-4,0)
scene.add(plate3);

const andrewImage=textureLoader.load('./assets/images/Carousel-bg/amdrew.jpg');
andrewImage.colorSpace=T.SRGBColorSpace;
const plate4=new T.Mesh(
      new T.PlaneGeometry(2,2,82,82),
      new T.MeshBasicMaterial({map:andrewImage})
)
plate4.position.set(5.5,-4,0)
scene.add(plate4);



let myUniforms = {
      uTime: { value: 0 },
      uMouse: { value: new T.Vector2(-1000, -1000) }, 
      uClickTime: { value:0}
};


const allPlates = [plate1, plate2, plate3, plate4];

// 3. The Shader Injection Loop
allPlates.forEach((plate) => {
      plate.material.onBeforeCompile = (shader) => {
            shader.uniforms.uTime = myUniforms.uTime;
            shader.uniforms.uMouse = myUniforms.uMouse;
            shader.uniforms.uClickTime = myUniforms.uClickTime;
            // 1. Vertex Shader
            shader.vertexShader = shader.vertexShader.replace(
                  '#include <common>',
                  `
            #include <common> 
            uniform float uTime;
            uniform vec2 uMouse;
            uniform float uClickTime;
            varying float vDisplacement; 
            `
            );

            // 2. Vertex Shader
            shader.vertexShader = shader.vertexShader.replace(
                  '#include <begin_vertex>',
                  `
            #include <begin_vertex> 
          
            float dist = distance(uv, uMouse);
            float damping = smoothstep(0.4, 0.0, dist);
            float newDamp=1.0-smoothstep(0.0,2.0,uTime-uClickTime);
           
            float rawWave = sin(dist * 40.0 - uTime * 15.0);
          
            float pulse = rawWave * damping * 0.15 * newDamp;
            
            
            transformed += normal * pulse;
            
            
            vDisplacement = rawWave * damping;
            `
            );

            // 3. Fragment Shader
            shader.fragmentShader = shader.fragmentShader.replace(
                  '#include <common>',
                  `
            #include <common>
            varying float vDisplacement;
            `
            );

            // 4. Fragment Shader
            shader.fragmentShader = shader.fragmentShader.replace(
                  '#include <color_fragment>',
                  `
            #include <color_fragment>
            
            
            `
            );
      };
})
const raycaster = new T.Raycaster();
const pointer = new T.Vector2();
const newClock=new T.Clock()

window.addEventListener('click', (event) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const intersects = raycaster.intersectObjects(allPlates);

      if (intersects.length > 0) {
            myUniforms.uMouse.value.copy(intersects[0].uv);
            myUniforms.uClickTime.value=newClock.getElapsedTime();
      } else {
            myUniforms.uMouse.value.set(-1000, -1000);
      }
});


const t2=gsap.timeline({
      scrollTrigger:{
            trigger:'#sec-three',
            start:'top top',
            end:'+=600%',
            pin:true,
            scrub:1,
      }
})

t2.to(camera.position, {
      x: 0,
      y: 0,
      z: 5 
}, "camera_reset");


t2.to(camera.rotation, {
      x: 0,
      y: 0,
      z: 0
}, "camera_reset");
t2.to(plate1.position,{
      x:0,
      y:0,
      z:0
})
t2.to(".info-for-plate1",{
      opacity:1
}, "<")
t2.to({}, {
      duration:0.5
})
t2.to(plate1.position,{
      x:-5.5,
      y:4
})
t2.to('.info-for-plate1',{
      opacity:0
},"<")
//-------------------------
t2.to(plate2.position,{
      x:0,
      y:0,

},"<")
t2.to(".info-for-plate2",{
      opacity:1
}, "<")
t2.to({}, {
      duration:0.5
})
t2.to(plate2.position,{
      x:-5.5,
      y:4
})
t2.to('.info-for-plate2',{
      opacity:0
},"<")
//-------------------------
t2.to(plate3.position,{
      x:0,
      y:0,

},"<")
t2.to(".info-for-plate3",{
      opacity:1
}, "<")
t2.to({}, {
      duration:0.5
})
t2.to(plate3.position,{
      x:-5.5,
      y:4
})
t2.to('.info-for-plate3',{
      opacity:0
},"<")
//-------------------------
t2.to(plate4.position,{
      x:0,
      y:0,

},"<")
t2.to(".info-for-plate4",{
      opacity:1
}, "<")
t2.to({}, {
      duration:0.5
})
t2.to(plate4.position,{
      x:-5.5,
      y:4
})
t2.to(spotLight,{
      intensity:1
},"<");
t2.to(ambientLight,{
      intensity:0.2
},"<")



//=================================================Model Magic=======================================
//=================================================Model Magic=======================================

const glbLoader = new GLTFLoader();
const sec4ModelContainer = new T.Group();
sec4ModelContainer.position.set(-0.3, -3, 3);
scene.add(sec4ModelContainer);


const t3 = gsap.timeline({
      scrollTrigger: {
            trigger: '#sec-four',
            start: 'top top',
            end: '+=300%',
            pin: true,
            scrub: 1,
            
      }
});

t3.to({}, { duration: 1 });


let mixer1;
const animPlayhead = { time: 0 };

glbLoader.load(
      './assets/3d/cricket.glb',
      function(gltf) {
            const cricketanim = gltf.scene;

            cricketanim.scale.set(0.01, 0.01, 0.01);
            cricketanim.rotation.y = Math.PI / 2 - 0.3;
            sec4ModelContainer.add(cricketanim);

            const clip = T.AnimationClip.findByName(gltf.animations, 'Take 001');

            if(clip) {
                  mixer1 = new T.AnimationMixer(cricketanim);
                  const action = mixer1.clipAction(clip);
                  action.play();
                  
                  t3.to(animPlayhead, {
                        time: clip.duration-2,
                        duration: 1,  
                        ease: 'none',
                        onUpdate: () => {
                              if(mixer1) {
                                    mixer1.setTime(animPlayhead.time);
                              }
                        }
                  }, 0); 

                  
                  ScrollTrigger.refresh();
                  
            }
      },
      function(xhr) {
            console.log(` LOADING GLB`);
      },
      function(error) {
            console.error(" GLB FAILED!", error);
      }
);

gsap.to(sec4ModelContainer.position, {
      y: -0.3,
      scrollTrigger: {
            trigger: "#sec-four",
            start: "top 25%",
            end: '+=3%', 
            scrub: 2
      }
});
t3.to('#sec4-blur-overlay',{
      width:"70vw",
      duration:1,
},0)
t3.to("#sec4-blur-overlay-content",{
      opacity:1,
      duration:1,
},0)


const t4=gsap.timeline({
      scrollTrigger:{
            trigger:'#sec-five',
            start:"top bottom",
            end:'+=150%',
            scrub:1
      }
})
t4.to(sec4ModelContainer.position,{
      y:3,
      delay:1
})

t4.to('.navbar',{
      filter:'brightness(0.2)',
      delay:0.3
},0)
gsap.to('#sec4-blur-overlay',{
      width:'0vw',
      scrollTrigger:{
            trigger: "#sec-five",
            start: "top 85%",
            end: '+=3%', 
            scrub: 2
      }
},"intro-4.5");
gsap.to("#sec4-blur-overlay-content",{
      opacity:0,
      scrollTrigger:{
            trigger: "#sec-five",
            start: "top 85%",
            end: '+=3%', 
            scrub: 2
      }
},"intro-4.5");

//sec5 animations
gsap.to('.sec5-heading-line',{
      width:"85vw",
      scrollTrigger:{
            trigger:'#sec-five',
            start:'top 75%',
            end:'center center',
            scrub:1
      }
})
gsap.to('#Line1',{
      scaleX:1,
      scrollTrigger:{
            trigger:'#pf1',
            start:'top 75%',
            end:'top 25%',
            scrub:1
      }
})
gsap.to('#Line2',{
      scaleX:1,
      scrollTrigger:{
            trigger:'#pf2',
            start:'top 75%',
            end:'top 25%',
            scrub:1
      }
})
gsap.to('#Line3',{
      scaleX:1,
      scrollTrigger:{
            trigger:'#pf3',
            start:'top 75%',
            end:'top 25%',
            scrub:1
      }
})
//section 6 animations

const t6=gsap.timeline({
      scrollTrigger:{
            trigger:'#sec-six',
            start:"top top",
            end:'+=600%',
            pin:true,
            scrub:1
      }
})
t6.to({},{duration:0.1})
t6.to("#match-card1",{
      opacity:0,
      right:"30vw"
})
t6.to("#match-card2",{
      opacity:1,
      right:"0vw"
},"<")
t6.to({},{duration:0.5})
t6.to("#match-card2",{
      opacity:0,
      right:"30vw"
})
t6.to("#match-card3",{
      opacity:1,
      right:"0vw"
},"<")
t6.to({},{duration:0.5})
t6.to("#match-card3",{
      opacity:0,
      right:"30vw"
})
t6.to("#match-card4",{
      opacity:1,
      right:"0vw"
},"<")
t6.to({},{duration:0.5})
t6.to("#match-card4",{
      opacity:0,
      right:"30vw"
})
t6.to("#match-card5",{
      opacity:1,
      right:"0vw"
},"<")
t6.to({},{duration:0.5})
t6.to("#match-card5",{
      opacity:0,
      right:"30vw"
})
t6.to("#match-card6",{
      opacity:1,
      right:"0vw"
},"<")
t6.to('.sec-six-heading-line',{
      scaleX:1,
      duration:5.5
},0)

//section 7 magic
let stadiumGrp=new T.Group();
let stadium;
stadiumGrp.position.set(1,-6,3);
stadiumGrp.rotation.set(0,0.3,0)
scene.add(stadiumGrp)
glbLoader.load('./assets/3d/ekana_stadium_low_poly_lucknow_city_game_asset.glb',function(gltf){
      stadium=gltf.scene;
      stadium.scale.set(0.1,0.1,0.1)

      stadiumGrp.add(stadium)
})
t6.to(stadiumGrp.position,{
      y:-0.75,
      x:0,
      z:2.5
},0)
t6.to(ambientLight,{
      intensity:0.9
},0)
t6.to(sec4Spotlight,{
      intensity:9
},0)
t6.to(directionalLight,{
      intensity:7
},0)


const t7=gsap.timeline({
      scrollTrigger:{
            trigger:"#sec-seven",
            start:"top top",
            end:"+=100%",
            pin:true,
            scrub:1
      }
})

t7.to({},{duration:0.1})
t7.to(camera.position,{
      z:4.5
})
t7.to("#sec7-blur-overlay",{
      opacity:1,
      width:"70vw"
},0)
t7.to("#sec7-blur-overlay-content",{
      opacity:1
},0)
t7.to('.navbar',{
      filter:'brightness(1)'
},0)

//section 8 magic 
const t8=gsap.timeline({
      scrollTrigger:{
            trigger:'#sec-eight',
            start:'top top',
            end:'bottom bottom',
            scrub:true
      }
})
t8.to("#sec7-blur-overlay",{
      opacity:0,
      width:"0vw"
},0)
t8.to("#sec7-blur-overlay-content",{
      opacity:0
},0)
t8.to(stadiumGrp.position,{
      y:-5,
},0)


const t81=gsap.timeline({
      scrollTrigger:{
            trigger:"#sec-eight",
            start:'top 55%',
            end:'bottom bottom',
            scrub:1
      }
})
t81.to('.dc-line-left',{
      height:'100%'
},'logo-anim')
t81.to('.dc-line-right',{
      height:'100%'
},'logo-anim')
t81.to('.dc-line-top',{
      width:'100%'
},'logo-anim')
t81.to('.dc-line-bottom',{
      width:'100%'
},'logo-anim')
t81.to('.parting-line',{
      width:"100%"
})

//section 9 magic
const footerModel=new T.Group();
footerModel.position.set(0,-5,0)
footerModel.rotation.set(0,Math.PI/2,0)
scene.add(footerModel);
glbLoader.load('./assets/3d/virat_kohli_cricket_batting_animation_-_low_poly.glb',function(gltf){
      const dirt=gltf.scene;
      dirt.scale.set(0.2,0.2,0.2);


      footerModel.add(dirt)
})

// the space footer part
const sec9DioramaGrp = new T.Group();
sec9DioramaGrp.position.set(0, 0, 0);
sec9DioramaGrp.visible = false;



const sec9Platform = new T.Group();
glbLoader.load('./assets/3d/the_moon.glb',function(gltf){
      const moonModel=gltf.scene;
      moonModel.traverse((child) => {
            if (child.isMesh) {
                  child.receiveShadow = true;
                  child.castShadow = true;
                  if (child.material && child.material.map) {
                        // child.material.map.magFilter = T.NearestFilter;
                        // child.material.map.minFilter = T.NearestFilter;
                        // child.material.map.needsUpdate = true;
                  }
            }
      });
      moonModel.scale.set(5,5,5)
      moonModel.rotation.set(-0.5,0,0)
      sec9Platform.add(moonModel)
})
sec9Platform.position.y = -5.9;
sec9DioramaGrp.visible=false;
sec9DioramaGrp.add(sec9Platform);

const vkSpotlight = new T.SpotLight(0xffffff, 150, 15, Math.PI / 15, 0.8, 1.5);
vkSpotlight.position.set(0, 6, 0);
vkSpotlight.castShadow = true;
vkSpotlight.shadow.mapSize.width = 1024;
vkSpotlight.shadow.mapSize.height = 1024;
vkSpotlight.shadow.bias = -0.001;
sec9DioramaGrp.add(vkSpotlight);

const vkSpotTarget = new T.Object3D();
vkSpotTarget.position.set(0, -1, 0);
sec9DioramaGrp.add(vkSpotTarget);
vkSpotlight.target = vkSpotTarget;

const starCount = 2000;
const starGeo = new T.BufferGeometry();
const starPos = new Float32Array(starCount * 3);
for (let i = 0; i < starCount * 3; i++) {
      starPos[i] = (Math.random() - 0.5) * 30;
}
starGeo.setAttribute('position', new T.BufferAttribute(starPos, 3));
const starMat = new T.PointsMaterial({
      color: 0xffffff,
      size: 0.05,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true
});
const sec9Stars = new T.Points(starGeo, starMat);
sec9DioramaGrp.add(sec9Stars);

let vkMixer = null;
let vkAction = null;
const vkClock = new T.Clock();

glbLoader.load(
      './assets/3d/virat_kohli_cricket_batting_animation_-_low_poly.glb',
      function(gltf) {
            const viratModel = gltf.scene;
            viratModel.scale.set(1, 1, 1);
            viratModel.position.y = -0.9;
            viratModel.rotation.set(0,Math.PI/2,0)

            viratModel.traverse((child) => {
                  if (child.isMesh) {
                        child.castShadow = true;
                        child.receiveShadow = true;
                  }
            });

            sec9DioramaGrp.add(viratModel);

            vkMixer = new T.AnimationMixer(viratModel);
            const clip = T.AnimationClip.findByName(gltf.animations, 'Virat Playing Cricket');
            console.log(clip.duration)
            if(clip) {
                  vkAction = vkMixer.clipAction(clip);
            }
      }
);

scene.add(sec9DioramaGrp);

ScrollTrigger.create({
      trigger: '#sec-nine',
      start: 'top 2%', 
      onEnter: () => {

            sec9DioramaGrp.visible = true;

            
            if (vkAction) {
                  vkAction.reset();
                  vkAction.play();
            }
      },
      onLeaveBack: () => {
            
            sec9DioramaGrp.visible = false;
            if (vkAction) {
                  vkAction.stop();
            }
      }
});

t8.to(ambientLight,{
      intensity:0.1
},0)
t8.to(directionalLight,{
      intensity:1.5
},0)

const t9=gsap.timeline({
      repeat:-1,
      scrollTrigger:{
            trigger:'#sec-nine',
            start:'top 2%',
            duration:6.91*4,
            toggleActions:'restart none none none',
            
            
      }
})
t9.to(
      '#soc-gh',
{
      opacity:1,
      duration:1.2

})
t9.to('#soc-gh',{
      right:'-70vw',
      top:'-70vh',
      rotation: 360,
      duration:0.4
})
t9.to({},{duration:3})
t9.to('#soc-li',{
      opacity:1,
      duration:3.51
      
})
t9.to('#soc-li',{
      right:'-70vw',
      top:'-50vh',
      rotation:240,
      duration:0.4
})
t9.to({},{duration:3})
t9.to('#soc-tw',{
      opacity:1,
      duration:3.51

})
t9.to('#soc-tw',{
      right:'-70vw',
      top:'-100vh',
      rotation:540,
      duration:0.4
})
t9.to({},{duration:3})
t9.to('#soc-gm',{
      opacity:1,
      duration:3.51

})
t9.to('#soc-gm',{
      right:'-70vw',
      top:'-40vh',
      rotation:210,
      duration:0.4
})
t9.to({},{duration:5.35})

//menu animations

const menuToggle = document.getElementById('nav-home');
const menuClose = document.querySelector('.menu-close'); 
const pillars = document.querySelectorAll('.pillars'); 
const links = document.querySelectorAll('.link');
const menuContainer = document.querySelector('.menu-container'); 

let menuIsOpen = false;
const navTimeline = gsap.timeline({ paused: true });

navTimeline.to(pillars, {
      y: '0%',
      duration: 0.8,
      ease: 'power4.inOut',
      stagger: 0.08
});

navTimeline.to(links, {
      y: 0,
      opacity: 1,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out'
}, '<0.3');
navTimeline.to(menuClose,{
      opacity:1
},"<")
navTimeline.set(menuClose,{pointerEvents:'auto'})


menuToggle.addEventListener('click', () => {
      if (!menuIsOpen) {
            gsap.set(menuContainer, { pointerEvents: "auto" });

            navTimeline.timeScale(1);
            navTimeline.play();
            menuIsOpen = true;
      }
});

menuClose.addEventListener('click', () => {
      if (menuIsOpen) {
            const closeTimeline = gsap.timeline({
                  onComplete: () => {
                        gsap.set(menuContainer, { pointerEvents: "none" });
                        gsap.set(pillars, { y: '-100%' });
                        gsap.set(links, { y: 50 });
                        navTimeline.pause(0);
                        menuIsOpen = false;
                        gsap.set(menuClose,{pointerEvents:'none'})
                  }
            });
            closeTimeline.to(links, {
                  y: -50,
                  opacity: 0,
                  duration: 0.4,
                  stagger: 0.05,
                  ease: 'power3.in'
            });
            closeTimeline.to(pillars, {
                  y: '100%',
                  duration: 0.8,
                  ease: 'power4.inOut',
                  stagger: 0.08
            }, "<0.2");
            closeTimeline.to(menuClose,{
                  opacity:0
            },0)
      }
});



const linkTargets = [
      { element: document.getElementById('link1'), target: '#sec-one' },
      { element: document.getElementById('link2'), target: '#sec-three' }, 
      { element: document.getElementById('link3'), target: '#sec-six' },   
      { element: document.getElementById('link4'), target: '#sec-seven' }, 
      { element: document.getElementById('link5'), target: '#sec-nine' }   
];

linkTargets.forEach((linkObj) => {
      linkObj.element.addEventListener('click', () => {
            if (menuIsOpen) {
                  const closeTimeline = gsap.timeline({
                        onComplete: () => {
                              gsap.set(menuContainer, { pointerEvents: "none" });
                              gsap.set(pillars, { y: '-100%' });
                              gsap.set(links, { y: 50 });
                              navTimeline.pause(0);
                              menuIsOpen = false;
                              gsap.to(window, {
                                    duration: Math.abs(document.querySelector(linkObj.target).getBoundingClientRect().top) / 2800,
                                    scrollTo: { y: linkObj.target, autoKill: true },
                                    ease: "none" 
                              });
                        }
                  });
                  closeTimeline.to(links, {
                        y: -50,
                        opacity: 0,
                        duration: 0.4,
                        stagger: 0.05,
                        ease: 'power3.in'
                  });
                  closeTimeline.to(pillars, {
                        y: '100%',
                        duration: 0.8,
                        ease: 'power4.inOut',
                        stagger: 0.08
                  }, "<0.2");
            }
      });
});





//=======================================reveal text magic===================
let textBlocks = document.querySelectorAll('.reveal-text');

textBlocks.forEach((block) => {
      const words = block.innerText.split(' ');
      block.innerHTML = '';

      words.forEach((word) => {
            const span = document.createElement('span');
            span.innerText = word;
            span.style.display = 'inline-block';
            span.style.marginRight = '0.3em';
            block.appendChild(span);
      });
});

const masterLine = document.querySelector('.intro-line');

gsap.fromTo(masterLine,
      { scaleY: 0 },
      {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {

                  trigger: '#sec-two',
                  start: 'top 50%',
                  end: 'center bottom',
                  scrub: 1
            }
      }
);

textBlocks.forEach((block) => {
      const childSpans = block.querySelectorAll('span');

      gsap.fromTo(childSpans,
            {
                  filter: 'blur(20px)',
                  opacity: 0,
                  y: 50
            },
            {
                  filter: 'blur(0px)',
                  y: 0,
                  opacity: 1,
                  stagger: 0.05,
                  ease: 'none',
                  scrollTrigger: {
                        trigger: block,
                        start: 'top 85%',
                        end: 'center center',
                        scrub: 1
                  }
            }
      );
});

//snapping logic
let isDragging=false;
let prevMouseX=0;
let currentRotation=0;
let targetRotation=0;
let autoRotateSpeed=0.0003;
let currentActiveIndex=-1;

//-----------------------------CAROUSEL MAGIC---------------------------------------
const bgPlates = document.querySelectorAll('.carousel-bg');
const infoCards=document.querySelectorAll('.info-nain');
window.addEventListener('pointerdown',(event)=>{
      isDragging=true;
      prevMouseX=event.clientX;
})
window.addEventListener('pointermove',(event) =>{
      if(isDragging===true) {

          const  deltaX = event.clientX - prevMouseX;
          targetRotation+=deltaX*0.0008;
          prevMouseX=event.clientX;
      }
})

window.addEventListener('pointerup',(event)=>{
      isDragging=false;
      const nearestDisc=Math.round(targetRotation/angleSpacing);
      targetRotation=nearestDisc*angleSpacing;
      const rawIndex=nearestDisc;
      const normalizedIndex=((rawIndex%totalPlates)+totalPlates)%totalPlates;
      bgPlates.forEach((plate)=>{
            plate.classList.remove('active')
      })
      bgPlates[normalizedIndex].classList.add('active');
      infoCards.forEach((info)=>{
            info.classList.remove('active')
      })
      infoCards[normalizedIndex].classList.add('active');
})

function stateChange(index){
      const bgPlates = document.querySelectorAll('.carousel-bg');
      const infoCards=document.querySelectorAll('.info-nain');
      bgPlates.forEach((plate)=>{
            plate.classList.remove('active')
      })
      bgPlates[index].classList.add('active');
      infoCards.forEach((info)=>{
            info.classList.remove('active')
      })
      infoCards[index].classList.add('active');
}
//--------------------------------------------------------------------------------------


function tick(){
      window.requestAnimationFrame(tick);
      const elapsedTime=newClock.getElapsedTime();
      myUniforms.uTime.value=elapsedTime;
      if (!isDragging) {
            targetRotation -= autoRotateSpeed;
      }
      currentRotation += (targetRotation - currentRotation) * 0.05;
      pivotGroup.rotation.y = currentRotation;
      
      const rawIndex = Math.round(currentRotation / angleSpacing);
      const normalizedIndex = ((rawIndex % totalPlates) + totalPlates) % totalPlates;

      if(currentActiveIndex !== normalizedIndex){
            currentActiveIndex = normalizedIndex;
            stateChange(normalizedIndex);
      }
      cameraGrp.position.x+=(cursor.x-cameraGrp.position.x)*0.05;
      cameraGrp.position.y+=(cursor.y-cameraGrp.position.y)*0.05;
      // controls.update()
      if (vkMixer) {
            vkMixer.update(vkClock.getDelta());
      }
      if (typeof sec9Stars !== 'undefined') {
            sec9Stars.rotation.y += 0.0005;
      }
      renderer.render(scene, camera);
}
tick();

window.addEventListener('load', () => {
      const loader = document.getElementById('loader-matrix');
      loader.style.opacity = '0';
      setTimeout(() => {
            loader.style.display = 'none';
      }, 800);
});