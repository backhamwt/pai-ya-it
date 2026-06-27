// server.js
const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");
const dotenv = require("dotenv");

const trends = require("./trends");
const generator = require("./generator");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const ARTICLES_FILE = path.join(__dirname, "data", "articles.json");
const ENV_FILE = path.join(__dirname, ".env");

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Ensure articles database exists
if (!fs.existsSync(path.dirname(ARTICLES_FILE))) {
  fs.mkdirSync(path.dirname(ARTICLES_FILE), { recursive: true });
}
if (!fs.existsSync(ARTICLES_FILE)) {
  fs.writeFileSync(ARTICLES_FILE, JSON.stringify([], null, 2), "utf8");
}

// Helpers for reading/writing articles database
function readArticles() {
  try {
    const data = fs.readFileSync(ARTICLES_FILE, "utf8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading database:", error);
    return [];
  }
}

function writeArticles(articles) {
  try {
    fs.writeFileSync(ARTICLES_FILE, JSON.stringify(articles, null, 2), "utf8");
    return true;
  } catch (error) {
    console.error("Error writing database:", error);
    return false;
  }
}

// API: Get all articles
app.get("/api/articles", (req, res) => {
  const articles = readArticles();
  // Sort by newest first
  const sorted = articles.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json(sorted);
});

// API: Get details of a single article
app.get("/api/articles/:id", (req, res) => {
  const articles = readArticles();
  const article = articles.find(a => a.id === req.params.id);
  if (!article) {
    return res.status(404).json({ error: "Article not found" });
  }
  res.json(article);
});

// API: Track clicks on an article
app.post("/api/articles/:id/click", (req, res) => {
  const articles = readArticles();
  const index = articles.findIndex(a => a.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: "Article not found" });
  }
  
  // Increment clicks
  articles[index].clicks = (articles[index].clicks || 0) + 1;
  writeArticles(articles);
  
  res.json({ success: true, clicks: articles[index].clicks });
});

// API: Get active trends
app.get("/api/trends", (req, res) => {
  res.json(trends.getTrendingProducts());
});

// API: Trigger AI generation for an article
app.post("/api/generate", async (req, res) => {
  try {
    const { keyword } = req.body;
    let selectedTrend;

    if (keyword) {
      const allTrends = trends.getTrendingProducts();
      selectedTrend = allTrends.find(t => t.keyword === keyword);
    }

    if (!selectedTrend) {
      selectedTrend = trends.getRandomTrend();
    }

    // Load API Key
    const apiKey = process.env.GEMINI_API_KEY || "";
    
    // Generate article
    const generated = await generator.generateArticle(selectedTrend, apiKey);
    
    // Read current articles database to assign ID
    const articles = readArticles();
    const newId = String(articles.length > 0 ? Math.max(...articles.map(a => parseInt(a.id))) + 1 : 1);
    
    const newArticle = {
      id: newId,
      title: generated.title,
      summary: generated.summary,
      content: generated.content,
      tags: generated.tags || [],
      products: generated.products || [],
      createdAt: new Date().toISOString(),
      clicks: 0
    };

    articles.push(newArticle);
    writeArticles(articles);

    res.json({ success: true, article: newArticle });
  } catch (error) {
    console.error("Generation error:", error);
    res.status(500).json({ error: "Failed to generate article: " + error.message });
  }
});

// API: Get dashboard statistics (calculated dynamically)
app.get("/api/stats", (req, res) => {
  const articles = readArticles();
  
  // Calculate total clicks across all articles
  const totalClicks = articles.reduce((sum, a) => sum + (a.clicks || 0), 0);
  
  // Conversion Rate (simulate 2% of clicks converting to sales)
  const conversionRate = 0.02; 
  const totalConversions = Math.round(totalClicks * conversionRate);
  
  // Estimate average order commission in THB
  // (Assuming average product order value is 2,000 THB, and 5% commission rate = 100 THB commission per conversion)
  const averageCommissionPerSale = 100; 
  const estimatedEarnings = totalConversions * averageCommissionPerSale;
  
  // Target: 10,000 THB/month
  const targetEarnings = 10000;
  const targetPercent = Math.min(Math.round((estimatedEarnings / targetEarnings) * 100), 100);

  // Visitors (simulate 10x the clicks)
  const totalVisitors = totalClicks * 10;

  res.json({
    totalVisitors,
    totalClicks,
    totalConversions,
    estimatedEarnings,
    targetEarnings,
    targetPercent,
    articleCount: articles.length
  });
});

// API: Get active settings
app.get("/api/settings", (req, res) => {
  res.json({
    hasGeminiKey: !!(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim() !== ""),
    geminiKeyMasked: process.env.GEMINI_API_KEY ? `${process.env.GEMINI_API_KEY.slice(0, 4)}...${process.env.GEMINI_API_KEY.slice(-4)}` : "Not Configured",
    shopeeSubId: process.env.SHOPEE_SUBID || "Not Configured",
    lazadaSubId: process.env.LAZADA_SUBID || "Not Configured"
  });
});

// API: Update settings
app.post("/api/settings", (req, res) => {
  const { geminiApiKey, shopeeSubId, lazadaSubId } = req.body;

  if (geminiApiKey !== undefined) process.env.GEMINI_API_KEY = geminiApiKey;
  if (shopeeSubId !== undefined) process.env.SHOPEE_SUBID = shopeeSubId;
  if (lazadaSubId !== undefined) process.env.LAZADA_SUBID = lazadaSubId;

  // Write back to .env
  const envContent = `PORT=${PORT}
GEMINI_API_KEY=${process.env.GEMINI_API_KEY || ""}
SHOPEE_SUBID=${process.env.SHOPEE_SUBID || ""}
LAZADA_SUBID=${process.env.LAZADA_SUBID || ""}
`;

  try {
    fs.writeFileSync(ENV_FILE, envContent, "utf8");
    res.json({ success: true, message: "Settings saved successfully" });
  } catch (error) {
    console.error("Error saving settings to .env:", error);
    res.status(500).json({ error: "Failed to write settings to disk" });
  }
});

app.listen(PORT, () => {
  console.log(`AutoAffiliate Thai server listening on http://localhost:${PORT}`);
});
