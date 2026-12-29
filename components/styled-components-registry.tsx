"use client";

import { useServerInsertedHTML } from "next/navigation";
import { useState, type ComponentType, type ReactNode } from "react";
import { ServerStyleSheet, StyleSheetManager } from "styled-components";

type SheetManagerProps = {
  sheet: unknown;
  children: ReactNode;
};

const SheetManager =
  StyleSheetManager as unknown as ComponentType<SheetManagerProps>;

export function StyledComponentsRegistry({
  children,
}: {
  children: ReactNode;
}) {
  const [sheet] = useState<ServerStyleSheet | null>(() =>
    typeof window === "undefined" ? new ServerStyleSheet() : null,
  );

  useServerInsertedHTML(() => {
    if (!sheet) {
      return null;
    }

    const styles = sheet.getStyleElement();
    sheet.seal();
    return <>{styles}</>;
  });

  if (!sheet) {
    return <>{children}</>;
  }

  return <SheetManager sheet={sheet.instance}>{children}</SheetManager>;
}
