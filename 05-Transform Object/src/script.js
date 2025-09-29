import * as THREE from 'three';

const canvas = document.querySelector("canvas.webgl");

// Scene
const scene = new THREE.Scene();

// Object
const geometry = new THREE.BoxGeometry(1,1,1);
const material = new THREE.MeshBasicMaterial({color:0xff0000});
const mesh = new THREE.Mesh(geometry, material);
const axesHelper = new THREE.AxesHelper();

scene.add(axesHelper)

// set position
mesh.position.y=1;
mesh.position.x=2;
mesh.position.z=3
// once modify x,y,z
mesh.position.set(1,1,-1)
scene.add(mesh)



// set scale
mesh.scale.x=2
mesh.scale.y=.5;
mesh.scale.z=.5
mesh.scale.set(2,0.5,0.5)



// set rotation
// PI is 180 degrees
// Set XYZ who gets priority
mesh.rotation.reorder("YXZ") // this must be set before rotation
mesh.rotation.x = Math.PI * 0.25
mesh.rotation.y = Math.PI * 0.25


 
// Size
const size = {
    height:600,
    width:800
}

const camera = new THREE.PerspectiveCamera(75,size.width/size.height)
camera.position.z=3
camera.lookAt(mesh.position)

scene.add(camera)

const renderer = new THREE.WebGLRenderer({canvas})

renderer.setSize(size.width,size.height);

renderer.render(scene,camera);