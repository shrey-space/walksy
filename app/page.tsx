'use client';

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, Suspense } from "react";
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, useGLTF } from '@react-three/drei';

// 3D Shoe Component - Using your shoe.glb!
function Shoe({ rotationY }: { rotationY: number }) {
  try {
    const { scene } = useGLTF('/models/shoe.glb');
    
    // Enable shadows on the shoe
    scene.traverse((child: any) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    
    // Adjust scale and position as needed!
    // [X, Y (scroll spin), Z]
    // Adjust initial Y (first part of Y) to get bottom-left/front-right
    return <primitive object={scene} rotation={[0, rotationY - Math.PI / 2, 0]} scale={0.65} position={[0, -0.5, 0]} />;
  } catch (error) {
    console.error('Error loading shoe model:', error);
    // Fallback placeholder if model fails to load
    return (
      <group rotation={[0.1, rotationY, 0]}>
        <mesh position={[0, -0.3, 0]} castShadow receiveShadow>
          <boxGeometry args={[2, 0.2, 1]} />
          <meshStandardMaterial color="#f0f0f0" roughness={0.2} metalness={0.1} />
        </mesh>
        <mesh position={[0, -0.45, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.1, 0.1, 1.1]} />
          <meshStandardMaterial color="#111" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.8, 0.8, 0.9]} />
          <meshStandardMaterial color="#333" roughness={0.3} />
        </mesh>
      </group>
    );
  }
}

// Scene Wrapper
function ShoeScene({ scrollY }: { scrollY: number }) {
  const rotationY = scrollY * 0.003; // Even faster spin!
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#e53935" />
      
      <Shoe rotationY={rotationY} />
      
      <Environment preset="city" />
      <ContactShadows position={[0, -0.5, 0]} scale={10} blur={2} opacity={0.5} far={4.5} color="#000000" />
      <OrbitControls enableZoom={true} enablePan={false} autoRotate={false} />
    </>
  );
}

