import {
  Search,
  BookOpen,
  MessageCircle,
  ShieldCheck,
  Upload,
  Download,
  ChevronRight,
} from "lucide-react";

function Help() {
  return (
    <div className="page-content">
      <div className="help-hero">
        <p className="eyebrow">SUPPORT CENTER</p>
        <h1>How can we help?</h1>
        <p>Find answers, guides and useful information about CloudVault.</p>

        <div className="help-search">
          <Search size={19} />
          <input placeholder="Search for help..." />
        </div>
      </div>

      <div className="help-grid">
        <div className="help-card">
          <BookOpen size={25} />
          <h3>Getting Started</h3>
          <p>Learn how to upload, organize and manage your files.</p>
          <button className="text-button">
            View guide <ChevronRight size={15} />
          </button>
        </div>

        <div className="help-card">
          <Upload size={25} />
          <h3>Uploading Files</h3>
          <p>Learn about uploads, folders and drag-and-drop.</p>
          <button className="text-button">
            Learn more <ChevronRight size={15} />
          </button>
        </div>

        <div className="help-card">
          <ShieldCheck size={25} />
          <h3>Security & Privacy</h3>
          <p>Understand how your files and account are protected.</p>
          <button className="text-button">
            Learn more <ChevronRight size={15} />
          </button>
        </div>
      </div>

      <div className="recent-files-card faq-card">
        <div className="card-header">
          <div>
            <h3>Frequently Asked Questions</h3>
            <p>Common questions about CloudVault.</p>
          </div>
        </div>

        <div className="faq-item">
          <div>
            <strong>How do I upload a file?</strong>
            <span>Use the Upload Files button from the dashboard.</span>
          </div>
          <ChevronRight size={18} />
        </div>

        <div className="faq-item">
          <div>
            <strong>Can I restore deleted files?</strong>
            <span>
              Yes. Files moved to Trash can be restored before permanent
              deletion.
            </span>
          </div>
          <ChevronRight size={18} />
        </div>

        <div className="faq-item">
          <div>
            <strong>How can I share a file?</strong>
            <span>
              Open the file actions menu and choose the sharing option.
            </span>
          </div>
          <ChevronRight size={18} />
        </div>
      </div>

      <div className="support-banner">
        <div>
          <MessageCircle size={24} />
          <div>
            <h3>Still need help?</h3>
            <p>Contact our support team for assistance.</p>
          </div>
        </div>

        <button className="primary-button">Contact Support</button>
      </div>
    </div>
  );
}

export default Help;
