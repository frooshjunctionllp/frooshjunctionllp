"use client";

import { useState } from "react";
import { Pause, Play, Star, ExternalLink } from "lucide-react";
import { LoopingVideo } from "./LoopingVideo";
import { JunctionSticker } from "./JunctionSticker";
import { googleProfile, googleReviews } from "@/lib/googleReviews";

const drinkVideos = [
  {
    "src": "https://res.cloudinary.com/l5vaptox/video/upload/v1795521621/Apple_juice.mp4",
    "poster": "https://res.cloudinary.com/l5vaptox/image/upload/v1795783796/Screenshot_2026-11-27_181921.png",
    "name": "Apple juice"
  },
  {
    "src": "https://res.cloudinary.com/l5vaptox/video/upload/v1795436675/Cold_Coffee_vid.mp4",
    "poster": "https://res.cloudinary.com/l5vaptox/image/upload/v1795784154/Screenshot_2026-11-27_182535.png",
    "name": "Cold coffee"
  },
  {
    "src": "https://res.cloudinary.com/l5vaptox/video/upload/v1795521621/Pomegranate_juice.mp4",
    "poster": "https://res.cloudinary.com/l5vaptox/image/upload/v1795784418/Screenshot_2026-11-27_183005.png",
    "name": "Pomegranate juice"
  },
  {
    "src": "https://res.cloudinary.com/l5vaptox/video/upload/v1795521621/Pineapple_juice.mp4",
    "poster": "https://res.cloudinary.com/l5vaptox/image/upload/v1795784541/Screenshot_2026-11-27_183212.png",
    "name": "Pineapple juice"
  },
  {
    "src": "https://res.cloudinary.com/l5vaptox/video/upload/v1795521622/Kiwi_shake.mp4",
    "poster": "https://res.cloudinary.com/l5vaptox/image/upload/v1795785005/Screenshot_2026-11-27_183954.png",
    "name": "Kiwi shake"
  },
  {
    "src": "https://res.cloudinary.com/l5vaptox/video/upload/v1795521621/Khajur_shake.mp4",
    "poster": "https://res.cloudinary.com/l5vaptox/image/upload/v1795785046/Screenshot_2026-11-27_184032.png",
    "name": "Khajur shake"
  },
  {
    "src": "https://res.cloudinary.com/l5vaptox/video/upload/v1795521623/Mix_fruit_juice.mp4",
    "poster": "https://res.cloudinary.com/l5vaptox/image/upload/v1795785211/Screenshot_2026-11-27_184316.png",
    "name": "Mixed fruit juice"
  },
  {
    "src": "https://res.cloudinary.com/l5vaptox/video/upload/v1795521621/Blueberry_shake.mp4",
    "poster": "https://res.cloudinary.com/l5vaptox/image/upload/v1795785286/Screenshot_2026-11-27_184435.png",
    "name": "Blueberry shake"
  },
  {
    "src": "https://res.cloudinary.com/l5vaptox/video/upload/v1795521620/Oreo_shake.mp4",
    "poster": "https://res.cloudinary.com/l5vaptox/image/upload/v1795785433/Screenshot_2026-11-27_184702.png",
    "name": "Oreo shake"
  },
  {
    "src": "https://res.cloudinary.com/l5vaptox/video/upload/v1795786986/mango-SHAKE.mp4",
    "poster": "https://res.cloudinary.com/l5vaptox/image/upload/v1795786874/Tropical_Mango_Shake_Poster.png",
    "name": "Mango shake"
  }
];

function VideoPreview({ index, paused }: { index: number; paused: boolean }) {
  const clip = drinkVideos[index];
  return <article className="junction-video">
    <div className="junction-video-frame">
      <LoopingVideo src={clip.src} poster={clip.poster} label={clip.name} paused={paused} />
    </div>
    <div className="video-caption"><span>AT THE JUNCTION</span><span>{clip.name}</span></div>
  </article>;
}

export function TestimonialVideos() {
  const [paused, setPaused] = useState(false);
  return <section className="junction-videos" aria-labelledby="video-title">
    <div className="junction-section-heading"><div><span className="station-label">THE PLATFORM, IN PLAY</span><h2 id="video-title">Good sips.<br /><em>Great company.</em></h2></div><div className="video-intro"><div className="social-sticker-friends" aria-hidden="true"><JunctionSticker name="boy" /><JunctionSticker name="girl" /><JunctionSticker name="girlTwo" /></div><div className="social-video-copy"><p>A little life at the junction.<br />Good moments, on a loop.</p><button className="marquee-toggle" aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? <Play size={16} /> : <Pause size={16} />}{paused ? "Play the moments" : "Pause the moments"}</button></div></div></div>
    <div className={`video-marquee${paused ? " is-paused" : ""}`} role="region" aria-label="Continuously scrolling video previews">
      <div className="video-marquee-track">{[0, 1].map(group => <div className="video-marquee-group" key={group} aria-hidden={group === 1 ? true : undefined} inert={group === 1 ? true : undefined}>{Array.from({length:drinkVideos.length}, (_, i) => <VideoPreview key={i} index={i} paused={paused} />)}</div>)}</div>
    </div>
    <p className="preview-note">From fresh fruit to your favourite shake. Find your next sip at the junction.</p>
  </section>;
}

export function GoogleReviews() {
  return <section className="junction-reviews" aria-labelledby="reviews-title">
    <div className="reviews-intro"><span className="station-label">WORD AROUND THE STATION</span><h2 id="reviews-title">The locals<br />have spoken.</h2><div className="google-score"><strong>{googleProfile.rating.toFixed(1)}</strong><div><span className="review-stars" aria-label="5 out of 5 stars">{Array.from({length:5},(_,i)=><Star key={i} size={20} fill="currentColor" />)}</span><span>From {googleProfile.reviewCount} Google reviews</span></div></div><a className="station-text-button" href={googleProfile.url} target="_blank" rel="noreferrer">Read all reviews on Google <ExternalLink size={16} /></a><small>All 123 reviews · Newest first · Snapshot: 20 Nov 2026</small></div>
    <div className="review-rail" tabIndex={0} aria-label="Latest Google reviews, scroll to read more">{googleReviews.map(review=><article className="google-review" key={review.authorId}><div className="review-author"><span>{review.name.slice(0,1)}</span><div><a href={`https://www.google.com/maps/contrib/${review.authorId}/reviews`} target="_blank" rel="noreferrer">{review.name}</a><span className="review-date">{review.date} at capture</span></div><span className="google-letter" aria-label="Google">G</span></div><span className="review-stars review-item-stars" aria-label={`${review.rating} out of 5 stars`}>{Array.from({length:5},(_,i)=><Star key={i} size={14} fill={i < review.rating ? "currentColor" : "none"} />)}</span><p>{review.text ? <q>{review.text}</q> : <span className="rating-only">Left a rating on Google</span>}</p>{review.translated && <small>Translated by Google</small>}<a className="review-source" href={`https://www.google.com/maps/reviews/data=!4m5!14m4!1m3!1m2!1s${review.authorId}!2s0x3a02776d804c1471:0xb7a603e25a4bd541`} target="_blank" rel="noreferrer">View on Google <ExternalLink size={13} /></a></article>)}</div>
  </section>;
}
