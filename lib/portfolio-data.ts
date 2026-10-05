export interface WebsiteProject {
  id: string;
  name: string;
  url: string;
  screenshot: string;
  description: {
    en: string;
    ar: string;
  };
  altText: string;
}

export interface SystemProject {
  id: string;
  iconType: "justice" | "finance" | "farm";
  title: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  folder: string;
  images: string[];
}

export const websiteProjects: WebsiteProject[] = [
  {
    id: "miladboulis",
    name: "miladboulis.com",
    url: "https://miladboulis.com",
    screenshot: "/assets/websites/miladboulis.com_ (2).webp",
    description: {
      ar: "موقع إلكتروني لمكتب محاماة بالبحر الأحمر يعرض خدمات المكتب وبعض الكتب القانونية.",
      en: "Website for a law office in the Red Sea, showcasing its legal services and selected legal books."
    },
    altText: "Milad Boulis law office website preview"
  },
  {
    id: "standard-elektrik",
    name: "standard-elektrik.de",
    url: "https://standard-elektrik.de",
    screenshot: "/assets/websites/standard-elektrik.de_home.webp",
    description: {
      ar: "موقع إلكتروني لشركة كهرباء في ألمانيا يعرض خدمات الشركة مع إمكانية طلب الخدمة من خلال الموقع.",
      en: "Website for an electrical company in Germany, showcasing its services and allowing customers to request a service directly through the website."
    },
    altText: "Standard Elektrik Germany website preview"
  },
  {
    id: "worldspahurghada",
    name: "worldspahurghada.com",
    url: "https://worldspahurghada.com",
    screenshot: "/assets/websites/worldspahurghada.com_en_.webp",
    description: {
      ar: "موقع إلكتروني لمركز سبا وحمام ومساج وبيوتي صالون بالغردقة، البحر الأحمر، ويمكن للزائر من خلال الموقع حجز جلسة.",
      en: "Website for a spa, Turkish bath, massage, and beauty salon in Hurghada, Red Sea, allowing visitors to book a session directly through the website."
    },
    altText: "World Spa Hurghada website preview"
  },
  {
    id: "paradise-spa-hurghada",
    name: "paradise-spa-hurghada.com",
    url: "https://paradise-spa-hurghada.com",
    screenshot: "/assets/websites/paradise-spa-hurghada.com_.webp",
    description: {
      ar: "موقع إلكتروني لمركز سبا وحمام ومساج وبيوتي صالون بالغردقة، البحر الأحمر، ويمكن للزائر من خلال الموقع حجز جلسة.",
      en: "Website for a spa, Turkish bath, massage, and beauty salon in Hurghada, Red Sea, allowing visitors to book a session directly through the website."
    },
    altText: "Paradise Spa Hurghada website preview"
  },
  {
    id: "egyptianfoodinamerican",
    name: "egyptianfoodinamerican.com",
    url: "https://egyptianfoodinamerican.com",
    screenshot: "/assets/websites/egyptianfoodinamerican.com_ (1).webp",
    description: {
      ar: "موقع إلكتروني لمطعم في الولايات المتحدة الأمريكية لعرض الطعام وطلب الأوردر والدفع من خلال الموقع.",
      en: "Website for a restaurant in the United States, allowing customers to browse the menu, place orders, and pay directly through the website."
    },
    altText: "Egyptian Food in America website preview"
  },
  {
    id: "optics-one-hurghada",
    name: "www.optics-one-hurghada.com",
    url: "https://www.optics-one-hurghada.com",
    screenshot: "/assets/websites/www.optics-one-hurghada.com_en.webp",
    description: {
      ar: "موقع إلكتروني لشركة نظارات في البحر الأحمر لطلب المنتجات بالجملة والقطاعي.",
      en: "Website for an eyewear company in the Red Sea, allowing customers to place wholesale and retail orders."
    },
    altText: "Optics One Hurghada website preview"
  }
];

