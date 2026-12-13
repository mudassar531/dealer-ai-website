"use client";

import { createContext, useContext, type ReactNode } from "react";
import { defaultContent, type SiteContent } from "@/lib/content-schema";

const ContentContext = createContext<SiteContent>(defaultContent);

/** Makes the live website content available to client components. */
export function ContentProvider({ value, children }: { value: SiteContent; children: ReactNode }) {
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent() {
  return useContext(ContentContext);
}
