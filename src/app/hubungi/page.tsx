import type { Metadata } from "next";
import { Mail, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Hubungi Kami",
};

const contacts = [
  {
    icon: Mail,
    title: "Email",
    desc: "redaksi@pramuka.net",
    sub: "Balasan dalam 1-2 hari kerja",
  },
  {
    icon: Users,
    title: "Komunitas Online",
    desc: "Pramuka.net adalah komunitas online",
    sub: "Kanal utama kami adalah email di atas",
  },
];

export default function HubungiPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="text-3xl font-bold">Hubungi Kami</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Ada pertanyaan atau masukan? Kami senang mendengar darimu
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        {/* Contact Info */}
        <div className="space-y-4 lg:col-span-2">
          {contacts.map((c) => (
            <Card key={c.title}>
              <CardContent className="flex items-start gap-4 p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <c.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">{c.title}</h3>
                  <p className="text-sm">{c.desc}</p>
                  <p className="text-xs text-muted-foreground">{c.sub}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Contact Form */}
        <Card className="lg:col-span-3">
          <CardContent className="p-6">
            <h2 className="mb-4 text-xl font-bold">Kirim Pesan</h2>
            <ContactForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
