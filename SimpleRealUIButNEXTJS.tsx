// "use client"

// import type React from "react"
// import { useRouter } from "next/navigation"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import Link from "next/link"
// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
//   CarouselNext,
//   CarouselPrevious,
// } from "@/components/ui/carousel"

// export default function LoginPage() {
//   const router = useRouter()

//   const handleLogin = () => {
//     // Redirect to dashboard
//     router.push("/")
//   }

//   return (
//     <div className="min-h-screen w-full bg-[#000000] relative">
//       {/* Diagonal Fade Grid Background - Top Right */}
//       <div
//         className="absolute inset-0 z-0"
//         style={{
//           backgroundImage: `
//             linear-gradient(to right, #d1d5db 1px, transparent 1px),
//             linear-gradient(to bottom, #d1d5db 1px, transparent 1px)
//           `,
//           backgroundSize: "32px 32px",
//           WebkitMaskImage:
//             "radial-gradient(ellipse 80% 80% at 100% 0%, #000 50%, transparent 90%)",
//           maskImage:
//             "radial-gradient(ellipse 80% 80% at 100% 0%, #000 50%, transparent 90%)",
//         }}
//       />

//       {/* Original gradient overlay for brand colors */}
//       <div
//         className="absolute inset-0 z-10"
//         style={{
//           background:
//             "linear-gradient(to bottom right, rgba(23, 58, 103, 0.8), rgba(15, 42, 79, 0.9), rgba(10, 31, 58, 0.95))",
//         }}
//       />

//       {/* 3D Geometric floating elements */}
//       <div className="absolute inset-0 pointer-events-none z-20">
//         {/* Curved tube shapes */}
//         <div
//           className="absolute top-25 left-130 w-32 h-8 rounded-full transform rotate-45 animate-float hidden md:block"
//           style={{
//             background:
//               "linear-gradient(to right, #CEA530, rgba(206, 165, 48, 0.3))",
//           }}
//         ></div>
//         <div
//           className="absolute top-32 right-32 w-24 h-6 rounded-full transform -rotate-12 animate-float-delayed hidden lg:block"
//           style={{
//             background:
//               "linear-gradient(to right, #CEA530, rgba(206, 165, 48, 0.2))",
//           }}
//         ></div>
//         <div
//           className="absolute bottom-40 left-16 w-40 h-10 rounded-full transform rotate-12 animate-float hidden md:block"
//           style={{
//             background:
//               "linear-gradient(to right, #CEA530, rgba(206, 165, 48, 0.15))",
//           }}
//         ></div>

//         {/* Ring shapes */}
//         <div
//           className="absolute top-1/4 left-[22%] w-20 h-20 border-4 rounded-full animate-float-delayed hidden lg:block"
//           style={{ borderColor: "rgba(206, 165, 48, 0.3)" }}
//         ></div>
//         <div
//           className="absolute bottom-1/3 right-1/4 w-16 h-16 border-3 rounded-full animate-float hidden md:block"
//           style={{ borderColor: "rgba(206, 165, 48, 0.4)" }}
//         ></div>

//         {/* Wave-like forms */}
//         <div
//           className="absolute top-1/2 right-20 w-28 h-12 rounded-full transform rotate-45 animate-float hidden lg:block"
//           style={{
//             background:
//               "linear-gradient(to right, rgba(206, 165, 48, 0.2), transparent)",
//           }}
//         ></div>
//         <div
//           className="absolute bottom-20 left-1/3 w-36 h-8 rounded-full transform -rotate-30 animate-float-delayed hidden md:block"
//           style={{
//             background:
//               "linear-gradient(to right, rgba(206, 165, 48, 0.25), transparent)",
//           }}
//         ></div>
//       </div>

//       <div className="flex min-h-screen items-center justify-center p-4 md:p-8 relative z-30">
//         <img
//           src="/Acleda-logo.png"
//           alt="Company Logo"
//           className="absolute top-4 left-4 ml-15 w-24 mt-4 md:top-8 md:left-8 md:w-32 lg:w-38 z-10"
//         />

//         <div className="w-full max-w-sm md:max-w-2xl lg:max-w-4xl">
//        <Card className="w-full max-w-sm md:max-w-2xl lg:max-w-4xl bg-primary/20 backdrop-blur-sm shadow-2xl border border-white/20 rounded-2xl"
//    style={{
//         boxShadow:
//           "rgba(255, 255, 255, 0.2) 0px 12px 28px 0px, rgba(0, 0, 0, 0.1) 0px 2px 4px 0px, rgba(255, 255, 255, 0.05) 0px 0px 0px 1px inset",
//         borderRadius: "16px",

