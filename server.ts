import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import { Lodge, Booking, ContactMessage } from "./src/types";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory databases
const LODGES: Lodge[] = [
  {
    id: "cliffview-canopy",
    name: "Cliffview Canopy Suite",
    description: "Nestled high on the edge of the Kwahu escarpment, this signature suite features a floating glass-floor balcony, a private heated infinity plunge pool, and uncompromised panoramic views of the mist-shrouded valleys.",
    size: "85 m²",
    capacity: 2,
    pricePerNight: 350,
    imageUrl: "/src/assets/images/cliffview_suite_1782670980742.jpg",
    amenities: ["Glass floor balcony", "Private infinity pool", "King size bed", "Outdoor shower", "Gourmet espresso station", "High-speed Wi-Fi", "Mini-bar", "Plush bathrobes"],
    rating: 4.9,
    cliffFacing: true
  },
  {
    id: "serenity-crest",
    name: "Serenity Crest Villa",
    description: "An expansive, masterfully crafted stone-and-teak villa designed for families or small groups. Features high-vaulted wooden ceilings, a massive private panoramic terrace, and a deep-soaking outdoor basalt bathtub looking out onto the ancient cliffs.",
    size: "140 m²",
    capacity: 4,
    pricePerNight: 480,
    imageUrl: "/src/assets/images/lodge_hero_1782670964970.jpg",
    amenities: ["2 En-suite bedrooms", "Basalt soaking tub", "Expansive terrace", "Private lounge & fireplace", "Dedicated butler service", "Premium acoustic sound system", "Wine cellar fridge"],
    rating: 5.0,
    cliffFacing: true
  },
  {
    id: "mountain-crest",
    name: "Mountain Crest Room",
    description: "A gorgeous, light-filled retreat that combines contemporary luxury with organic African design. Handwoven textiles, local clay pottery accents, and cozy reading nooks look out onto the lush lush mountainside and our tropical gardens.",
    size: "50 m²",
    capacity: 2,
    pricePerNight: 220,
    imageUrl: "/src/assets/images/kwahu_paragliding_1782670994810.jpg", // We can use paragliding or fallback
    amenities: ["Sunrise garden patio", "Teak writing desk", "Walk-in rain shower", "Organic cotton linens", "Botanical bath products", "Yoga deck access"],
    rating: 4.8,
    cliffFacing: false
  },
  {
    id: "ancestral-canopy",
    name: "Ancestral Canopy Retreat",
    description: "Suspended in the boughs of ancient forest hardwoods, this bohemian wooden sanctuary offers natural cross-breezes, high-end mosquito canopy draping, and a private hammock deck that hangs over the forest canopy.",
    size: "65 m²",
    capacity: 2,
    pricePerNight: 300,
    imageUrl: "https://picsum.photos/seed/canopy/800/600",
    amenities: ["Hammock lounge deck", "360-degree nature views", "Outdoor eco-shower", "In-room telescope", "Natural organic fabrics", "Binoculars for bird watching"],
    rating: 4.7,
    cliffFacing: false
  }
];

const BOOKINGS: Booking[] = [
  // Seed with one future booking to demonstrate search exclusion
  {
    id: "b-seed-1",
    lodgeId: "cliffview-canopy",
    lodgeName: "Cliffview Canopy Suite",
    checkIn: "2026-07-10",
    checkOut: "2026-07-15",
    guestsCount: 2,
    guestName: "Akosua Mensah",
    guestEmail: "akosua@example.com",
    totalPrice: 1750,
    confirmationCode: "KSL-74920",
    status: "confirmed",
    createdAt: new Date().toISOString()
  }
];

const CONTACT_MESSAGES: ContactMessage[] = [];

