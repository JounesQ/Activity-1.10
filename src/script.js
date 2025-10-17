import './style.css'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

/**
 * Canvas
 */
const canvas = document.querySelector('canvas.webgl')

/**
 * Scene
 */
const scene = new THREE.Scene()

/**
 * Texture Loader
 */
const textureLoader = new THREE.TextureLoader()

// Environment background
const envTexture = textureLoader.load('/textures/environmentMaps/3/nz.jpg')
scene.background = envTexture

// Shape texture
const shapeTexture = textureLoader.load('/textures/matcaps/3.png')

/**
 * Environment Map (for reflections)
 */
const envMap = new THREE.CubeTextureLoader().load([
    '/textures/environmentMaps/3/px.jpg',
    '/textures/environmentMaps/3/nx.jpg',
    '/textures/environmentMaps/3/py.jpg',
    '/textures/environmentMaps/3/ny.jpg',
    '/textures/environmentMaps/3/pz.jpg',
    '/textures/environmentMaps/3/nz.jpg'
])
scene.environment = envMap

/**
 * Material
 */
const material = new THREE.MeshStandardMaterial({
    map: shapeTexture,
    envMap: envMap,
    metalness: 0.6,
    roughness: 0.4,
    side: THREE.DoubleSide
})

/**
 * Circular Objects
 */

// 1. Smooth Sphere
const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.5, 64, 64),
    material
)
sphere.position.x = -2

// 2. Circle Disk (like a thin round plate)
const circle = new THREE.Mesh(
    new THREE.CircleGeometry(0.7, 64),
    material
)
circle.position.x = 0
circle.position.y = 0
circle.rotation.x = Math.PI / 2 // face camera slightly

// 3. Donut
const torus = new THREE.Mesh(
    new THREE.TorusGeometry(0.4, 0.15, 64, 128),
    material
)
torus.position.x = 2

// 4. Torus Knot (complex circular shape)
const torusKnot = new THREE.Mesh(
    new THREE.TorusKnotGeometry(0.4, 0.1, 200, 32),
    material
)
torusKnot.position.y = -1.5

scene.add(sphere, circle, torus, torusKnot)

/**
 * Lights
 */
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
scene.add(ambientLight)

const directionalLight = new THREE.DirectionalLight(0xffffff, 1)
directionalLight.position.set(4, 4, 5)
scene.add(directionalLight)

/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

/**
 * Resize handler
 */
window.addEventListener('resize', () => {
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.z = 3
scene.add(camera)

/**
 * Controls
 */
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
renderer.setClearColor(0x000000)
renderer.outputEncoding = THREE.sRGBEncoding

/**
 * Animation loop
 */
const clock = new THREE.Clock()

const tick = () => {
    const elapsedTime = clock.getElapsedTime()

    // Smooth rotation animation
    sphere.rotation.y = 0.3 * elapsedTime
    circle.rotation.y = 0.3 * elapsedTime
    torus.rotation.y = 0.3 * elapsedTime
    torusKnot.rotation.y = 0.3 * elapsedTime

    sphere.rotation.x = 0.2 * elapsedTime
    circle.rotation.x = 0.2 * elapsedTime
    torus.rotation.x = 0.2 * elapsedTime
    torusKnot.rotation.x = 0.2 * elapsedTime

    // Update controls
    controls.update()

    // Render
    renderer.render(scene, camera)

    window.requestAnimationFrame(tick)
}

tick()
