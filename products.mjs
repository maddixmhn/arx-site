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
  { id: "arena", name: "ARX Arena", repo: "arx-arena", live: "https://arx-arena.vercel.app", open: ["Open Arena", "باز کردن Arena"], releases: false, img: ["arena.webp", 1440, 900], state: ["Open to try", "آمادهٔ امتحان"],
    line: ["The market as a game of chess.", "بازار، مثل یک بازی شطرنج."],
    about: ["White is our team, black is the market. Each round asks whether the price goes up or down, and every answer is counted in the open. It is for practice and research and places no orders.", "سفید تیم ماست و سیاه بازار. هر دور می‌پرسد قیمت بالا می‌رود یا پایین، و همهٔ جواب‌ها آشکار شمرده می‌شوند. برای تمرین و پژوهش است و هیچ سفارشی ثبت نمی‌کند."],
    facts: [["Counts honestly", "It says so when there is no proven lead.", "شمارش صادقانه", "وقتی برتری ثابت نشده باشد، همان را می‌گوید."], ["No money", "Nothing is bought or sold.", "بدون پول", "چیزی خریده یا فروخته نمی‌شود."]] },
  { id: "vpn", name: "ARX VPN", repo: "arx-vpn", img: ["vpn.webp", 1400, 890], state: ["Stable", "پایدار"],
    line: ["Free internet, one button.", "اینترنت آزاد، با یک دکمه."],
    about: ["A public app for Android, Windows, Mac and Linux, based on ZedSecure. Add your own server or choose a free public one.", "برنامه‌ای عمومی برای اندروید، ویندوز، مک و لینوکس بر پایهٔ ZedSecure. سرور خودتان را اضافه کنید یا یک سرور عمومی رایگان بردارید."],
    facts: [["Your own server", "For private things, use a server you trust.", "سرور خودتان", "برای کارهای خصوصی از سروری استفاده کنید که به آن اعتماد دارید."], ["Open source", "Read it, change it, build it.", "متن‌باز", "بخوانید، تغییر بدهید، بسازید."]] },
  { id: "bot", name: "ARX Bot", repo: "arx-bot", releases: false, state: ["Being built", "در حال ساخت"],
    line: ["A team of bots in one chat app.", "یک تیم بات در یک برنامهٔ گفتگو."],
    about: ["Every bot is a contact with its own task, model, memory and rights, on your own computer. There is no app to download yet; the open catalog of projects it will build on is ready.", "هر بات یک مخاطب است با کار، مدل، حافظه و اختیار خودش، روی رایانهٔ خودتان. هنوز برنامه‌ای برای دریافت نیست؛ فهرست باز پروژه‌هایی که بر پایهٔ آن‌ها ساخته می‌شود آماده است."],
    facts: [["Asks first", "Nothing is sent, bought or deleted without your yes.", "اول می‌پرسد", "بدون بلهٔ شما چیزی فرستاده، خریده یا حذف نمی‌شود."]] },
  { id: "studio", name: "ARX Studio", repo: "arx-studio", live: "https://arx-studio-maddix.vercel.app", releases: false, img: ["studio.webp", 1440, 900], state: ["Public starter gallery", "گالری عمومی قالب‌ها"],
    line: ["25 distinct website frontends, ready to explore.", "۲۵ فرانت‌اند متفاوت برای بررسی و توسعه."],
    about: ["A public collection of 25 commercial website starters with category-specific designs, original SVG illustrations and interactive examples. The gallery runs in the browser; the starter code includes an optional local SQLite catalog and commerce demo, not a production backend.", "مجموعهٔ عمومی ۲۵ قالب آغازین وب‌سایت تجاری با طراحی ویژهٔ هر حوزه، تصاویر SVG اختصاصی و نمونه‌های تعاملی. گالری در مرورگر اجرا می‌شود؛ کد قالب‌ها شامل فهرست محلی اختیاری SQLite و نمونهٔ نمایشی فروشگاه است، نه بک‌اند آمادهٔ محیط عملیاتی."],
    facts: [["25 distinct starters", "Explore different category-specific frontends and original SVG visual assets.", "۲۵ قالب آغازین متفاوت", "فرانت‌اند ویژهٔ هر حوزه و تصاویر برداری اختصاصی را بررسی کنید."], ["English and Persian", "Switch between English and Persian with RTL support, and light or dark appearance.", "انگلیسی و فارسی", "بین انگلیسی و فارسی با پشتیبانی راست‌به‌چپ و حالت روشن یا تیره جابه‌جا شوید."], ["Local examples", "SQLite serves a local catalog; commerce interactions are demos. Production checkout, payments and backend integration are not included.", "نمونه‌های محلی", "SQLite فهرست محلی را ارائه می‌کند؛ تعاملات فروشگاه نمایشی هستند. تسویه، پرداخت و یکپارچه‌سازی بک‌اند عملیاتی در این نمونه‌ها وجود ندارد."]] },
  tool("plugins","ARX Plugins","arx-plugins",["Controls for agent tools","ابزارهای کنترل برای دستیارها"],["Connect a coding agent to screens in a running ARX app.","دستیار برنامه‌نویسی را به صفحه‌های برنامهٔ در حال اجرای ARX وصل کنید."]),
  tool("panel","ARX Panel",null,["Server management","مدیریت سرورها"],["A proposed panel for sites and databases.","طرح پنلی برای مدیریت سایت‌ها و پایگاه‌های داده."]),
  tool("model","ARX Model",null,["Offline language model","مدل زبانی آفلاین"],["An experiment in answering questions locally in English and Persian.","آزمایشی برای پاسخ محلی به پرسش‌های فارسی و انگلیسی."]),
  tool("script","ARX Script",null,["Task descriptions","تعریف کارها"],["A proposal for describing tasks and their permissions.","طرح زبانی برای تعریف کارها و مجوزهایشان."])
];
export const credits = [["ARX Code", "OpenCode", "MIT", "https://github.com/anomalyco/opencode"], ["ARX AI", "T3 Code", "MIT", "https://github.com/pingdotgg/t3code"], ["ARX OS", "Debian and live-build", "DFSG free licences", "https://www.debian.org"], ["ARX Model", "Gemma 4 by Google", "Apache 2.0", "https://ai.google.dev/gemma"], ["Type", "Inter, Vazirmatn", "OFL 1.1", "https://openfontlicense.org"]];

/* Open projects outside the family: [name, address, picture, English, Persian] */
export const more = [
  ["FaranLMS", "https://faranlms.vercel.app", "faranlms.webp", "A university run by software agents.", "دانشگاهی که ایجنت‌ها اداره‌اش می‌کنند."],
  ["X-RAY", "https://x-ray-eval.vercel.app", "xray.webp", "It measures how well a running system holds up.", "می‌سنجد یک سیستم در حال کار چقدر دوام می‌آورد."],
  ["Balerion", "https://dashyar.vercel.app", "balerion.webp", "A site template for product teams.", "قالب سایت برای تیم‌های محصول."],
  ["Dreamfyre", "https://vermitor.vercel.app", "dreamfyre.webp", "A portfolio template that opens like a film.", "قالب نمونه‌کار که مثل فیلم باز می‌شود."]
];
