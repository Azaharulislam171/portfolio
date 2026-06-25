"use client";

import Image from "next/image";
import Link from "next/link";

// Live AI Grocery app — store / customer / legal links point here.
const STORE_URL = "https://ai-grocery.vercel.app";

// Store contact details — edit these in one place.
const CONTACT = {
  email: "aigrocerybd@gmail.com",
};

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">{title}</h3>
      <ul className="mt-4 space-y-2.5 text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const cls = "text-slate-600 transition hover:text-emerald-700 dark:text-slate-400 dark:hover:text-white";
  const external = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
  return (
    <li>
      {external ? (
        <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
          {children}
        </a>
      ) : (
        <Link href={href} className={cls}>
          {children}
        </Link>
      )}
    </li>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50 text-slate-600 dark:border-white/10 dark:bg-[#070712] dark:text-slate-400">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-6">
          {/* Brand + socials */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <Image src="/logo_ai.png" alt="AI Grocery" width={36} height={36} className="rounded-lg object-contain" />
              <span className="text-lg font-extrabold tracking-tight text-emerald-600 dark:text-emerald-400">AI GROCERY</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed">
              Your neighborhood grocery in Dhaka — fresh stock, fair prices, delivered fast.
            </p>
            <p className="mt-4 flex items-start gap-2 text-sm">
              <svg className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
              Dhaka, Bangladesh
            </p>
          </div>

          {/* Shop */}
          <FooterCol title="Shop">
            <FooterLink href="/">Home</FooterLink>
            <FooterLink href={STORE_URL}>Browse store</FooterLink>
            <FooterLink href="/projects/Ai_grocery">Our story</FooterLink>
            <FooterLink href={`${STORE_URL}/customer/dashboard`}>My orders</FooterLink>
            <FooterLink href={`${STORE_URL}/customer/login`}>Sign in</FooterLink>
            <FooterLink href={`${STORE_URL}/customer/register`}>Register</FooterLink>
          </FooterCol>

          {/* Customer service */}
          <FooterCol title="Customer service">
            <FooterLink href={`mailto:${CONTACT.email}`}>Contact us</FooterLink>
            <FooterLink href={`${STORE_URL}/customer/dashboard`}>Track order</FooterLink>
            <FooterLink href={`${STORE_URL}/terms#delivery`}>Delivery info</FooterLink>
            <FooterLink href={`${STORE_URL}/terms#faq`}>FAQ</FooterLink>
          </FooterCol>

          {/* Legal */}
          <FooterCol title="Legal">
            <FooterLink href={`${STORE_URL}/privacy`}>Privacy policy</FooterLink>
            <FooterLink href={`${STORE_URL}/terms`}>Terms of service</FooterLink>
            <FooterLink href={`${STORE_URL}/privacy#cookies`}>Cookie policy</FooterLink>
            <FooterLink href={`${STORE_URL}/terms#refunds`}>Refund policy</FooterLink>
          </FooterCol>

          {/* Contact */}
          <FooterCol title="Visit us">
            <li className="flex items-center gap-2">
              <span aria-hidden="true">✉️</span>
              <a href={`mailto:${CONTACT.email}`} className="break-all transition hover:text-emerald-700 dark:hover:text-white">{CONTACT.email}</a>
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden="true">🕐</span>
              Open daily, 9am – 10pm
            </li>
          </FooterCol>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row dark:border-white/10">
          <p>© {year} AI Grocery. All rights reserved.</p>
          <p>We accept bKash, Nagad &amp; cash on delivery</p>
          <p className="flex items-center gap-1">
            Made in Bangladesh <span aria-hidden="true">🇧🇩</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
