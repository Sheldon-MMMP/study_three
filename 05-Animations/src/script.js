import * as THREE from 'three'
import gsap from 'gsap'
// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

// Object
const geometry = new THREE.BoxGeometry(1, 1, 1)
const material = new THREE.MeshBasicMaterial({ color: 0xff0000 })
const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)

// Sizes
const sizes = {
    width: 800,
    height: 600
}

// Camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height)
camera.position.z = 3
scene.add(camera)
camera.lookAt(mesh)

// Renderer
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.render(scene, camera)

// let time = Date.now();

// // Animation
// const tick = ()=>{
//     const currentTime = Date.now();
//     const deltaTime = currentTime-time;
//     time = currentTime

//     // 通过时间来控制速度的快慢，让帧数不同的电脑速度是一样的
//     mesh.rotation.x+=0.0005*deltaTime;
//     renderer.render(scene, camera)
//     window.requestAnimationFrame(tick)
// }

// c

gsap.to(mesh.position,{delay:1,duration:1,x:2})
gsap.to(mesh.position,{delay:2,duration:1,x:0})

// tow solution way
const clock = new THREE.Clock();

const tick=()=>{
    // const elapsedTime = clock.getElapsedTime()

    // // Update objects
    // mesh.rotation.y = elapsedTime;

    // Render
    renderer.render(scene, camera)
    window.requestAnimationFrame(tick)
}

tick()


