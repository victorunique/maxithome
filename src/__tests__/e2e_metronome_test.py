import os
import re

from playwright.sync_api import expect, sync_playwright


BASE_URL = os.environ.get("BASE_URL", "http://localhost:5173").rstrip("/")
LAUNCH_URL = "https://metronome.maxithome.com/"


def verify_launch(link):
    expect(link).to_have_attribute("href", LAUNCH_URL)
    expect(link).to_have_attribute("target", "_blank")
    assert {"noopener", "noreferrer"} <= set(link.get_attribute("rel").split())


def set_filter(page, label, checked):
    checkbox = page.get_by_role("checkbox", name=f"Filter by {label}", exact=True)
    if checkbox.is_checked() != checked:
        checkbox.press("Space")
    expect(checkbox).to_be_checked(checked=checked)


def verify_gallery(page):
    images = page.locator('img[alt^="Metronome screenshot preview"]')
    expect(images).to_have_count(3)
    for index in range(3):
        image = images.nth(index)
        expect(image).to_have_attribute("src", f"/screenshots/metronome-{index + 1}.png")
        page.wait_for_function(
            "img => img.complete && img.naturalWidth > 0 && img.naturalHeight > 0",
            arg=image.element_handle(),
        )
        dot = page.get_by_role("button", name=f"Go to screenshot {index + 1}", exact=True)
        dot.click()
        expect(dot).to_have_attribute("aria-current", "true")
    gallery = page.get_by_label(
        "Metronome screenshot gallery. Use left and right arrow keys to navigate.", exact=True
    )
    gallery.focus()
    gallery.press("ArrowRight")
    expect(page.get_by_role("button", name="Go to screenshot 1", exact=True)).to_have_attribute(
        "aria-current", "true"
    )


def test_metronome():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(viewport={"width": 1280, "height": 900}, color_scheme="light")
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto(BASE_URL)
        title = page.get_by_role("heading", name="Metronome", exact=True)
        expect(title).to_be_visible()
        expect(page.locator(".lucide-metronome")).to_have_count(1)
        verify_launch(page.locator(f'a[href="{LAUNCH_URL}"]'))

        search = page.get_by_role("textbox", name="Search apps")
        for query in ("metronome", "Tap tempo", "polyrhythm"):
            search.fill(query)
            expect(title).to_be_visible()
            expect(page.locator('a[href^="/apps/"]')).to_have_count(1)
        for label in ("Tool", "Focus", "Beginner"):
            set_filter(page, label, True)
        expect(title).to_be_visible()
        set_filter(page, "Game", True)
        set_filter(page, "Tool", False)
        expect(title).to_have_count(0)
        set_filter(page, "Tool", True)
        set_filter(page, "Game", False)
        expect(title).to_be_visible()

        bookmark = page.get_by_role("button", name="Save Metronome to bookmarks", exact=True)
        bookmark.click()
        expect(bookmark).to_have_attribute("aria-pressed", "true")
        page.locator('a[href="/apps/metronome"]').click()
        expect(page).to_have_url(f"{BASE_URL}/apps/metronome")
        expect(page.get_by_role("heading", name="Metronome", exact=True)).to_be_visible()
        expect(page).to_have_title("Metronome | MindFlex Cognitive Apps")
        expect(page.get_by_text("Last Updated: 8 December 2026", exact=True)).to_be_visible()
        expect(page.get_by_role("heading", name="How to Play & Use", exact=True)).to_be_visible()
        expect(page.get_by_text("Keep the page visible while practising", exact=False)).to_be_visible()
        verify_launch(page.locator(f'a[href="{LAUNCH_URL}"]'))
        verify_gallery(page)
        page.reload()
        expect(page.get_by_role("button", name="Save Metronome to bookmarks", exact=True)).to_have_attribute(
            "aria-pressed", "true"
        )
        page.get_by_role("link", name="Back to Directory", exact=True).click()
        page.get_by_role("button", name="Toggle favorites grid view", exact=True).click()
        expect(page.locator('a[href^="/apps/"]')).to_have_count(1)
        expect(title).to_be_visible()
        page.get_by_role("button", name="Save Metronome to bookmarks", exact=True).click()
        expect(title).to_have_count(0)

        # Fresh contexts exercise direct detail loads in both themes and viewport sizes.
        for theme in ("light", "dark"):
            for width, height in ((1280, 900), (390, 844)):
                detail = browser.new_page(
                    viewport={"width": width, "height": height}, color_scheme=theme
                )
                detail.on("pageerror", lambda error: errors.append(str(error)))
                detail.goto(f"{BASE_URL}/apps/metronome")
                expect(detail.get_by_role("heading", name="Metronome", exact=True)).to_be_visible()
                if theme == "dark":
                    expect(detail.locator("html")).to_have_class(re.compile(r"\bdark\b"))
                else:
                    expect(detail.locator("html")).not_to_have_class(re.compile(r"\bdark\b"))
                expect(detail.locator(".lucide-metronome")).to_have_count(1)
                verify_launch(detail.locator(f'a[href="{LAUNCH_URL}"]'))
                verify_gallery(detail)
                assert detail.evaluate(
                    "document.documentElement.scrollWidth <= window.innerWidth"
                ), f"Horizontal overflow at {width}px in {theme} mode"
                detail.close()
        assert not errors, f"Unexpected JavaScript errors: {errors}"
        browser.close()
    print("PASS: Metronome discovery, filters, bookmarks, links, screenshots, and responsive themes")


if __name__ == "__main__":
    test_metronome()
