import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.186.1/build/three.module.js";
import { GLTFLoader } from "https://cdn.jsdelivr.net/npm/three@0.186.1/examples/jsm/loaders/GLTFLoader.js";
import { KTX2Loader } from "https://cdn.jsdelivr.net/npm/three@0.186.1/examples/jsm/loaders/KTX2Loader.js";
import { MeshoptDecoder } from "https://cdn.jsdelivr.net/npm/three@0.186.1/examples/jsm/libs/meshopt_decoder.module.js";

// The existing site interactions are maintained as a classic script.
// Expose the modern Three.js modules on the window object for that runtime.
window.THREE = Object.assign({}, THREE, {
    GLTFLoader,
    KTX2Loader,
    MeshoptDecoder
});
