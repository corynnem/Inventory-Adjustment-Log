import type { Metadata } from "next";
import MuiProvider from "@/components/InventoryAdjustment/MuiProvider";

export const metadata: Metadata = {
  title: "Inventory Adjustment Builder",
  description: "Generate copy-pasteable rows for the SILCA inventory adjustment spreadsheet",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ margin: 0 }}>
        <MuiProvider>{children}</MuiProvider>
      </body>
    </html>
  );
}
