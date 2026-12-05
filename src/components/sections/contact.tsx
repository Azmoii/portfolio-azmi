"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

/** Home-page call to action; full details + form live on /contact. */
const ContactSection = () => {
  return (
    <SectionWrapper id="contact" className="min-h-screen max-w-7xl mx-auto ">
      <SectionHeader id='contact' className="relative mb-14" title={
        <>
          LET&apos;S WORK <br />
          TOGETHER
        </>} />
      {/* keyboard sits on the right half here, so the card stays left */}
      <div className="grid grid-cols-1 md:grid-cols-2 z-[9999] mx-4">
        <Card className="pointer-events-auto bg-white/70 dark:bg-black/70 backdrop-blur-sm rounded-xl mt-10 md:mt-20">
          <CardHeader>
            <CardTitle className="text-4xl">Get in touch</CardTitle>
            <CardDescription className="text-base">
              Open to internships, junior roles and project collaborations.
              Find all my contact details and a message form on the contact page.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row gap-3">
            <Link href="/contact">
              <Button size="lg" className="gap-2 w-full">
                Contact me <ArrowRight className="size-4" />
              </Button>
            </Link>
            <a href={`mailto:${config.email}`}>
              <Button size="lg" variant="outline" className="gap-2 w-full">
                <Mail className="size-4" /> Email me
              </Button>
            </a>
          </CardContent>
        </Card>
      </div>
    </SectionWrapper>
  );
};
export default ContactSection;
