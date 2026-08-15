import React from "react";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { renderWithProviders } from "@/test/test-utils";
import { ExperienceSection } from "./ExperienceSection";

describe("ExperienceSection", () => {
  it("reveals and hides an employer's season highlights accessibly", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ExperienceSection />);

    const toggle = screen.getByRole("button", { name: /show capital one details/i });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(/reduced end-to-end notification inbox latency/i)).toBeVisible();

    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });
});
