// Written by sdks/generate.ts from the API’s own description. Do not edit.
export type Message = {
  id: string;
  channel: "email";
  from: string;
  subject: string;
  stream: "critical" | "transactional" | "bulk";
  tag: string | null;
  template: {
    id: string;
    version: number;
  } | null;
  account: string;
  test: boolean;
  created_at: string;
  send_at: string | null;
  recipients: Array<{
    address: string;
    status: "queued" | "delayed" | "sent" | "delivered" | "bounced" | "complained" | "rejected" | "failed" | "suppressed" | "cancelled";
  }>;
};
export type Event = {
  type: string;
  to: string;
  at: string;
  bounce_type?: "hard" | "soft";
  code?: string;
  message?: string;
};
export type Usage = {
  day: string;
  /** The sub-account. */
  account: string;
  channel: "email";
  requested: number;
  sent: number;
  delivered: number;
  bounced: number;
  complained: number;
  unsubscribed: number;
  rejected: number;
  failed: number;
  suppressed: number;
  expired: number;
  cancelled: number;
};
export type Suppression = {
  id: string;
  address: string;
  /** null: every mail */
  stream: "bulk" | null;
  /** null: the whole company */
  account: string | null;
  reason: "bounce" | "complaint" | "manual" | "relay" | "unsubscribe";
  removable: boolean;
  created_at: string;
};
export type Webhook = {
  id: string;
  url: string;
  events: Array<"email.accepted" | "email.sent" | "email.delivered" | "email.delayed" | "email.bounced" | "email.complained" | "email.rejected" | "email.failed" | "email.unsubscribed" | "email.resubscribed" | "email.suppressed" | "email.cancelled" | "whatsapp.message.queued" | "whatsapp.message.held" | "whatsapp.message.sent" | "whatsapp.message.delivered" | "whatsapp.message.read" | "whatsapp.message.failed" | "whatsapp.message.received" | "whatsapp.template.status_changed" | "whatsapp.template.category_changed" | "whatsapp.template.quality_changed" | "whatsapp.number.quality_changed" | "whatsapp.account.limit_changed" | "whatsapp.account.restricted" | "whatsapp.account.problem" | "whatsapp.account.recovered" | "whatsapp.contact.opted_out" | "whatsapp.contact.opted_in" | "whatsapp.flow.status_changed" | "whatsapp.flow.alert" | "whatsapp.flow.completed" | "whatsapp.call.permission_updated" | "whatsapp.order.updated" | "whatsapp.payment.updated" | "whatsapp.payment_configuration.updated" | "whatsapp.cart.received" | "verify.approved" | "domain.verified" | "domain.failed" | "credit.low" | "plan.used" | "account.live" | "account.warning" | "account.paused" | "account.resumed">;
  active: boolean;
  disabled_reason: string | null;
  old_secret_until: string | null;
  account: string | null;
  test: boolean;
  created_at: string;
};
export type Delivery = {
  id: string;
  type: string;
  status: "pending" | "delivered" | "failed";
  attempts: number;
  response_code: number | null;
  error: string | null;
  created_at: string;
  next_try_at: string | null;
  delivered_at: string | null;
};
export type Subaccount = {
  id: string;
  name: string;
  /** stopped: by you. paused: by Zivyaa, or because too much of its mail bounced or was reported; `paused_reason` says why. */
  status: "active" | "stopped" | "paused";
  paused_reason: string | null;
  created_at: string;
};
export type SubaccountHealth = {
  id: string;
  name: string;
  /** stopped: by you. paused: by Zivyaa, or because too much of its mail bounced or was reported; `paused_reason` says why. */
  status: "active" | "stopped" | "paused";
  paused_reason: string | null;
  created_at: string;
  health: {
    days: number;
    sent: number;
    bounced: number;
    complained: number;
    /** Per cent. */
    bounce_rate: number;
    /** Per cent. */
    complaint_rate: number;
    bounce: "good" | "watch" | "high" | "stop";
    complaint: "good" | "watch" | "high" | "stop";
  };
};
export type Key = {
  id: string;
  name: string;
  scopes: string[];
  test: boolean;
  ips: string[];
  last4: string | null;
  created_at: string;
  last_used_at: string | null;
  expires_at: string | null;
  revoked_at: string | null;
};
export type DnsRecord = {
  purpose: string;
  /** TXT, CNAME, MX … */
  type: string;
  /** The host to add it at. */
  name: string;
  value: string;
  /** It is in DNS as it should be. */
  ok: boolean;
  optional: boolean;
  /** What is there now. */
  found: string[];
  /** What it is for, or what is wrong. */
  about: string;
};
export type Domain = {
  domain: string;
  /** It is yours, so mail can go from it. */
  proven: boolean;
  /** Every record is in place. */
  ready: boolean;
  /** The parent domain it is proven through. */
  proven_by: string | null;
  /** true: its signature records are not named yet; they appear here when they are. */
  waiting_for_service: boolean;
  checked_at: string | null;
  /** Where its DNS seems to be kept. */
  dns_provider: string | null;
  records: DnsRecord[];
};
export type Contact = {
  id: string;
  email: string | null;
  /** Their WhatsApp number, with its country code (+919811111111). */
  phone: string | null;
  /** Meta’s id for a WhatsApp user whose number Meta does not give (they use a username). */
  whatsapp_user_id: string | null;
  first_name: string;
  last_name: string;
  properties: Record<string, string | number>;
  /** For each channel apart: a yes to offers by mail is not a yes on WhatsApp. null: they have not said. */
  consent: {
    email: {
      marketing: boolean | null;
      service: boolean | null;
    };
    whatsapp: {
      marketing: boolean | null;
      service: boolean | null;
    };
  };
  created_at: string;
};
export type ContactFull = {
  id: string;
  email: string | null;
  /** Their WhatsApp number, with its country code (+919811111111). */
  phone: string | null;
  /** Meta’s id for a WhatsApp user whose number Meta does not give (they use a username). */
  whatsapp_user_id: string | null;
  first_name: string;
  last_name: string;
  properties: Record<string, string | number>;
  /** For each channel apart: a yes to offers by mail is not a yes on WhatsApp. null: they have not said. */
  consent: {
    email: {
      marketing: boolean | null;
      service: boolean | null;
    };
    whatsapp: {
      marketing: boolean | null;
      service: boolean | null;
    };
  };
  created_at: string;
  segments: {
    id: string;
    name: string;
  }[];
  /** Every change, newest first. */
  consent_log: Array<{
    channel: "email" | "whatsapp";
    purpose: "marketing" | "service";
    given: boolean;
    source: string;
    /** Who wrote it down. */
    by: string;
    at: string;
  }>;
};
export type ContactField = {
  key: string;
  kind: "text" | "number";
};
export type Segment = {
  id: string;
  name: string;
  /** How many are in it. */
  contacts: number;
  created_at: string;
};
export type BroadcastField = {
  /** first_name, last_name, email, or the key of a field of yours. Empty: the same value for everyone. */
  field?: string;
  /** What stands there when the contact’s own is empty. */
  value?: string;
};
export type Broadcast = {
  id: string;
  name: string;
  channel: "email" | "whatsapp";
  /** null for mail. */
  whatsapp: BroadcastWhatsapp | null;
  account: string;
  purpose: "marketing" | "service";
  from: string;
  reply_to: string | null;
  template: string | null;
  /** The words it goes with, from when it is sent or scheduled. */
  template_version: number | null;
  segment: string | null;
  fields: Record<string, unknown>;
  status: "draft" | "scheduled" | "sending" | "sent" | "cancelled";
  send_at: string | null;
  started_at: string | null;
  ended_at: string | null;
  waiting_reason: string | null;
  created_at: string;
};
export type BroadcastWhatsapp = {
  /** The `id` of one of the sub-account’s numbers (GET /v1/whatsapp/numbers). */
  number: string | null;
  /** The template exactly as POST /v1/whatsapp/messages takes it (`name`, `language`, `header`, `body`, `buttons`, `coupon_code`, `offer_expires_at`, `cards`). Any of its words may be a field of the person instead: { "field": "first_name", "value": "there" } — first_name, last_name, phone, email or a field of yours, and what stands there when theirs is empty. */
  template: Record<string, unknown> | null;
};
export type BroadcastFull = {
  id: string;
  name: string;
  channel: "email" | "whatsapp";
  /** null for mail. */
  whatsapp: BroadcastWhatsapp | null;
  account: string;
  purpose: "marketing" | "service";
  from: string;
  reply_to: string | null;
  template: string | null;
  /** The words it goes with, from when it is sent or scheduled. */
  template_version: number | null;
  segment: string | null;
  fields: Record<string, unknown>;
  status: "draft" | "scheduled" | "sending" | "sent" | "cancelled";
  send_at: string | null;
  started_at: string | null;
  ended_at: string | null;
  waiting_reason: string | null;
  created_at: string;
  /** A WhatsApp broadcast’s message as the first person it goes to reads it. */
  preview_text: string | null;
  /** Nothing stops it. */
  ready: boolean;
  /** Of a draft or a scheduled one. */
  checks: Array<{
    code: string;
    /** stop: it cannot go. note: it goes, and this is worth knowing. */
    level: "stop" | "note";
    detail: string;
  }>;
  /** Whom it would go to now. */
  audience: {
    contacts: number;
    /** Left out: they have not agreed. */
    no_consent: number;
    /** Left out: on the do-not-mail list. */
    do_not_mail: number;
    will_be_sent: number;
  } | null;
  /** When it has begun. Each person is counted under one outcome; `unsubscribed` is counted apart. */
  report: {
    people: number;
    waiting: number;
    sent: number;
    delivered: number;
    read: number;
    bounced: number;
    complained: number;
    failed: number;
    skipped: number;
    unsubscribed: number;
    no_consent: number;
    /** WhatsApp: its messages as Meta priced each one (category and type; `regular` is charged). The money is Meta’s, by day: GET /v1/whatsapp/costs. */
    meta_pricing: {
      category: string;
      type: string;
      count: number;
    }[];
    /** WhatsApp: the website-button clicks Meta counted for the template on the broadcast’s days, by button. Meta counts a template by the day, not by the broadcast, so other sends of it those days are in it too. null: template analytics is not on for the account yet. */
    website_clicks: {
      button: string;
      count: number;
    }[] | null;
  } | null;
};
export type BroadcastRecipient = {
  id: string;
  /** Of a mail broadcast. */
  email: string | null;
  /** Of a WhatsApp broadcast. */
  phone: string | null;
  outcome: "waiting" | "sent" | "delivered" | "read" | "bounced" | "complained" | "failed" | "skipped";
  /** Why they were passed over: no_consent, stopped (the do-not-mail list), removed, cancelled, or the refusal. */
  reason: string | null;
  unsubscribed: boolean;
  message_id: string | null;
};
export type VerifyWhatsapp = {
  /** The `id` of one of your numbers (GET /v1/whatsapp/numbers). */
  number: string;
  /** The name of an approved Authentication template of its WhatsApp account. */
  template: string;
  /** Its language, such as en. */
  language: string;
};
export type VerifyService = {
  id: string;
  name: string;
  from: string | null;
  code_length: number;
  minutes: number;
  tries: number;
  language: "en" | "hi";
  template: string | null;
  per_visitor: number | null;
  whatsapp: VerifyWhatsapp | null;
  email_fallback: boolean;
  created_at: string;
};
export type Verification = {
  id: string;
  service: string;
  channel: "email" | "whatsapp";
  /** On WhatsApp: where it goes again by mail if WhatsApp cannot deliver it. */
  fallback_email: string | null;
  to: string;
  status: "pending";
  /** How many times this code was sent. */
  sends: number;
  /** It can be used until then. */
  expires_at: string;
  test: boolean;
};
export type Check = {
  id: string;
  service: string;
  channel: "email" | "whatsapp";
  to: string;
  /** pending: wrong, and they can try again. */
  status: "approved" | "pending" | "denied";
  /** It is the right code. */
  valid: boolean;
  tries_left: number;
  test: boolean;
};
export type TemplateLine = {
  id: string;
  alias: string;
  name: string;
  live_version: number | null;
  /** There are words not yet published. */
  draft: boolean;
  saved_at: string;
};
export type Template = {
  id: string;
  alias: string;
  name: string;
  live_version: number | null;
  /** The version these words are. */
  version: number;
  subject: string;
  html: string;
  text: string;
  samples: Record<string, unknown>;
  /** The values it asks for. */
  variables: Array<{
    name: string;
    kind: "text" | "list" | "choice";
  }>;
  saved_at: string;
  versions: Array<{
    version: number;
    live: boolean;
    saved_at: string;
    published_at: string | null;
  }>;
};
/** Give the part the `type` names, and no other. */
export type WhatsappSend = {
  /** One of this sub-account’s connected numbers, as +<country><number>. */
  from: string;
  /** The person: their number as +<country><number>, or their WhatsApp user id. */
  to: string;
  /** What it is; the part of the same name carries it. */
  type: "text" | "template" | "image" | "video" | "document" | "audio" | "flow" | "call_permission" | "order" | "product" | "product_list" | "catalog" | "location" | "contacts" | "reaction" | "sticker" | "cta_url" | "location_request" | "address";
  /** Words you write freely. */
  text?: {
    /** The words. */
    body: string;
    /** true: a link in the words shows its picture. */
    preview_url?: boolean;
  };
  /** The image, when that is its type. */
  image?: {
    /** An https link Meta can fetch the file from. */
    link: string;
    /** The words under it. */
    caption?: string;
  };
  /** The video, when that is its type. */
  video?: {
    /** An https link Meta can fetch the file from. */
    link: string;
    /** The words under it. */
    caption?: string;
  };
  /** The document, when that is its type. */
  document?: {
    /** An https link Meta can fetch the file from. */
    link: string;
    /** The words under it. */
    caption?: string;
    /** The name the person sees. */
    filename?: string;
  };
  /** The audio, when that is its type. */
  audio?: {
    /** An https link Meta can fetch the file from. */
    link: string;
  };
  /** A template Meta has approved. */
  template?: {
    /** As it was approved. */
    name: string;
    /** en, hi, en_US … */
    language: string;
    /** What fills its header, when that has a blank or a file. */
    header?: string | Record<string, unknown>;
    /** What fills the body’s blanks. */
    body?: string[] | Record<string, string>;
    /** An authentication (one-time code) template’s code. Zivyaa puts it where Meta needs it — the message and its button — and keeps it nowhere: the message as stored and shown reads ••••••. Sent to a phone number only. */
    code?: string;
    /** A marketing template’s copy-code button: this person’s coupon or offer code (15 in a limited-time offer), no spaces. */
    coupon_code?: string;
    /** A limited-time offer that shows when it ends: the end, still to come, with its zone (2027-01-05T18:30:00+05:30). */
    offer_expires_at?: string;
    /** The ending of each link button with a blank, in order. */
    buttons?: string[];
    /** A carousel: every card, in order. */
    cards?: Array<{
      /** { "image" | "video": { "link": "https://…" } } — the card’s photo (JPG or PNG, up to 5 MB) or video (MP4, up to 16 MB), of the kind the template’s cards have. We fetch it from the link and put it at Meta just before the message goes; the link must be a public https address that gives the file itself (no redirect). A file that cannot be fetched or is not what it says fails the message with `media_unusable`. */
      header: Record<string, unknown>;
      /** A value for each blank of the card’s words, in order. */
      body?: string[];
      /** The ending of each of the card’s link buttons with a blank, in order. */
      buttons?: string[];
    }>;
    /** A template with a Flow button: how this person’s Flow starts. */
    flow?: {
      /** Your own mark for this Flow, given back in `whatsapp.flow.completed` (Meta’s default: "unused"). */
      token?: string;
      /** The first screen’s data. */
      data?: Record<string, unknown>;
    };
    /** A template with a Review and Pay button: the order (no `body`, `header` or `footer` — the template’s words are its own). */
    order?: WhatsappOrderInput;
    /** A template with a View catalog button: the product whose photo shows (else Meta shows the first one’s). */
    catalog?: {
      /** The retailer id (SKU) of the product whose photo shows on the message. */
      thumbnail?: string;
    };
    /** A template with a View items button: the products it shows. */
    products?: {
      /** The retailer id (SKU) of the product whose photo shows on the message. */
      thumbnail: string;
      /** Up to 10 sections and 30 products in all (Meta), each product once. */
      sections: {
        /** The section’s heading, no formatting (Meta: 24). */
        title: string;
        /** Its products, by retailer id. */
        items: string[];
      }[];
    };
  };
  /** A Flow: a form, a booking, a sign-up inside WhatsApp. Only within 24 hours of the person’s last message, like any message that is not a template; the person’s answers come by `whatsapp.flow.completed`. */
  flow?: {
    /** One of your Flows: its `id`, or Meta’s (`meta_id`). Published — or a draft with `draft: true`, to try it. */
    id: string;
    /** The words above the button. */
    body: string;
    /** The button that opens the Flow, no emoji (Meta). */
    cta: string;
    /** Words above the message. */
    header?: string;
    /** Small words under it. */
    footer?: string;
    /** Your own mark for this Flow, given back in `whatsapp.flow.completed` (Meta’s default: "unused"). */
    token?: string;
    /** `navigate`: it opens on a screen; `data_exchange`: Meta asks your own endpoint first (the Flow’s endpoint). */
    action?: "navigate" | "data_exchange";
    /** With `navigate`: the screen it opens on (default: the Flow’s first). */
    screen?: string;
    /** With `navigate`: that screen’s data. */
    data?: Record<string, unknown>;
    /** true: send the draft, to try it before it is published. */
    draft?: boolean;
  };
  /** Asks the person to let you call them on WhatsApp (Meta: 1 request a day and 2 in 7 days to one person; no header or footer). Their answer comes by `whatsapp.call.permission_updated`. Only within 24 hours of their last message, and from a number with calling switched on. */
  call_permission?: {
    /** Why you want to call (Meta: give the context). */
    body?: string;
  };
  /** An order to pay for (Meta’s order details, "Review and Pay"), with `body` — the words above it — and an optional `header` and `footer`. Only within 24 hours of the person’s last message; at any time, an approved template with a Review and Pay button (`template.order`). */
  order?: WhatsappOrderInput;
  /** One product of your catalogue (Meta’s single-product message). Only within 24 hours of the person’s last message. */
  product?: {
    /** Which of the account’s catalogues (GET /v1/whatsapp/catalogs); needed only when the account has more than one. */
    catalog_id?: string;
    /** The product’s retailer id (SKU) in your catalogue. */
    retailer_id: string;
    /** Words with it. */
    body?: string;
    /** Small words under it. */
    footer?: string;
  };
  /** Up to 30 products of your catalogue in up to 10 sections (Meta’s multi-product message; one not in the catalogue is left out). Only within 24 hours of the person’s last message; at any time, a template with a View items button (`template.products`). */
  product_list?: {
    /** Which of the account’s catalogues (GET /v1/whatsapp/catalogs); needed only when the account has more than one. */
    catalog_id?: string;
    /** The heading above the products (Meta asks for it). */
    header: string;
    /** The words above them (Meta asks for them). */
    body: string;
    /** Small words under them. */
    footer?: string;
    /** Up to 10 sections and 30 products in all (Meta), each product once. */
    sections: {
      /** The section’s heading, no formatting (Meta: 24). */
      title: string;
      /** Its products, by retailer id. */
      items: string[];
    }[];
  };
  /** A place on the map. Only within 24 hours of the person’s last message. */
  location?: {
    /** North of the equator is positive (Lucknow: 26.8467). */
    latitude: number;
    /** East of Greenwich is positive (Lucknow: 80.9462). */
    longitude: number;
    /** The place’s name. */
    name?: string;
    /** Its address. */
    address?: string;
  };
  /** Contact cards the person can save. Only within 24 hours of the person’s last message. */
  contacts?: {
    /** 1 to 10 cards. */
    cards: Array<{
      /** The name as the person should see it. */
      name: string;
      /** First name. */
      first_name?: string;
      /** Last name. */
      last_name?: string;
      /** Their phone numbers. */
      phones?: Array<{
        /** Best as +<country><number>. */
        phone: string;
        /** What kind it is (Meta’s words). */
        type?: "CELL" | "MAIN" | "IPHONE" | "HOME" | "WORK";
      }>;
      /** Their email addresses. */
      emails?: Array<{
        /** An email address. */
        email: string;
        /** What kind it is (Meta’s words). */
        type?: "HOME" | "WORK";
      }>;
      /** Where they work. */
      company?: string;
      /** Their job. */
      title?: string;
      /** Their web addresses. */
      urls?: string[];
      /** Their birthday, YYYY-MM-DD. */
      birthday?: string;
    }>;
  };
  /** An emoji on a message, as people react in WhatsApp. Only within 24 hours of the person’s last message. */
  reaction?: {
    /** A message of this chat, yours or theirs: its `id`, or Meta’s wamid. At most 30 days old (Meta). */
    message_id: string;
    /** One emoji; "" takes your reaction away. */
    emoji: string;
  };
  /** A sticker. Only within 24 hours of the person’s last message. */
  sticker?: {
    /** An https link to a WebP sticker, 512 × 512: up to 100 KB, or 500 KB when it moves (Meta). */
    link: string;
  };
  /** A message with one button that opens a link — the long link stays hidden behind the button. Only within 24 hours of the person’s last message. */
  cta_url?: {
    /** The words above the button. */
    body: string;
    /** The button’s words (Meta: 20). */
    button: string;
    /** The https link the button opens. */
    url: string;
    /** Above the words: words, or a file by its link. */
    header?: string | Record<string, unknown>;
    /** Small words under it. */
    footer?: string;
  };
  /** Asks the person to send their location (a "Send location" button). It comes back as a message of type `location`. Only within 24 hours of the person’s last message. */
  location_request?: {
    /** Why you ask for it. */
    body: string;
  };
  /** Meta’s delivery address form, for people in India (+91): what they fill in comes back as the message’s `address`. Only within 24 hours of the person’s last message. */
  address?: {
    /** Why you ask for it. */
    body: string;
    /** India: the only country of Meta’s form here. */
    country?: "IN";
    /** What the form shows filled in already, when you know it. */
    values?: {
      /** Shown filled in. */
      name?: string;
      /** Shown filled in. */
      phone_number?: string;
      /** A 6-digit PIN code. */
      in_pin_code?: string;
      /** Shown filled in. */
      house_number?: string;
      /** Shown filled in. */
      floor_number?: string;
      /** Shown filled in. */
      tower_number?: string;
      /** Shown filled in. */
      building_name?: string;
      /** Shown filled in. */
      address?: string;
      /** Shown filled in. */
      landmark_area?: string;
      /** Shown filled in. */
      city?: string;
      /** Shown filled in. */
      state?: string;
    };
  };
  /** Your whole catalogue, the one connected to the number’s WhatsApp account (Meta’s catalog message; the number must show its catalogue). Only within 24 hours of the person’s last message; at any time, a template with a View catalog button. */
  catalog?: {
    /** The words above the catalogue. */
    body: string;
    /** Small words under it. */
    footer?: string;
    /** The retailer id (SKU) of the product whose photo shows on the message. */
    thumbnail?: string;
  };
};
export type WhatsappCart = {
  /** The cart’s id. */
  id: string;
  /** The catalogue it came from. */
  catalog_id?: string | null;
  /** As Meta gave them. */
  items: Array<{
    /** The product’s retailer id (SKU). */
    retailer_id: string;
    /** How many. */
    quantity: number;
    /** The price of one, as your catalogue has it. */
    item_price: number | null;
    /** Its currency, such as INR. */
    currency: string | null;
  }>;
  /** The cart’s currency, when all its items have one. */
  currency?: string | null;
  /** Price × quantity added up, when all are in one currency (not paise: as your catalogue writes prices). */
  total?: number | null;
  /** The message that brought it. */
  message_id: string;
  /** The order you sent for it, once you have. */
  order_id?: string | null;
  /** When the person sent it. */
  received_at: string;
};
/** Amounts are paise, as whole numbers (₹499 is 49900). Meta’s sums are checked: total = items + tax + shipping − discount. */
export type WhatsappOrderInput = {
  /** Your order’s id; new for each order from a number (Meta). */
  reference_id: string;
  /** `digital-goods` for a service or anything not shipped; `physical-goods` for goods that are shipped (then `ship_to` is needed). */
  type: "digital-goods" | "physical-goods";
  /** The catalogue the items are of — one connected to this number’s WhatsApp account (GET /v1/whatsapp/catalogs), as when answering a cart. Then each item gives its `retailer_id`, and `country_of_origin`, `importer_name` and `importer_address` may be left out (Meta). */
  catalog_id?: string;
  /** What is sold, at most 999 lines. Without `catalog_id`, each item gives `country_of_origin`, `importer_name` and `importer_address` (Meta). */
  items: {
    /** The item’s name, as the person sees it. */
    name: string;
    /** The price of one, in paise. */
    amount: number;
    /** The price of one after its discount, in paise. */
    sale_amount?: number;
    /** How many. */
    quantity: number;
    /** Your own id of the item — with `catalog_id`, its retailer id (SKU) in that catalogue, and needed. */
    retailer_id?: string;
    /** Where it is made (Meta asks for it without a catalogue). */
    country_of_origin?: string;
    /** Who imported it, or made it in India (Meta asks for it without a catalogue). */
    importer_name?: string;
    /** The importer’s or maker’s address. */
    importer_address?: {
      /** The first line, up to 100. */
      address_line1: string;
      /** The city. */
      city: string;
      /** The postal code. */
      postal_code: string;
      /** The country’s two-letter code, such as IN. */
      country_code: string;
      /** The second line, up to 100. */
      address_line2?: string;
      /** The state’s code, such as UP. */
      zone_code?: string;
    };
  }[];
  /** The tax on the order (Meta: required). */
  tax: {
    /** In paise; 0 when there is none. */
    amount: number;
    /** Its name, such as GST 18%. */
    description?: string;
  };
  /** What delivery costs. */
  shipping?: {
    /** In paise. */
    amount: number;
    /** What the person sees beside it. */
    description?: string;
  };
  /** A discount on the whole order. */
  discount?: {
    /** In paise, taken off the total. */
    amount: number;
    /** What the person sees beside it. */
    description?: string;
    /** The offer it comes from. */
    program_name?: string;
  };
  /** Physical goods: where they go, in India (Meta’s beneficiary — not shown to the person, kept for the law). */
  ship_to?: {
    /** Who receives it, up to 200. */
    name: string;
    /** The first line, up to 100. */
    address_line1: string;
    /** The city. */
    city: string;
    /** The state. */
    state: string;
    /** The 6-digit PIN code. */
    postal_code: string;
    /** The second line, up to 100. */
    address_line2?: string;
  };
  /** When the order can no longer be paid: at least 5 minutes ahead. */
  expires_at?: string;
  /** What the person sees about the end. */
  expiry_note?: string;
  /** How it is paid: through one of your payment configurations (Razorpay, PayU, BillDesk, Zaakpay — Meta tells the payment), or the UPI link your own gateway made for this order (dynamic VPA — its `tr` is the reference_id; your gateway tells you the payment). */
  payment: {
    /** The name of your payment configuration (GET /v1/whatsapp/payment-configurations). */
    configuration: string;
  } | {
    /** upi://pay?pa=…&pn=…&mc=…&purpose=…&tr=<reference_id> */
    upi_link: string;
  };
  /** With type `order`: the words above it (required there). Not with a template. */
  body?: string;
  /** With type `order`: a heading. Not with a template. */
  header?: string;
  /** With type `order`: a line below. Not with a template. */
  footer?: string;
};
export type WhatsappOrder = {
  id: string;
  reference_id: string;
  paid_by: "gateway" | "upi_link";
  configuration?: string | null;
  type: "digital-goods" | "physical-goods";
  currency: "INR";
  /** Paise. */
  total: number;
  status: "pending" | "processing" | "partially_shipped" | "shipped" | "completed" | "canceled";
  status_note?: string | null;
  /** Meta’s word for the payment (captured, pending …); null until Meta says one. Always null for a UPI-link order. */
  payment?: string | null;
  /** The transaction that counts: its ids, status (success, failed, pending), method (upi, card, wallet, netbanking) and the gateway’s error. */
  transaction?: Record<string, unknown> | null;
  refunds?: Record<string, unknown>[];
  created_at: string;
  updated_at?: string;
  paid_at?: string | null;
};
export type WhatsappFlow = {
  id: string;
  /** Meta’s id of it. */
  meta_id: string;
  name: string;
  /** Meta’s: SIGN_UP, SIGN_IN, APPOINTMENT_BOOKING, LEAD_GENERATION, CONTACT_US, CUSTOMER_SUPPORT, SURVEY, OTHER. */
  categories: string[];
  status: "DRAFT" | "PUBLISHED" | "DEPRECATED" | "BLOCKED" | "THROTTLED";
  waba_id: string;
  /** Whether it asks your own endpoint for data. */
  endpoint: boolean;
  json_version?: string | null;
  /** Mistakes Meta found in its JSON (it cannot be published until there are none). */
  errors: number;
  updated_at: string;
};
export type WhatsappTemplate = {
  id: string;
  /** As it is sent, in `template.name`. */
  name: string;
  language: string;
  category: "MARKETING" | "UTILITY" | "AUTHENTICATION";
  /** Meta’s: only an APPROVED one can be sent. */
  status: string;
  reason?: string | null;
  quality?: "GREEN" | "YELLOW" | "RED" | "UNKNOWN";
  parameter_format?: "positional" | "named";
  message_send_ttl_seconds?: number | null;
  waba_id: string;
  updated_at?: string;
  /** The template as Meta holds it (Meta’s "Template components"). */
  components: Record<string, unknown>[];
  /** What a send must give, by the request’s own names. */
  fill: {
    header?: "text" | "image" | "video" | "document";
    /** How many blanks, or their names for named blanks. */
    body?: number | string[];
    /** Link buttons with a blank. */
    buttons?: number;
    code?: boolean;
    coupon_code?: boolean;
    offer_expires_at?: boolean;
    /** It has a Flow button: `template.flow` may give its token and data. */
    flow?: boolean;
    /** It has a Review and Pay button: `template.order` gives the order. */
    order?: boolean;
    /** It has a View catalog button: `template.catalog` may name the product whose photo shows. */
    catalog?: boolean;
    /** It has a View items button: `template.products` gives the products. */
    products?: boolean;
    cards?: Array<{
      header: "image" | "video";
      body: number;
      buttons: number;
    }>;
  };
};
export type WhatsappMessage = {
  id: string;
  channel: "whatsapp";
  direction: "inbound" | "outbound";
  from: string;
  to: string;
  type: string;
  status: "queued" | "accepted" | "held" | "sent" | "delivered" | "read" | "failed" | "received";
  account: string;
  test: boolean;
  created_at: string;
  /** What a received message says. */
  text?: string;
  /** The name the person gave WhatsApp. */
  profile_name?: string;
  template?: {
    name: string;
    language: string;
  };
  media?: {
    state: string;
    mime_type: string | null;
    filename: string | null;
    bytes: number | null;
  };
  error?: {
    code: string | null;
    message: string;
    reason: string;
    fix: string;
    who: "you" | "recipient" | "meta";
    scope: "message" | "account";
  };
  /** A place the person sent: `latitude`, `longitude`, `name`, `address`, and `map`, a link anyone can open. */
  location?: {
    latitude?: number;
    longitude?: number;
    name?: string | null;
    address?: string | null;
    map?: string | null;
  };
  /** Contact cards the person sent. */
  contacts?: Array<{
    name?: string;
    phones?: Array<{
      phone?: string;
      wa_id?: string | null;
      type?: string | null;
    }>;
    emails?: Array<{
      email?: string;
      type?: string | null;
    }>;
    company?: string | null;
    title?: string | null;
  }>;
  /** A reaction: its `emoji` ("" when it was taken away) on the message `message_id` (null when that one is not known here) — Meta’s `wamid` too. */
  reaction?: {
    message_id?: string | null;
    wamid?: string | null;
    emoji?: string;
  };
  /** The address the person filled in your `address` form, field by field (name, phone_number, in_pin_code, house_number, address, city, state …). */
  address?: Record<string, string>;
  /** Sent messages, once Meta has priced it: its pricing `category` and `type` (`regular` is charged; `free_customer_service`, `free_entry_point` are not). `billable` is Meta’s older word, which Meta will drop. */
  pricing?: {
    category?: string | null;
    type?: string | null;
    billable?: boolean | null;
  };
};
export type WhatsappEvent = {
  type: "queued" | "sent" | "delivered" | "read" | "failed" | "received";
  at: string;
  code?: string;
  message?: string;
  /** As Meta says it: whether it is charged, and as what. */
  pricing?: {
    billable?: boolean | null;
    category?: string | null;
    model?: string | null;
    type?: string | null;
    subtype?: string;
  };
};
/** asha@example.in, or with a name: Asha <asha@example.in> */
export type Address = string;
export type Addresses = Address | Address[];
/** At most 50 recipients in to, cc and bcc together, and 10 MB with the attachments (in base64). */
export type Mail = {
  /** On a domain proven in the console, or a subdomain of it. */
  from: Address;
  /** One address, or a list. Everyone in it sees the others; to write to each alone, send a batch. */
  to: Addresses;
  /** A copy, seen by all. */
  cc?: Addresses;
  /** A copy the others do not see. */
  bcc?: Addresses;
  /** Where an answer goes, when not to `from`. */
  reply_to?: Addresses;
  /** Needed, unless a template gives it. */
  subject?: string;
  /** The plain words. Made from `html` when left out. */
  text?: string;
  /** The mail as HTML. Give this, `text`, or a template. */
  html?: string;
  /** The words from a template published in the console, in place of `text` and `html`. A `subject` given here is used in place of its own. */
  template?: {
    /** The template’s name for your app, such as order-bill, or its id. */
    id: string;
    /** A value for every mark in the template; a missing one is refused, never left blank. In the HTML a value is always made safe. */
    variables?: Record<string, unknown>;
  };
  /** transactional: a mail one person is waiting for (a bill). bulk: the same news to many. A bulk mail has one recipient, and its domain a DMARC record. The way to unsubscribe is added for you; if you send List-Unsubscribe headers of your own, they are kept. */
  stream?: "transactional" | "bulk";
  /** A code or a password reset: goes before other mail, is tried for 15 minutes only, and its words are never kept after it is sent. */
  sensitive?: boolean;
  /** What kind of mail it is, for your own reports. */
  tag?: string;
  /** More headers, except those the service sets itself (From, To, Subject, Date, Content-…). */
  headers?: Record<string, string>;
  /** Files that go with it. */
  attachments?: {
    /** The name the person sees. */
    filename: string;
    /** The file, in base64. */
    content: string;
    /** Its kind, such as application/pdf. */
    content_type?: string;
    /** For a picture inside `html`: <img src="cid:logo"> */
    content_id?: string;
  }[];
  /** When to send it, with the zone: 2026-12-25T09:00:00+05:30. At most 30 days ahead; sent within a minute or two of it. */
  send_at?: string;
};
export type Accepted = {
  id: string;
  status: "accepted" | "scheduled";
  /** true for a test key: nothing is sent */
  test: boolean;
};
export type FieldError = {
  /** Where in the request (JSON Pointer, RFC 6901) */
  pointer: string;
  detail: string;
};
export type Refused = {
  error: {
    code: "invalid_request" | "invalid_key" | "no_credit" | "scope_missing" | "key_not_usable" | "channel_not_enabled" | "whatsapp_number_not_yours" | "ip_not_allowed" | "domain_not_proven" | "bulk_not_ready" | "sandbox" | "sending_not_open" | "account_paused" | "not_found" | "conflict" | "suppression_locked" | "not_scheduled" | "request_in_progress" | "too_large" | "not_json" | "address_stopped" | "outside_window" | "no_opt_in" | "template_not_approved" | "flow_not_published" | "payment_not_ready" | "catalog_not_connected" | "reaction_not_possible" | "order_exists" | "order_not_moved" | "idempotency_key_reused" | "limit_reached" | "too_many_requests" | "server_error" | "meta_refused" | "not_ready";
    status: number;
    detail: string;
    errors?: FieldError[];
    retry_after?: number;
  };
};