export default function HomePage() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="flex flex-col min-h-screen font-sans bg-zinc-950 text-white selection:bg-white selection:text-black">
      {/* Ultra-Modern Navbar */}
      <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-black/50 backdrop-blur-xl">
        <div className="container mx-auto px-6 flex h-20 items-center">
          <div className="w-[120px]">
            <Link href="/" className="text-2xl font-black tracking-tighter hover:opacity-70 transition-opacity">
              WALKSY<span className="text-zinc-500">.</span>
            </Link>
          </div>

          {/* Search Bar & Nav Group - CENTERED */}
          <div className="hidden md:flex items-center justify-center gap-8 flex-1">
            <div className="flex items-center w-64 bg-zinc-800/50 border border-zinc-700 rounded-full px-4 py-1.5 h-9">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="12" 
                height="12" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                className="text-zinc-400 mr-2 flex-shrink-0"
              >
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
              </svg>
              <input type="text" placeholder="Search..." className="bg-transparent border-none outline-none text-white text-xs placeholder-zinc-500 w-full" />
            </div>

            <nav className="flex items-center gap-6 text-[11px] font-black uppercase tracking-[0.2em]">
              <Link href="#" className="hover:text-zinc-400 transition-colors">Why WALKSY</Link>
              <Link href="#" className="hover:text-zinc-400 transition-colors">Our Story</Link>
            </nav>
          </div>

          <div className="flex items-center justify-end gap-6 w-[120px]">
            {/* Cart Button */}
            <button className="relative px-5 py-2 bg-white text-black text-[11px] font-black uppercase tracking-widest rounded-full hover:bg-zinc-200 transition-colors mr-4">
              Cart <span className="ml-1 opacity-40">0</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Brutalist Hero Section */}
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-[120px]"></div>
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              {/* Hero Text */}
              <div className="lg:col-span-7 space-y-10 order-1">

                <h1 className="text-7xl md:text-[10rem] font-black tracking-tighter leading-[0.85] uppercase italic">
                  Run <br />
                  <span className="text-transparent border-text stroke-white" style={{ WebkitTextStroke: '1px white' }}>The</span> <br />
                  Future
                </h1>

                <div className="flex flex-wrap gap-6 pt-6">
                  <Link href="#" className="group relative px-12 py-6 bg-white text-black text-xs font-black uppercase tracking-[0.3em] overflow-hidden">
                    <span className="relative z-10">Get Access</span>
                    <div className="absolute inset-0 bg-zinc-200 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                  </Link>
                  <Link href="#" className="px-12 py-6 border border-white/20 text-white text-xs font-black uppercase tracking-[0.3em] hover:bg-white/5 transition-colors">
                    The Film
                  </Link>
                </div>
              </div>
              {/* 3D Shoe Container - RIGHT SIDE */}
              <div className="lg:col-span-5 flex justify-center items-center relative h-[50vh] lg:h-[80vh] order-2">
                <div className="relative w-full aspect-square z-10">
                  <Canvas
                    shadows
                    camera={{ position: [0, 0, 5], fov: 45 }}
                    className="w-full h-full rounded-3xl"
                  >
                    <Suspense fallback={null}>
                      <ShoeScene scrollY={scrollY} />
                    </Suspense>
                  </Canvas>
                </div>
              </div>

            </div>
          </div>

        </section>

        {/* Collection Grid */}
        <section className="py-40 bg-white text-black">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-baseline mb-24 gap-6">
              <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none">
                The <br /> Catalog
              </h2>
              <div className="text-xs font-bold tracking-widest uppercase border-b-2 border-black pb-2 cursor-pointer hover:opacity-50 transition-opacity">
                Explore All Series
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
              {[
                { name: "Nitrofoam Runner", type: "Performance", price: "$240", code: "VR-02", image: "/images/void-runner.png" },
                { name: "NEXORA Void X", type: "Lifestyle", price: "$180", code: "CC-09", image: "/images/city-crawler.png" },
                { name: "WALKSY Royale", type: "Racing", price: "$210", code: "AM-05", image: "/images/aero-mesh.png" }
              ].map((shoe, i) => (
                <div key={i} className="group">
                  <div className="relative aspect-[3/4] bg-zinc-100 mb-8 overflow-hidden">
                    <div className="absolute top-6 left-6 text-[10px] font-black uppercase tracking-tighter text-zinc-400 z-10">
                      {shoe.code}
                    </div>
                    {shoe.image ? (
                      <Image
                        src={shoe.image}
                        alt={shoe.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-zinc-200 font-black text-4xl italic">
                        [IMAGE]
                      </div>
                    )}
                    <div className="absolute inset-0 bg-zinc-100/95 translate-y-full group-hover:translate-y-0 transition-all duration-400 p-6 flex flex-col justify-between">
                      <div className="space-y-4">
                        <p className="text-zinc-700 text-xs font-bold uppercase tracking-widest">Tech Features</p>
                        <ul className="text-zinc-900 text-base space-y-2 font-medium">
                          <li>Carbon Plate</li>
                          <li>Recycled Mesh</li>
                          <li>180g Weight</li>
                        </ul>
                      </div>
                      <button className="w-full py-3 bg-black text-white text-sm font-bold uppercase tracking-wider hover:bg-zinc-800 transition-colors duration-200">
                        Add to Cart
                      </button>
                    </div>
                  </div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-black uppercase tracking-tight">{shoe.name}</h3>
                      <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mt-1">{shoe.type}</p>
                    </div>
                    <div className="text-xl font-black">{shoe.price}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-black py-24 border-t border-white/5">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-16">
          <div className="md:col-span-6">
            <h2 className="text-4xl font-black tracking-tighter mb-8 italic">WALKSY<span className="text-zinc-500">.</span></h2>
            <div className="flex gap-12 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">
              <Link href="#" className="hover:text-white">Instagram</Link>
              <Link href="#" className="hover:text-white">Twitter</Link>
              <Link href="#" className="hover:text-white">Discord</Link>
            </div>
          </div>
          <div className="md:col-span-6 grid grid-cols-2 gap-12">
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-6">Inquiries</p>
              <ul className="space-y-4 text-xs font-bold uppercase tracking-wider">
                <li><Link href="#" className="hover:text-zinc-400">Support</Link></li>
                <li><Link href="#" className="hover:text-zinc-400">Shipping</Link></li>
                <li><Link href="#" className="hover:text-zinc-400">Sizing</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-6">Legal</p>
              <ul className="space-y-4 text-xs font-bold uppercase tracking-wider">
                <li><Link href="#" className="hover:text-zinc-400">Privacy</Link></li>
                <li><Link href="#" className="hover:text-zinc-400">Terms</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}