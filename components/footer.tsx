import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import Image from "next/image";
import Social from "./social";
import { brand } from "@/lib/brand";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-[#002779] via-[#0042AE] to-[#006BEC] text-white px-4 md:px-10">
      {/* Main Footer */}
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 w-fit">
              <Link href="/" className="flex items-center gap-2 flex-shrink-0 ">
                <Image
                  width={100}
                  height={100}
                  src={brand.assets.logoWhite}
                  alt={`${brand.brand} – ${brand.name}`}
                  className="w-24 md:w-40 h-auto object-contain"
                />
              </Link>
            </div>
            <p className="text-white text-sm">
              Personal mortgage guidance from {brand.name}, {brand.title} at{" "}
              {brand.companyShort}. NMLS ID# {brand.nmls}.
            </p>
            <div className="flex gap-4">
              <Social />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-white mb-4">Products</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/learning-center/loan-programs"
                  className="text-white hover:text-blue-200 transition-colors text-sm"
                >
                  Loan Programs
                </Link>
              </li>
              <li>
                <Link
                  href="/learning-center/loan-process"
                  className="text-white  hover:text-blue-200 transition-colors text-sm"
                >
                  Loan Process
                </Link>
              </li>
              <li>
                <Link
                  href="/mortgage-Calculators"
                  className="text-white hover:text-blue-200 transition-colors text-sm"
                >
                  Mortgage Calculators
                </Link>
              </li>
              <li>
                <Link
                  href="/about/contact"
                  className="text-white hover:text-blue-200 transition-colors text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-bold text-white mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/learning-center/mortgage-basics"
                  className="text-white hover:text-blue-200 transition-colors text-sm"
                >
                  Mortgage Basics
                </Link>
              </li>
              <li>
                <Link
                  href="/learning-center/mortgage-basics"
                  className="text-white hover:text-blue-200 transition-colors text-sm"
                >
                  Learning Center
                </Link>
              </li>
              <li>
                <Link
                  href="/learning-center/faq"
                  className="text-white hover:text-blue-200 transition-colors text-sm"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/learning-center/blog"
                  className="text-white hover:text-blue-200 transition-colors text-sm"
                >
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-white mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-white flex-shrink-0 mt-1" />
                <a
                  href={brand.phoneHref}
                  className="text-white hover:text-blue-200 transition-colors text-sm"
                >
                  {brand.phoneDisplay}
                </a>
                <a
                  href={brand.phoneHref}
                  className="text-sm text-white/90 hover:text-white transition-colors"
                >
                  {brand.phoneDisplay2}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-white flex-shrink-0 mt-1" />
                <a
                  href={`mailto:${brand.email}`}
                  className="break-all text-white hover:text-blue-200 transition-colors text-sm"
                >
                  {brand.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-white flex-shrink-0 mt-1" />
                <span className="text-white text-sm">{brand.address.full}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-white">
            <p>
              &copy; {currentYear} {brand.name} | {brand.brand} |{" "}
              {brand.companyShort}. NMLS ID# {brand.nmls}. All rights reserved.
            </p>
            <div className="flex gap-6 md:justify-end">
              <Link
                href="/about/contact"
                className="hover:text-blue-200 transition-colors"
              >
                Contact
              </Link>
              {/* <Link
                href="/about/contact"
                className="hover:text-blue-200 transition-colors"
              >
                Testimonials
              </Link>
              <Link
                href="/about/contact"
                className="hover:text-blue-200 transition-colors"
              >
                Review Us
              </Link> */}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
