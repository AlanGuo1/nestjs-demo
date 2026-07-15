import Image from "next/image";
import image1 from "@/public/Snipaste_2026-07-14_23-34-32.png"
export default async function You() {

    const image2 = await import("@/public/Snipaste_2026-07-14_23-34-32.png")
    console.log(image2)
    return (
        <div>
            <h2>Image</h2>
            {/* <Image quality={100} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" src={image2.default} loading="eager" alt="logo"
            // style={{ width: "auto", height: "auto" }} height={1000} width={1000}
            /> */}
            <Image quality={100} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                src="/BQACAgUAAyEGAASHRsPbAAEXRChqV511sT3wtbhvTNM6bdNTFoV0zwACCSAAAm1OuFbLnp9KUNE5Pz0E.png"
                loading="eager" alt="logo"
                width={1000} height={1000}
            />
        </div>
    );
}



// import Image from "next/image"

// export default async function Home() {
//     const len = 20;
//     return (
//         <div>
//             <h1>Home</h1>
//             {Array.from({ length: len }).map((_, index) => (
//                 <Image
//                     key={index}
//                     src={`https://eo-img.521799.xyz/i/pc/img${index + 1}.webp`}
//                     alt="1"
//                     width={1920}
//                     height={1080}
//                 />
//             ))}
//         </div>
//     )
// }