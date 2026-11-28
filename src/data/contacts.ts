export type SocialChannel = {
  id: string;
  name: string;
  url: string;
  handle?: string;
};

const demoLabel = "Demo · reemplazar por el perfil oficial de Avimapa";

// Los enlaces abren las páginas generales de las plataformas, no perfiles de Avimapa.
export const socialChannels: SocialChannel[] = [
  { id: "facebook", name: "Facebook", url: "https://www.facebook.com/profile.php?id=61597097515420", handle: "Avimapa" },
  { id: "instagram", name: "Instagram", url: "https://www.instagram.com/", handle: demoLabel },
  { id: "whatsapp", name: "WhatsApp", url: "https://www.whatsapp.com/", handle: demoLabel },
  { id: "tiktok", name: "TikTok", url: "https://www.tiktok.com/", handle: demoLabel },
  // { id: "youtube", name: "YouTube", url: "https://www.youtube.com/", handle: demoLabel },
  // { id: "x", name: "X", url: "https://x.com/", handle: demoLabel },
  // { id: "threads", name: "Threads", url: "https://www.threads.net/", handle: demoLabel },
  // { id: "telegram", name: "Telegram", url: "https://telegram.org/", handle: demoLabel },
  // { id: "messenger", name: "Messenger", url: "https://www.messenger.com/", handle: demoLabel },
  // { id: "linkedin", name: "LinkedIn", url: "https://www.linkedin.com/", handle: demoLabel },
  // { id: "pinterest", name: "Pinterest", url: "https://www.pinterest.com/", handle: demoLabel },
  // { id: "snapchat", name: "Snapchat", url: "https://www.snapchat.com/", handle: demoLabel },
  // { id: "discord", name: "Discord", url: "https://discord.com/", handle: demoLabel },
  // { id: "twitch", name: "Twitch", url: "https://www.twitch.tv/", handle: demoLabel },
  // { id: "reddit", name: "Reddit", url: "https://www.reddit.com/", handle: demoLabel },
  // { id: "bluesky", name: "Bluesky", url: "https://bsky.app/", handle: demoLabel },
  // { id: "kwai", name: "Kwai", url: "https://www.kwai.com/", handle: demoLabel },
  // { id: "mastodon", name: "Mastodon", url: "https://joinmastodon.org/", handle: demoLabel },
  // { id: "viber", name: "Viber", url: "https://www.viber.com/", handle: demoLabel },
  // { id: "signal", name: "Signal", url: "https://signal.org/", handle: demoLabel },
  // { id: "wechat", name: "WeChat", url: "https://www.wechat.com/", handle: demoLabel },
  // { id: "line", name: "LINE", url: "https://line.me/", handle: demoLabel },
];

export const contactDetails = {
  email: "",
  phone: "",
  address: "",
};
