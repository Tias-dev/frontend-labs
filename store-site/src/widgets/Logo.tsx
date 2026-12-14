"use client";
import Image from "next/image";
import Link from "next/link";

const Logo = () => {
  return (
    <Link href="/">
      <Image width={381} height={162} src="/Logo.png" alt="Logo" />
    </Link>
  );
};

export default Logo;
