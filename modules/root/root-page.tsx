"use client";

import React from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Hero } from "./components/hero";
import { Services } from "./components/services";
import { Plans } from "./components/plans";
import { Progress } from "./components/progress";
import { Cases } from "./components/cases";
import { Faq } from "./components/faq";
import { Contact } from "./components/contact";

export const HomePage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAVBAR */}
      <Header />

      {/* HERO */}
      <Hero />

      {/* SERVIÇOS */}
      <Services />

      {/* PLANOS / PACOTES */}
      <Plans />

      {/* PROCESSO */}
      <Progress />

      {/* CASES / PROVA SOCIAL */}
      <Cases />

      {/* FAQ */}
      <Faq />

      {/* CONTATO */}
      <Contact />

      {/* FOOTER */}
      <Footer />
    </div>
  );
}

