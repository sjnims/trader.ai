import { expect, test, vi } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Button } from "./button";

test("calls onClick when clicked", async () => {
  const onClick = vi.fn();
  await render(<Button onClick={onClick}>Save</Button>);

  await page.getByRole("button", { name: "Save" }).click();

  expect(onClick).toHaveBeenCalledOnce();
});

test("does not call onClick when disabled", async () => {
  const onClick = vi.fn();
  await render(
    <Button disabled onClick={onClick}>
      Save
    </Button>,
  );
  const button = page.getByRole("button", { name: "Save" });

  await expect.element(button).toBeDisabled();
  await button.click({ force: true });

  expect(onClick).not.toHaveBeenCalled();
});
