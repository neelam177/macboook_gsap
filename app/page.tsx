import Hero from "@/componenets/Hero";
import Navbar from "@/componenets/Navbar";
import ProductViewer from "@/componenets/ProductViewer";
import gsap from 'gsap';
import { ScrollTrigger, SplitText } from "gsap/all";
import Showcase from "../componenets/three/Showcase";
import { Perfom } from "../componenets/three/Perfom"
import {Feature} from "../componenets/three/Feature"
import {Highlights} from "../componenets/three/Highlights"
import {Footer} from "../componenets/three/Footer"
gsap.registerPlugin(ScrollTrigger, SplitText);

export default function Home() {
  return (

    <main>
      <Navbar />
      <Hero />
      <ProductViewer />
      <Showcase/>
      <Perfom/>
      <Feature/>
      <Highlights/>
      <Footer/>
    </main>
  );
}
