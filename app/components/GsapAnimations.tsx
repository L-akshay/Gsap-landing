"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function GsapAnimations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const firstTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".tow",
          start: "0% 95%",
          end: "80% 60%",
          scrub: true,
        },
      });

      firstTimeline.to(
        "#cans",
        {
          top: "145%",
          left: "77%",
          width: "30%",
          rotate: "-30deg",
        },
        "cans",
      );

      firstTimeline.to(
        "#left",
        {
          top: "153%",
          rotate: "0deg",
          width: "12%",
          left: "75%",
        },
        "cans",
      );

      firstTimeline.to(
        "#blackberry1",
        {
          top: "114%",
          width: "5%",
          left: "5%",
          rotate: "100deg",
        },
        "cans",
      );

      firstTimeline.to(
        "#blackberry2",
        {
          top: "125%",
          width: "12%",
          left: "83%",
          rotate: "100deg",
        },
        "cans",
      );

      firstTimeline.to(
        "#blackberry3",
        {
          top: "163%",
          width: "5%",
          left: "70%",
          rotate: "60deg",
        },
        "cans",
      );

      const secondTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".three",
          start: "0% 95%",
          end: "20% 50%",
          scrub: true,
        },
      });

      secondTimeline.to(
        "#cans",
        {
          top: "240%",
          left: "50%",
          width: "30%",
          rotate: "0deg",
        },
        "cans",
      );
    });

    return () => context.revert();
  }, []);

  return null;
}
