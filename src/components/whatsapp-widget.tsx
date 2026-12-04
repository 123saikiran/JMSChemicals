"use client";

import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { getWhatsAppLink, site } from "@/config/site";

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="whatsapp-widget">
      {open && (
        <div className="whatsapp-widget__panel">
          <div className="whatsapp-widget__heading">
            <div>
              <strong>Talk to our team</strong>
              <span>Choose a JMS contact to start a chat.</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp contact options"
            >
              <X size={18} />
            </button>
          </div>
          {site.contacts.map((contact) => (
            <a
              className="whatsapp-widget__contact"
              href={getWhatsAppLink(
                "Hello JMS, I would like to enquire about your B2B services.",
                contact,
              )}
              key={contact.whatsapp}
              target="_blank"
              rel="noreferrer"
            >
              <span>{contact.name}</span>
              <small>{contact.phone}</small>
            </a>
          ))}
        </div>
      )}
      <button
        className="whatsapp-widget__trigger"
        type="button"
        aria-label={open ? "Close WhatsApp options" : "Chat with JMS on WhatsApp"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={23} /> : <MessageCircle size={25} />}
        <span>{open ? "Close" : "WhatsApp"}</span>
      </button>
    </div>
  );
}