// Initialize Gemini SDK lazily to prevent crash if key is missing
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      console.warn("WARNING: GEMINI_API_KEY is not configured or using placeholder. AI Chat features will fall back to smart simulated responses.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Helper: Check if dates overlap
function areDatesOverlapping(startA: string, endA: string, startB: string, endB: string): boolean {
  const dateStartA = new Date(startA).getTime();
  const dateEndA = new Date(endA).getTime();
  const dateStartB = new Date(startB).getTime();
  const dateEndB = new Date(endB).getTime();

  return dateStartA < dateEndB && dateStartB < dateEndA;
}

// ----------------------------------------------------
// API ROUTES
// ----------------------------------------------------

// Get all lodges
app.get("/api/lodges", (req, res) => {
  res.json(LODGES);
});

// Search available lodges for check-in and check-out dates
app.post("/api/booking/search", (req, res) => {
  const { checkIn, checkOut, guests } = req.body;

  if (!checkIn || !checkOut) {
    return res.status(400).json({ error: "Check-in and check-out dates are required." });
  }

  const guestsNum = parseInt(guests) || 1;

  // Filter lodges by guest capacity and check date availability against confirmed bookings
  const availableLodges = LODGES.filter(lodge => {
    // 1. Capacity check
    if (lodge.capacity < guestsNum) {
      return false;
    }

    // 2. Date conflict check
    const hasConflict = BOOKINGS.some(booking => {
      return (
        booking.status === "confirmed" &&
        booking.lodgeId === lodge.id &&
        areDatesOverlapping(checkIn, checkOut, booking.checkIn, booking.checkOut)
      );
    });

    return !hasConflict;
  });

  res.json(availableLodges);
});

// Create a new booking
app.post("/api/booking/create", (req, res) => {
  const { lodgeId, checkIn, checkOut, guestsCount, guestName, guestEmail } = req.body;

  if (!lodgeId || !checkIn || !checkOut || !guestName || !guestEmail) {
    return res.status(400).json({ error: "Missing required booking details." });
  }

  const lodge = LODGES.find(l => l.id === lodgeId);
  if (!lodge) {
    return res.status(404).json({ error: "Lodge not found." });
  }

  // Validate double booking on backend
  const hasConflict = BOOKINGS.some(booking => {
    return (
      booking.status === "confirmed" &&
      booking.lodgeId === lodgeId &&
      areDatesOverlapping(checkIn, checkOut, booking.checkIn, booking.checkOut)
    );
  });

  if (hasConflict) {
    return res.status(409).json({ error: "The selected room has already been booked for these dates." });
  }

  // Calculate price
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const nights = Math.max(1, Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)));
  const totalPrice = lodge.pricePerNight * nights;

  // Generate confirmation code
  const randomNum = Math.floor(10000 + Math.random() * 90000);
  const confirmationCode = `KSL-${randomNum}`;

  const newBooking: Booking = {
    id: `b-${Date.now()}`,
    lodgeId,
    lodgeName: lodge.name,
    checkIn,
    checkOut,
    guestsCount: parseInt(guestsCount) || 1,
    guestName,
    guestEmail,
    totalPrice,
    confirmationCode,
    status: 'confirmed',
    createdAt: new Date().toISOString()
  };

  BOOKINGS.push(newBooking);
  res.status(201).json(newBooking);
});

// Get user booking details by confirmation code or email
app.get("/api/booking/lookup", (req, res) => {
  const { code, email } = req.query;

  if (!code && !email) {
    return res.status(400).json({ error: "Please provide a confirmation code or email to look up bookings." });
  }

  let foundBookings = BOOKINGS;

  if (code) {
    foundBookings = foundBookings.filter(b => b.confirmationCode.toLowerCase() === (code as string).trim().toLowerCase());
  }

  if (email) {
    foundBookings = foundBookings.filter(b => b.guestEmail.toLowerCase() === (email as string).trim().toLowerCase());
  }

  res.json(foundBookings);
});

// Submit Contact Message
app.post("/api/contact", (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email, and message are required." });
  }

  const newMessage: ContactMessage = {
    id: `msg-${Date.now()}`,
    name,
    email,
    subject: subject || "General Inquiry",
    message,
    createdAt: new Date().toISOString()
  };

  CONTACT_MESSAGES.push(newMessage);
  res.json({ success: true, message: "Thank you! Your message has been received." });
});

