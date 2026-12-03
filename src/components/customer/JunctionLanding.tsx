"use client";

import { GlassWater, Milk, MapPin, TrainFront, Ticket, ExternalLink } from "lucide-react";
import Image from "next/image";
import { googleProfile } from "@/lib/googleReviews";
import { GoogleReviews, TestimonialVideos } from "./JunctionSocial";
import { JunctionSticker } from "./JunctionSticker";
import { LoopingVideo } from "./LoopingVideo";

interface Props {
  onMenu: () => void;
  onVisit: () => void;
}

export function JunctionLanding({ onMenu, onVisit }: Props) {
  return <>
    <section className="junction-editorial-hero" aria-labelledby="junction-title">
      <div className="editorial-hero-copy">
        <div className="hero-stickers" aria-hidden="true"><JunctionSticker name="citrus" className="hero-sticker-citrus" sizes="(max-width: 700px) 110px, 160px" eager /><JunctionSticker name="juice" className="hero-sticker-juice" sizes="(max-width: 1100px) 100px, 145px" eager /></div>
        <span className="editorial-location">FROOSH JUNCTION <span>/</span> ENTALLY, KOLKATA</span>
        <div className="hero-fresh-note"><span /> A little pause. A lot of fresh.</div>
        <h1 id="junction-title">Take the<br /><em>fresh route.</em></h1>
        <p>Fresh fruit juices. Thick, creamy shakes.<br />A good reason to pause, right here in Entally.</p>
        <div className="editorial-hero-actions"><button className="station-button station-button-primary" onClick={onMenu}>Explore the menu <span aria-hidden="true">↗</span></button><button className="editorial-visit" onClick={onVisit}>Visit the junction</button></div>
        <div className="hero-sticker-note"><JunctionSticker name="train" sizes="(max-width: 700px) 140px, 160px" eager /><div><span>ONE WAY TO A BETTER DAY</span><strong>Destination: your happy place.</strong></div></div>
        <div className="editorial-route"><TrainFront size={22} strokeWidth={1.4} /><div><span>YOUR EVERYDAY REFRESHMENT STOP</span><strong>Juices & shakes, served with railway soul.</strong></div></div>
      </div>
      <div className="editorial-hero-image"><Image sizes="(max-width: 700px) 100vw, 56vw" src="/images/Hero_image.jpg" alt="Illustration of four friends enjoying fresh juices and shakes outside Froosh Junction" width={1536} height={1024} loading="eager" fetchPriority="high" /></div>
      <div className="editorial-platform"><span>FRESHLY AT THE JUNCTION</span><span>JUICES <i /> SHAKES <i /> GOOD COMPANY</span><button onClick={onVisit}><MapPin size={15} /> ENTALLY · KOLKATA</button></div>
    </section>

    <div className="junction-route-strip"><span><GlassWater /> Fresh fruit juices</span><span><Milk /> Creamy shakes</span><span><MapPin /> Made for Entally</span><span><Ticket /> Your daily happy stop</span></div>

    <section className="junction-story" id="junction-story" aria-labelledby="story-title">
      <div className="story-copy"><span className="station-label">A BREAK WORTH STOPPING FOR</span><h2 id="story-title">Big city energy.<br /><em>Neighbourhood heart.</em></h2><p>Every station has its stories. Ours come with a fresh juice, a creamy shake, and the familiar faces of Entally.</p><p>We’ve borrowed the joy of an Indian railway junction and made a little place to pause. No ticket needed. Just bring your thirst.</p><button className="station-button story-button" onClick={onVisit}><MapPin size={18} /> Come find your fresh stop</button></div>
      <figure className="story-featured-drink"><div className="story-video-frame"><LoopingVideo src="https://res.cloudinary.com/l5vaptox/video/upload/v1796133273/Paan_Turn-table.mp4" poster="https://res.cloudinary.com/l5vaptox/video/upload/so_0,w_1200/v1796133273/Paan_Turn-table.jpg" label="Paan Gulkand, our featured drink" /><div className="paan-launch-sticker"><span className="paan-launch-sticker-kicker">✦ EXCLUSIVE ✦</span><strong>NEW<br />LAUNCH</strong><span className="paan-launch-sticker-foot">PAAN GULKAND</span></div></div><figcaption><div><span>THE JUNCTION SPOTLIGHT</span><strong>Paan Gulkand</strong></div><span>A little Kolkata in every sip.</span></figcaption></figure>
    </section>

    <section className="junction-how" aria-labelledby="how-title"><div className="junction-section-heading"><div><span className="station-label">NO COMPLICATED CONNECTIONS</span><h2 id="how-title">Three stops.<br /><em>One happy sip.</em></h2></div><div className="how-sticker-makers" aria-hidden="true"><JunctionSticker name="juiceMaker" /><JunctionSticker name="shakeMaker" /></div></div><ol className="junction-steps">
      <li><span className="junction-step-art"><JunctionSticker name="fruitBucket" sizes="(max-width: 700px) 120px, 160px" /></span><div><span className="step-stop">THE MENU STOP</span><h3>Find your favourite.</h3><p>Fresh juice or a creamy shake? Browse the menu and follow your craving.</p></div></li>
      <li><span className="junction-step-art"><JunctionSticker name="juiceGlass" sizes="(max-width: 700px) 120px, 160px" /></span><div><span className="step-stop">THE SIZE STOP</span><h3>Pick your size.</h3><p>Choose from the available sizes. The price is right there beside each one.</p></div></li>
      <li><span className="junction-step-art"><JunctionSticker name="shakeGlass" sizes="(max-width: 700px) 120px, 160px" /></span><div><span className="step-stop">THE HAPPY STOP</span><h3>Order. Collect. Enjoy.</h3><p>Add your details at checkout, then follow your order until it’s ready.</p></div></li>
    </ol></section>

    <TestimonialVideos />
    <GoogleReviews />



    <section id="visit" className="junction-last-stop"><div><span className="station-label">YOUR NEIGHBOURHOOD JUNCTION</span><h2>Same city.<br /><em>New favourite stop.</em></h2><JunctionSticker name="shop" className="visit-sticker-shop" sizes="(max-width: 700px) 340px, 400px" /></div><div><p><MapPin /> Padma Pukur, Bihar Bus Stand<br />Entally, Kolkata · 700014</p><a href="tel:+918013726751">+91 80137 26751</a><a className="station-button" href={googleProfile.url} target="_blank" rel="noreferrer">Get directions <MapPin size={18} /></a></div></section>
    <section className="junction-review-invite" aria-labelledby="review-invite-title"><div><div className="review-invite-kicker"><span className="station-label">BEEN TO THE JUNCTION?</span><JunctionSticker name="apple" sizes="(max-width: 700px) 120px, 160px" /></div><h2 id="review-invite-title">Leave a little love.<br /><em>Help the next person find us.</em></h2><p>Your honest review helps our neighbourhood junction grow. Scan the code or tap below to share your experience on Google.</p><a className="station-button station-button-primary" href={googleProfile.reviewUrl} target="_blank" rel="noreferrer">Review us on Google <ExternalLink size={18} /></a><a className="station-text-button" href={googleProfile.url} target="_blank" rel="noreferrer">Open our Google profile</a></div><a className="review-qr-ticket" href={googleProfile.reviewUrl} target="_blank" rel="noreferrer" aria-label="Open Froosh Junction on Google to leave a review"><div><TrainFront size={21} /><strong>FROOSH JUNCTION</strong></div><img src="/images/google-review-qr.svg" width={224} height={224} alt="Scan this QR code to review Froosh Junction on Google" loading="lazy" /><strong>SCAN. SIP. SAY HELLO.</strong><span>Point your phone camera here.</span></a></section>
  </>;
}
