import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import AboutPage, { metadata as aboutMeta } from "@/app/about/page";
import BeginningStepsPage, {
  metadata as beginningMeta,
} from "@/app/beginning-steps/page";
import CommunityResourcesPage, {
  metadata as resourcesMeta,
} from "@/app/community-resources/page";
import DevotionalsPage, {
  metadata as devotionalsMeta,
} from "@/app/devotionals/page";
import HelpAndHopePage, {
  metadata as helpMeta,
} from "@/app/help-and-hope/page";
import KidsPage, { metadata as kidsMeta } from "@/app/kids/page";
import KidsFaithPage, {
  metadata as kidsFaithMeta,
} from "@/app/kids-faith/page";
import TranscriptsPage, {
  metadata as transcriptsMeta,
} from "@/app/transcripts/page";
import VisitPage, { metadata as visitMeta } from "@/app/visit/page";
import WhyWeGivePage, { metadata as whyMeta } from "@/app/why-we-give/page";

jest.mock("../../src/lib/replaceLocation", () => ({
  replaceLocation: jest.fn(),
}));
import { replaceLocation } from "../../src/lib/replaceLocation";

describe("website ideas preview pages", () => {
  it("renders Help & Hope routes with giving below the welcome", () => {
    render(<HelpAndHopePage />);
    expect(
      screen.getByRole("heading", { name: "Help & Hope" }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(/reply within 2 business days/i).length,
    ).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: /I Need Help/ })).toHaveAttribute(
      "href",
      "/need-help",
    );
    expect(screen.getByRole("link", { name: /New to Faith/ })).toHaveAttribute(
      "href",
      "/beginning-steps",
    );
    expect(screen.getByRole("link", { name: "Why we give" })).toHaveAttribute(
      "href",
      "/why-we-give",
    );
    expect(helpMeta.title).toBe("Help & Hope");
  });

  it("renders Beginning Steps readability landing with tap-to-play salvation segment", () => {
    const { container } = render(<BeginningStepsPage />);
    expect(
      screen.getByRole("heading", {
        name: /New to faith\? You don’t have to carry it alone/,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Start with Step 1. The rest is here when you are ready.",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Believe and Receive" }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Romans 10:9/).length).toBeGreaterThan(0);
    // Facade first: nothing from YouTube until the visitor taps.
    expect(
      screen.queryByTitle("How to receive Jesus — Romans 10:9"),
    ).toBeNull();
    fireEvent.click(
      screen.getByRole("button", {
        name: "Play video: How to receive Jesus — Romans 10:9",
      }),
    );
    const frame = screen.getByTitle("How to receive Jesus — Romans 10:9");
    expect(frame).toHaveAttribute(
      "src",
      "https://www.youtube-nocookie.com/embed/vVSnNwK9XoQ?start=2590&end=2649&rel=0&autoplay=1",
    );
    expect(container.querySelector("video")).toBeNull();
    expect(
      screen.getAllByRole("link", { name: "Message Us" })[0],
    ).toHaveAttribute("href", "/need-help");
    expect(
      screen.getByRole("link", { name: "Call 336-402-3351" }),
    ).toHaveAttribute("href", "tel:+13364023351");
    expect(beginningMeta.title).toBe("Beginning Steps of Faith");
  });

  it("renders Kids Faith as a parent-facing preview page", () => {
    render(<KidsFaithPage />);
    expect(
      screen.getByRole("heading", { name: "Kids Faith Corner" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Coloring Page/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Plan your visit" }),
    ).toHaveAttribute("href", "/visit");
    expect(kidsFaithMeta.title).toBe("Kids Faith Corner");
  });

  it("renders Why We Give without a pressure ask", () => {
    render(<WhyWeGivePage />);
    expect(
      screen.getByRole("heading", { name: "Why We Give" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ways to give" })).toHaveAttribute(
      "href",
      "/give",
    );
    expect(whyMeta.title).toBe("Why We Give");
  });

  it("renders Community Resources with NC 211 and no invented listings", () => {
    render(<CommunityResourcesPage />);
    expect(
      screen.getByRole("heading", { name: "Find Help Near You" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Greensboro Guilford County/ }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(/Verified on: December 18, 2026/).length,
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByRole("link", { name: "1-888-892-1162" }).length,
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByRole("link", { name: "1-888-892-1162" })[0],
    ).toHaveAttribute("href", "tel:+18888921162");
    expect(resourcesMeta.title).toContain("Community Resources");
  });

  it.each([
    ["About", AboutPage, aboutMeta, "/#/our-story"],
    ["Plan Your Visit", VisitPage, visitMeta, "/#/plan-your-visit"],
    ["Devotionals", DevotionalsPage, devotionalsMeta, "/#/devotionals"],
    ["Kids & Families", KidsPage, kidsMeta, "/#/kids"],
    ["Transcripts", TranscriptsPage, transcriptsMeta, "/#/transcripts"],
  ])(
    "clean URL %s forwards to its hash route and stays unindexed",
    (label, Page, meta, target) => {
      const replace = replaceLocation as jest.MockedFunction<
        typeof replaceLocation
      >;
      replace.mockClear();
      render(<Page />);
      expect(replace).toHaveBeenCalledWith(target);
      expect(screen.getByRole("link", { name: label })).toHaveAttribute(
        "href",
        target,
      );
      expect(meta.robots).toEqual({ index: false, follow: true });
    },
  );
});
