"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { experience } from "../portfolio-data";

const pinPositions = [450, 620, 440, 585, 465];

function desktopPin(index: number) {
  return pinPositions[index] ?? (index % 2 === 0 ? 440 : 585);
}

function RouteLeg({ index, narrow = false }: { index: number; narrow?: boolean }) {
  const start = narrow ? 29 : desktopPin(index);
  const end = narrow ? 29 : desktopPin(index + 1);
  const bendDirection = index % 2 === 0 ? -1 : 1;
  const control = start + (narrow ? 16 : 83) * bendDirection;
  const turn = narrow ? start + 14 * bendDirection : start + 9;
  const path = `M${start} 0 L${start} 72 C${start} 104 ${control} 96 ${turn} 134 S${end} 175 ${end} 245 L${end} 320`;
  const arrow = `M${start - 6} 60 L${start} 52 L${start + 6} 60`;

  return (
    <svg className={`experience-leg${narrow ? " experience-leg-narrow" : " experience-leg-wide"}`} viewBox={`0 0 ${narrow ? 58 : 1000} 320`} preserveAspectRatio="none" aria-hidden="true">
      <path className="experience-trail" d={path} vectorEffect="non-scaling-stroke" />
      <path className="experience-trail experience-trail-drawn" d={path} pathLength="1" vectorEffect="non-scaling-stroke" />
      <path className="experience-arrow" d={arrow} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export default function ExperienceRoute({ jobs }: { jobs: (typeof experience)[number][] }) {
  const route = useRef<HTMLOListElement>(null);
  const [furthestStop, setFurthestStop] = useState(0);

  useEffect(() => {
    const pins = route.current?.querySelectorAll<HTMLElement>("[data-route-pin]");
    if (!pins?.length || !window.IntersectionObserver) return;

    const observer = new IntersectionObserver((entries) => {
      for (const { target, intersectionRatio } of entries) {
        if (intersectionRatio < 0.5) continue;

        const stop = Number((target as HTMLElement).dataset.routePin);
        setFurthestStop((previous) => Math.max(previous, stop));
        observer.unobserve(target);
      }
    }, { rootMargin: "0px 0px -96px", threshold: 0.5 });

    pins.forEach((pin) => observer.observe(pin));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="experience-map">
      <svg className="experience-contours experience-contours-top" viewBox="680 0 400 275" aria-hidden="true">
        <path d="M687 -17 C724 65 817 50 856 110 S882 238 966 250 S1064 214 1113 249 M711 -20 C745 54 836 37 876 101 S904 218 969 227 S1069 191 1113 220 M736 -19 C764 42 855 24 896 93 S920 195 978 204 S1068 168 1111 190 M762 -22 C783 31 873 13 916 85 S940 176 989 181 S1070 143 1112 161 M789 -24 C801 16 892 4 935 76 S962 151 999 157 S1072 117 1113 134" />
      </svg>
      <svg className="experience-contours experience-contours-bottom" viewBox="0 475 350 425" aria-hidden="true">
        <path d="M-24 518 C54 478 160 490 188 562 S161 672 196 739 S325 800 337 923 M-25 541 C48 503 143 512 169 573 S144 677 178 751 S302 813 314 925 M-25 568 C35 529 124 535 146 582 S127 684 161 759 S278 827 289 926 M-25 596 C24 558 105 558 126 592 S108 695 142 774 S254 844 266 928 M-22 625 C17 589 85 581 105 606 S89 706 122 790 S227 856 244 928" />
      </svg>
      <ol className="experience-route" aria-label="Career timeline" ref={route}>
        {jobs.map((job, index) => (
          <li
            key={job.title}
            className="experience-stop"
            data-reached={index <= furthestStop}
            data-leg-drawn={index < furthestStop}
            style={{ "--desktop-pin": `${desktopPin(index) / 10}%` } as CSSProperties}
          >
            {index < jobs.length - 1 && (
              <>
                <RouteLeg index={index} />
                <RouteLeg index={index} narrow />
              </>
            )}
            <span className="experience-pin" data-route-pin={index}>
              <Image src={job.logo} alt="" width={42} height={42} />
            </span>
            <div className="experience-stop-copy">
              <h2>{job.title}</h2>
              <p className="experience-role">{job.org}</p>
              <p className="experience-dates">{job.location} <span aria-hidden="true">·</span> {job.period}</p>
              <p className="experience-summary">{job.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