export type WebhookEvent =
  | {
    type: "email.accepted";
    timestamp: string;
    data: {
      /** The mail’s id. A test key’s begins with test_. */
      message_id: string;
      to: string;
      /** The sub-account. */
      account: string;
      stream: "critical" | "transactional" | "bulk";
      tag: string | null;
      test: boolean;
      /** With email.bounced. */
      bounce?: {
        type?: "hard" | "soft";
        code?: string;
        message?: string;
      };
      /** With the others, when there is something to say. */
      reason?: {
        code?: string;
        message?: string;
      };
    };
  }
  | {
    type: "email.sent";
    timestamp: string;
    data: {
      /** The mail’s id. A test key’s begins with test_. */
      message_id: string;
      to: string;
      /** The sub-account. */
      account: string;
      stream: "critical" | "transactional" | "bulk";
      tag: string | null;
      test: boolean;
      /** With email.bounced. */
      bounce?: {
        type?: "hard" | "soft";
        code?: string;
        message?: string;
      };
      /** With the others, when there is something to say. */
      reason?: {
        code?: string;
        message?: string;
      };
    };
  }
  | {
    type: "email.delivered";
    timestamp: string;
    data: {
      /** The mail’s id. A test key’s begins with test_. */
      message_id: string;
      to: string;
      /** The sub-account. */
      account: string;
      stream: "critical" | "transactional" | "bulk";
      tag: string | null;
      test: boolean;
      /** With email.bounced. */
      bounce?: {
        type?: "hard" | "soft";
        code?: string;
        message?: string;
      };
      /** With the others, when there is something to say. */
      reason?: {
        code?: string;
        message?: string;
      };
    };
  }
  | {
    type: "email.delayed";
    timestamp: string;
    data: {
      /** The mail’s id. A test key’s begins with test_. */
      message_id: string;
      to: string;
      /** The sub-account. */
      account: string;
      stream: "critical" | "transactional" | "bulk";
      tag: string | null;
      test: boolean;
      /** With email.bounced. */
      bounce?: {
        type?: "hard" | "soft";
        code?: string;
        message?: string;
      };
      /** With the others, when there is something to say. */
      reason?: {
        code?: string;
        message?: string;
      };
    };
  }
  | {
    type: "email.bounced";
    timestamp: string;
    data: {
      /** The mail’s id. A test key’s begins with test_. */
      message_id: string;
      to: string;
      /** The sub-account. */
      account: string;
      stream: "critical" | "transactional" | "bulk";
      tag: string | null;
      test: boolean;
      /** With email.bounced. */
      bounce?: {
        type?: "hard" | "soft";
        code?: string;
        message?: string;
      };
      /** With the others, when there is something to say. */
      reason?: {
        code?: string;
        message?: string;
      };
    };
  }
  | {
    type: "email.complained";
    timestamp: string;
    data: {
      /** The mail’s id. A test key’s begins with test_. */
      message_id: string;
      to: string;
      /** The sub-account. */
      account: string;
      stream: "critical" | "transactional" | "bulk";
      tag: string | null;
      test: boolean;
      /** With email.bounced. */
      bounce?: {
        type?: "hard" | "soft";
        code?: string;
        message?: string;
      };
      /** With the others, when there is something to say. */
      reason?: {
        code?: string;
        message?: string;
      };
    };
  }
  | {
    type: "email.rejected";
    timestamp: string;
    data: {
      /** The mail’s id. A test key’s begins with test_. */
      message_id: string;
      to: string;
      /** The sub-account. */
      account: string;
      stream: "critical" | "transactional" | "bulk";
      tag: string | null;
      test: boolean;
      /** With email.bounced. */
      bounce?: {
        type?: "hard" | "soft";
        code?: string;
        message?: string;
      };
      /** With the others, when there is something to say. */
      reason?: {
        code?: string;
        message?: string;
      };
    };
  }
  | {
    type: "email.failed";
    timestamp: string;
    data: {
      /** The mail’s id. A test key’s begins with test_. */
      message_id: string;
      to: string;
      /** The sub-account. */
      account: string;
      stream: "critical" | "transactional" | "bulk";
      tag: string | null;
      test: boolean;
      /** With email.bounced. */
      bounce?: {
        type?: "hard" | "soft";
        code?: string;
        message?: string;
      };
      /** With the others, when there is something to say. */
      reason?: {
        code?: string;
        message?: string;
      };
    };
  }
  | {
    type: "email.unsubscribed";
    timestamp: string;
    data: {
      /** The mail’s id. A test key’s begins with test_. */
      message_id: string;
      to: string;
      /** The sub-account. */
      account: string;
      stream: "critical" | "transactional" | "bulk";
      tag: string | null;
      test: boolean;
      /** With email.bounced. */
      bounce?: {
        type?: "hard" | "soft";
        code?: string;
        message?: string;
      };
      /** With the others, when there is something to say. */
      reason?: {
        code?: string;
        message?: string;
      };
    };
  }
  | {
    type: "email.resubscribed";
    timestamp: string;
    data: {
      /** The mail’s id. A test key’s begins with test_. */
      message_id: string;
      to: string;
      /** The sub-account. */
      account: string;
      stream: "critical" | "transactional" | "bulk";
      tag: string | null;
      test: boolean;
      /** With email.bounced. */
      bounce?: {
        type?: "hard" | "soft";
        code?: string;
        message?: string;
      };
      /** With the others, when there is something to say. */
      reason?: {
        code?: string;
        message?: string;
      };
    };
  }
  | {
    type: "email.suppressed";
    timestamp: string;
    data: {
      /** The mail’s id. A test key’s begins with test_. */
      message_id: string;
      to: string;
      /** The sub-account. */
      account: string;
      stream: "critical" | "transactional" | "bulk";
      tag: string | null;
      test: boolean;
      /** With email.bounced. */
      bounce?: {
        type?: "hard" | "soft";
        code?: string;
        message?: string;
      };
      /** With the others, when there is something to say. */
      reason?: {
        code?: string;
        message?: string;
      };
    };
  }
  | {
    type: "email.cancelled";
    timestamp: string;
    data: {
      /** The mail’s id. A test key’s begins with test_. */
      message_id: string;
      to: string;
      /** The sub-account. */
      account: string;
      stream: "critical" | "transactional" | "bulk";
      tag: string | null;
      test: boolean;
      /** With email.bounced. */
      bounce?: {
        type?: "hard" | "soft";
        code?: string;
        message?: string;
      };
      /** With the others, when there is something to say. */
      reason?: {
        code?: string;
        message?: string;
      };
    };
  }
  | {
    type: "whatsapp.message.queued";
    timestamp: string;
    data: {
      message_id?: string;
      channel?: "whatsapp";
      direction?: "inbound" | "outbound";
      from?: string;
      to?: string;
      type?: string;
      status?: "queued" | "accepted" | "held" | "sent" | "delivered" | "read" | "failed" | "received";
      account?: string;
      test?: boolean;
      created_at?: string;
      /** What a received message says. */
      text?: string;
      /** The name the person gave WhatsApp. */
      profile_name?: string;
      template?: {
        name: string;
        language: string;
      };
      media?: {
        state: string;
        mime_type: string | null;
        filename: string | null;
        bytes: number | null;
      };
      error?: {
        code: string | null;
        message: string;
        reason: string;
        fix: string;
        who: "you" | "recipient" | "meta";
        scope: "message" | "account";
      };
      /** A place the person sent: `latitude`, `longitude`, `name`, `address`, and `map`, a link anyone can open. */
      location?: {
        latitude?: number;
        longitude?: number;
        name?: string | null;
        address?: string | null;
        map?: string | null;
      };
      /** Contact cards the person sent. */
      contacts?: Array<{
        name?: string;
        phones?: Array<{
          phone?: string;
          wa_id?: string | null;
          type?: string | null;
        }>;
        emails?: Array<{
          email?: string;
          type?: string | null;
        }>;
        company?: string | null;
        title?: string | null;
      }>;
      /** A reaction: its `emoji` ("" when it was taken away) on the message `message_id` (null when that one is not known here) — Meta’s `wamid` too. */
      reaction?: {
        message_id?: string | null;
        wamid?: string | null;
        emoji?: string;
      };
      /** The address the person filled in your `address` form, field by field (name, phone_number, in_pin_code, house_number, address, city, state …). */
      address?: Record<string, string>;
      /** Sent messages, once Meta has priced it: its pricing `category` and `type` (`regular` is charged; `free_customer_service`, `free_entry_point` are not). `billable` is Meta’s older word, which Meta will drop. */
      pricing?: {
        category?: string | null;
        type?: string | null;
        billable?: boolean | null;
      };
    };
  }
  | {
    type: "whatsapp.message.held";
    timestamp: string;
    data: {
      message_id?: string;
      channel?: "whatsapp";
      direction?: "inbound" | "outbound";
      from?: string;
      to?: string;
      type?: string;
      status?: "queued" | "accepted" | "held" | "sent" | "delivered" | "read" | "failed" | "received";
      account?: string;
      test?: boolean;
      created_at?: string;
      /** What a received message says. */
      text?: string;
      /** The name the person gave WhatsApp. */
      profile_name?: string;
      template?: {
        name: string;
        language: string;
      };
      media?: {
        state: string;
        mime_type: string | null;
        filename: string | null;
        bytes: number | null;
      };
      error?: {
        code: string | null;
        message: string;
        reason: string;
        fix: string;
        who: "you" | "recipient" | "meta";
        scope: "message" | "account";
      };
      /** A place the person sent: `latitude`, `longitude`, `name`, `address`, and `map`, a link anyone can open. */
      location?: {
        latitude?: number;
        longitude?: number;
        name?: string | null;
        address?: string | null;
        map?: string | null;
      };
      /** Contact cards the person sent. */
      contacts?: Array<{
        name?: string;
        phones?: Array<{
          phone?: string;
          wa_id?: string | null;
          type?: string | null;
        }>;
        emails?: Array<{
          email?: string;
          type?: string | null;
        }>;
        company?: string | null;
        title?: string | null;
      }>;
      /** A reaction: its `emoji` ("" when it was taken away) on the message `message_id` (null when that one is not known here) — Meta’s `wamid` too. */
      reaction?: {
        message_id?: string | null;
        wamid?: string | null;
        emoji?: string;
      };
      /** The address the person filled in your `address` form, field by field (name, phone_number, in_pin_code, house_number, address, city, state …). */
      address?: Record<string, string>;
      /** Sent messages, once Meta has priced it: its pricing `category` and `type` (`regular` is charged; `free_customer_service`, `free_entry_point` are not). `billable` is Meta’s older word, which Meta will drop. */
      pricing?: {
        category?: string | null;
        type?: string | null;
        billable?: boolean | null;
      };
    };
  }
  | {
    type: "whatsapp.message.sent";
    timestamp: string;
    data: {
      message_id?: string;
      channel?: "whatsapp";
      direction?: "inbound" | "outbound";
      from?: string;
      to?: string;
      type?: string;
      status?: "queued" | "accepted" | "held" | "sent" | "delivered" | "read" | "failed" | "received";
      account?: string;
      test?: boolean;
      created_at?: string;
      /** What a received message says. */
      text?: string;
      /** The name the person gave WhatsApp. */
      profile_name?: string;
      template?: {
        name: string;
        language: string;
      };
      media?: {
        state: string;
        mime_type: string | null;
        filename: string | null;
        bytes: number | null;
      };
      error?: {
        code: string | null;
        message: string;
        reason: string;
        fix: string;
        who: "you" | "recipient" | "meta";
        scope: "message" | "account";
      };
      /** A place the person sent: `latitude`, `longitude`, `name`, `address`, and `map`, a link anyone can open. */
      location?: {
        latitude?: number;
        longitude?: number;
        name?: string | null;
        address?: string | null;
        map?: string | null;
      };
      /** Contact cards the person sent. */
      contacts?: Array<{
        name?: string;
        phones?: Array<{
          phone?: string;
          wa_id?: string | null;
          type?: string | null;
        }>;
        emails?: Array<{
          email?: string;
          type?: string | null;
        }>;
        company?: string | null;
        title?: string | null;
      }>;
      /** A reaction: its `emoji` ("" when it was taken away) on the message `message_id` (null when that one is not known here) — Meta’s `wamid` too. */
      reaction?: {
        message_id?: string | null;
        wamid?: string | null;
        emoji?: string;
      };
      /** The address the person filled in your `address` form, field by field (name, phone_number, in_pin_code, house_number, address, city, state …). */
      address?: Record<string, string>;
      /** Sent messages, once Meta has priced it: its pricing `category` and `type` (`regular` is charged; `free_customer_service`, `free_entry_point` are not). `billable` is Meta’s older word, which Meta will drop. */
      pricing?: {
        category?: string | null;
        type?: string | null;
        billable?: boolean | null;
      };
    };
  }
  | {
    type: "whatsapp.message.delivered";
    timestamp: string;
    data: {
      message_id?: string;
      channel?: "whatsapp";
      direction?: "inbound" | "outbound";
      from?: string;
      to?: string;
      type?: string;
      status?: "queued" | "accepted" | "held" | "sent" | "delivered" | "read" | "failed" | "received";
      account?: string;
      test?: boolean;
      created_at?: string;
      /** What a received message says. */
      text?: string;
      /** The name the person gave WhatsApp. */
      profile_name?: string;
      template?: {
        name: string;
        language: string;
      };
      media?: {
        state: string;
        mime_type: string | null;
        filename: string | null;
        bytes: number | null;
      };
      error?: {
        code: string | null;
        message: string;
        reason: string;
        fix: string;
        who: "you" | "recipient" | "meta";
        scope: "message" | "account";
      };
      /** A place the person sent: `latitude`, `longitude`, `name`, `address`, and `map`, a link anyone can open. */
      location?: {
        latitude?: number;
        longitude?: number;
        name?: string | null;
        address?: string | null;
        map?: string | null;
      };
      /** Contact cards the person sent. */
      contacts?: Array<{
        name?: string;
        phones?: Array<{
          phone?: string;
          wa_id?: string | null;
          type?: string | null;
        }>;
        emails?: Array<{
          email?: string;
          type?: string | null;
        }>;
        company?: string | null;
        title?: string | null;
      }>;
      /** A reaction: its `emoji` ("" when it was taken away) on the message `message_id` (null when that one is not known here) — Meta’s `wamid` too. */
      reaction?: {
        message_id?: string | null;
        wamid?: string | null;
        emoji?: string;
      };
      /** The address the person filled in your `address` form, field by field (name, phone_number, in_pin_code, house_number, address, city, state …). */
      address?: Record<string, string>;
      /** Sent messages, once Meta has priced it: its pricing `category` and `type` (`regular` is charged; `free_customer_service`, `free_entry_point` are not). `billable` is Meta’s older word, which Meta will drop. */
      pricing?: {
        category?: string | null;
        type?: string | null;
        billable?: boolean | null;
      };
    };
  }
  | {
    type: "whatsapp.message.read";
    timestamp: string;
    data: {
      message_id?: string;
      channel?: "whatsapp";
      direction?: "inbound" | "outbound";
      from?: string;
      to?: string;
      type?: string;
      status?: "queued" | "accepted" | "held" | "sent" | "delivered" | "read" | "failed" | "received";
      account?: string;
      test?: boolean;
      created_at?: string;
      /** What a received message says. */
      text?: string;
      /** The name the person gave WhatsApp. */
      profile_name?: string;
      template?: {
        name: string;
        language: string;
      };
      media?: {
        state: string;
        mime_type: string | null;
        filename: string | null;
        bytes: number | null;
      };
      error?: {
        code: string | null;
        message: string;
        reason: string;
        fix: string;
        who: "you" | "recipient" | "meta";
        scope: "message" | "account";
      };
      /** A place the person sent: `latitude`, `longitude`, `name`, `address`, and `map`, a link anyone can open. */
      location?: {
        latitude?: number;
        longitude?: number;
        name?: string | null;
        address?: string | null;
        map?: string | null;
      };
      /** Contact cards the person sent. */
      contacts?: Array<{
        name?: string;
        phones?: Array<{
          phone?: string;
          wa_id?: string | null;
          type?: string | null;
        }>;
        emails?: Array<{
          email?: string;
          type?: string | null;
        }>;
        company?: string | null;
        title?: string | null;
      }>;
      /** A reaction: its `emoji` ("" when it was taken away) on the message `message_id` (null when that one is not known here) — Meta’s `wamid` too. */
      reaction?: {
        message_id?: string | null;
        wamid?: string | null;
        emoji?: string;
      };
      /** The address the person filled in your `address` form, field by field (name, phone_number, in_pin_code, house_number, address, city, state …). */
      address?: Record<string, string>;
      /** Sent messages, once Meta has priced it: its pricing `category` and `type` (`regular` is charged; `free_customer_service`, `free_entry_point` are not). `billable` is Meta’s older word, which Meta will drop. */
      pricing?: {
        category?: string | null;
        type?: string | null;
        billable?: boolean | null;
      };
    };
  }
  | {
    type: "whatsapp.message.failed";
    timestamp: string;
    data: {
      message_id?: string;
      channel?: "whatsapp";
      direction?: "inbound" | "outbound";
      from?: string;
      to?: string;
      type?: string;
      status?: "queued" | "accepted" | "held" | "sent" | "delivered" | "read" | "failed" | "received";
      account?: string;
      test?: boolean;
      created_at?: string;
      /** What a received message says. */
      text?: string;
      /** The name the person gave WhatsApp. */
      profile_name?: string;
      template?: {
        name: string;
        language: string;
      };
      media?: {
        state: string;
        mime_type: string | null;
        filename: string | null;
        bytes: number | null;
      };
      error?: {
        code: string | null;
        message: string;
        reason: string;
        fix: string;
        who: "you" | "recipient" | "meta";
        scope: "message" | "account";
      };
      /** A place the person sent: `latitude`, `longitude`, `name`, `address`, and `map`, a link anyone can open. */
      location?: {
        latitude?: number;
        longitude?: number;
        name?: string | null;
        address?: string | null;
        map?: string | null;
      };
      /** Contact cards the person sent. */
      contacts?: Array<{
        name?: string;
        phones?: Array<{
          phone?: string;
          wa_id?: string | null;
          type?: string | null;
        }>;
        emails?: Array<{
          email?: string;
          type?: string | null;
        }>;
        company?: string | null;
        title?: string | null;
      }>;
      /** A reaction: its `emoji` ("" when it was taken away) on the message `message_id` (null when that one is not known here) — Meta’s `wamid` too. */
      reaction?: {
        message_id?: string | null;
        wamid?: string | null;
        emoji?: string;
      };
      /** The address the person filled in your `address` form, field by field (name, phone_number, in_pin_code, house_number, address, city, state …). */
      address?: Record<string, string>;
      /** Sent messages, once Meta has priced it: its pricing `category` and `type` (`regular` is charged; `free_customer_service`, `free_entry_point` are not). `billable` is Meta’s older word, which Meta will drop. */
      pricing?: {
        category?: string | null;
        type?: string | null;
        billable?: boolean | null;
      };
    };
  }
  | {
    type: "whatsapp.message.received";
    timestamp: string;
    data: {
      message_id?: string;
      channel?: "whatsapp";
      direction?: "inbound" | "outbound";
      from?: string;
      to?: string;
      type?: string;
      status?: "queued" | "accepted" | "held" | "sent" | "delivered" | "read" | "failed" | "received";
      account?: string;
      test?: boolean;
      created_at?: string;
      /** What a received message says. */
      text?: string;
      /** The name the person gave WhatsApp. */
      profile_name?: string;
      template?: {
        name: string;
        language: string;
      };
      media?: {
        state: string;
        mime_type: string | null;
        filename: string | null;
        bytes: number | null;
      };
      error?: {
        code: string | null;
        message: string;
        reason: string;
        fix: string;
        who: "you" | "recipient" | "meta";
        scope: "message" | "account";
      };
      /** A place the person sent: `latitude`, `longitude`, `name`, `address`, and `map`, a link anyone can open. */
      location?: {
        latitude?: number;
        longitude?: number;
        name?: string | null;
        address?: string | null;
        map?: string | null;
      };
      /** Contact cards the person sent. */
      contacts?: Array<{
        name?: string;
        phones?: Array<{
          phone?: string;
          wa_id?: string | null;
          type?: string | null;
        }>;
        emails?: Array<{
          email?: string;
          type?: string | null;
        }>;
        company?: string | null;
        title?: string | null;
      }>;
      /** A reaction: its `emoji` ("" when it was taken away) on the message `message_id` (null when that one is not known here) — Meta’s `wamid` too. */
      reaction?: {
        message_id?: string | null;
        wamid?: string | null;
        emoji?: string;
      };
      /** The address the person filled in your `address` form, field by field (name, phone_number, in_pin_code, house_number, address, city, state …). */
      address?: Record<string, string>;
      /** Sent messages, once Meta has priced it: its pricing `category` and `type` (`regular` is charged; `free_customer_service`, `free_entry_point` are not). `billable` is Meta’s older word, which Meta will drop. */
      pricing?: {
        category?: string | null;
        type?: string | null;
        billable?: boolean | null;
      };
    };
  }
  | {
    type: "whatsapp.template.status_changed";
    timestamp: string;
    data: {
      /** The sub-account of the number. */
      account?: string | null;
      template?: {
        id: string;
        meta_id: string;
        name: string;
        language: string;
        category: string;
        waba_id: string;
      };
      /** With status_changed: APPROVED, REJECTED, PAUSED, DISABLED and the others Meta names. */
      status?: string;
      /** With status_changed, when Meta gives one. */
      reason?: string | null;
      /** With quality_changed. */
      quality?: "GREEN" | "YELLOW" | "RED" | "UNKNOWN";
      /** With category_changed. */
      from?: string | null;
      /** With category_changed. */
      to?: string;
      /** With category_changed: when Meta will change it, for a change still to come. */
      on?: string | null;
      /** With category_changed: true when Meta has changed it. */
      done?: boolean;
    };
  }
  | {
    type: "whatsapp.template.category_changed";
    timestamp: string;
    data: {
      /** The sub-account of the number. */
      account?: string | null;
      template?: {
        id: string;
        meta_id: string;
        name: string;
        language: string;
        category: string;
        waba_id: string;
      };
      /** With status_changed: APPROVED, REJECTED, PAUSED, DISABLED and the others Meta names. */
      status?: string;
      /** With status_changed, when Meta gives one. */
      reason?: string | null;
      /** With quality_changed. */
      quality?: "GREEN" | "YELLOW" | "RED" | "UNKNOWN";
      /** With category_changed. */
      from?: string | null;
      /** With category_changed. */
      to?: string;
      /** With category_changed: when Meta will change it, for a change still to come. */
      on?: string | null;
      /** With category_changed: true when Meta has changed it. */
      done?: boolean;
    };
  }
  | {
    type: "whatsapp.template.quality_changed";
    timestamp: string;
    data: {
      /** The sub-account of the number. */
      account?: string | null;
      template?: {
        id: string;
        meta_id: string;
        name: string;
        language: string;
        category: string;
        waba_id: string;
      };
      /** With status_changed: APPROVED, REJECTED, PAUSED, DISABLED and the others Meta names. */
      status?: string;
      /** With status_changed, when Meta gives one. */
      reason?: string | null;
      /** With quality_changed. */
      quality?: "GREEN" | "YELLOW" | "RED" | "UNKNOWN";
      /** With category_changed. */
      from?: string | null;
      /** With category_changed. */
      to?: string;
      /** With category_changed: when Meta will change it, for a change still to come. */
      on?: string | null;
      /** With category_changed: true when Meta has changed it. */
      done?: boolean;
    };
  }
  | {
    type: "whatsapp.number.quality_changed";
    timestamp: string;
    data: {
      /** The sub-account of the number. */
      account?: string | null;
      number?: {
        id: string;
        phone: string;
        phone_number_id: string;
        waba_id: string;
      };
      /** Meta’s quality rating; NA: not rated yet. */
      quality?: "GREEN" | "YELLOW" | "RED" | "NA";
      /** What it was. */
      previous_quality?: string | null;
      /** Meta’s status of the number: CONNECTED, FLAGGED, RESTRICTED and the others Meta names. */
      status?: string | null;
      previous_status?: string | null;
      /** The quality fell, or Meta flagged or restricted the number. */
      worse?: boolean;
    };
  }
  | {
    type: "whatsapp.account.limit_changed";
    timestamp: string;
    data: {
      /** The WhatsApp account. */
      waba_id?: string;
      /** With limit_changed: TIER_250, TIER_2K, TIER_10K, TIER_100K or TIER_UNLIMITED. */
      limit?: string;
      /** With limit_changed: people a day; -1: no limit. */
      per_day?: number | null;
      /** With limit_changed. */
      previous?: string | null;
      /** With restricted. */
      restrictions?: Array<{
        type: string;
        until: string | null;
      }>;
      /** With restricted, when Meta says what to do. */
      steps?: string;
    };
  }
  | {
    type: "whatsapp.account.restricted";
    timestamp: string;
    data: {
      /** The WhatsApp account. */
      waba_id?: string;
      /** With limit_changed: TIER_250, TIER_2K, TIER_10K, TIER_100K or TIER_UNLIMITED. */
      limit?: string;
      /** With limit_changed: people a day; -1: no limit. */
      per_day?: number | null;
      /** With limit_changed. */
      previous?: string | null;
      /** With restricted. */
      restrictions?: Array<{
        type: string;
        until: string | null;
      }>;
      /** With restricted, when Meta says what to do. */
      steps?: string;
    };
  }
  | {
    type: "whatsapp.account.problem";
    timestamp: string;
    data: {
      /** The WhatsApp account. */
      waba_id?: string;
      /** With limit_changed: TIER_250, TIER_2K, TIER_10K, TIER_100K or TIER_UNLIMITED. */
      limit?: string;
      /** With limit_changed: people a day; -1: no limit. */
      per_day?: number | null;
      /** With limit_changed. */
      previous?: string | null;
      /** With restricted. */
      restrictions?: Array<{
        type: string;
        until: string | null;
      }>;
      /** With restricted, when Meta says what to do. */
      steps?: string;
    };
  }
  | {
    type: "whatsapp.account.recovered";
    timestamp: string;
    data: {
      /** The WhatsApp account. */
      waba_id?: string;
      /** With limit_changed: TIER_250, TIER_2K, TIER_10K, TIER_100K or TIER_UNLIMITED. */
      limit?: string;
      /** With limit_changed: people a day; -1: no limit. */
      per_day?: number | null;
      /** With limit_changed. */
      previous?: string | null;
      /** With restricted. */
      restrictions?: Array<{
        type: string;
        until: string | null;
      }>;
      /** With restricted, when Meta says what to do. */
      steps?: string;
    };
  }
  | {
    type: "whatsapp.contact.opted_out";
    timestamp: string;
    data: {
      /** The sub-account of the number. */
      account?: string | null;
      contact?: {
        /** The contact’s id (`/v1/contacts/{id}`). */
        id: string;
        phone: string | null;
        /** Meta’s id for a person whose number Meta does not give. */
        user_id: string | null;
      };
      purpose?: "marketing";
      /** How they said it: WhatsApp’s own setting, a stop or start word, or Meta’s refusal of an offer (131050). */
      source?: string;
    };
  }
  | {
    type: "whatsapp.contact.opted_in";
    timestamp: string;
    data: {
      /** The sub-account of the number. */
      account?: string | null;
      contact?: {
        /** The contact’s id (`/v1/contacts/{id}`). */
        id: string;
        phone: string | null;
        /** Meta’s id for a person whose number Meta does not give. */
        user_id: string | null;
      };
      purpose?: "marketing";
      /** How they said it: WhatsApp’s own setting, a stop or start word, or Meta’s refusal of an offer (131050). */
      source?: string;
    };
  }
  | {
    type: "whatsapp.flow.status_changed";
    timestamp: string;
    data: {
      /** The sub-account of the number. */
      account?: string | null;
      flow?: {
        id: string;
        meta_id: string;
        name: string;
        /** Not with completed. */
        waba_id: string;
      };
      /** With status_changed: DRAFT, PUBLISHED, DEPRECATED, BLOCKED or THROTTLED. */
      status?: string;
      /** With status_changed. */
      previous?: string | null;
      /** With alert. */
      alert?: "CLIENT_ERROR_RATE" | "ENDPOINT_ERROR_RATE" | "ENDPOINT_LATENCY" | "ENDPOINT_AVAILABILITY";
      /** With alert. */
      state?: "ACTIVATED" | "DEACTIVATED";
      /** With alert: Meta’s threshold that was crossed. */
      threshold?: number;
      /** With alert: per cent. */
      error_rate?: number;
      /** With alert: milliseconds. */
      p50_latency?: number;
      /** With alert: milliseconds. */
      p90_latency?: number;
      /** With alert: per cent. */
      availability?: number;
      /** With alert: requests Meta counted. */
      requests_count?: number;
      /** With alert: the kinds of error Meta saw. */
      errors?: {
        type: string;
        rate: number;
        count: number;
      }[];
      /** When Meta said it. */
      at?: string;
      /** With completed: the message that brought the answers. */
      message_id?: string;
      /** With completed: the message of yours that carried the Flow. */
      in_reply_to?: string | null;
      /** With completed: the token you gave when you sent it. */
      flow_token?: string | null;
      /** With completed: what the person filled in, by the Flow’s own field names. */
      response?: Record<string, unknown>;
    };
  }
  | {
    type: "whatsapp.flow.alert";
    timestamp: string;
    data: {
      /** The sub-account of the number. */
      account?: string | null;
      flow?: {
        id: string;
        meta_id: string;
        name: string;
        /** Not with completed. */
        waba_id: string;
      };
      /** With status_changed: DRAFT, PUBLISHED, DEPRECATED, BLOCKED or THROTTLED. */
      status?: string;
      /** With status_changed. */
      previous?: string | null;
      /** With alert. */
      alert?: "CLIENT_ERROR_RATE" | "ENDPOINT_ERROR_RATE" | "ENDPOINT_LATENCY" | "ENDPOINT_AVAILABILITY";
      /** With alert. */
      state?: "ACTIVATED" | "DEACTIVATED";
      /** With alert: Meta’s threshold that was crossed. */
      threshold?: number;
      /** With alert: per cent. */
      error_rate?: number;
      /** With alert: milliseconds. */
      p50_latency?: number;
      /** With alert: milliseconds. */
      p90_latency?: number;
      /** With alert: per cent. */
      availability?: number;
      /** With alert: requests Meta counted. */
      requests_count?: number;
      /** With alert: the kinds of error Meta saw. */
      errors?: {
        type: string;
        rate: number;
        count: number;
      }[];
      /** When Meta said it. */
      at?: string;
      /** With completed: the message that brought the answers. */
      message_id?: string;
      /** With completed: the message of yours that carried the Flow. */
      in_reply_to?: string | null;
      /** With completed: the token you gave when you sent it. */
      flow_token?: string | null;
      /** With completed: what the person filled in, by the Flow’s own field names. */
      response?: Record<string, unknown>;
    };
  }
  | {
    type: "whatsapp.flow.completed";
    timestamp: string;
    data: {
      /** The sub-account of the number. */
      account?: string | null;
      flow?: {
        id: string;
        meta_id: string;
        name: string;
        /** Not with completed. */
        waba_id: string;
      };
      /** With status_changed: DRAFT, PUBLISHED, DEPRECATED, BLOCKED or THROTTLED. */
      status?: string;
      /** With status_changed. */
      previous?: string | null;
      /** With alert. */
      alert?: "CLIENT_ERROR_RATE" | "ENDPOINT_ERROR_RATE" | "ENDPOINT_LATENCY" | "ENDPOINT_AVAILABILITY";
      /** With alert. */
      state?: "ACTIVATED" | "DEACTIVATED";
      /** With alert: Meta’s threshold that was crossed. */
      threshold?: number;
      /** With alert: per cent. */
      error_rate?: number;
      /** With alert: milliseconds. */
      p50_latency?: number;
      /** With alert: milliseconds. */
      p90_latency?: number;
      /** With alert: per cent. */
      availability?: number;
      /** With alert: requests Meta counted. */
      requests_count?: number;
      /** With alert: the kinds of error Meta saw. */
      errors?: {
        type: string;
        rate: number;
        count: number;
      }[];
      /** When Meta said it. */
      at?: string;
      /** With completed: the message that brought the answers. */
      message_id?: string;
      /** With completed: the message of yours that carried the Flow. */
      in_reply_to?: string | null;
      /** With completed: the token you gave when you sent it. */
      flow_token?: string | null;
      /** With completed: what the person filled in, by the Flow’s own field names. */
      response?: Record<string, unknown>;
    };
  }
  | {
    type: "whatsapp.call.permission_updated";
    timestamp: string;
    data: {
      /** The sub-account of the number. */
      account?: string | null;
      message_id?: string;
      /** The chat’s contact. */
      contact_id?: string;
      permission?: "allowed" | "declined";
      permanent?: boolean;
      /** When a 7-day permission ends. */
      until?: string | null;
      /** Meta’s: user_action, or automatic. */
      source?: string | null;
      at?: string;
    };
  }
  | {
    type: "whatsapp.order.updated";
    timestamp: string;
    data: {
      /** The sub-account of the number. */
      account?: string | null;
      order?: WhatsappOrder;
      /** With payment.updated: where it was heard. */
      source?: "webhook" | "lookup" | "refund";
      at?: string;
    };
  }
  | {
    type: "whatsapp.payment.updated";
    timestamp: string;
    data: {
      /** The sub-account of the number. */
      account?: string | null;
      order?: WhatsappOrder;
      /** With payment.updated: where it was heard. */
      source?: "webhook" | "lookup" | "refund";
      at?: string;
    };
  }
  | {
    type: "whatsapp.payment_configuration.updated";
    timestamp: string;
    data: {
      /** The sub-account of the number. */
      account?: string | null;
      configuration?: {
        name: string;
        waba_id: string;
        provider: string | null;
        status: "active" | "needs_connecting" | "needs_testing" | "unknown";
      };
      at?: string;
    };
  }
  | {
    type: "whatsapp.cart.received";
    timestamp: string;
    data: {
      /** The sub-account of the number. */
      account?: string | null;
      cart?: WhatsappCart;
      from?: {
        /** Their number, +<country><number>. */
        phone: string | null;
        /** Their WhatsApp user id. */
        user_id: string | null;
      };
      at?: string;
    };
  }
  | {
    type: "verify.approved";
    timestamp: string;
    data: {
      verification_id: string;
      service: string;
      channel: "email" | "whatsapp";
      to: string;
      /** The sub-account. */
      account: string;
      test: boolean;
    };
  }
  | {
    type: "domain.verified";
    timestamp: string;
    data: {
      domain: string;
      /** With domain.failed: the records that are missing. */
      missing?: string[];
    };
  }
  | {
    type: "domain.failed";
    timestamp: string;
    data: {
      domain: string;
      /** With domain.failed: the records that are missing. */
      missing?: string[];
    };
  }
  | {
    type: "credit.low";
    timestamp: string;
    data: {
      percent?: number;
      left?: number;
      of?: number;
    };
  }
  | {
    type: "plan.used";
    timestamp: string;
    data: {
      /** The sub-account; null: the whole account. */
      account?: string | null;
      /** With account.paused. */
      reason?: string;
      /** With account.warning, as those below. */
      about?: "bounce" | "complaint";
      /** Per cent. */
      rate?: number;
      /** Per cent. */
      stops_at?: number;
      sent?: number;
      count?: number;
      days?: number;
    };
  }
  | {
    type: "account.live";
    timestamp: string;
    data: {
      /** The sub-account; null: the whole account. */
      account?: string | null;
      /** With account.paused. */
      reason?: string;
      /** With account.warning, as those below. */
      about?: "bounce" | "complaint";
      /** Per cent. */
      rate?: number;
      /** Per cent. */
      stops_at?: number;
      sent?: number;
      count?: number;
      days?: number;
    };
  }
  | {
    type: "account.warning";
    timestamp: string;
    data: {
      /** The sub-account; null: the whole account. */
      account?: string | null;
      /** With account.paused. */
      reason?: string;
      /** With account.warning, as those below. */
      about?: "bounce" | "complaint";
      /** Per cent. */
      rate?: number;
      /** Per cent. */
      stops_at?: number;
      sent?: number;
      count?: number;
      days?: number;
    };
  }
  | {
    type: "account.paused";
    timestamp: string;
    data: {
      /** The sub-account; null: the whole account. */
      account?: string | null;
      /** With account.paused. */
      reason?: string;
      /** With account.warning, as those below. */
      about?: "bounce" | "complaint";
      /** Per cent. */
      rate?: number;
      /** Per cent. */
      stops_at?: number;
      sent?: number;
      count?: number;
      days?: number;
    };
  }
  | {
    type: "account.resumed";
    timestamp: string;
    data: {
      /** The sub-account; null: the whole account. */
      account?: string | null;
      /** With account.paused. */
      reason?: string;
      /** With account.warning, as those below. */
      about?: "bounce" | "complaint";
      /** Per cent. */
      rate?: number;
      /** Per cent. */
      stops_at?: number;
      sent?: number;
      count?: number;
      days?: number;
    };
  };

