// @vitest-environment node
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { Driver } from "@/lib/api/types";

const driver: Driver = {
  id: "test", code: "TST", permanentNumber: "17", givenName: "Taylor",
  familyName: "Smith", nationality: "Canadian", constructorName: "Test Racing",
  headshotUrl: "/f1-assets/drivers/test.png"
};

afterEach(() => { vi.unstubAllEnvs(); vi.resetModules(); });

describe("driver artwork", () => {
  it("keeps the name, team and racing helmet without third-party files", async () => {
    vi.stubEnv("NEXT_PUBLIC_APEX_ARTWORK", "[]");
    const { DriverPhoto } = await import("@/components/DriverPhoto");
    const card = renderToStaticMarkup(<DriverPhoto driver={driver} sizes="100vw" />);
    expect(card).toContain("Taylor Smith racing helmet");
    expect(card).toContain("Test Racing");
    expect(card).not.toContain("<img");
  });

  it("renders a driver image if the build includes the file", async () => {
    vi.stubEnv("NEXT_PUBLIC_APEX_ARTWORK", JSON.stringify([driver.headshotUrl]));
    const { DriverPhoto } = await import("@/components/DriverPhoto");
    const card = renderToStaticMarkup(<DriverPhoto driver={driver} sizes="100vw" />);
    expect(card).toContain("<img");
    expect(card).toContain("test.png");
  });

  it("falls back if a cutout is missing the matching texture", async () => {
    vi.stubEnv("NEXT_PUBLIC_APEX_ARTWORK", JSON.stringify([driver.headshotUrl]));
    const { DriverPhoto } = await import("@/components/DriverPhoto");
    const card = renderToStaticMarkup(<DriverPhoto driver={{ ...driver, portraitStyle: "cutout" }} sizes="100vw" />);
    expect(card).toContain("racing helmet");
    expect(card).not.toContain("card-texture.webp");
  });
});