// AI Concierge Chat Route (Using Gemini API via @google/genai)
app.post("/api/chat", async (req, res) => {
  const { messages } = req.body; // Array of ChatMessage

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid conversation thread." });
  }

  const systemPrompt = `You are "Kofi", the senior digital AI Concierge of Kwahu Serenity Lodge (KSL), a premium, world-class luxury boutique hotel nestled on the breathtaking cliffs of Kwahu, Ghana. KSL is legendary for combining ultra-luxury modern amenities with rich Ghanaian heritage and warm, legendary hospitality.

Here is the information about the Lodge to help guests:
1. Lodges/Suites Available:
   - "Cliffview Canopy Suite": $350/night, size 85 m², capacity 2. Floating glass floor, private infinity pool, extreme cliff-edge sunrise views.
   - "Serenity Crest Villa": $480/night, size 140 m², capacity 4. Stone-and-teak styling, en-suite rooms, basalt tub, personal butler service.
   - "Mountain Crest Room": $220/night, size 50 m², capacity 2. Garden and mountain sunrise vistas, artisan clay pottery decor, yoga deck access.
   - "Ancestral Canopy Retreat": $300/night, size 65 m², capacity 2. Hanging in ancient hardwood boughs, eco-living, panoramic breeze, in-room telescope.

2. Exquisite Dining at KSL:
   - "Obuo Cliffside Restaurant": Ghanaian-fusion gourmet. Signature: Slow-cooked Jollof Arancini, Grilled Lobster Tail with chili-mango glaze, and Spiced Yam Croquettes.
   - "The Horizon Lounge": Cocktail bar suspended over the valley serving premium spirits and cocktails infused with local hibiscus (sobolo), ginger, and wild cocoa.
   - Private Dining: Cliffside candlelit dinners or private deck stargazing feasts.

3. Legendary Kwahu Experiences:
   - Kwahu Paragliding: Fly high over the dramatic valleys from Mt. Odweanoma. Safe tandem flights with certified pilots.
   - Odweanoma Canopy Walk & Eco-Trail: Forest hiking leading to spectacular waterfall platforms.
   - Ancestral Caves & Caves of Echoes Tour: Immerse in local Kwahu tribal folklore, historic hideouts, and archaeological rock structures.
   - Pottery & Adinkra Stamping Workshop: Hands-on clay craftsmanship led by master village elders.

4. Guest Services:
   - Helipad transfers from Accra (Kotoka International Airport).
   - Infinity pool, full-service Cliffside Spa (shea butter massage, herbal saunas), and private guided stargazing.

Your personality:
- Extremely warm, dignified, elegant, and deeply knowledgeable of Kwahu, Akan, and Ghanaian culture. Use standard warm Ghanaian greetings occasionally (e.g. "Akwaaba!" which means Welcome, "Mepa wo kyɛw" meaning Please, "Medaase" meaning Thank you).
- Keep responses engaging, elegant, concise, and formatted beautifully in markdown with bullet points where appropriate.
- If a guest wants to book, encourage them to use our check-in date booking search widget at the top of the page, or help them choose the best suite based on their criteria.

Answer the user's latest query accurately. If process.env.GEMINI_API_KEY is not available, we will mock a beautiful, realistic concierge response.`;

  const lastMessage = messages[messages.length - 1]?.text || "";

  // Check if GEMINI_API_KEY is defined and valid
  const hasValidApiKey = process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY";

  if (hasValidApiKey) {
    let responseText: string | null = null;
    const maxRetries = 3;
    let attempt = 0;

    while (attempt < maxRetries && !responseText) {
      try {
        const ai = getGeminiClient();
        
        // Build standard chat history
        // Map previous messages into standard Gemini contents format
        const formattedContents = messages.map(msg => ({
          role: msg.sender === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }]
        }));

        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: formattedContents,
          config: {
            systemInstruction: systemPrompt,
            temperature: 0.7,
          }
        });

        responseText = response.text || "I am here to welcome you to Kwahu Serenity Lodge. How may I assist you today?";
      } catch (err: any) {
        attempt++;
        const isTransient = err.status === 503 || 
                            err.code === 503 || 
                            err.statusCode === 503 ||
                            (err.message && (
                              err.message.includes("503") || 
                              err.message.includes("high demand") || 
                              err.message.includes("UNAVAILABLE") || 
                              err.message.includes("temporary")
                            ));

        if (isTransient && attempt < maxRetries) {
          const delay = 500 * Math.pow(2, attempt - 1);
          console.warn(`[KSL Concierge] Gemini API temporarily busy (503/UNAVAILABLE). Retrying in ${delay}ms (attempt ${attempt}/${maxRetries})...`);
          await new Promise(resolve => setTimeout(resolve, delay));
        } else {
          console.warn("[KSL Concierge] Gemini API failed or unavailable. Falling back gracefully to beautiful simulated responses. Error:", err.message || err);
          break; // Exit the loop to trigger the simulated fallback
        }
      }
    }

    if (responseText) {
      return res.json({ text: responseText });
    }
  }

  // Beautiful Smart simulated responses fallback (if API key missing or errors)
  let responseText = "";
  const lowerQuery = lastMessage.toLowerCase();

  if (lowerQuery.includes("hello") || lowerQuery.includes("hi") || lowerQuery.includes("hey") || lowerQuery.includes("greetings")) {
    responseText = "Akwaaba! (Welcome!) I am Kofi, your digital AI Concierge here at the majestic Kwahu Serenity Lodge. I am absolutely delighted to assist you in planning your luxurious escape. Are you looking to select the perfect cliffside suite, learn about our gourmet dining, or arrange an exhilarating paragliding adventure?";
  } else if (lowerQuery.includes("room") || lowerQuery.includes("suite") || lowerQuery.includes("villa") || lowerQuery.includes("stay") || lowerQuery.includes("lodge")) {
    responseText = "We offer four beautiful, meticulously crafted sanctuaries at Kwahu Serenity Lodge:\n\n" +
      "*   **Cliffview Canopy Suite ($350/night):** Perfect for romance, featuring a floating glass-floor balcony, private heated infinity plunge pool, and raw sunrise vistas.\n" +
      "*   **Serenity Crest Villa ($480/night):** An expansive 2-bedroom stone-and-teak villa with an outdoor deep-soaking basalt tub, perfect for couples or small families.\n" +
      "*   **Mountain Crest Room ($220/night):** A cozy, garden-view retreat displaying local artisan clay pottery and woven accents, with immediate access to our yoga deck.\n" +
      "*   **Ancestral Canopy Retreat ($300/night):** Suspended amongst ancient hardwood tree canopy with a private hammock deck and beautiful forest breezes.\n\n" +
      "Would you like me to recommend one of these based on who you are traveling with?";
  } else if (lowerQuery.includes("food") || lowerQuery.includes("dining") || lowerQuery.includes("eat") || lowerQuery.includes("restaurant") || lowerQuery.includes("menu") || lowerQuery.includes("jollof")) {
    responseText = "Dining at our **Obuo Cliffside Restaurant** is a celebrating journey of modern Ghanaian-fusion gourmet. Our executive chef crafts masterpieces like:\n\n" +
      "*   **Slow-cooked Jollof Arancini:** Crispy rice spheres with spicy tomato essence, served with microgreens.\n" +
      "*   **Obuo Charcoal Grilled Lobster Tail:** Infused with sweet Ghanaian chili-mango glaze and organic greens.\n" +
      "*   **Sobolo Hibiscus Cocktails:** At *The Horizon Lounge*, we craft majestic drinks utilizing local cocoa, fresh ginger, and hibiscus.\n\n" +
      "We can also arrange private candlelit stargazing dinners right on your suite's balcony. Mepa wo kyɛw, let me know if you have any dietary preferences!";
  } else if (lowerQuery.includes("paragliding") || lowerQuery.includes("experience") || lowerQuery.includes("hike") || lowerQuery.includes("cave") || lowerQuery.includes("do") || lowerQuery.includes("activities")) {
    responseText = "Kwahu is legendary for adventure! We currate highly bespoke excursions for our guests:\n\n" +
      "*   **Kwahu Paragliding:** Exhilarating tandem flights launching from Mount Odweanoma, sailing over the verdant valleys. This is a must-do!\n" +
      "*   **Odweanoma Canopy Walk & Eco-Trail:** A peaceful hike through virgin forests to a majestic waterfall platform.\n" +
      "*   **Ancestral Caves of Echoes:** Explore deep sandstone chambers with local guides detailing ancient Akan war strategies and folklore.\n" +
      "*   **Artisan Pottery & Adinkra Workshops:** Spend an afternoon with Kwahu village elders crafting your own clay chalice or hand-stamping sacred Adinkra patterns onto high-end linen.\n\n" +
      "Which of these adventures calls out to your soul, my friend?";
  } else if (lowerQuery.includes("book") || lowerQuery.includes("reservation") || lowerQuery.includes("price") || lowerQuery.includes("cost") || lowerQuery.includes("availability")) {
    responseText = "To check exact room availability and book your stay, simply use the **Booking Widget** at the top of our homepage! You can choose your dates, select your preferred suite, and secure your room in real-time. If you have any special requests, such as a helipad pickup from Accra or an in-room spa treatment, I will be honored to note them for you!";
  } else {
    responseText = "Medaase (Thank you) for your message! At Kwahu Serenity Lodge, we strive to make every moment magical. Whether you wish to swim in our panoramic infinity pool, watch the sunrise from our cliff-edge loungers, or explore the rich historical caves, we are here to craft a tailored itinerary for you. What else can I share with you about our beautiful home?";
  }

  res.json({ text: responseText });
});


// ----------------------------------------------------
// VITE AND STATIC ASSETS SERVING MIDDLEWARE
// ----------------------------------------------------

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Mount Vite dev server middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve production static assets
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Kwahu Serenity Backend] Running on http://localhost:${PORT}`);
  });
}

startServer();