export const systemProjects: SystemProject[] = [
  {
    id: "legaldesk",
    iconType: "justice",
    title: {
      ar: "سيستم إدارة مكاتب المحاماة",
      en: "Legal Office Management System"
    },
    description: {
      ar: "سيستم إدارة مكاتب المحاماة من أول إضافة الموكل والقضية، ومتابعة الجلسات، والاحتفاظ بملفات القضايا، وإمكانية ترحيل الجلسات، وإدارة فريق العمل وتوزيع المحامين على القضايا، وإنشاء مستخدم بصلاحيات لكل محامي، وإدارة الماليات الخاصة بكل قضية.",
      en: "Legal office management system covering client and case management, hearing tracking, case file storage, hearing rescheduling, team management, assigning lawyers to cases, user accounts with permissions for each lawyer, and financial management for each case."
    },
    folder: "assets/systems/legaldesksystem",
    images: [
      "/assets/systems/legaldesksystem/www.legaldesksystem.com_dashboard (1).webp",
      "/assets/systems/legaldesksystem/www.legaldesksystem.com_cases.webp",
      "/assets/systems/legaldesksystem/www.legaldesksystem.com_cases (1).webp",
      "/assets/systems/legaldesksystem/www.legaldesksystem.com_clients.webp",
      "/assets/systems/legaldesksystem/www.legaldesksystem.com_finances.webp",
      "/assets/systems/legaldesksystem/www.legaldesksystem.com_calendar (2).webp",
      "/assets/systems/legaldesksystem/www.legaldesksystem.com_team (1).webp",
      "/assets/systems/legaldesksystem/www.legaldesksystem.com_archive.webp"
    ]
  },
  {
    id: "erp",
    iconType: "finance",
    title: {
      ar: "سيستم ERP لإدارة المخازن والمبيعات والموردين والمشتريات",
      en: "ERP System for Inventory, Sales, Suppliers and Purchasing"
    },
    description: {
      ar: "سيستم إدارة المنتجات والتصنيفات، وإدارة الموردين، وإدارة العملاء، وفواتير البيع، وإدارة المخازن، ونقاط البيع لكل مخزن، والجرد المالي، والمرتجعات، وإدارة الموظفين، وفتح وغلق الوردية لكل كاشير.",
      en: "ERP system for managing products and categories, suppliers, customers, sales invoices, warehouses, POS terminals for each warehouse, financial inventory, returns, employees, and opening and closing cashier shifts."
    },
    folder: "assets/systems/erp",
    images: [
      "/assets/systems/erp/1.webp",
      "/assets/systems/erp/2.webp",
      "/assets/systems/erp/3.webp",
      "/assets/systems/erp/4.webp",
      "/assets/systems/erp/5.webp",
      "/assets/systems/erp/6.webp",
      "/assets/systems/erp/7.webp",
      "/assets/systems/erp/8.webp",
      "/assets/systems/erp/9.webp",
      "/assets/systems/erp/10.webp",
      "/assets/systems/erp/11.webp",
      "/assets/systems/erp/12.webp"
    ]
  },
  {
    id: "elgo",
    iconType: "farm",
    title: {
      ar: "سيستم إدارة مزرعة الجورجي",
      en: "Elgo Farm Management System"
    },
    description: {
      ar: "سيستم يدير مبيعات مزرعة فاكهة من إدارة التجار، وإدارة العمال ومرتباتهم، والمصروفات، وجرد المبيعات اليومية، ونقطة بيع أساسية، وتقسيم المواسم، وتوريد الماليات.",
      en: "Farm management system for managing fruit farm sales, traders, workers and salaries, expenses, daily sales inventory, a main point of sale, seasonal management, and financial settlements."
    },
    folder: "assets/systems/elgo",
    images: [
      "/assets/systems/elgo/1.webp",
      "/assets/systems/elgo/2.webp",
      "/assets/systems/elgo/3.webp",
      "/assets/systems/elgo/4.webp",
      "/assets/systems/elgo/5.webp",
      "/assets/systems/elgo/6.webp",
      "/assets/systems/elgo/7.webp",
      "/assets/systems/elgo/8.webp",
      "/assets/systems/elgo/9.webp"
    ]
  }
];
