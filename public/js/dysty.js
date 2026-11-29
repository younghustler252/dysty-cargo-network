
    (function () {
      'use strict';

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (window.gsap && window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
      }

      // 1. Dynamic Copyright Year
      const footerYear = document.getElementById('footerYear');
      if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
      }

      // 2. Adaptive Sticky Header & Active Section ScrollSpy
      const siteHeader = document.getElementById('siteHeader');
      const navLinks = document.querySelectorAll('.nav-link');
      const pageSections = document.querySelectorAll('section[id]');

      function handleScrollState() {
        const scrollY = window.scrollY;
        siteHeader.classList.toggle('is-scrolled', scrollY > 36);

        const spyOffset = scrollY + 160;
        pageSections.forEach((sec) => {
          const top = sec.offsetTop;
          const height = sec.offsetHeight;
          const id = sec.getAttribute('id');

          if (spyOffset >= top && spyOffset < top + height) {
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === '#' + id);
            });
          }
        });
      }

      window.addEventListener('scroll', handleScrollState, { passive: true });
      handleScrollState();

      // 3. THREE.JS 3D DYSTY SEMI-TRUCK & HIGHWAY HERO ENTRANCE + SCROLL DISPATCH
      function initHero3DTruck() {
        const container = document.getElementById('hero3dStage');
        if (!container || !window.THREE) return;

        const scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x06152D, 0.032);

        const mobileViewport = window.matchMedia('(max-width: 600px)').matches;
        const camera = new THREE.PerspectiveCamera(
          mobileViewport ? 48 : 40,
          container.clientWidth / container.clientHeight,
          0.1,
          200
        );
        camera.position.set(mobileViewport ? -2.2 : -4.3, mobileViewport ? 3.8 : 3.0, mobileViewport ? 15.5 : 11.4);
        camera.lookAt(mobileViewport ? 0.2 : 1.7, mobileViewport ? 1.15 : 1.3, 0);

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.2;
        container.appendChild(renderer.domElement);

        // Studio & Brand Rim Lights (#071F43 Navy & #F47721 Cargo Orange)
        scene.add(new THREE.AmbientLight(0x27497d, 1.55));

        const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
        keyLight.position.set(8, 14, 10);
        scene.add(keyLight);

        const orangeRim = new THREE.PointLight(0xF47721, 3.6, 26);
        orangeRim.position.set(-5, 4.2, 6);
        scene.add(orangeRim);

        const navyUnderGlow = new THREE.PointLight(0x1d4ed8, 2.4, 15);
        navyUnderGlow.position.set(2, 0.6, 2);
        scene.add(navyUnderGlow);

        // Glowing Highway Perspective Grid
        const gridHelper = new THREE.GridHelper(120, 60, 0x1e4b8f, 0x0b2247);
        scene.add(gridHelper);

        // Cargo Orange Highway Corridor Edge Lines
        const laneMat = new THREE.MeshBasicMaterial({ color: 0xF47721, transparent: true, opacity: 0.55 });
        const laneGeo = new THREE.PlaneGeometry(120, 0.08);
        const laneLeft = new THREE.Mesh(laneGeo, laneMat);
        laneLeft.rotation.x = -Math.PI / 2;
        laneLeft.position.set(0, 0.01, -2.25);
        scene.add(laneLeft);

        const laneRight = new THREE.Mesh(laneGeo, laneMat);
        laneRight.rotation.x = -Math.PI / 2;
        laneRight.position.set(0, 0.01, 2.25);
        scene.add(laneRight);

        // Master Truck Group
        const truckGroup = new THREE.Group();
        const isCompactViewport = window.matchMedia('(max-width: 600px)').matches;
        const targetHeroX = window.innerWidth >= 1080 ? 2.25 : (isCompactViewport ? -0.2 : 0.25);
        const truckScale = isCompactViewport ? 0.48 : window.innerWidth <= 860 ? 0.68 : 1;
        // Keep scroll movement and the initial entrance on separate transforms.
        // The responsive scale prevents the trailer from dominating narrow screens.
        truckGroup.position.set(targetHeroX, 0, 0);
        truckGroup.scale.setScalar(truckScale);
        scene.add(truckGroup);

        const chassisGroup = new THREE.Group();
        chassisGroup.position.x = reducedMotion ? 0 : -22;
        truckGroup.add(chassisGroup);
        const wheels = [];
        const modelWheels = [];
        const fallbackGroup = new THREE.Group();
        chassisGroup.add(fallbackGroup);

        // TEVY_SEMI_TRUCK_MODEL
        // Keep the existing procedural truck as a graceful fallback while the
        // detailed GLB model loads, or if the remote asset is unavailable.
        let detailedTruckLoaded = false;

        // Procedural 3D DYSTY Semi-Truck & Branded Cargo Trailer
        const navyCabMat = new THREE.MeshStandardMaterial({ color: 0x071F43, metalness: 0.72, roughness: 0.26 });
        const trailerWhiteMat = new THREE.MeshStandardMaterial({ color: 0xF5F7FA, metalness: 0.25, roughness: 0.35 });
        const orangeBrandMat = new THREE.MeshStandardMaterial({
          color: 0xF47721,
          emissive: 0xF47721,
          emissiveIntensity: 0.55,
          metalness: 0.35,
          roughness: 0.25,
        });
        const headlightGlowMat = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          emissive: 0xF47721,
          emissiveIntensity: 2.0,
        });
        const glassMat = new THREE.MeshStandardMaterial({ color: 0x040d1c, metalness: 0.95, roughness: 0.08 });

        // Branded Trailer Body
        const trailerMesh = new THREE.Mesh(new THREE.BoxGeometry(6.6, 2.55, 2.15), trailerWhiteMat);
        trailerMesh.position.set(-1.55, 1.85, 0);
        fallbackGroup.add(trailerMesh);

        // Signature Cargo Orange & Deep Navy Lower Livery Stripes
        const stripeOrange = new THREE.Mesh(new THREE.BoxGeometry(6.64, 0.22, 2.18), orangeBrandMat);
        stripeOrange.position.set(-1.55, 1.05, 0);
        fallbackGroup.add(stripeOrange);

        const stripeNavy = new THREE.Mesh(new THREE.BoxGeometry(6.64, 0.16, 2.18), navyCabMat);
        stripeNavy.position.set(-1.55, 0.86, 0);
        fallbackGroup.add(stripeNavy);

        // Reuse the exact DYSTY wordmark geometry and typography from BrandLogo.
        const labelCanvas = document.createElement('canvas');
        labelCanvas.width = 728;
        labelCanvas.height = 224;
        const ctx = labelCanvas.getContext('2d');
        ctx.fillStyle = '#071F43';
        ctx.fillRect(0, 0, labelCanvas.width, labelCanvas.height);

        const logoSvg = `
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 364 112">
            <rect x="34" y="21" width="52" height="6.5" rx="3.25" fill="#F47721"/>
            <rect x="14" y="32" width="68" height="6.5" rx="3.25" fill="#F47721"/>
            <rect x="28" y="43" width="46" height="6.5" rx="3.25" fill="#F47721"/>
            <path d="M74 21H92L80 49.5H64L74 21Z" fill="#F47721"/>
            <path d="M104 8H156C184 8 201 23 197 46C193 68 171 80 142 80H108L115 62H143C161 62 174 55 177 43C180 31 170 24 152 24H99L104 8Z" fill="#FFFFFF"/>
            <path d="M68 80C86 47 126 25 182 26C142 32 108 51 90 80H68Z" fill="#FFFFFF"/>
            <path d="M94 80C111 53 142 34 185 28C152 38 128 56 116 80H94Z" fill="#F47721"/>
            <g transform="translate(166 25)">
              <polygon points="18,0 36,7 18,14 0,7" fill="#F47721"/>
              <polygon points="14,1.5 22,4.6 18,6.2 10,3.1" fill="#FFFFFF"/>
              <polygon points="0,9 17,15.5 17,33 0,26.5" fill="#F47721"/>
              <polygon points="19,15.5 36,9 36,26.5 19,33" fill="#DF6612"/>
            </g>
            <text x="215" y="54" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif" font-size="38" font-style="italic" font-weight="800" letter-spacing="1.5">DYSTY</text>
            <polygon points="215,66 232,65 232,67" fill="#F47721"/>
            <text x="237" y="69" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif" font-size="10.2" font-weight="700" letter-spacing="2.4">CARGO NETWORK</text>
            <polygon points="354,66 337,65 337,67" fill="#F47721"/>
            <text x="216" y="85" fill="rgba(255,255,255,0.78)" font-family="Inter, sans-serif" font-size="10.5" font-style="italic" font-weight="500" letter-spacing="0.4">Global Reach. Local Delivery.</text>
          </svg>
        `;
        const logoImage = new Image();
        logoImage.onload = () => {
          ctx.drawImage(logoImage, 0, 0, labelCanvas.width, labelCanvas.height);
          labelTex.needsUpdate = true;
        };
        logoImage.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(logoSvg);

        const labelTex = new THREE.CanvasTexture(labelCanvas);
        const sideSign = new THREE.Mesh(
          new THREE.PlaneGeometry(4.4, 1.35),
          new THREE.MeshBasicMaterial({ map: labelTex, transparent: true })
        );
        sideSign.position.set(-1.2, 2.1, 1.09);
        fallbackGroup.add(sideSign);

        // Load the supplied detailed semi-truck. The model is normalized to
        // the same approximate footprint as the former hero truck.
        if (THREE.GLTFLoader) {
          const gltfLoader = new THREE.GLTFLoader();
          const ktx2Loader = new THREE.KTX2Loader()
            .setTranscoderPath('https://cdn.jsdelivr.net/npm/three@0.186.1/examples/jsm/libs/basis/')
            .detectSupport(renderer);
          gltfLoader.setKTX2Loader(ktx2Loader);
          gltfLoader.setMeshoptDecoder(THREE.MeshoptDecoder);
          gltfLoader.load(
            'https://tevy.dev/models/semi-truck/v1/lod1.glb',
            (gltf) => {
              const modelRoot = gltf.scene;
              modelRoot.updateMatrixWorld(true);

              let bounds = new THREE.Box3().setFromObject(modelRoot);
              let modelSize = bounds.getSize(new THREE.Vector3());

              // GLB assets may use either X or Z as their length axis.
              if (modelSize.z > modelSize.x) {
                modelRoot.rotation.y = Math.PI / 2;
                modelRoot.updateMatrixWorld(true);
                bounds = new THREE.Box3().setFromObject(modelRoot);
                modelSize = bounds.getSize(new THREE.Vector3());
              }

              const longestSide = Math.max(modelSize.x, modelSize.z);
              if (!longestSide || !modelSize.y) {
                console.warn('DYSTY truck model has invalid dimensions; using fallback truck.');
                return;
              }

              const normalizedScale = 11 / longestSide;
              // Give the tractor and trailer a slightly taller, more substantial
              // road presence without increasing the truck's length or width.
              modelRoot.scale.set(normalizedScale, normalizedScale * 1.16, normalizedScale);
              modelRoot.updateMatrixWorld(true);

              bounds = new THREE.Box3().setFromObject(modelRoot);
              const center = bounds.getCenter(new THREE.Vector3());
              const normalizedSize = bounds.getSize(new THREE.Vector3());

              modelRoot.position.x -= center.x;
              modelRoot.position.z -= center.z;
              modelRoot.position.y -= bounds.min.y;

              // Preserve the source model's realistic materials and details.
              modelRoot.traverse((node) => {
                if (/^(wheel_|trailer_wheel_)/i.test(node.name)) {
                  modelWheels.push(node);
                }

                if (node.isMesh) {
                  node.castShadow = true;
                  node.receiveShadow = true;
                  if (node.material) {
                    const materials = Array.isArray(node.material) ? node.material : [node.material];
                    materials.forEach((material) => {
                      if ('envMapIntensity' in material) material.envMapIntensity = 1.15;
                    });
                  }
                }
              });

              // Keep the branding in the chassis group's coordinate space.
              // The GLB root is rotated, so attaching these planes to modelRoot
              // would rotate their offsets and place them away from the trailer.
              const decalWidth = Math.min(normalizedSize.x * 0.42, 4.6);
              const decalHeight = decalWidth / (4.4 / 1.35);
              const brandingGroup = new THREE.Group();
              const decalMaterial = new THREE.MeshBasicMaterial({
                map: labelTex,
                transparent: true,
                depthWrite: false,
                polygonOffset: true,
                polygonOffsetFactor: -2,
                side: THREE.DoubleSide
              });

              const nearSideDecal = new THREE.Mesh(
                new THREE.PlaneGeometry(decalWidth, decalHeight),
                decalMaterial
              );
              nearSideDecal.position.set(
                -normalizedSize.x * 0.12,
                normalizedSize.y * 0.62,
                normalizedSize.z * 0.405 + 0.025
              );
              brandingGroup.add(nearSideDecal);

              const farSideDecal = new THREE.Mesh(
                new THREE.PlaneGeometry(decalWidth, decalHeight),
                decalMaterial.clone()
              );
              farSideDecal.position.set(
                -normalizedSize.x * 0.12,
                normalizedSize.y * 0.62,
                -normalizedSize.z * 0.405 - 0.025
              );
              farSideDecal.rotation.y = Math.PI;
              brandingGroup.add(farSideDecal);

              chassisGroup.add(modelRoot);
              chassisGroup.add(brandingGroup);
              fallbackGroup.visible = false;
              detailedTruckLoaded = true;
              console.info('DYSTY detailed semi-truck model loaded.');
            },
            undefined,
            (error) => {
              console.warn('DYSTY detailed truck model could not be loaded; using procedural fallback.', error);
            }
          );
        } else {
          console.warn('Three.js GLTFLoader is unavailable; using procedural fallback truck.');
        }

        // Aerodynamic Navy Semi-Tractor Cab
        const cabBase = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.65, 2.05), navyCabMat);
        cabBase.position.set(3.15, 1.4, 0);
        fallbackGroup.add(cabBase);

        const aeroFairing = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.95, 2.02), orangeBrandMat);
        aeroFairing.position.set(2.8, 2.55, 0);
        aeroFairing.rotation.z = -0.22;
        fallbackGroup.add(aeroFairing);

        const windshield = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.85, 1.96), glassMat);
        windshield.position.set(3.92, 1.95, 0);
        windshield.rotation.z = -0.35;
        fallbackGroup.add(windshield);

        const nose = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.05, 1.98), navyCabMat);
        nose.position.set(4.35, 1.15, 0);
        fallbackGroup.add(nose);

        // Front bumper, grille and layered cab details add depth to the tractor.
        const bumperMat = new THREE.MeshStandardMaterial({ color: 0x9aa8b8, metalness: 0.82, roughness: 0.28 });
        const grilleMat = new THREE.MeshStandardMaterial({ color: 0x020914, metalness: 0.45, roughness: 0.42 });
        const frontBumper = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.2, 2.08), bumperMat);
        frontBumper.position.set(4.96, 0.62, 0);
        fallbackGroup.add(frontBumper);

        const frontGrille = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.48, 0.78), grilleMat);
        frontGrille.position.set(4.946, 1.12, 0);
        fallbackGroup.add(frontGrille);

        for (let i = 0; i < 5; i++) {
          const grilleBar = new THREE.Mesh(
            new THREE.BoxGeometry(0.055, 0.025, 0.72),
            bumperMat
          );
          grilleBar.position.set(4.975, 0.94 + i * 0.085, 0);
          fallbackGroup.add(grilleBar);
        }

        // Door glass, side mirrors, handles and fuel tank make the cab less block-like.
        const sideWindow = new THREE.Mesh(
          new THREE.BoxGeometry(0.58, 0.62, 0.035),
          glassMat
        );
        sideWindow.position.set(3.35, 2.02, 1.035);
        sideWindow.rotation.z = -0.22;
        fallbackGroup.add(sideWindow);

        const mirrorArm = new THREE.Mesh(
          new THREE.BoxGeometry(0.06, 0.48, 0.06),
          bumperMat
        );
        mirrorArm.position.set(3.72, 2.0, 1.16);
        fallbackGroup.add(mirrorArm);

        const sideMirror = new THREE.Mesh(
          new THREE.BoxGeometry(0.2, 0.28, 0.12),
          navyCabMat
        );
        sideMirror.position.set(3.72, 2.22, 1.19);
        fallbackGroup.add(sideMirror);

        const doorHandle = new THREE.Mesh(
          new THREE.BoxGeometry(0.16, 0.035, 0.025),
          bumperMat
        );
        doorHandle.position.set(2.95, 1.72, 1.045);
        fallbackGroup.add(doorHandle);

        const fuelTank = new THREE.Mesh(
          new THREE.CylinderGeometry(0.22, 0.22, 0.92, 20),
          bumperMat
        );
        fuelTank.rotation.z = Math.PI / 2;
        fuelTank.position.set(2.15, 0.72, 1.04);
        fallbackGroup.add(fuelTank);

        // Trailer panel seams and reflective safety strips catch the studio lighting.
        const trailerSeamMat = new THREE.MeshStandardMaterial({
          color: 0xcbd4df,
          metalness: 0.25,
          roughness: 0.48,
        });
        for (let i = 0; i < 10; i++) {
          const seam = new THREE.Mesh(
            new THREE.BoxGeometry(0.025, 2.48, 0.018),
            trailerSeamMat
          );
          seam.position.set(-4.72 + i * 0.7, 1.85, 1.085);
          fallbackGroup.add(seam);
        }

        const reflectiveStrip = new THREE.Mesh(
          new THREE.BoxGeometry(6.2, 0.055, 0.025),
          new THREE.MeshBasicMaterial({ color: 0xf47721 })
        );
        reflectiveStrip.position.set(-1.55, 0.98, 1.105);
        fallbackGroup.add(reflectiveStrip);

        // Illuminated LED Headlights + Volumetric Cones
        [-0.68, 0.68].forEach((zPos) => {
          const hl = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.16, 0.42), headlightGlowMat);
          hl.position.set(4.93, 1.0, zPos);
          fallbackGroup.add(hl);

          const beamGeo = new THREE.ConeGeometry(0.75, 5.4, 24, 1, true);
          const beamMat = new THREE.MeshBasicMaterial({
            color: 0xF47721,
            transparent: true,
            opacity: 0.12,
            side: THREE.DoubleSide,
            depthWrite: false,
          });
          const beam = new THREE.Mesh(beamGeo, beamMat);
          beam.rotation.z = -Math.PI / 2;
          beam.position.set(7.55, 0.85, zPos);
          fallbackGroup.add(beam);
        });

        // Heavy-Duty Wheels
        const tireGeo = new THREE.CylinderGeometry(0.52, 0.52, 0.36, 24);
        tireGeo.rotateX(Math.PI / 2);
        const tireMat = new THREE.MeshStandardMaterial({ color: 0x050b16, roughness: 0.72 });
        const rimGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.38, 16);
        rimGeo.rotateX(Math.PI / 2);

        [-4.1, -3.0, 2.35, 4.15].forEach((xPos) => {
          [-0.96, 0.96].forEach((zPos) => {
            const wheelGroup = new THREE.Group();
            wheelGroup.position.set(xPos, 0.52, zPos);
            wheelGroup.add(
              new THREE.Mesh(tireGeo, tireMat),
              new THREE.Mesh(rimGeo, xPos > 0 ? orangeBrandMat : navyCabMat)
            );
            fallbackGroup.add(wheelGroup);
            wheels.push(wheelGroup);
          });
        });

        // GSAP Entrance & Scroll Dispatch Animation
        let prevTruckX = truckGroup.position.x + chassisGroup.position.x;
        if (window.gsap && !reducedMotion) {
          const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
          tl.from('.hero-anim', { y: 26, opacity: 0, duration: 0.85, stagger: 0.1 })
            .to(chassisGroup.position, { x: 0, duration: 2.25, ease: 'power4.out' }, 0.1)
            .to(chassisGroup.rotation, { z: -0.028, duration: 0.42, ease: 'power2.in' }, 1.7)
            .to(chassisGroup.rotation, { z: 0.008, duration: 0.32, ease: 'power2.out' }, 2.12)
            .to(chassisGroup.rotation, { z: 0, duration: 0.4, ease: 'elastic.out(1, 0.5)' }, 2.44);

          if (window.ScrollTrigger) {
            // The entrance animation owns the initial drive-in. The scroll
            // animation starts from the parked position and only drives the
            // truck out as the visitor scrolls through the hero section.
            gsap.fromTo(
              truckGroup.position,
              { x: targetHeroX },
              {
                x: 24,
                ease: 'none',
                immediateRender: false,
                scrollTrigger: {
                  trigger: '#home',
                  start: 'top top',
                  end: 'bottom top',
                  scrub: 0.85,
                  invalidateOnRefresh: true,
                },
              }
            );
          }
        }

        // Subtle Mouse Parallax Inspection
        let mouseX = 0;
        let mouseY = 0;
        window.addEventListener('mousemove', (e) => {
          mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
          mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
        });

        window.addEventListener('resize', () => {
          if (!container) return;
          const compact = window.matchMedia('(max-width: 600px)').matches;
          const tablet = window.matchMedia('(max-width: 860px)').matches;
          const nextScale = compact ? 0.48 : tablet ? 0.68 : 1;
          const nextHeroX = window.innerWidth >= 1080 ? 2.25 : (compact ? -0.2 : 0.25);

          truckGroup.scale.setScalar(nextScale);
          truckGroup.position.x = nextHeroX;

          camera.fov = compact ? 48 : 40;
          camera.position.set(
            compact ? -2.2 : -4.3,
            compact ? 3.8 : 3.0,
            compact ? 15.5 : 11.4
          );
          camera.lookAt(compact ? 0.2 : 1.7, compact ? 1.15 : 1.3, 0);
          camera.aspect = container.clientWidth / container.clientHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(container.clientWidth, container.clientHeight);
          renderer.setPixelRatio(Math.min(window.devicePixelRatio, compact ? 1.5 : 2));
        });

        const clock = new THREE.Clock();
        function animateHero() {
          requestAnimationFrame(animateHero);
          const t = clock.getElapsedTime();

          const currentTruckX = truckGroup.position.x + chassisGroup.position.x;
          const dx = currentTruckX - prevTruckX;
          prevTruckX = currentTruckX;
          wheels.forEach((w) => {
            w.rotation.z -= dx * 1.9 + 0.012;
          });
          modelWheels.forEach((wheel) => {
            wheel.rotation.x -= dx * 3.2;
          });

          if (!reducedMotion) {
            chassisGroup.position.y = Math.sin(t * 28) * 0.005;
            const targetCamX = -4.3 + mouseX * 0.8;
            const targetCamY = 3.0 - mouseY * 0.42;
            camera.position.x += (targetCamX - camera.position.x) * 0.05;
            camera.position.y += (targetCamY - camera.position.y) * 0.05;
          }
          camera.lookAt(1.7, 1.3, 0);
          renderer.render(scene, camera);
        }
        animateHero();
      }

      // 4. THREE.JS INTERACTIVE 3D CORRIDOR GLOBE (Section 04)
      function initCorridorGlobe3D() {
        const container = document.getElementById('globe3dContainer');
        if (!container || !window.THREE) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, container.clientWidth / container.clientHeight, 0.1, 100);
        camera.position.set(0, 0.35, 6.2);

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.appendChild(renderer.domElement);

        const globeGroup = new THREE.Group();
        scene.add(globeGroup);

        // Deep Navy Core Sphere
        const sphere = new THREE.Mesh(
          new THREE.SphereGeometry(2.1, 48, 48),
          new THREE.MeshPhongMaterial({ color: 0x071F43, emissive: 0x06152D, shininess: 30 })
        );
        globeGroup.add(sphere);

        // Architectural Latitude/Longitude Grid
        const wire = new THREE.LineSegments(
          new THREE.WireframeGeometry(new THREE.SphereGeometry(2.12, 24, 18)),
          new THREE.LineBasicMaterial({ color: 0x2b5da8, transparent: true, opacity: 0.28 })
        );
        globeGroup.add(wire);

        // Surface Coordinate Points
        const dotCount = 1400;
        const dotPos = new Float32Array(dotCount * 3);
        for (let i = 0; i < dotCount; i++) {
          const phi = Math.acos(-1 + (2 * i) / dotCount);
          const theta = Math.sqrt(dotCount * Math.PI) * phi;
          const r = 2.14;
          dotPos[i * 3] = r * Math.cos(theta) * Math.sin(phi);
          dotPos[i * 3 + 1] = r * Math.cos(phi);
          dotPos[i * 3 + 2] = r * Math.sin(theta) * Math.sin(phi);
        }
        const dotGeo = new THREE.BufferGeometry();
        dotGeo.setAttribute('position', new THREE.BufferAttribute(dotPos, 3));
        globeGroup.add(new THREE.Points(dotGeo, new THREE.PointsMaterial({ color: 0x93c5fd, size: 0.025, transparent: true, opacity: 0.65 })));

        scene.add(new THREE.AmbientLight(0xffffff, 0.95));
        const dirLight = new THREE.DirectionalLight(0xF47721, 1.6);
        dirLight.position.set(5, 4, 5);
        scene.add(dirLight);

        function latLonToVec3(lat, lon, radius = 2.15) {
          const phi = (90 - lat) * (Math.PI / 180);
          const theta = (lon + 180) * (Math.PI / 180);
          return new THREE.Vector3(
            -(radius * Math.sin(phi) * Math.cos(theta)),
            radius * Math.cos(phi),
            radius * Math.sin(phi) * Math.sin(theta)
          );
        }

        // Hub Anchor Nodes (Nigeria Anchor + Regional Africa + International Origins)
        const lagosAnchor = latLonToVec3(6.52, 3.38);
        const abujaNode = latLonToVec3(9.07, 7.49);
        const kanoNode = latLonToVec3(12.0, 8.51);
        const phNode = latLonToVec3(4.81, 7.04);

        const accraNode = latLonToVec3(5.6, -0.18);
        const nairobiNode = latLonToVec3(-1.29, 36.82);
        const joburgNode = latLonToVec3(-26.2, 28.04);
        const cairoNode = latLonToVec3(30.04, 31.23);

        const londonOrigin = latLonToVec3(51.5, -0.12);
        const newYorkOrigin = latLonToVec3(40.71, -74.0);
        const dubaiOrigin = latLonToVec3(25.2, 55.27);
        const guangzhouOrigin = latLonToVec3(23.12, 113.26);

        // Central Nigeria Destination Beacon
        const mainBeacon = new THREE.Mesh(
          new THREE.SphereGeometry(0.075, 16, 16),
          new THREE.MeshBasicMaterial({ color: 0xF47721 })
        );
        mainBeacon.position.copy(lagosAnchor);
        globeGroup.add(mainBeacon);

        // Build Tiered Corridor Arcs
        const tierArcs = {
          international: [
            [londonOrigin, lagosAnchor, 0.55],
            [newYorkOrigin, lagosAnchor, 0.75],
            [dubaiOrigin, lagosAnchor, 0.52],
            [guangzhouOrigin, lagosAnchor, 0.85],
          ],
          africa: [
            [accraNode, lagosAnchor, 0.25],
            [nairobiNode, lagosAnchor, 0.38],
            [joburgNode, lagosAnchor, 0.42],
            [cairoNode, lagosAnchor, 0.35],
          ],
          nigeria: [
            [lagosAnchor, abujaNode, 0.16],
            [lagosAnchor, kanoNode, 0.2],
            [lagosAnchor, phNode, 0.14],
            [abujaNode, kanoNode, 0.12],
          ],
        };

        const arcMeshes = [];
        Object.keys(tierArcs).forEach((tierKey) => {
          tierArcs[tierKey].forEach(([start, end, lift]) => {
            const mid = start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(2.15 + lift);
            const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
            const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(44));
            const mat = new THREE.LineBasicMaterial({
              color: tierKey === 'international' ? 0xF47721 : 0xFFFFFF,
              transparent: true,
              opacity: tierKey === 'international' ? 0.95 : 0.35,
            });
            const line = new THREE.Line(geo, mat);
            globeGroup.add(line);

            const pulse = new THREE.Mesh(
              new THREE.SphereGeometry(0.036, 12, 12),
              new THREE.MeshBasicMaterial({ color: 0xF47721 })
            );
            globeGroup.add(pulse);

            arcMeshes.push({ tierKey, line, pulse, curve, offset: Math.random() });
          });
        });

        // Sync Corridor Buttons with 3D Globe Arcs
        const corridorBtns = document.querySelectorAll('.corridor-tier-btn');
        const activeTierReadout = document.getElementById('activeTierReadout');
        const tierTitles = {
          international: '01 // International Cargo',
          africa: '02 // Africa-Wide Distribution',
          nigeria: '03 // Nationwide Nigeria Delivery',
        };

        function selectCorridorTier(tierKey) {
          corridorBtns.forEach((btn) => {
            const isCurrent = btn.dataset.corridor === tierKey;
            btn.classList.toggle('is-active', isCurrent);
            btn.setAttribute('aria-selected', String(isCurrent));
          });

          arcMeshes.forEach((item) => {
            const isSelected = item.tierKey === tierKey;
            item.line.material.color.setHex(isSelected ? 0xF47721 : 0xFFFFFF);
            item.line.material.opacity = isSelected ? 0.98 : 0.2;
            item.pulse.visible = isSelected;
          });

          if (activeTierReadout && tierTitles[tierKey]) {
            activeTierReadout.textContent = tierTitles[tierKey];
          }
        }

        corridorBtns.forEach((btn) => {
          btn.addEventListener('click', () => selectCorridorTier(btn.dataset.corridor));
          btn.addEventListener('mouseenter', () => selectCorridorTier(btn.dataset.corridor));
        });

        // Drag-to-Rotate Controls
        let isDragging = false;
        let prevX = 0;
        let prevY = 0;
        globeGroup.rotation.y = -1.65;
        globeGroup.rotation.x = 0.18;

        container.addEventListener('pointerdown', (e) => {
          isDragging = true;
          prevX = e.clientX;
          prevY = e.clientY;
        });
        window.addEventListener('pointerup', () => {
          isDragging = false;
        });
        window.addEventListener('pointermove', (e) => {
          if (!isDragging) return;
          globeGroup.rotation.y += (e.clientX - prevX) * 0.0065;
          globeGroup.rotation.x = Math.max(-0.75, Math.min(0.75, globeGroup.rotation.x + (e.clientY - prevY) * 0.005));
          prevX = e.clientX;
          prevY = e.clientY;
        });

        window.addEventListener('resize', () => {
          if (!container) return;
          camera.aspect = container.clientWidth / container.clientHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(container.clientWidth, container.clientHeight);
        });

        const clock = new THREE.Clock();
        function animateGlobe() {
          requestAnimationFrame(animateGlobe);
          const t = clock.getElapsedTime();
          if (!isDragging && !reducedMotion) {
            globeGroup.rotation.y += 0.0022;
          }
          arcMeshes.forEach((item) => {
            if (!item.pulse.visible) return;
            const prog = (t * 0.38 + item.offset) % 1;
            item.pulse.position.copy(item.curve.getPoint(prog));
          });
          renderer.render(scene, camera);
        }
        animateGlobe();
      }

      // 5. Subtle 3D Perspective Tilt on Division Cards
      if (!reducedMotion) {
        document.querySelectorAll('.tilt-card').forEach((card) => {
          card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -4.5;
            const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 4.5;
            card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
          });
          card.addEventListener('mouseleave', () => {
            card.style.transform = '';
          });
        });
      }

      // 6. IntersectionObserver Scroll-Triggered Section Reveals
      const revealNodes = document.querySelectorAll('.reveal-section');
      if ('IntersectionObserver' in window && !reducedMotion) {
        const observer = new IntersectionObserver(
          (entries, obs) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );
        revealNodes.forEach((node) => observer.observe(node));
      } else {
        revealNodes.forEach((node) => node.classList.add('is-visible'));
      }

      // 7. Accessible Mobile Drawer Controls
      const mobileDrawer = document.getElementById('mobileDrawer');
      const openDrawerBtn = document.getElementById('openMobileDrawer');
      const closeDrawerBtn = document.getElementById('closeMobileDrawer');
      const drawerLinks = document.querySelectorAll('[data-drawer-link]');

      function toggleMobileDrawer(isOpen) {
        mobileDrawer.classList.toggle('is-open', isOpen);
        mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
        openDrawerBtn.setAttribute('aria-expanded', String(isOpen));
        document.body.style.overflow = isOpen ? 'hidden' : '';
      }

      openDrawerBtn.addEventListener('click', () => toggleMobileDrawer(true));
      closeDrawerBtn.addEventListener('click', () => toggleMobileDrawer(false));
      drawerLinks.forEach((link) => link.addEventListener('click', () => toggleMobileDrawer(false)));

      // 8. Instant Freight Rate Estimator & Quote Modal (USD / NGN)
      const inquiryModal = document.getElementById('inquiryModal');
      const closeInquiryBtn = document.getElementById('closeInquiryModal');
      const inquiryTriggers = document.querySelectorAll('[data-open-inquiry]');
      const divisionSelect = document.getElementById('divisionSelect');
      const corridorTierSelect = document.getElementById('corridorTierSelect');
      const cargoWeightRange = document.getElementById('cargoWeightRange');
      const cargoWeightLabel = document.getElementById('cargoWeightLabel');
      const estimatedRateDisplay = document.getElementById('estimatedRateDisplay');
      const estimatedTransitDisplay = document.getElementById('estimatedTransitDisplay');
      const currencyBtns = document.querySelectorAll('.currency-btn');
      const inquiryForm = document.getElementById('cargoInquiryForm');
      const inquiryStatus = document.getElementById('inquiryStatus');

      let activeCurrency = 'USD';
      const NGN_EXCHANGE_RATE = 1580;

      const divisionRates = {
        'DYSTY AIR': { base: 180, perKg: 5.0, transit: '3–5 Business Days • International Air' },
        'DYSTY ROAD': { base: 140, perKg: 1.4, transit: '2–6 Business Days • Regional Road Haulage' },
        'DYSTY EXPRESS': { base: 65, perKg: 6.2, transit: '24–72 Hours • Priority Express' },
        'DYSTY NATIONWIDE': { base: 45, perKg: 0.95, transit: '1–4 Business Days • Door-to-Door Nigeria' },
      };

      const corridorMultipliers = {
        'International Cargo': 1.25,
        'Africa-Wide Distribution': 1.0,
        'Nationwide Nigeria Delivery': 0.65,
      };

      function updateRateEstimate() {
        const divKey = divisionSelect.value;
        const tierKey = corridorTierSelect.value;
        const weight = parseInt(cargoWeightRange.value, 10);

        cargoWeightLabel.textContent = `${weight.toLocaleString()} KG`;

        const cfg = divisionRates[divKey] || divisionRates['DYSTY AIR'];
        const mult = corridorMultipliers[tierKey] || 1.0;
        const usdTotal = (cfg.base + weight * cfg.perKg) * mult;

        if (activeCurrency === 'USD') {
          estimatedRateDisplay.textContent = '$' + usdTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        } else {
          const ngnTotal = Math.round(usdTotal * NGN_EXCHANGE_RATE);
          estimatedRateDisplay.textContent = '₦' + ngnTotal.toLocaleString('en-NG');
        }
        estimatedTransitDisplay.textContent = `Est. Transit: ${cfg.transit} • Includes Handling`;
      }

      currencyBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          currencyBtns.forEach((b) => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          activeCurrency = btn.dataset.currency;
          updateRateEstimate();
        });
      });

      [divisionSelect, corridorTierSelect, cargoWeightRange].forEach((el) => {
        el.addEventListener('input', updateRateEstimate);
      });

      function openInquiryModal(preselectedDivision) {
        toggleMobileDrawer(false);
        if (preselectedDivision && divisionSelect) {
          divisionSelect.value = preselectedDivision;
        }
        updateRateEstimate();
        inquiryStatus.classList.remove('is-visible');
        inquiryStatus.textContent = '';
        inquiryModal.classList.add('is-open');
        inquiryModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      }

      function closeInquiryModal() {
        inquiryModal.classList.remove('is-open');
        inquiryModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      }

      inquiryTriggers.forEach((trigger) => {
        trigger.addEventListener('click', () => openInquiryModal(trigger.dataset.division || ''));
      });
      closeInquiryBtn.addEventListener('click', closeInquiryModal);
      inquiryModal.addEventListener('click', (e) => {
        if (e.target === inquiryModal) closeInquiryModal();
      });

      inquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('clientName').value.trim();
        const email = document.getElementById('clientEmail').value.trim();
        const brief = document.getElementById('cargoBrief').value.trim();

        if (!name || !email || !brief) {
          inquiryStatus.textContent = 'Please enter your name or organization, email address, and cargo details to lock your estimate.';
          inquiryStatus.classList.add('is-visible');
          return;
        }

        const lockedRate = estimatedRateDisplay.textContent;
        inquiryStatus.textContent = `Rate Estimate (${lockedRate}) locked for ${name}. Your ${divisionSelect.value} (${corridorTierSelect.value}) booking request has been routed to the DYSTY Cargo Network desk.`;
        inquiryStatus.classList.add('is-visible');
        inquiryForm.reset();
        updateRateEstimate();
      });

      // 9. Section 05 Direct Dispatch Contact Form Handler
      const directDispatchForm = document.getElementById('directDispatchForm');
      const directDispatchStatus = document.getElementById('directDispatchStatus');

      if (directDispatchForm) {
        directDispatchForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const name = document.getElementById('directName').value.trim();
          const contact = document.getElementById('directContact').value.trim();
          const division = document.getElementById('directDivision').value;
          const route = document.getElementById('directRoute').value.trim();
          const brief = document.getElementById('directBrief').value.trim();

          if (!name || !contact || !route || !brief) {
            directDispatchStatus.textContent = 'Please complete your Name/Company, Email/Phone, Origin → Destination, and Cargo Brief before sending.';
            directDispatchStatus.classList.add('is-visible');
            return;
          }

          directDispatchStatus.textContent = `Dispatch Received — Thank you, ${name}. Our ${division} operations desk has logged your ${route} brief and will respond via ${contact}.`;
          directDispatchStatus.classList.add('is-visible');
          directDispatchForm.reset();
        });
      }

      // 10. Hero Instant Waybill Tracker Modal
      const waybillModal = document.getElementById('waybillModal');
      const closeWaybillBtn = document.getElementById('closeWaybillModal');
      const heroWaybillForm = document.getElementById('heroWaybillForm');
      const heroWaybillInput = document.getElementById('heroWaybillInput');

      const sampleWaybills = {
        'DYSTY-2026-NG': {
          corridor: 'CORRIDOR: INTERNATIONAL CARGO → NIGERIA NATIONWIDE DELIVERY',
          events: [
            { stage: 'DISPATCHED FOR LOCAL DELIVERY', detail: 'DYSTY NATIONWIDE linehaul en route to final recipient address in Nigeria', active: true },
            { stage: 'CUSTOMS & TERMINAL CLEARANCE COMPLETED', detail: 'Cargo cleared and transferred to Lagos distribution hub', active: false },
            { stage: 'INTERNATIONAL AIR INTAKE', detail: 'Consolidated and air-freighted via DYSTY AIR', active: false },
          ],
        },
        'DYSTY-AIR-409': {
          corridor: 'CORRIDOR: INTERNATIONAL AIR CARGO → AFRICA-WIDE DISTRIBUTION',
          events: [
            { stage: 'IN TRANSIT — AIR FREIGHT CORRIDOR', detail: 'Scheduled international cargo flight inbound to regional hub', active: true },
            { stage: 'ORIGIN EXPORT MANIFEST VERIFIED', detail: 'Documentation and airway bill validated by DYSTY Cargo Network', active: false },
          ],
        },
      };

      function openWaybillModal(rawCode) {
        const code = (rawCode || 'DYSTY-2026-NG').trim().toUpperCase();
        const record = sampleWaybills[code] || {
          corridor: 'CORRIDOR: DYSTY INTEGRATED FREIGHT NETWORK',
          events: [
            { stage: 'ACTIVE CONSIGNMENT IN NETWORK', detail: 'Cargo movement logged under DYSTY chain-of-custody', active: true },
            { stage: 'ORIGIN ACCEPTANCE', detail: 'Waybill registered at DYSTY Cargo terminal', active: false },
          ],
        };

        document.getElementById('waybillModalTitle').textContent = code;
        document.getElementById('waybillCorridorText').textContent = record.corridor;
        document.getElementById('waybillEventsList').innerHTML = record.events
          .map(
            (ev) => `
            <div>
              <div style="font-family: var(--font-display); font-size: 0.78rem; font-weight: 800; letter-spacing: 0.08em; color: ${ev.active ? 'var(--cargo-orange)' : '#FFFFFF'};">${ev.stage}</div>
              <div style="font-size: 0.86rem; color: rgba(255,255,255,0.75); margin-top: 0.2rem;">${ev.detail}</div>
            </div>
          `
          )
          .join('');

        waybillModal.classList.add('is-open');
        waybillModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      }

      function closeWaybillModal() {
        waybillModal.classList.remove('is-open');
        waybillModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      }

      heroWaybillForm.addEventListener('submit', (e) => {
        e.preventDefault();
        openWaybillModal(heroWaybillInput.value || 'DYSTY-2026-NG');
      });

      document.querySelectorAll('[data-sample-waybill]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const code = btn.dataset.sampleWaybill;
          heroWaybillInput.value = code;
          openWaybillModal(code);
        });
      });

      closeWaybillBtn.addEventListener('click', closeWaybillModal);
      waybillModal.addEventListener('click', (e) => {
        if (e.target === waybillModal) closeWaybillModal();
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          if (inquiryModal.classList.contains('is-open')) closeInquiryModal();
          if (waybillModal.classList.contains('is-open')) closeWaybillModal();
          if (mobileDrawer.classList.contains('is-open')) toggleMobileDrawer(false);
        }
      });

      // Initialize 3D Scenes & Estimator
      initHero3DTruck();
      initCorridorGlobe3D();
      updateRateEstimate();
    })();
  