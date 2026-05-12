import { Mail, Github, Linkedin, MapPin } from "lucide-react";
import Footer from "../components/Footer";

export default function Contact() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen pt-24 flex flex-col">
      <section className="flex-grow px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="heading-font text-[#f5f5f5] text-5xl md:text-8xl mb-12">
            GET_IN_<span className="text-[#d9ff3d]">TOUCH</span>
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Contact Info */}
            <div className="space-y-12">
              <p className="text-[#737373] text-lg leading-relaxed uppercase tracking-tighter">
                Available for cybersecurity consulting, network auditing, or
                professional collaboration.
              </p>

              <div className="space-y-6">
                <ContactLink
                  icon={<Mail />}
                  label="Email"
                  value="cosmas@student.kmu.ac.zm"
                />
                <ContactLink
                  icon={<MapPin />}
                  label="Location"
                  value="Kapasa Makasa University, Chinsali"
                />
                <ContactLink
                  icon={<Github />}
                  label="GitHub"
                  value="DARKSTART[H-365]"
                />
              </div>
            </div>

            {/* Simple Form UI (Non-functional) */}
            <div className="bg-[#111] border border-[#222] p-8">
              <h3 className="text-white font-bold mb-6 font-mono tracking-widest">
                SEND_MESSAGE
              </h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="text"
                  placeholder="NAME"
                  className="w-full bg-black border border-[#222] p-3 text-white text-sm focus:border-[#d9ff3d] outline-none"
                />
                <input
                  type="email"
                  placeholder="EMAIL"
                  className="w-full bg-black border border-[#222] p-3 text-white text-sm focus:border-[#d9ff3d] outline-none"
                />
                <textarea
                  placeholder="MESSAGE"
                  rows={4}
                  className="w-full bg-black border border-[#222] p-3 text-white text-sm focus:border-[#d9ff3d] outline-none"
                ></textarea>
                <button className="w-full bg-[#d9ff3d] text-black font-bold py-3 uppercase text-xs hover:bg-white transition-colors">
                  Initialize Transmission
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

function ContactLink({
  icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-6 group">
      <div className="text-[#444] group-hover:text-[#d9ff3d] transition-colors">
        {icon}
      </div>
      <div>
        <p className="text-[10px] text-[#444] uppercase font-bold">{label}</p>
        <p className="text-white font-mono">{value}</p>
      </div>
    </div>
  );
}
