export type PortfolioItem = {
  id: number;
  category: "web" | "it" | "installation";
  title: string;
  description: string;
  images: string[];
  link?: string;
  product?: {
    name: string;
    url: string;
    note?: string;
  };
};

export const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    category: "web",
    title: "My Peronal Portfolio",
    description: "This is my personal portfolio website built with Next.js and Tailwind CSS.",
    images: [
        "/portfolio/personal/img1.png", 
        "/portfolio/personal/img2.png",
        "/portfolio/personal/img3.png",
    ],
    link: "https://eranda-portfolio.vercel.app/",
  },
  {
    id: 2,
    category: "installation",
    title: "Dashcam Installation & Setup (Front + Rear)",
    description: "2017 Honda HR-V dashcam installation and setup. Includes front and rear dashcams, wiring, and configuration.",
    images: [
        "/portfolio/dashcam-installs/2017-honda-hrv/img1.webp",
        "/portfolio/dashcam-installs/2017-honda-hrv/img2.webp",
        "/portfolio/dashcam-installs/2017-honda-hrv/img3.webp",
        "/portfolio/dashcam-installs/2017-honda-hrv/img5.webp",
        "/portfolio/dashcam-installs/2017-honda-hrv/img6.webp",
        "/portfolio/dashcam-installs/2017-honda-hrv/img7.webp",
    ],
  },
  {
  id: 3,
  category: "installation",
  title: "Dashcam Installation & Setup (Front + Rear)",
  description:"2020 BMW X5 dashcam and radar detector installation. Front and rear dashcams wired in cleanly with full configuration, and no visible wires.",
  product: {
    name: "70mai A810S 4K Dash Cam, Front and Rear, STARVIS 2, 128GB Card Included",
    url: "https://link.amazon/B01SU5vED",
    note: "Installed in this project",
  },
    images: [
        "/portfolio/dashcam-installs/2020-bmw-x5/img1.webp",
        "/portfolio/dashcam-installs/2020-bmw-x5/img2.webp",
        "/portfolio/dashcam-installs/2020-bmw-x5/img3.webp",
        "/portfolio/dashcam-installs/2020-bmw-x5/img5.webp",
        "/portfolio/dashcam-installs/2020-bmw-x5/img6.webp",
        "/portfolio/dashcam-installs/2020-bmw-x5/img7.webp",
        "/portfolio/dashcam-installs/2020-bmw-x5/img8.webp",
        "/portfolio/dashcam-installs/2020-bmw-x5/img9.webp",
        "/portfolio/dashcam-installs/2020-bmw-x5/img10.webp",
    ],
  },
  {
  id: 4,
  category: "it",
  title: "Adware Removal",
  description:"Customer unknowingly installed an app on their phone that kept showing pop-up ads and changed their browser homepage. Removed the unwanted app, reset the browser settings, and restored the phone to normal.",
  images: [
        "/portfolio/tech-support/client1/img1.webp",
        "/portfolio/tech-support/client1/img2.webp",
        "/portfolio/tech-support/client1/img3.webp",
        "/portfolio/tech-support/client1/img5.webp",
    ],
  },
  {
  id: 5,
  category: "it",
  title: "HP Printer Firmware Repair",
  description:"HP printer with crashed firmware that could no longer print or scan. Updated the firmware to the latest version and cleared the stuck print jobs in the queue so it stopped jamming. Printer is back to printing and scanning normally.",
  images: [
        "/portfolio/tech-support/client2/img1.webp",
        "/portfolio/tech-support/client2/img2.webp",
        "/portfolio/tech-support/client2/img3.webp",
        "/portfolio/tech-support/client2/img5.webp",
        "/portfolio/tech-support/client2/img6.webp",
    ],
  },
  



];