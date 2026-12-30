/* Product copy in English and Persian. */
function tool(id,name,repo,line,about) {
  return {id,name,repo,line,about,facts:[],state:id==="plugins" ? ["Source available","کد در دسترس است"] : ["In work","در حال کار"]};
}
export const products = [
  { id: "man", name: "ARX Man", repo: "arx-man", img: ["man.png", 1440, 900], state: ["Early", "ابتدای راه"],
    line: ["The assistant that lives on your own computer.", "دستیاری که روی رایانهٔ خودتان زندگی می‌کند."],
    about: ["It looks at your computer, asks what you need and brings a model that fits. Then it works for you, and asks before it changes anything.", "رایانهٔ شما را نگاه می‌کند، می‌پرسد چه لازم دارید و مدلی می‌آورد که جا بشود. بعد برایتان کار می‌کند و پیش از هر تغییری می‌پرسد."],
    facts: [["Picks the model", "Reads memory, graphics card and disk, then suggests the best one that stays quick.", "انتخاب مدل", "حافظه، کارت گرافیک و دیسک را می‌بیند و بهترین گزینه‌ای را می‌گوید که سریع بماند."], ["Finds any other", "Searches Hugging Face and shows which files fit this computer.", "پیدا کردن بقیه", "در Hugging Face می‌گردد و می‌گوید کدام فایل روی این رایانه جا می‌شود."], ["Never stands still", "When a key runs out or a service fails, the next one answers. The local model is always there.", "همیشه جواب می‌دهد", "وقتی کلیدی تمام شود یا سرویسی قطع شود، بعدی جواب می‌دهد. مدل محلی همیشه هست."], ["Waits for your yes", "Commands, written files and private folders need permission, every time.", "منتظر بلهٔ شماست", "فرمان، نوشتن فایل و پوشه‌های خصوصی هر بار اجازه می‌خواهند."]],
  },
  { id: "os", name: "ARX OS", repo: "arx-os", img: ["os.webp", 1280, 800], state: ["Early", "ابتدای راه"],
    line: ["A desktop with ARX built in.", "میزکاری که ARX درون آن است."],
    about: ["A Debian desktop in black and white that starts from a USB stick. ARX Man, ARX Agent and ARX Code are on the panel, and the installer is on the desktop.", "میزکار سیاه‌وسفید بر پایهٔ دبیان که از روی فلش اجرا می‌شود. ARX Man، ARX Agent و ARX Code روی نوار هستند و نصب‌کننده روی میزکار است."],
    facts: [["ARX Man", "Open the assistant from the desktop.", "ARX Man", "دستیار را از میزکار باز کنید."], ["ARX Code", "Run arxcode in a terminal.", "ARX Code", "در ترمینال arxcode را اجرا کنید."]] },
  { id: "code", name: "ARX Code", repo: "arxcode", img: ["code.png", 1440, 900], state: ["Early", "ابتدای راه"],
    line: ["The coding agent you run.", "ایجنت برنامه‌نویسی که خودتان اجرایش می‌کنید."],
    about: ["It works in the terminal on your machine: reads the project, edits it, runs commands and tests, and shows you what changed.", "در ترمینال رایانهٔ خودتان کار می‌کند: پروژه را می‌خواند، تغییر می‌دهد، فرمان و آزمون اجرا می‌کند و نشان می‌دهد چه عوض شد."],
    facts: [["Your machine", "The code stays where it is.", "روی رایانهٔ شما", "کد همان‌جا که هست می‌ماند."], ["Any model", "Many providers, and models that run locally.", "هر مدلی", "سرویس‌های گوناگون و مدل‌های محلی."], ["Open source", "Read it, change it, build it.", "متن‌باز", "بخوانید، تغییر بدهید، بسازید."]] },
  { id: "ai", name: "ARX AI", repo: "arx-ai", img: ["ai.webp", 1440, 900], state: ["In use, still changing", "قابل استفاده، در حال تغییر"],
    line: ["Your agents, one workspace.", "همهٔ ایجنت‌ها در یک فضای کار."],
    about: ["One window for the agents on your computer. Threads, changes, terminals and approvals stay together, in the browser or as a desktop app.", "یک پنجره برای ایجنت‌های رایانهٔ شما. گفت‌وگو، تغییرها، ترمینال و اجازه‌ها کنار هم می‌مانند، در مرورگر یا به شکل برنامه."],
    facts: [["Side by side", "Run several agents and compare what they did.", "کنار هم", "چند ایجنت را اجرا کنید و نتیجه‌ها را مقایسه کنید."], ["ARX screens inside", "Agents can open the anatomy, map and graph screens.", "صفحه‌های ARX", "ایجنت‌ها می‌توانند آناتومی، نقشه و گراف را باز کنند."], ["No usage reports", "Analytics are off and there is no key for them.", "بدون گزارش", "آمارگیری خاموش است و کلیدی هم برای آن نیست."]] },
  { id: "agent", name: "ARX Agent", img: ["agent.webp", 1440, 900], state: ["Preview, private code", "پیش‌نمایش، کد خصوصی"],
    line: ["Control a shared board with a camera.", "تختهٔ مشترک را با دوربین کنترل کنید."],
    about: ["A camera-first workspace. Point and pinch in the air to move things, look at live data on the globe, and let the agent work the same board.", "فضای کاری که با دوربین شروع می‌شود. با اشارهٔ دست چیزها را جابه‌جا کنید، دادهٔ زنده را روی کره ببینید و همان تخته را به ایجنت بسپارید."],
    facts: [["Hands and eyes", "Control by hand, by gaze or by mouse.", "دست و نگاه", "کنترل با دست، نگاه یا ماوس."], ["Live globe", "Flights and layers on one Earth.", "کرهٔ زنده", "پروازها و لایه‌ها روی یک زمین."], ["Phone as remote", "Pair Android with the desktop.", "گوشی، کنترل از راه دور", "اندروید را به رایانه وصل کنید."]] },
  tool("arena","ARX Arena",null,["Market research","بررسی بازار"],["A workspace for comparing market charts and testing strategies. OS integration is in work.","محیطی برای مقایسهٔ نمودارهای بازار و آزمودن راهبردها. اتصال به میزکار در دست انجام است."]),
  tool("vpn","ARX VPN","arx-vpn",["One app for hard networks","یک برنامه برای شبکه‌های سخت"],["A public app for Android, Windows, Linux and macOS. The network panels are separate. OS integration is in work.","برنامه‌ای عمومی برای اندروید، ویندوز، لینوکس و مک است. پنل‌های مدیریت شبکه جدا هستند. اتصال به میزکار در دست انجام است."]),
  tool("plugins","ARX Plugins","arx-plugins",["Controls for agent tools","ابزارهای کنترل برای دستیارها"],["Connect a coding agent to screens in a running ARX app.","دستیار برنامه‌نویسی را به صفحه‌های برنامهٔ در حال اجرای ARX وصل کنید."]),
  tool("panel","ARX Panel",null,["Server management","مدیریت سرورها"],["A proposed panel for sites and databases.","طرح پنلی برای مدیریت سایت‌ها و پایگاه‌های داده."]),
  tool("model","ARX Model",null,["Offline language model","مدل زبانی آفلاین"],["An experiment in answering questions locally in English and Persian.","آزمایشی برای پاسخ محلی به پرسش‌های فارسی و انگلیسی."]),
  tool("script","ARX Script",null,["Task descriptions","تعریف کارها"],["A proposal for describing tasks and their permissions.","طرح زبانی برای تعریف کارها و مجوزهایشان."])
];
export const credits = [["ARX Code", "OpenCode", "MIT", "https://github.com/anomalyco/opencode"], ["ARX AI", "T3 Code", "MIT", "https://github.com/pingdotgg/t3code"], ["ARX OS", "Debian and live-build", "DFSG free licences", "https://www.debian.org"], ["ARX Model", "Gemma 4 by Google", "Apache 2.0", "https://ai.google.dev/gemma"], ["Type", "Inter, Vazirmatn", "OFL 1.1", "https://openfontlicense.org"]];
