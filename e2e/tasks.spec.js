import { test, expect } from "@playwright/test";

const TEST_USER = {
  username: `testuser_${Date.now()}`,
  email: `test_${Date.now()}@example.com`,
  password: "testpass123",
};

const createTask = async (page, title, description = "") => {
  await page.getByPlaceholder(/Complete project/).fill(title);
  if (description) {
    await page.getByPlaceholder(/Add more details/).fill(description);
  }
  await page.getByRole("button", { name: "Add Task" }).click();
  await expect(page.getByText(title)).toBeVisible({ timeout: 5000 });
};

test.describe("Tasks CRUD", () => {
  test.beforeAll(async ({ browser }) => {
    const page = await browser.newPage();
    await page.goto("/register");
    await page.getByPlaceholder("johndoe").fill(TEST_USER.username);
    await page.getByPlaceholder("you@example.com").fill(TEST_USER.email);
    await page.getByPlaceholder("••••••••").fill(TEST_USER.password);
    await page.getByRole("button", { name: "Create Account" }).click();
    await page.waitForURL("/");
    await page.context().close();
  });

  test.beforeEach(async ({ page }) => {
    await page.goto("/login");
    await page.getByPlaceholder("you@example.com").fill(TEST_USER.email);
    await page.getByPlaceholder("••••••••").fill(TEST_USER.password);
    await page.getByRole("button", { name: "Sign In" }).click();
    await page.waitForURL("/");
    await expect(page.getByText("Your Tasks")).toBeVisible();
  });

  test("shows empty state initially", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "React Task Manager" })).toBeVisible();
    await expect(page.getByText("No tasks yet")).toBeVisible();
  });

  test("creates a new task", async ({ page }) => {
    const title = `Task Alpha ${Date.now()}`;
    await createTask(page, title, "Created by Playwright");
    const card = page.getByTestId("task-card").filter({ hasText: title });
    await expect(card.getByText("Pending")).toBeVisible();
  });

  test("toggles task done status", async ({ page }) => {
    const title = `Task Toggle ${Date.now()}`;
    await createTask(page, title);
    const card = page.getByTestId("task-card").filter({ hasText: title });
    await card.getByRole("button", { name: "Complete" }).click();
    await expect(card.getByText("Done")).toBeVisible({ timeout: 5000 });
    await expect(card.getByRole("button", { name: "Undo" })).toBeVisible();
  });

  test("edits a task", async ({ page }) => {
    const title = `Task Edit ${Date.now()}`;
    await createTask(page, title);
    const card = page.getByTestId("task-card").filter({ hasText: title });
    await card.getByRole("button", { name: "Edit" }).click();

    await expect(page.getByText("Edit Task")).toBeVisible();
    await expect(page.getByText("Editing mode active")).toBeVisible();

    const titleInput = page.getByPlaceholder(/Complete project/);
    await titleInput.clear();
    await titleInput.fill(`Task Edited ${Date.now()}`);
    await page.getByRole("button", { name: "Update Task" }).click();

    await expect(page.getByText("Task Edited")).toBeVisible({ timeout: 5000 });
  });

  test("deletes a task", async ({ page }) => {
    const title = `Task Delete ${Date.now()}`;
    await createTask(page, title);
    const card = page.getByTestId("task-card").filter({ hasText: title });

    page.on("dialog", (dialog) => dialog.accept());
    await card.getByRole("button", { name: "Delete" }).click();

    await expect(page.getByText(title)).not.toBeVisible({ timeout: 5000 });
  });

  test("validates empty title", async ({ page }) => {
    let dialogMessage = "";
    page.on("dialog", async (dialog) => {
      dialogMessage = dialog.message();
      await dialog.accept();
    });

    await page.getByRole("button", { name: "Add Task" }).click();
    expect(dialogMessage).toBe("Title is required");
  });
});