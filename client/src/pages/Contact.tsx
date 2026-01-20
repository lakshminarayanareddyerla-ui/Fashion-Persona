import { PageTransition } from "@/components/PageTransition";
import { SectionHeader } from "@/components/SectionHeader";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Instagram, Linkedin, Send, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useProfile } from "@/hooks/use-profile";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export default function Contact() {
  const { toast } = useToast();
  const { data: profile } = useProfile();
  const form = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  const sendMessage = useMutation({
    mutationFn: async (data: z.infer<typeof contactSchema>) => {
      return apiRequest("POST", "/api/messages", data);
    },
    onSuccess: () => {
      toast({
        title: "Message Sent",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      form.reset();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: z.infer<typeof contactSchema>) => {
    sendMessage.mutate(data);
  };

  return (
    <PageTransition>
      <div className="pt-32 pb-24 px-4 min-h-screen bg-black flex flex-col justify-center">
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Info Side */}
          <div>
            <SectionHeader 
              title="Get in Touch" 
              subtitle="Connect" 
              align="left"
            />
            
            <div className="space-y-8 mt-12">
              <div className="flex items-start gap-4" data-testid="contact-email">
                <div className="bg-zinc-900 p-3 rounded-none border border-white/10">
                  <Mail className="text-white" size={20} />
                </div>
                <div>
                  <h4 className="text-white font-display text-lg">Email</h4>
                  <a href={`mailto:${profile?.email || ''}`} className="text-gray-500 hover:text-white transition-colors">
                    {profile?.email || "Loading..."}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4" data-testid="contact-phone">
                <div className="bg-zinc-900 p-3 rounded-none border border-white/10">
                  <Phone className="text-white" size={20} />
                </div>
                <div>
                  <h4 className="text-white font-display text-lg">Phone</h4>
                  <p className="text-gray-500">{profile?.phone || "Not provided"}</p>
                </div>
              </div>

              <div className="flex items-start gap-4" data-testid="contact-location">
                <div className="bg-zinc-900 p-3 rounded-none border border-white/10">
                  <MapPin className="text-white" size={20} />
                </div>
                <div>
                  <h4 className="text-white font-display text-lg">Location</h4>
                  <p className="text-gray-500">{profile?.location || "Not provided"}</p>
                </div>
              </div>
            </div>

            <div className="mt-16">
              <h4 className="font-mono text-xs uppercase tracking-widest text-gray-500 mb-6">Social Profiles</h4>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 flex items-center justify-center border border-white/20 text-white hover:bg-white hover:text-black transition-all" data-testid="link-instagram">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-12 h-12 flex items-center justify-center border border-white/20 text-white hover:bg-white hover:text-black transition-all" data-testid="link-linkedin">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-zinc-900/20 border border-white/5 p-8 md:p-12"
          >
            <h3 className="font-display text-3xl text-white mb-8">Send a Message</h3>
            
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-widest text-gray-500">Name</label>
                <input 
                  {...form.register("name")}
                  className="w-full bg-black border border-white/10 p-4 text-white focus:outline-none focus:border-white/50 transition-colors"
                  placeholder="Your Name"
                  data-testid="input-contact-name"
                />
                {form.formState.errors.name && (
                  <span className="text-red-500 text-xs">{form.formState.errors.name.message}</span>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-widest text-gray-500">Email</label>
                <input 
                  {...form.register("email")}
                  className="w-full bg-black border border-white/10 p-4 text-white focus:outline-none focus:border-white/50 transition-colors"
                  placeholder="your@email.com"
                  data-testid="input-contact-email"
                />
                {form.formState.errors.email && (
                  <span className="text-red-500 text-xs">{form.formState.errors.email.message}</span>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-widest text-gray-500">Message</label>
                <textarea 
                  {...form.register("message")}
                  rows={4}
                  className="w-full bg-black border border-white/10 p-4 text-white focus:outline-none focus:border-white/50 transition-colors resize-none"
                  placeholder="Tell me about your proposal..."
                  data-testid="input-contact-message"
                />
                {form.formState.errors.message && (
                  <span className="text-red-500 text-xs">{form.formState.errors.message.message}</span>
                )}
              </div>

              <button 
                type="submit"
                disabled={sendMessage.isPending}
                className="w-full bg-white text-black font-mono uppercase tracking-widest text-sm py-4 hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                data-testid="button-send-message"
              >
                {sendMessage.isPending ? (
                  <>Sending... <Loader2 size={14} className="animate-spin" /></>
                ) : (
                  <>Send Message <Send size={14} /></>
                )}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </PageTransition>
  );
}
