import { CalendarCheck2, Download, Mail } from "lucide-react";

const QuickActionsPanel = () => {
  return (
    <div className="glass-premium rounded-2xl p-3 md:p-4 mb-8">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <a
          href="/Latest_Resume.pdf"
          download
          className="rounded-xl px-4 py-3 bg-background/70 hover:bg-accent hover:text-white transition-colors inline-flex items-center justify-center gap-2 text-sm font-medium"
        >
          <Download className="w-4 h-4" />
          Download Resume
        </a>
        <a
          href="mailto:jyrrahcc@gmail.com?subject=Project%20Inquiry"
          className="rounded-xl px-4 py-3 bg-background/70 hover:bg-accent hover:text-white transition-colors inline-flex items-center justify-center gap-2 text-sm font-medium"
        >
          <Mail className="w-4 h-4" />
          Send Message
        </a>
        <a
          href="https://www.linkedin.com/in/john-yrrah-cabiles-b789312b0"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl px-4 py-3 bg-background/70 hover:bg-accent hover:text-white transition-colors inline-flex items-center justify-center gap-2 text-sm font-medium"
        >
          <CalendarCheck2 className="w-4 h-4" />
          Connect on LinkedIn
        </a>
      </div>
    </div>
  );
};

export default QuickActionsPanel;
