import type {Page} from "@playwright/test";
import {expect} from "@playwright/test";
import {STORYBOOK_PORT} from "../../utils/constants";
import {DocsPageObject} from "./DocsPageObject";
import {StoryPageObject} from "./StoryPageObject";

class Assertions {
  constructor(private object: AppObject) {}

  /**
   *
   * @param expectedStoryId Can be story or Docs id
   */
  async activePageIdEquals(expectedStoryId: string) {
    // Storybook 11 marks the active story on its treegrid row.
    await expect(this.object.storyRow(expectedStoryId)).toHaveAttribute("aria-selected", "true");
  }
}

class Actions {
  constructor(private object: AppObject) {}

  /**
   *
   * @param id Story id, e.g. "stories-dev--enabled"
   *
   * @note This is the ID shown in the URL when you click on a story in the Storybook UI e.g.
   * `http://localhost:${STORYBOOK_PORT}/?path=/story/stories-dev--enabled`
   */
  async openStoriesTreeItemById(type: "story" | "docs", id: `stories-${string}--${string}`) {
    await this.clickStoryTreeItemById(id);

    // wait until loaded
    switch (type) {
      case "story":
        return this.object.activeStoryPage.waitUntil.previewIframeLoaded();
      case "docs":
        return this.object.activeDocsPage.waitUntil.previewIframeLoaded();
      default:
        throw Error(`Invalid tree item type: ${type}`);
    }
  }

  private async clickStoryTreeItemById(id: string) {
    const separatorIndex = id.indexOf("--");
    if (separatorIndex < 0) {
      throw new Error(
        `Invalid story id, ${id}, it should include "--" to separate the component and story id`,
      );
    }
    const componentId = id.slice(0, separatorIndex);
    const storyRow = this.object.storyRow(id);
    const storyIsVisible = await storyRow.isVisible();
    if (!storyIsVisible) {
      await this.object
        .storyRow(componentId)
        .getByRole("button", {name: /^Expand/})
        .click();
    }
    await storyRow.click();
    await this.object.assert.activePageIdEquals(id);
  }
}

class Waits {
  constructor(private object: AppObject) {}
}

export class AppObject {
  assert = new Assertions(this);

  action = new Actions(this);

  waitUntil = new Waits(this);

  activeStoryPage = new StoryPageObject(this.page);

  activeDocsPage = new DocsPageObject(this.page);

  constructor(public page: Page) {}

  async openDefaultPage() {
    const STORYBOOK_URL = `http://localhost:${STORYBOOK_PORT}/?path=/story/stories-dev--enabled`;

    try {
      await this.page.goto(STORYBOOK_URL, {timeout: 5000});
    } catch {
      // sometimes goto times out, so try again

      console.warn("page.goto timed out, trying again");
      await this.page.goto(STORYBOOK_URL, {timeout: 5000});
    }

    await this.activeStoryPage.waitUntil.previewIframeLoaded();
  }

  storyRow(id: string) {
    // React Aria generates DOM IDs. Storybook keeps its own IDs in data-item-id.
    return this.page.getByRole("treegrid", {name: "Stories"}).locator(`[data-item-id="${id}"]`);
  }
}