//         padding: "24px",
//       }}
//           >
//             <div className="flex flex-col md:flex-row">
//               {/* Left side - Image inside the card */}
              
//               <div className="hidden md:flex flex-1 ml-6 items-center justify-end pr-4">

//                 <div className="relative max-w-full">

//                 {/*<Carousel className="w-full max-w-xs"> <CarouselContent> {Array.from({ length: 5 }).map((_, index) => ( <CarouselItem key={index}> <div className="p-1"> <Card> <CardContent className="flex aspect-square items-center justify-center p-6"> <span className="text-4xl font-semibold">{index + 1}</span> </CardContent> </Card> </div> </CarouselItem> ))} </CarouselContent> <CarouselPrevious /> <CarouselNext /> </Carousel>*/}

//                   <img
//                     src="/ACLEDA107.png"
//                     alt="Login Animation"
//                     className="w-full h-auto rounded-xl "
//                   />
//                 </div>
//               </div>

//               {/* Right side - Login Form */}
//               <div className="flex-1 px-6 md:pl-6  md:pr-6">
//               <CardHeader className="space-y-2 md:mt-6 pb-5 text-center">
//                   <div className="flex justify-center mr-6">
//                     <img
//                       src="/AC-LOGO101.png"
//                       alt="Company Logo"
//                       className="h-14 w-14 md:w-18 md:h-18"
//                     />
//                   </div>
                  
//                   <CardTitle className="text-xl justify-center mr-4 md:text-2xl font-bold text-white"
//                   style={{ fontFamily: '"Times New Roman", Times, serif' }}
//                   >
//                     ACLEDA MIS
//                   </CardTitle>
//                   <CardContent className="text-sm justify-center mr-4 md:text-sm text-white"
//                   style={{ fontFamily: '"Times New Roman", Times, serif' }}
//                   >
//                     Welcome Back login to your account!
//                   </CardContent>
//                 </CardHeader>
//                 <CardContent className="space-y-8 pr-0 md:pr-8">
//                   <div className="space-y-2">
//                     <Input
//                       id="username"
//                       type="username"
//                       placeholder="Username"
//                       className="h-10 bg-white border-0 text-gray-900 placeholder:text-gray-500 focus:ring-2"
//                       style={
//                         { "--tw-ring-color": "#CEA530" } as React.CSSProperties
//                       }
//                     />
//                   </div>

//                   <div className="space-y-2">
//                     <Input
//                       id="password"
//                       type="password"
//                       placeholder="Password"
//                       className="h-10 bg-white border-0 text-gray-900 placeholder:text-gray-500 focus:ring-2"
//                       style={
//                         { "--tw-ring-color": "#CEA530" } as React.CSSProperties
//                       }
//                     />
//                   </div>
//                   <div className="flex justify-center items-center">
//                   <Button
//                     onClick={handleLogin}
//                     className="w-40 h-10 md:h-10 text-white font-medium text-sm md:text-base rounded-lg transition-colors hover:text-white"
//                     style={
//                       {
//                         backgroundColor: "#CEA530",
//                         "--hover-bg": "#876c1f",
//                       } as React.CSSProperties
//                     }
//                     onMouseEnter={(e) =>
//                       (e.currentTarget.style.backgroundColor = "#876c1f")
//                     }
//                     onMouseLeave={(e) =>
//                       (e.currentTarget.style.backgroundColor = "#CEA530")
//                     }
//                   >
//                     Login
//                   </Button>
//                   </div>

                  

//                   {/* Centered quote at bottom of form */}
//                   <div className="flex justify-center mt-3">
//                     <span className="italic text-sm text-white/50 text-center "
//                     style={{ fontFamily: '"Times New Roman", Times, serif' }}
//                     >
//                       Management's job is to optimize the whole system. 
//                       <br/>
//                       A good system shortens the road to the goal.
//                     </span>
//                   </div>
//                 </CardContent>
              
                
//               </div>
//             </div>
//           </Card>

//           {/* Version and Copyright Information - Outside the card */}
//           <div className="mt-6 text-center space-y-2">
//             <div className="text-white/70 text-sm">
//               <span className="font-semibold text-white/80">Version 1.0.0</span>
//               <span><br/>Released: January 01, 2025</span>
//             </div>
//             <p className="text-white/60 text-xs">
//               © Copyright 2025 by ACLEDA Bank Plc. All Rights Reserved.
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }
