import { ViewportSize } from "@/components/elements/viewport-size";
import { ThemeProvider } from "@/components/theme/provider";
import { Toaster } from "@/components/ui/sonner";
import { Provider as StateProvider } from "jotai";

export const AppContext = ({ children }: { children: React.ReactNode }) => {
  return (
    <StateProvider>
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
        {children}
        <Toaster closeButton position="bottom-right" />
        {process.env.NODE_ENV === "development" && <ViewportSize />}
      </ThemeProvider>
    </StateProvider>
  );
};