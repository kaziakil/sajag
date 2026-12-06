import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Dialog } from "@/components/ui/dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";

describe("Reusable UI component library", () => {
  it("renders Badge variants and Alert", () => {
    render(
      <div>
        <Badge variant="scam">Likely scam</Badge>
        <Alert variant="warning">Caution notice</Alert>
      </div>,
    );
    expect(screen.getByText("Likely scam")).toBeInTheDocument();
    expect(screen.getByText("Caution notice")).toBeInTheDocument();
  });

  it("renders EmptyState and ErrorState", () => {
    render(
      <div>
        <EmptyState title="No items" description="Try another filter" />
        <ErrorState title="Network error" description="Please retry" />
      </div>,
    );
    expect(screen.getByText("No items")).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Network error");
  });

  it("closes Dialog on Escape key", () => {
    const onClose = vi.fn();
    render(
      <Dialog open={true} onClose={onClose} title="Test Dialog">
        <p>Dialog body</p>
      </Dialog>,
    );
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
