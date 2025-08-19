import Image from "next/image";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <h1 className="text-3xl font-bold text-center">Robotics Club</h1>
      <Image
        src="/next.svg"
        alt="Next.js logo"
        className="w-100 h-100"
        width={100}
        height={100}
      />
      <p className="text-center text-gray-600">
        Visit our website to learn more about our club and events.
      </p>
    </div>
  );
}
