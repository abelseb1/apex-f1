import { hasArtwork } from "@/lib/ui/artwork";
import { teamStyle } from "@/lib/ui/f1Style";
import { DriverPortrait } from "./F1Visuals";
import Image from "next/image";
import type { Driver } from "@/lib/api/types";
import type { CSSProperties } from "react";

export function DriverPhoto({ driver, sizes, priority = false }: { driver: Driver; sizes: string; priority?: boolean }) {
  const name = `${driver.givenName} ${driver.familyName}`;
  if (!hasArtwork(driver.headshotUrl) ||
      (driver.portraitStyle === "cutout" && !hasArtwork("/f1-assets/drivers/card-texture.webp"))) {
    const team = teamStyle(driver.constructorName);
    return (
      <div className="absolute inset-0 overflow-hidden [container-type:inline-size]" style={{ background: `linear-gradient(125deg, #0a0b10 12%, ${team.secondary} 55%, ${team.primary} 165%)` }}>
        <div className="absolute inset-y-0 right-0 w-[63%] translate-x-[6%] transition duration-300 group-hover:scale-105">
          <DriverPortrait name={name} code={driver.code} number={driver.permanentNumber} teamName={driver.constructorName} className="h-full w-full" />
        </div>
        <div className="absolute inset-y-[10%] left-[6%] flex max-w-[42%] flex-col justify-between font-black uppercase leading-none">
          <span className="text-[11cqw] italic" style={{ color: team.primary }}>{driver.code}</span>
          <div className="text-[4.5cqw] [overflow-wrap:anywhere]">
            <p className="mb-1 text-[3.6cqw] font-semibold text-white/70">{driver.givenName}</p>
            <p>{driver.familyName}</p>
          </div>
          <p className="text-[3cqw] text-white/70">{driver.constructorName}</p>
        </div>
      </div>
    );
  }
  if (driver.portraitStyle !== "cutout") return <Image src={driver.headshotUrl} alt={`${name}, ${driver.constructorName ?? "Formula 1"}`} fill sizes={sizes} priority={priority} className="object-cover" />;
  const isRacingBulls = driver.constructorId === "racing_bulls";
  const flag = driver.nationality === "Brazilian" ? "br" : driver.nationality === "Japanese" ? "jp" : undefined;
  return <div className="driver-photo" style={{ "--portrait-base": isRacingBulls ? "#0032b9" : "#667175", "--portrait-accent": isRacingBulls ? "#6692ff" : "#dee1e2" } as CSSProperties}>
    <div className="driver-photo-texture" style={{ maskImage: 'url("/f1-assets/drivers/card-texture.webp")' }} aria-hidden="true" />
    <div className={`driver-photo-figure${driver.id === "ryo_hirakawa" ? " driver-photo-figure-torso" : ""}`}>
      <Image src={driver.headshotUrl} alt={name} fill sizes={sizes} priority={priority} className="object-contain object-top" />
    </div>
    <div className="driver-photo-identity">
      <p>{driver.givenName}</p>
      <p className="font-black">{driver.familyName}</p>
      <p className="driver-photo-team">{isRacingBulls ? "Racing Bulls" : driver.constructorName}</p>
      <p className="driver-photo-number">{driver.permanentNumber ?? "--"}</p>
    </div>
    {flag && hasArtwork(`/f1-assets/flags/${flag}.png`) ? <Image src={`/f1-assets/flags/${flag}.png`} alt={`${driver.nationality} flag`} width={80} height={54} className="driver-photo-flag" /> : null}
  </div>;
}
