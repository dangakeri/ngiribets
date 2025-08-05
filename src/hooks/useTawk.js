// import { useEffect } from "react";
// import { useLocation } from "react-router-dom"; // or use next/router for Next.js

// export function useTawk(excludedPaths = []) {
//   const location = useLocation();

//   useEffect(() => {
//     // Check if current path is excluded
//     const isExcluded = excludedPaths.some((path) =>
//       location.pathname.includes(path)
//     );

//     if (isExcluded) {
//       // Remove Tawk.to if already loaded
//       if (window.Tawk_API && window.Tawk_API.hideWidget) {
//         window.Tawk_API.hideWidget();
//       }
//       return;
//     }

//     // Initialize Tawk.to if not excluded
//     window.Tawk_API = window.Tawk_API || {};
//     window.Tawk_LoadStart = new Date();

//     window.Tawk_API.customStyle = {
//       visibility: {
//         mobile: {
//           position: "br",
//           xOffset: 0,
//           yOffset: 65,
//         },
//       },
//     };

//     // Only load script if not already loaded
//     if (!document.getElementById("tawk-script")) {
//       const script = document.createElement("script");
//       script.id = "tawk-script";
//       script.async = true;
//       script.src = "https://embed.tawk.to/67ea6421e63eda190bc468c4/1inlpe93a";
//       script.charset = "UTF-8";
//       script.setAttribute("crossorigin", "*");
//       document.body.appendChild(script);
//     } else if (window.Tawk_API.showWidget) {
//       // Ensure widget is visible if script already loaded
//       window.Tawk_API.showWidget();
//     }

//     return () => {
//       // Optional cleanup
//       const tawkScript = document.getElementById("tawk-script");
//       if (tawkScript) {
//         document.body.removeChild(tawkScript);
//       }
//     };
//   }, [location.pathname, excludedPaths]); // Re-run when path changes

//   return null;
// }
