"use client";
import Image from "next/image";
import Link from "next/link";

const Logo = () => {
  return (
    <Link href="/">
      <Image src="/Logo.png" alt="Logo" />
    </Link>
  );
};

export default Logo;
