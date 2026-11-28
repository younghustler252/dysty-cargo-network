import * as THREE from "https://esm.sh/three@0.186.1";
import { GLTFLoader } from "https://esm.sh/three@0.186.1/examples/jsm/loaders/GLTFLoader.js";
import { KTX2Loader } from "https://esm.sh/three@0.186.1/examples/jsm/loaders/KTX2Loader.js";
import { MeshoptDecoder } from "https://esm.sh/three@0.186.1/examples/jsm/libs/meshopt_decoder.module.js";

// Keep the existing site interactions as a classic script while exposing
// the matching modern Three.js classes and compressed-asset decoders.
window.THREE = Object.assign({}, THREE, {
    GLTFLoader,
    KTX2Loader,
    MeshoptDecoder
});
