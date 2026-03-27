"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";
import { Section } from "@/components/common/Section";
import { useEffect, useState } from "react";

export function Hero() {
    const fullName = "Bern Justin";
    const [displayed, setDisplayed] = useState("");
    const [charIndex, setCharIndex] = useState(0);

    useEffect(() => {
        if (charIndex < fullName.length) {
            const timeout = setTimeout(() => {
                setDisplayed((prev) => prev + fullName[charIndex]);
                setCharIndex((prev) => prev + 1);
            }, 80);
            return () => clearTimeout(timeout);
        }
    }, [charIndex]);

    return (
        <Section>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

                {/* LEFT TEXT (like sketch) */}
                <div className="space-y-5 text-center md:text-left">
                    <h1 className="text-4xl md:text-5xl font-semibold">
                        Hello, I’m{" "}
                        <span className="font-bold">
                            {displayed}
                        </span>
                    </h1>

                    <p className="text-lg text-muted-foreground">
                        IT Student
                    </p>

                    <div className="flex gap-4 justify-center md:justify-start">
                        <Link href="#projects">
                            <Button size="lg">
                                View Projects
                            </Button>
                        </Link>

                        <Link href="mailto:hello@example.com">
                            <Button variant="outline" size="lg">
                                <Mail className="mr-2 h-4 w-4" />
                                Email
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* RIGHT IMAGE */}
                <div className="flex justify-center">
                    <div className="w-[250px] h-[250px] border rounded-md flex items-center justify-center">
                        <Image
                            src="/bj.jpg"
                            alt="Profile"
                            width={250}
                            height={250}
                            className="object-cover w-full h-full rounded-md"
                        />
                    </div>
                </div>

            </div>
        </Section>
    );
}