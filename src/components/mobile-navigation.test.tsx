import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
} from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { SiteHeader } from "./site-layout";

function renderWithRouter(initialPath = "/") {
  const rootRoute = createRootRoute({
    component: () => (
      <div>
        <SiteHeader />
        <main data-testid="current-page">
          <Outlet />
        </main>
      </div>
    ),
  });

  const paths = [
    ["/", "Home Page"],
    ["/about", "About Us Page"],
    ["/services", "Solutions Page"],
    ["/projects", "Projects Page"],
    ["/digital-mrv", "Digital MRV Page"],
    ["/carbon-markets", "Carbon Markets Page"],
    ["/climate-business-models", "Climate Business Models Page"],
    ["/partners", "Partners Page"],
    ["/impact", "Impact Page"],
    ["/why-africa-climate-actions", "Why Africa Climate Actions Page"],
    ["/contact", "Contact Page"],
  ] as const;

  const childRoutes = paths.map(([path, label]) =>
    createRoute({
      getParentRoute: () => rootRoute,
      path,
      component: () => <div>{label}</div>,
    }),
  );

  const routeTree = rootRoute.addChildren(childRoutes);
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [initialPath] }),
  });

  return {
    router,
    ...render(<RouterProvider router={router} />),
  };
}

describe("SiteHeader mobile navigation", () => {
  it("opens, navigates to every main mobile link, and automatically closes the menu", async () => {
    const { router } = await renderWithRouter("/");

    const targets = [
      ["About Us", "/about", "About Us Page"],
      ["Solutions", "/services", "Solutions Page"],
      ["Projects", "/projects", "Projects Page"],
      ["Digital MRV", "/digital-mrv", "Digital MRV Page"],
      ["Let’s Talk", "/contact", "Contact Page"],
      ["Home", "/", "Home Page"],
    ] as const;

    for (const [linkText, expectedPath, expectedContent] of targets) {
      const toggle = await screen.findByRole("button", { name: "Open navigation" });
      fireEvent.click(toggle);

      expect(document.body.style.overflow).toBe("hidden");
      const mobileNav = screen.getByRole("navigation", { name: "Mobile navigation" });
      const link = within(mobileNav).getByRole("link", { name: linkText });
      fireEvent.click(link);

      await waitFor(() => {
        expect(screen.getByTestId("current-page")).toHaveTextContent(expectedContent);
      });
      await waitFor(() => {
        expect(
          screen.queryByRole("navigation", { name: "Mobile navigation" }),
        ).not.toBeInTheDocument();
      });
      expect(document.body.style.overflow).toBe("");
      expect(router.state.location.pathname).toBe(expectedPath);
    }
  });

  it("opens the More submenu on mobile, navigates to a submenu item, and closes the menu", async () => {
    await renderWithRouter("/");

    fireEvent.click(await screen.findByRole("button", { name: "Open navigation" }));
    const mobileNav = screen.getByRole("navigation", { name: "Mobile navigation" });

    const moreButton = within(mobileNav).getByRole("button", { name: /More/i });
    fireEvent.click(moreButton);
    expect(moreButton).toHaveAttribute("aria-expanded", "true");

    const partnersLink = within(mobileNav).getByRole("link", {
      name: "Partners & Engagement",
    });
    fireEvent.click(partnersLink);

    await waitFor(() => {
      expect(screen.getByTestId("current-page")).toHaveTextContent("Partners Page");
    });
    await waitFor(() => {
      expect(
        screen.queryByRole("navigation", { name: "Mobile navigation" }),
      ).not.toBeInTheDocument();
    });
    expect(document.body.style.overflow).toBe("");
  });

  it("closes the mobile menu via close button, Escape key, and backdrop tap while restoring scroll", async () => {
    await renderWithRouter("/");

    // 1. Close button
    fireEvent.click(await screen.findByRole("button", { name: "Open navigation" }));
    expect(screen.getByRole("navigation", { name: "Mobile navigation" })).toBeInTheDocument();
    expect(document.body.style.overflow).toBe("hidden");

    fireEvent.click(screen.getByRole("button", { name: "Close navigation" }));
    expect(
      screen.queryByRole("navigation", { name: "Mobile navigation" }),
    ).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe("");

    // 2. Escape key
    fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));
    expect(screen.getByRole("navigation", { name: "Mobile navigation" })).toBeInTheDocument();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(
      screen.queryByRole("navigation", { name: "Mobile navigation" }),
    ).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe("");

    // 3. Backdrop click
    fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));
    const backdrop = document.querySelector(".mobile-nav-backdrop")!;
    expect(backdrop).toBeInTheDocument();
    fireEvent.click(backdrop);
    expect(
      screen.queryByRole("navigation", { name: "Mobile navigation" }),
    ).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe("");
  });

  it("toggles is-scrolled class on SiteHeader when page scrolls", async () => {
    await renderWithRouter("/");
    const header = await screen.findByRole("banner");
    expect(header).not.toHaveClass("is-scrolled");

    Object.defineProperty(window, "scrollY", { value: 60, writable: true, configurable: true });
    fireEvent.scroll(window);
    expect(header).toHaveClass("is-scrolled");

    Object.defineProperty(window, "scrollY", { value: 0, writable: true, configurable: true });
    fireEvent.scroll(window);
    expect(header).not.toHaveClass("is-scrolled");
  });
});
