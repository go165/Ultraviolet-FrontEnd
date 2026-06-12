import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CopyableValue, truncateValue } from "./CopyableValue";

const longAccount = "GA7QYNF7SOWQ3VIK2X7PXTRXDXOQG3NE3U2M6YOI5H2XSG2SYVCLVZBA";
const muxedAccount = "MA7QYNF7SOWQ3VIK2X7PXTRXDXOQG3NE3U2M6YOI5H2XSG2SYVCLVZBA000000000000001";

function mockClipboard(writeText = vi.fn().mockResolvedValue(undefined)) {
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText },
  });

  return writeText;
}

describe("truncateValue", () => {
  it("keeps short values unchanged", () => {
    expect(truncateValue("memo-123", 10, 8)).toBe("memo-123");
  });

  it("keeps the start and end of long Stellar values", () => {
    expect(truncateValue(longAccount, 8, 6)).toBe("GA7QYNF7...CLVZBA");
    expect(truncateValue(muxedAccount, 8, 6)).toBe("MA7QYNF7...000001");
  });
});

describe("CopyableValue", () => {
  afterEach(() => {
    cleanup();
  });

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("copies the full value instead of the truncated display text", async () => {
    const writeText = mockClipboard();

    render(<CopyableValue label="treasury account" value={longAccount} leading={8} trailing={6} />);

    expect(screen.getByText("GA7QYNF7...CLVZBA")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Copy treasury account" }));

    await waitFor(() => expect(writeText).toHaveBeenCalledWith(longAccount));
    expect(screen.getByRole("status")).toHaveTextContent("Copied");
  });

  it("preserves the full value in accessible text and title", () => {
    render(<CopyableValue label="checkout id" value={longAccount} leading={8} trailing={6} />);

    const text = screen.getByLabelText(`checkout id: ${longAccount}`);
    expect(text).toHaveAttribute("title", longAccount);
  });

  it("uses a keyboard-focusable button for copying", () => {
    mockClipboard();

    render(<CopyableValue label="memo" value="UV-2026-0001" />);

    const button = screen.getByRole("button", { name: "Copy memo" });
    button.focus();

    expect(button).toHaveFocus();
  });

  it("reports clipboard failures", async () => {
    mockClipboard(vi.fn().mockRejectedValue(new Error("clipboard denied")));

    render(<CopyableValue label="hash" value={longAccount} />);
    fireEvent.click(screen.getByRole("button", { name: "Copy hash" }));

    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Copy failed"));
  });
});
