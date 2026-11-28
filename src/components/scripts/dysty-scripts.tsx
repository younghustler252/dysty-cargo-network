"use client";

import { useEffect } from "react";

/** Loads the legacy Three.js/GSAP runtime and DYSTY interactions once on the client. */
export function DystyScripts() {
    useEffect(() => {
        let cancelled = false;

        const loadScript = (src: string) =>
            new Promise<void>((resolve, reject) => {
                const existing = document.querySelector(`script[data-dysty-src="${src}"]`);

                if (existing) {
                    if ((existing as HTMLScriptElement).dataset.loaded === "true") {
                        resolve();
                    } else {
                        existing.addEventListener("load", () => resolve(), { once: true });
                        existing.addEventListener("error", () => reject(new Error(`Unable to load ${src}`)), { once: true });
                    }

                    return;
                }

                const script = document.createElement("script");
                script.src = src;
                script.type = src.endsWith("dysty-three-loader.js") ? "module" : "text/javascript";
                script.async = false;
                script.dataset.dystySrc = src;
                script.onload = () => {
                    script.dataset.loaded = "true";
                    resolve();
                };
                script.onerror = () => reject(new Error(`Unable to load ${src}`));
                document.body.appendChild(script);
            });

        async function initialise() {
            try {
                await loadScript("/js/dysty-three-loader.js");
                await loadScript("https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js");
                await loadScript("https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js");

                if (!cancelled) {
                    await loadScript("/js/dysty.js");
                }
            } catch (error) {
                console.error("DYSTY motion/3D scripts could not be loaded:", error);
            }
        }

        void initialise();

        return () => {
            cancelled = true;
        };
    }, []);

    return null;
}