export interface Options { /** The most milliseconds to wait for one answer. */ timeout?: number; signal?: AbortSignal }
export interface SendOptions extends Options { /** Your own name for this request. One is made for you when left out. */ idempotencyKey?: string }
export interface Resources {
  email: {
    /** Send one mail. Permission: `cpaas.email.send`. */
    send(body: Mail, options?: SendOptions): Promise<Accepted>;
    /** Send up to 500 mails. Each mail stands alone: one that is refused stops no other. The answers come in the order of the mails. Repeat the request with the same Idempotency-Key to try again only those that were refused. Permission: `cpaas.email.send`. */
    sendBatch(body: {
      /** The mails, each as in 'Send one mail'. */
      messages: Mail[];
    }, options?: SendOptions): Promise<{
      data: Array<Accepted | Refused>;
    }>;
    /** Take back a scheduled mail. Only before its `send_at`. To change the time, cancel it and send it again. Permission: `cpaas.email.send`. */
    cancel(id: string, options?: Options): Promise<{
      id: string;
      status: "cancelled";
      test: boolean;
    }>;
  };
  messages: {
    /** The mail this key’s sub-account sent. The last 45 days, or as far back as your company’s log goes, newest first. A live key sees live mail, a test key test mail. Needs the logs permission. Permission: `cpaas.logs.read`. */
    list(query?: { limit?: number; after?: string; before?: string; to?: string; status?: "queued" | "delayed" | "sent" | "delivered" | "bounced" | "complained" | "rejected" | "failed" | "suppressed" | "cancelled"; stream?: "critical" | "transactional" | "bulk"; tag?: string; template?: string; since?: string; until?: string; search?: string; account?: string }, options?: Options): Promise<{
      object: "list";
      has_more: boolean;
      data: Message[];
    }>;
    /** The same, one by one through every page. */
    each(query?: { limit?: number; after?: string; before?: string; to?: string; status?: "queued" | "delayed" | "sent" | "delivered" | "bounced" | "complained" | "rejected" | "failed" | "suppressed" | "cancelled"; stream?: "critical" | "transactional" | "bulk"; tag?: string; template?: string; since?: string; until?: string; search?: string; account?: string }, options?: Options): AsyncGenerator<Message, void, undefined>;
    /** One mail, with each step of its journey. Permission: `cpaas.logs.read`. */
    get(id: string, options?: Options): Promise<Message & {
      events: Event[];
    }>;
  };
  usage: {
    /** The counts of each day. The days are India’s. A test key’s mail is not counted. Needs the logs permission. Permission: `cpaas.logs.read`. */
    get(query?: { from?: string; to?: string; account?: string }, options?: Options): Promise<{
      object: "list";
      from: string;
      to: string;
      data: Usage[];
    }>;
  };
  suppressions: {
    /** The do-not-mail list. What stops this sub-account’s mail: its own list, and what covers the whole company. Needs the do-not-mail permission. Permission: `cpaas.suppressions.manage`. */
    list(query?: { limit?: number; after?: string; before?: string; address?: string; reason?: "bounce" | "complaint" | "manual" | "relay" | "unsubscribe"; stream?: "bulk" }, options?: Options): Promise<{
      object: "list";
      has_more: boolean;
      data: Suppression[];
    }>;
    /** The same, one by one through every page. */
    each(query?: { limit?: number; after?: string; before?: string; address?: string; reason?: "bounce" | "complaint" | "manual" | "relay" | "unsubscribe"; stream?: "bulk" }, options?: Options): AsyncGenerator<Suppression, void, undefined>;
    /** Put up to 500 addresses on it. All or none: one that is not an address refuses the request. With a test key it is checked and nothing changes. Permission: `cpaas.suppressions.manage`. */
    add(body: {
      /** Who gets no more mail. */
      addresses: string[];
      /** Stops bulk mail alone; every mail when left out. */
      stream?: "bulk";
    }, options?: Options): Promise<{
      added: number;
      test: boolean;
    }>;
    /** Take an address off it. The entry of this sub-account for the stream named. A person who reported your mail as spam cannot be taken off. Permission: `cpaas.suppressions.manage`. */
    remove(address: string, query?: { stream?: "bulk" }, options?: Options): Promise<{
      address: string;
      removed: boolean;
      test: boolean;
    }>;
  };
  webhooks: {
    /** The webhooks of this key’s sub-account. A live key’s hear of live mail, a test key’s of test mail. Needs the webhooks permission. Permission: `cpaas.webhooks.manage`. */
    list(options?: Options): Promise<{
      object: "list";
      has_more: boolean;
      data: Webhook[];
    }>;
    /** Add a webhook. Each delivery is signed by the Standard Webhooks rules (standardwebhooks.com). Permission: `cpaas.webhooks.manage`. */
    create(body: {
      /** A public https address. */
      url: string;
      /** What it hears of. */
      events: Array<"email.accepted" | "email.sent" | "email.delivered" | "email.delayed" | "email.bounced" | "email.complained" | "email.rejected" | "email.failed" | "email.unsubscribed" | "email.resubscribed" | "email.suppressed" | "email.cancelled" | "whatsapp.message.queued" | "whatsapp.message.held" | "whatsapp.message.sent" | "whatsapp.message.delivered" | "whatsapp.message.read" | "whatsapp.message.failed" | "whatsapp.message.received" | "whatsapp.template.status_changed" | "whatsapp.template.category_changed" | "whatsapp.template.quality_changed" | "whatsapp.number.quality_changed" | "whatsapp.account.limit_changed" | "whatsapp.account.restricted" | "whatsapp.account.problem" | "whatsapp.account.recovered" | "whatsapp.contact.opted_out" | "whatsapp.contact.opted_in" | "whatsapp.flow.status_changed" | "whatsapp.flow.alert" | "whatsapp.flow.completed" | "whatsapp.call.permission_updated" | "whatsapp.order.updated" | "whatsapp.payment.updated" | "whatsapp.payment_configuration.updated" | "whatsapp.cart.received" | "verify.approved" | "domain.verified" | "domain.failed" | "credit.low" | "plan.used" | "account.live" | "account.warning" | "account.paused" | "account.resumed">;
    }, options?: Options): Promise<Webhook & {
      secret: string;
    }>;
    /** One webhook. Permission: `cpaas.webhooks.manage`. */
    get(id: string, options?: Options): Promise<Webhook>;
    /** Change it, or switch it off or on. Permission: `cpaas.webhooks.manage`. */
    update(id: string, body?: {
      /** A public https address. */
      url?: string;
      /** What it hears of. */
      events?: Array<"email.accepted" | "email.sent" | "email.delivered" | "email.delayed" | "email.bounced" | "email.complained" | "email.rejected" | "email.failed" | "email.unsubscribed" | "email.resubscribed" | "email.suppressed" | "email.cancelled" | "whatsapp.message.queued" | "whatsapp.message.held" | "whatsapp.message.sent" | "whatsapp.message.delivered" | "whatsapp.message.read" | "whatsapp.message.failed" | "whatsapp.message.received" | "whatsapp.template.status_changed" | "whatsapp.template.category_changed" | "whatsapp.template.quality_changed" | "whatsapp.number.quality_changed" | "whatsapp.account.limit_changed" | "whatsapp.account.restricted" | "whatsapp.account.problem" | "whatsapp.account.recovered" | "whatsapp.contact.opted_out" | "whatsapp.contact.opted_in" | "whatsapp.flow.status_changed" | "whatsapp.flow.alert" | "whatsapp.flow.completed" | "whatsapp.call.permission_updated" | "whatsapp.order.updated" | "whatsapp.payment.updated" | "whatsapp.payment_configuration.updated" | "whatsapp.cart.received" | "verify.approved" | "domain.verified" | "domain.failed" | "credit.low" | "plan.used" | "account.live" | "account.warning" | "account.paused" | "account.resumed">;
      /** false: nothing is sent to it until it is true again. */
      active?: boolean;
    }, options?: Options): Promise<Webhook>;
    /** Remove it. Permission: `cpaas.webhooks.manage`. */
    remove(id: string, options?: Options): Promise<{
      id: string;
      removed: true;
    }>;
    /** A new secret. The old one signs beside it for 24 hours. Permission: `cpaas.webhooks.manage`. */
    rotateSecret(id: string, options?: Options): Promise<{
      id: string;
      secret: string;
    }>;
    /** Send it a test event. Permission: `cpaas.webhooks.manage`. */
    test(id: string, options?: Options): Promise<{
      delivery_id: string;
    }>;
    /** What was sent to it, and what it answered. Permission: `cpaas.webhooks.manage`. */
    listDeliveries(id: string, query?: { limit?: number; after?: string; before?: string; status?: "pending" | "delivered" | "failed" }, options?: Options): Promise<{
      object: "list";
      has_more: boolean;
      data: Delivery[];
    }>;
    /** The same, one by one through every page. */
    eachDelivery(id: string, query?: { limit?: number; after?: string; before?: string; status?: "pending" | "delivered" | "failed" }, options?: Options): AsyncGenerator<Delivery, void, undefined>;
    /** Send again all that failed since a time. Permission: `cpaas.webhooks.manage`. */
    recover(id: string, body: {
      /** All that failed after this time, with the zone. */
      since: string;
    }, options?: Options): Promise<{
      count: number;
    }>;
    /** Send one again. With the same `webhook-id`, so your app can tell it has had it. Permission: `cpaas.webhooks.manage`. */
    resendDelivery(id: string, options?: Options): Promise<{
      delivery_id: string;
    }>;
  };
  subaccounts: {
    /** Your sub-accounts. By id, A first. Permission: `cpaas.subaccounts.manage`, of an account key. */
    list(query?: { limit?: number; after?: string; before?: string }, options?: Options): Promise<{
      object: "list";
      has_more: boolean;
      data: Subaccount[];
    }>;
    /** The same, one by one through every page. */
    each(query?: { limit?: number; after?: string; before?: string }, options?: Options): AsyncGenerator<Subaccount, void, undefined>;
    /** Make a sub-account. One for each shop, client or app that sends: its keys, counts, limits and do-not-mail list are its own, and one that is stopped stops no other. Give an `id` of your own: if you did not hear our answer and ask again, the second is refused with `conflict` and no other is made. Permission: `cpaas.subaccounts.manage`, of an account key. */
    create(body: {
      /** What people see in the console. */
      name: string;
      /** Small letters, numbers and -. Made from the name when left out. It is never changed. */
      id?: string;
    }, options?: Options): Promise<SubaccountHealth>;
    /** One sub-account, with its sending health. `health` counts its last few days: how many mails bounced for good and how many people reported spam, and how each rate stands: `good`, `watch`, `high`, or `stop`, at which its sending is stopped. Permission: `cpaas.subaccounts.manage`, of an account key. */
    get(id: string, options?: Options): Promise<SubaccountHealth>;
    /** Rename it, stop it or start it again. While stopped it accepts no new mail, and mail already waiting stays until it is started again. A sub-account paused by Zivyaa is not started from here. Permission: `cpaas.subaccounts.manage`, of an account key. */
    update(id: string, body?: {
      /** What people see in the console. */
      name?: string;
      /** false: stopped, and its keys send nothing. true: started again. */
      active?: boolean;
    }, options?: Options): Promise<SubaccountHealth>;
  };
  keys: {
    /** The keys of a sub-account. Never the keys themselves. Permission: `cpaas.keys.manage`, of an account key. */
    list(id: string, options?: Options): Promise<{
      object: "list";
      has_more: boolean;
      data: Key[];
    }>;
    /** Make an API key for it. To change a key: make a new one, move your app to it, then revoke the old one. An account key is made only in the console. Permission: `cpaas.keys.manage`, of an account key. */
    create(id: string, body: {
      /** What it is for, so you know it again in the console. */
      name: string;
      /** `cpaas.email.send`: Send email through the company’s CPaaS account. `cpaas.verify.use`: Send one-time codes and check them. `cpaas.whatsapp.send`: Send WhatsApp messages from the numbers of its sub-account. `cpaas.logs.read`: See what became of the mail it sent, and the counts. `cpaas.suppressions.manage`: See and change the do-not-mail list of its sub-account. `cpaas.webhooks.manage`: See and change the webhooks of its sub-account. */
      scopes: Array<"cpaas.email.send" | "cpaas.verify.use" | "cpaas.whatsapp.send" | "cpaas.logs.read" | "cpaas.suppressions.manage" | "cpaas.webhooks.manage">;
      /** true: a test key, whose mail goes nowhere. */
      test?: boolean;
      /** Where it may be used from: addresses and ranges. Anywhere when left out. */
      ips?: string[];
    }, options?: Options): Promise<{
      id: string;
      account: string;
      name: string;
      scopes: string[];
      test: boolean;
      key: string;
    }>;
    /** Revoke a key. It stops working at once, for good. Permission: `cpaas.keys.manage`, of an account key. */
    revoke(id: string, key: string, options?: Options): Promise<{
      id: string;
      revoked: true;
    }>;
  };
  domains: {
    /** Your sending domains. By name, A first, each as it was when its DNS was last looked at. Permission: `cpaas.domains.manage`, of an account key. */
    list(query?: { limit?: number; after?: string; before?: string }, options?: Options): Promise<{
      object: "list";
      has_more: boolean;
      data: Domain[];
    }>;
    /** The same, one by one through every page. */
    each(query?: { limit?: number; after?: string; before?: string }, options?: Options): AsyncGenerator<Domain, void, undefined>;
    /** Add a domain. The answer names the DNS records its owner must add. Mail can go from it as soon as it is `proven`; add every record, or much of the mail will land in spam. One you have already is answered as it is. A subdomain of a proven domain needs no proof of its own. Permission: `cpaas.domains.manage`, of an account key. */
    add(body: {
      /** The domain, or a subdomain, that mail is to go from. */
      domain: string;
    }, options?: Options): Promise<Domain>;
    /** One domain, with its records. Permission: `cpaas.domains.manage`, of an account key. */
    get(domain: string, options?: Options): Promise<Domain>;
    /** Remove a domain. Nothing can be sent from it any more. Refused while something else of yours stands on it. Permission: `cpaas.domains.manage`, of an account key. */
    remove(domain: string, options?: Options): Promise<{
      domain: string;
      removed: true;
    }>;
    /** Look at its DNS now. DNS changes can take from a few minutes to 48 hours to show. We also look every night, and the `domain.verified` webhook tells you when all is there. Permission: `cpaas.domains.manage`, of an account key. */
    verify(domain: string, options?: Options): Promise<Domain>;
  };
  templates: {
    /** Your templates. All of them, by name. Every sub-account can send them. Permission: `cpaas.templates.manage`, of an account key. */
    list(options?: Options): Promise<{
      object: "list";
      has_more: boolean;
      data: TemplateLine[];
    }>;
    /** Make a template. It is sent only after it is published. Permission: `cpaas.templates.manage`, of an account key. */
    create(body: {
      /** The name your app sends it by. It is never changed. */
      alias: string;
      /** What people see in the console. */
      name: string;
      /** With marks such as {{number}} where something changes. */
      subject: string;
      /** The mail as HTML, with its marks. Give this or `text`. */
      html?: string;
      /** The plain words. Made from `html` when left out. */
      text?: string;
      /** Example values, for the preview in the console. */
      samples?: Record<string, unknown>;
    }, options?: Options): Promise<Template>;
    /** One template, with its words. Permission: `cpaas.templates.manage`, of an account key. */
    get(id: string, query?: { version?: number }, options?: Options): Promise<Template>;
    /** Write new words. Give all the words: they take the place of those before. They are kept as a version that is not live until you publish it; what is live goes on being sent. Permission: `cpaas.templates.manage`, of an account key. */
    update(id: string, body: {
      /** What people see in the console. */
      name?: string;
      /** With marks such as {{number}} where something changes. */
      subject: string;
      /** The mail as HTML, with its marks. Give this or `text`. */
      html?: string;
      /** The plain words. Made from `html` when left out. */
      text?: string;
      /** Example values, for the preview in the console. */
      samples?: Record<string, unknown>;
      /** The `saved_at` you last read. If someone has changed the template since, yours is refused with `conflict`. */
      saved_at?: string;
    }, options?: Options): Promise<Template>;
    /** Remove a template. Mail that names it is refused from then on. Permission: `cpaas.templates.manage`, of an account key. */
    remove(id: string, options?: Options): Promise<{
      id: string;
      removed: true;
    }>;
    /** Make a version live. The newest, or an older one again. Permission: `cpaas.templates.manage`, of an account key. */
    publish(id: string, body?: {
      /** The newest when left out. */
      version?: number;
    }, options?: Options): Promise<Template>;
  };
  contacts: {
    /** Your contacts. Newest first. Permission: `cpaas.broadcasts.manage`, of an account key. */
    list(query?: { limit?: number; after?: string; before?: string; search?: string; segment?: string }, options?: Options): Promise<{
      object: "list";
      has_more: boolean;
      data: Contact[];
    }>;
    /** The same, one by one through every page. */
    each(query?: { limit?: number; after?: string; before?: string; search?: string; segment?: string }, options?: Options): AsyncGenerator<Contact, void, undefined>;
    /** Add a contact. With an address, a WhatsApp number, or both. They have agreed to nothing until you say so with `/consent`. An address or number that is there already is refused with `conflict`: change that contact. Permission: `cpaas.broadcasts.manage`, of an account key. */
    create(body?: {
      /** One contact for one address. It is never changed: what they agreed to was said for that address. A contact without one may be given one later. */
      email?: string;
      /** Their WhatsApp number with its country code (+91 98111 11111). Never changed, like the address; one may be added to a contact without one. */
      phone?: string;
      /** Their first name. */
      first_name?: string;
      /** Their last name. */
      last_name?: string;
      /** Values of your own fields, by their key. null or empty takes one away. */
      properties?: Record<string, string | number | null>;
    }, options?: Options): Promise<ContactFull>;
    /** One contact, with every yes and no. Permission: `cpaas.broadcasts.manage`, of an account key. */
    get(id: string, options?: Options): Promise<ContactFull>;
    /** Change a contact. Give only what changes. An address or a number may be added where there is none; one there is never changed. Permission: `cpaas.broadcasts.manage`, of an account key. */
    update(id: string, body?: {
      /** One contact for one address. It is never changed: what they agreed to was said for that address. A contact without one may be given one later. */
      email?: string;
      /** Their WhatsApp number with its country code (+91 98111 11111). Never changed, like the address; one may be added to a contact without one. */
      phone?: string;
      /** Their first name. */
      first_name?: string;
      /** Their last name. */
      last_name?: string;
      /** Values of your own fields, by their key. null or empty takes one away. */
      properties?: Record<string, string | number | null>;
    }, options?: Options): Promise<ContactFull>;
    /** Remove a contact. With what they agreed to. If they are on the do-not-mail list, they stay on it. Permission: `cpaas.broadcasts.manage`, of an account key. */
    remove(id: string, options?: Options): Promise<{
      id: string;
      removed: true;
    }>;
    /** Write down a yes or a no. For mail or for WhatsApp, apart. Every change is kept with its time and source. The unsubscribe link in a broadcast writes a no by itself; on WhatsApp, so do Meta’s own “stop offers” setting and your stop words. Permission: `cpaas.broadcasts.manage`, of an account key. */
    setConsent(id: string, body: {
      /** Which channel they said it for. A marketing template on WhatsApp needs a yes here (`no_opt_in`). */
      channel?: "email" | "whatsapp";
      /** marketing: offers and news. service: news about something they use. */
      purpose: "marketing" | "service";
      /** true: they agreed. false: they said no. */
      given: boolean;
      /** Where they said it. */
      source: string;
    }, options?: Options): Promise<ContactFull>;
    /** Your own fields. Permission: `cpaas.broadcasts.manage`, of an account key. */
    listFields(options?: Options): Promise<{
      object: "list";
      has_more: boolean;
      data: ContactField[];
    }>;
    /** Add a field. Permission: `cpaas.broadcasts.manage`, of an account key. */
    createField(body: {
      /** As a template will name it. */
      key: string;
      /** What it holds. */
      kind?: "text" | "number";
    }, options?: Options): Promise<ContactField>;
    /** Remove a field. With what it held for every contact. Permission: `cpaas.broadcasts.manage`, of an account key. */
    removeField(key: string, options?: Options): Promise<{
      key: string;
      removed: true;
    }>;
  };
  segments: {
    /** Your segments. Permission: `cpaas.broadcasts.manage`, of an account key. */
    list(options?: Options): Promise<{
      object: "list";
      has_more: boolean;
      data: Segment[];
    }>;
    /** Make a segment. Permission: `cpaas.broadcasts.manage`, of an account key. */
    create(body: {
      /** What you call it. */
      name: string;
    }, options?: Options): Promise<Segment>;
    /** Rename a segment. Permission: `cpaas.broadcasts.manage`, of an account key. */
    update(id: string, body: {
      /** What you call it. */
      name: string;
    }, options?: Options): Promise<Segment>;
    /** Remove a segment. Its contacts stay. Refused with `conflict` while a scheduled broadcast is to go to it. Permission: `cpaas.broadcasts.manage`, of an account key. */
    remove(id: string, options?: Options): Promise<{
      id: string;
      removed: true;
    }>;
    /** Put contacts in, or take them out. Permission: `cpaas.broadcasts.manage`, of an account key. */
    changeContacts(id: string, body?: {
      /** Contacts to add, by id or address. */
      add?: string[];
      /** Contacts to remove, by id or address. */
      remove?: string[];
    }, options?: Options): Promise<{
      id: string;
      added: number;
      removed: number;
    }>;
  };
  broadcasts: {
    /** Your broadcasts. Newest first. Permission: `cpaas.broadcasts.manage`, of an account key. */
    list(query?: { limit?: number; after?: string; before?: string; channel?: "email" | "whatsapp" }, options?: Options): Promise<{
      object: "list";
      has_more: boolean;
      data: Broadcast[];
    }>;
    /** The same, one by one through every page. */
    each(query?: { limit?: number; after?: string; before?: string; channel?: "email" | "whatsapp" }, options?: Options): AsyncGenerator<Broadcast, void, undefined>;
    /** Write a broadcast. A draft: nothing goes until you send it. `checks` says what is still missing. Permission: `cpaas.broadcasts.manage`, of an account key. */
    create(body: {
      /** For you; the people do not see it. */
      name: string;
      /** Given when it is written; a broadcast keeps it. */
      channel?: "email" | "whatsapp";
      /** A WhatsApp broadcast: the number and the approved template. `from`, `reply_to`, `template`, `fields` and `purpose` are for mail; a template says itself what it is for (MARKETING: only those who said yes on WhatsApp; UTILITY: everyone who has not said no). It goes as fast as Meta’s messaging limit lets it; the rest wait. */
      whatsapp?: BroadcastWhatsapp;
      /** The sub-account it goes from. */
      account?: string;
      /** Only contacts who agreed to this get it. */
      purpose?: "marketing" | "service";
      /** On a proven domain that has a DMARC record. */
      from?: string;
      /** Where answers go, when not to `from`. */
      reply_to?: string | null;
      /** The id or alias of a published template. Its words are fixed when you send or schedule. */
      template?: string | null;
      /** Only the contacts in it. null: all contacts. */
      segment?: string | null;
      /** What each mark of the template is filled with. */
      fields?: Record<string, unknown>;
    }, options?: Options): Promise<BroadcastFull>;
    /** One broadcast, with its checks or its report. Permission: `cpaas.broadcasts.manage`, of an account key. */
    get(id: string, options?: Options): Promise<BroadcastFull>;
    /** Change a draft. Give only what changes; `fields` are given whole. Permission: `cpaas.broadcasts.manage`, of an account key. */
    update(id: string, body?: {
      /** For you; the people do not see it. */
      name?: string;
      /** Given when it is written; a broadcast keeps it. */
      channel?: "email" | "whatsapp";
      /** A WhatsApp broadcast: the number and the approved template. `from`, `reply_to`, `template`, `fields` and `purpose` are for mail; a template says itself what it is for (MARKETING: only those who said yes on WhatsApp; UTILITY: everyone who has not said no). It goes as fast as Meta’s messaging limit lets it; the rest wait. */
      whatsapp?: BroadcastWhatsapp;
      /** The sub-account it goes from. */
      account?: string;
      /** Only contacts who agreed to this get it. */
      purpose?: "marketing" | "service";
      /** On a proven domain that has a DMARC record. */
      from?: string;
      /** Where answers go, when not to `from`. */
      reply_to?: string | null;
      /** The id or alias of a published template. Its words are fixed when you send or schedule. */
      template?: string | null;
      /** Only the contacts in it. null: all contacts. */
      segment?: string | null;
      /** What each mark of the template is filled with. */
      fields?: Record<string, unknown>;
    }, options?: Options): Promise<BroadcastFull>;
    /** Remove a draft. Permission: `cpaas.broadcasts.manage`, of an account key. */
    remove(id: string, options?: Options): Promise<{
      id: string;
      removed: true;
    }>;
    /** Send it, now or at a time. Refused with `conflict`, saying why, when a check stops it. Each contact gets a mail of their own, once. If credit or the day's limit runs out on the way it waits, `waiting_reason` says for what, and goes on by itself; when nothing could go for 3 days it is ended. Permission: `cpaas.broadcasts.manage`, of an account key. */
    send(id: string, body?: {
      /** At most 30 days ahead; at once when left out. */
      send_at?: string;
    }, options?: Options): Promise<BroadcastFull>;
    /** Take it back, or stop it. A scheduled one is a draft again. One on its way stops: what has gone cannot be called back, and the rest are not sent it. Permission: `cpaas.broadcasts.manage`, of an account key. */
    cancel(id: string, options?: Options): Promise<BroadcastFull>;
    /** Whom it was for, and what became of each. Permission: `cpaas.broadcasts.manage`, of an account key. */
    listRecipients(id: string, query?: { limit?: number; after?: string; before?: string; outcome?: "waiting" | "sent" | "delivered" | "read" | "bounced" | "complained" | "failed" | "skipped" }, options?: Options): Promise<{
      object: "list";
      has_more: boolean;
      data: BroadcastRecipient[];
    }>;
    /** The same, one by one through every page. */
    eachRecipients(id: string, query?: { limit?: number; after?: string; before?: string; outcome?: "waiting" | "sent" | "delivered" | "read" | "bounced" | "complained" | "failed" | "skipped" }, options?: Options): AsyncGenerator<BroadcastRecipient, void, undefined>;
  };
  verify: {
    /** Your services. All of them, by id. A service is how the codes of one app look and behave; every sub-account can send by it. Permission: `cpaas.verify.manage`, of an account key. */
    listServices(options?: Options): Promise<{
      object: "list";
      has_more: boolean;
      data: VerifyService[];
    }>;
    /** Make a service. Permission: `cpaas.verify.manage`, of an account key. */
    createService(body: {
      /** Small letters, numbers and -. It is part of the address you send to, and is never changed. */
      id: string;
      /** What the person reads: "482913 is your Meri Dukaan code". */
      name: string;
      /** The address the codes come from, on a proven domain of yours. */
      from?: string;
      /** How many digits. */
      code_length?: number;
      /** How long a code can be used. */
      minutes?: number;
      /** After this many wrong codes it is denied. */
      tries?: number;
      /** The language of our words. */
      language?: "en" | "hi";
      /** The alias of a published template of yours, in place of our words. Its marks can be {{code}}, which it must have, {{name}} and {{minutes}}. */
      template?: string | null;
      /** The most codes in an hour for one `visitor_ip`. null: no such limit. */
      per_visitor?: number | null;
      /** To send codes on WhatsApp: one of your numbers and its approved Authentication template (Meta: a code goes on WhatsApp only in one). null: by mail only. */
      whatsapp?: VerifyWhatsapp;
      /** A code WhatsApp could not deliver goes again by mail — the same code — to the `fallback_email` your app gave with it. Needs `from` and `whatsapp`. */
      email_fallback?: boolean;
    }, options?: Options): Promise<VerifyService>;
    /** One service. Permission: `cpaas.verify.manage`, of an account key. */
    getService(id: string, options?: Options): Promise<VerifyService>;
    /** Change a service. Give only what changes. A code already sent keeps its length, its time and its tries. Permission: `cpaas.verify.manage`, of an account key. */
    updateService(id: string, body?: {
      /** What the person reads: "482913 is your Meri Dukaan code". */
      name?: string;
      /** The address the codes come from, on a proven domain of yours. */
      from?: string;
      /** How many digits. */
      code_length?: number;
      /** How long a code can be used. */
      minutes?: number;
      /** After this many wrong codes it is denied. */
      tries?: number;
      /** The language of our words. */
      language?: "en" | "hi";
      /** The alias of a published template of yours, in place of our words. Its marks can be {{code}}, which it must have, {{name}} and {{minutes}}. */
      template?: string | null;
      /** The most codes in an hour for one `visitor_ip`. null: no such limit. */
      per_visitor?: number | null;
      /** To send codes on WhatsApp: one of your numbers and its approved Authentication template (Meta: a code goes on WhatsApp only in one). null: by mail only. */
      whatsapp?: VerifyWhatsapp;
      /** A code WhatsApp could not deliver goes again by mail — the same code — to the `fallback_email` your app gave with it. Needs `from` and `whatsapp`. */
      email_fallback?: boolean;
    }, options?: Options): Promise<VerifyService>;
    /** Remove a service. Codes it has sent can no longer be checked. Permission: `cpaas.verify.manage`, of an account key. */
    removeService(id: string, options?: Options): Promise<{
      id: string;
      removed: true;
    }>;
    /** Send a code. Ask again and, while the last code can still be used, the same one is sent. At most 5 mails for one code, 30 seconds apart; after too many wrong codes the address waits until that code's time is over. On WhatsApp it goes as any WhatsApp message of yours does (`GET /v1/whatsapp/messages` shows it, with the code hidden). Each of these is refused with `limit_reached`, and Retry-After says how long to wait. No Idempotency-Key is needed. The code is never in our answer or in any log. A test key sends nothing: its code is always 424242 (the digits 42 repeated, as long as the service's codes are). Permission: `cpaas.verify.use`. */
    send(id: string, body: {
      /** The person’s address, or on WhatsApp their number with its country code (+919811111111). */
      to: string;
      /** How it goes. whatsapp: in the service’s Authentication template, from its number. */
      channel?: "email" | "whatsapp";
      /** On WhatsApp: where the same code goes by mail if WhatsApp cannot deliver it, when the service has `email_fallback`. Check it by the number all the same. */
      fallback_email?: string;
      /** The internet address of whoever asked in your app. Counted against the service’s `per_visitor`; kept only as a hash. */
      visitor_ip?: string;
    }, options?: Options): Promise<Verification>;
    /** Check what the person typed. Let them in only when `valid` is true. A right code works once. When `status` is `denied`, too many wrong ones were tried. `not_found`: no code is waiting for this address, so ask for a new one. Permission: `cpaas.verify.use`. */
    check(id: string, body: {
      /** The address or the WhatsApp number the code was sent to. */
      to: string;
      /** What they typed, as text. Spaces and - are ignored. */
      code: string;
    }, options?: Options): Promise<Check>;
  };
  whatsapp: {
    /** Send one WhatsApp message. From a connected number of this key’s sub-account. Text, files, Flows and call requests go only within 24 hours of the person’s last message to that number (Meta’s customer service window); at any time, an approved template. The answer is at once: the message waits its turn to go to Meta, and webhooks or GET say what became of it. A live message costs one message of WhatsApp credit, held now, taken once Meta says it was delivered, given back if it fails; without enough the answer is `402`. Needs the WhatsApp permission. Permission: `cpaas.whatsapp.send`. */
    send(body: WhatsappSend, options?: SendOptions): Promise<{
      id: string;
      /** delivered only for a test key, whose message goes nowhere */
      status: "queued" | "delivered";
      test: boolean;
    }>;
    /** The WhatsApp messages of this key’s sub-account. Sent and received, newest first. A live key sees live ones, a test key test ones. Needs the logs permission. Permission: `cpaas.logs.read`. */
    list(query?: { limit?: number; after?: string; before?: string; direction?: "inbound" | "outbound"; status?: "queued" | "accepted" | "held" | "sent" | "delivered" | "read" | "failed" | "received"; to?: string; account?: string }, options?: Options): Promise<{
      object: "list";
      has_more: boolean;
      data: WhatsappMessage[];
    }>;
    /** The same, one by one through every page. */
    each(query?: { limit?: number; after?: string; before?: string; direction?: "inbound" | "outbound"; status?: "queued" | "accepted" | "held" | "sent" | "delivered" | "read" | "failed" | "received"; to?: string; account?: string }, options?: Options): AsyncGenerator<WhatsappMessage, void, undefined>;
    /** One WhatsApp message, with each step of its journey. Permission: `cpaas.logs.read`. */
    get(id: string, options?: Options): Promise<WhatsappMessage & {
      events: WhatsappEvent[];
    }>;
    /** The file of a message that came in. A link that works for five minutes. Permission: `cpaas.logs.read`. */
    getMedia(id: string, options?: Options): Promise<{
      url: string;
      expires_at: string;
      mime_type: string | null;
      filename: string | null;
    }>;
    /** Show the person "typing…" while you write the answer. On a message the person sent, while the chat’s 24-hour window is open: Meta marks it read (blue ticks) and shows "typing…" for 25 seconds, or until your answer goes. Ask again while you still write. Not a message: nothing is kept or charged. A test key’s is checked and goes nowhere. Needs the WhatsApp permission. Permission: `cpaas.whatsapp.send`. */
    showTyping(id: string, options?: Options): Promise<{
      id: string;
      typing: boolean;
      until: string;
      test: boolean;
    }>;
    /** Your WhatsApp numbers, as Meta rates them. The connected numbers this key may send from, each with Meta’s quality rating (`quality`: GREEN, YELLOW, RED; NA until rated) and Meta’s status of it, read from Meta every hour, and the messaging limit of its WhatsApp account — how many different people it may start chats with in 24 hours (`per_day`; -1: no limit) — with what Meta has restricted. Changes come by the `whatsapp.number.*` and `whatsapp.account.*` webhooks. Needs the logs permission. Permission: `cpaas.logs.read`. */
    listNumbers(query?: { account?: string }, options?: Options): Promise<{
      object: "list";
      has_more: boolean;
      data: Array<{
        id: string;
        phone: string;
        phone_number_id: string;
        waba_id: string;
        account: string;
        quality: string | null;
        status: string | null;
        throughput: string | null;
        checked_at: string | null;
        limit: string | null;
        per_day: number | null;
        restrictions: Array<{
          type: string;
          until: string | null;
        }>;
      }>;
    }>;
    /** The WhatsApp templates you may send. Those of the WhatsApp accounts of this key’s numbers, by name — all of them (Meta allows 250 an account). `fill` says what a send must give for each. Meta’s changes come by the `whatsapp.template.*` webhooks. Needs the logs permission. Permission: `cpaas.logs.read`. */
    listTemplates(query?: { status?: string; name?: string; language?: string; account?: string }, options?: Options): Promise<{
      object: "list";
      has_more: boolean;
      data: WhatsappTemplate[];
    }>;
    /** One WhatsApp template. Permission: `cpaas.logs.read`. */
    getTemplate(id: string, options?: Options): Promise<WhatsappTemplate>;
    /** A WhatsApp template’s days: sent, delivered, read, clicks, cost. As Meta counts them (UTC days), copied every night and kept 400 days. Meta counts reads and clicks for 7 days after a message, so the last week still moves. Empty until your company turns template analytics on for the WhatsApp account in the console (Templates). `cost` is in `currency`, the WhatsApp account’s. Needs the logs permission. Permission: `cpaas.logs.read`. */
    templateAnalytics(id: string, query?: { from?: string; to?: string }, options?: Options): Promise<{
      object: "list";
      has_more: boolean;
      template_id: string;
      from: string;
      to: string;
      /** Whether template analytics is on for the template’s WhatsApp account. */
      analytics_on: boolean;
      currency: string | null;
      data: {
        day: string;
        sent: number;
        delivered: number;
        read: number;
        /** Clicks by button: `url_button`, `unique_url_button`, `quick_reply_button`. Missing when the company turned click counting off for the template. */
        clicked: {
          type: string;
          button: string;
          count: number;
        }[];
        /** `amount_spent`, `cost_per_delivered`, `cost_per_url_button_click`. */
        cost: Record<string, number>;
      }[];
    }>;
    /** Your WhatsApp Flows. The Flows of the WhatsApp accounts of this key’s numbers, by name. Only a PUBLISHED one is sent (type `flow`, or a template’s Flow button). Made, changed and published in the CPaaS console (WhatsApp → Flows); Meta’s changes come by the `whatsapp.flow.*` webhooks. Needs the logs permission. Permission: `cpaas.logs.read`. */
    listFlows(query?: { status?: "DRAFT" | "PUBLISHED" | "DEPRECATED" | "BLOCKED" | "THROTTLED"; account?: string }, options?: Options): Promise<{
      object: "list";
      has_more: boolean;
      data: WhatsappFlow[];
    }>;
    /** One WhatsApp Flow. Permission: `cpaas.logs.read`. */
    getFlow(id: string, options?: Options): Promise<WhatsappFlow>;
    /** The orders your WhatsApp numbers sent. Each order sent (type `order`, or a template with a Review and Pay button), newest first, with its status and its payment as last known. The money goes from the person to your own payment gateway account, never through Zivyaa. A test key keeps no orders. Needs the logs permission. Permission: `cpaas.logs.read`. */
    listOrders(query?: { limit?: number; after?: string; before?: string; reference_id?: string; status?: "pending" | "processing" | "partially_shipped" | "shipped" | "completed" | "canceled"; account?: string }, options?: Options): Promise<{
      object: "list";
      has_more: boolean;
      data: WhatsappOrder[];
    }>;
    /** The same, one by one through every page. */
    eachOrders(query?: { limit?: number; after?: string; before?: string; reference_id?: string; status?: "pending" | "processing" | "partially_shipped" | "shipped" | "completed" | "canceled"; account?: string }, options?: Options): AsyncGenerator<WhatsappOrder, void, undefined>;
    /** One WhatsApp order, its payment asked of Meta. By its `id` or your `reference_id`. An order paid through a payment configuration has its payment asked of Meta’s lookup as well (Meta: never trust the webhook alone). An order paid by your UPI link: your gateway tells you the payment; WhatsApp does not. Needs the logs permission. Permission: `cpaas.logs.read`. */
    getOrder(id: string, options?: Options): Promise<WhatsappOrder & {
      items: Record<string, unknown>[];
      totals: Record<string, unknown> | null;
    }>;
    /** Move a WhatsApp order: processing, shipped, completed, canceled. Meta’s order status message: the person sees it on the order in WhatsApp. From pending to any; completed and canceled are its end; a paid order is refunded, not canceled. Needs the WhatsApp permission. Permission: `cpaas.whatsapp.send`. */
    moveOrder(id: string, body: {
      /** Where the order is now; canceled only before it is paid. */
      status: "processing" | "partially_shipped" | "shipped" | "completed" | "canceled";
      /** What the person sees under the status (Meta: 120). */
      note?: string;
      /** The message’s words (default: the note, or "Your order … is …"). */
      body?: string;
    }, options?: Options): Promise<WhatsappOrder>;
    /** Your WhatsApp payment configurations. Your payment gateway accounts linked to the WhatsApp accounts of this key’s numbers (Meta’s payment configurations), by name — what `order.payment.configuration` names. Linked in the CPaaS console (WhatsApp → Payments); Meta’s changes come by `whatsapp.payment_configuration.updated`. Needs the logs permission. Permission: `cpaas.logs.read`. */
    listPaymentConfigurations(query?: { account?: string }, options?: Options): Promise<{
      object: "list";
      has_more: boolean;
      data: Array<{
        name: string;
        waba_id: string;
        provider: string | null;
        status: "active" | "needs_connecting" | "needs_testing" | "unknown";
        updated_at: string | null;
      }>;
    }>;
    /** Your WhatsApp catalogues. The catalogues connected to the WhatsApp accounts of this key’s numbers, by Meta’s id — what `product.catalog_id` and `product_list.catalog_id` name. The products themselves are in your catalogue at Meta (Commerce Manager). Added in the CPaaS console (WhatsApp → Catalogue). Needs the logs permission. Permission: `cpaas.logs.read`. */
    listCatalogs(query?: { account?: string }, options?: Options): Promise<{
      object: "list";
      has_more: boolean;
      data: Array<{
        /** Meta’s id of the catalogue. */
        catalog_id: string;
        /** The WhatsApp account it is connected to. */
        waba_id: string;
        /** Its name, as Meta or your admin gave it. */
        name: string | null;
        /** `meta`: read from or connected at Meta; `typed`: written down by your admin. */
        source: "meta" | "typed";
      }>;
    }>;
    /** The carts people sent from your catalogue. Each cart a person sent from your catalogue on WhatsApp (Meta’s `order` message), newest first; each also comes by `whatsapp.cart.received`. Answer one with an order to pay for (type `order`). Needs the logs permission. Permission: `cpaas.logs.read`. */
    listCarts(query?: { limit?: number; after?: string; before?: string; answered?: "true" | "false"; account?: string }, options?: Options): Promise<{
      object: "list";
      has_more: boolean;
      data: WhatsappCart[];
    }>;
    /** The same, one by one through every page. */
    eachCarts(query?: { limit?: number; after?: string; before?: string; answered?: "true" | "false"; account?: string }, options?: Options): AsyncGenerator<WhatsappCart, void, undefined>;
    /** What Meta counted and charged for your WhatsApp accounts, by day. Meta’s pricing analytics for the WhatsApp accounts of the key’s sub-account, copied every night and kept 400 days: messages and `cost` by UTC day, country, pricing category (marketing, utility, authentication, service …) and type (`regular` is charged; `free_customer_service`, `free_entry_point` are not). `cost` is Meta’s approximate figure in `currency`, the WhatsApp account’s; null for an account on a Solution Partner’s credit line, for which Meta gives none. Days after `settled_through` may still move. Needs the logs permission. Permission: `cpaas.logs.read`. */
    costs(query?: { from?: string; to?: string }, options?: Options): Promise<{
      object: "list";
      has_more: boolean;
      from: string;
      to: string;
      /** Up to this day the figures no longer move. */
      settled_through: string;
      data: Array<{
        whatsapp_account: string;
        day: string;
        country: string | null;
        category: string;
        type: string;
        messages: number;
        cost: number | null;
        currency: string | null;
      }>;
    }>;
  };
}
