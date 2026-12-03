// import "../styles/globals.css";
import Script from "next/script";

// import {
//   fontGeist,
//   fontHeading,
//   fontSans,
//   fontUrban,
// } from "@/assets/fonts";

// import { SessionProvider } from "next-auth/react";
// import { ThemeProvider } from "next-themes";

// import { cn, constructMetadata } from "@/lib/utils";
// import { Toaster } from "@/components/ui/sonner";
// import { TailwindIndicator } from "@/components/tailwind-indicator";

// interface RootLayoutProps {
//   children: React.ReactNode;
// }

// // export const metadata = constructMetadata();

// export default function RootLayout({ children }: RootLayoutProps) {
//   return (
//     <html lang="en" suppressHydrationWarning>
//       <head />

//       <body
//         className={cn(
//           "min-h-screen bg-background text-foreground font-sans antialiased",
//           "selection:bg-primary selection:text-primary-foreground",
//           fontSans.variable,
//           fontUrban.variable,
//           fontHeading.variable,
//           fontGeist.variable,
//         )}
//       >
//         <SessionProvider>
//           <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '1883509612834190');
              fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1883509612834190&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        <ThemeProvider
//             attribute="class"
//             defaultTheme="light"
//             enableSystem={false}
//             disableTransitionOnChange
//           >

//             <Toaster
//               richColors
//               closeButton
//               position="bottom-right"
//             />

//             <TailwindIndicator />
//           </ThemeProvider>
//         </SessionProvider>
//       </body>
//     </html>
//   );
// }
import "../styles/globals.css";

import {
  fontGeist,
  fontHeading,
  fontSans,
  fontUrban,
} from "@/assets/fonts";

import { ThemeProvider } from "next-themes";

import { cn, constructMetadata } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";
import { TailwindIndicator } from "@/components/tailwind-indicator";

interface RootLayoutProps {
  children: React.ReactNode;
}

export const metadata = constructMetadata();

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background text-foreground font-sans antialiased",
          "selection:bg-primary selection:text-primary-foreground",
          fontSans.variable,
          fontUrban.variable,
          fontHeading.variable,
          fontGeist.variable,
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}

          <Toaster
            richColors
            closeButton
            position="bottom-right"
          />

          <TailwindIndicator />
        </ThemeProvider>
      </body>
    </html>
  );
}