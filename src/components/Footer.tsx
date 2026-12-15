"use client";
import { me } from "@/data";
import { MeInfo } from "@/types";

interface FooterProps {
  data?: MeInfo;
}

export function Footer({ data = me }: FooterProps) {
  return (
    <footer className="wrap foot">
      {data.name}
    </footer>
  );
}

export default Footer;
