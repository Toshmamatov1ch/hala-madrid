require("node:dns").setServers(["8.8.8.8", "1.1.1.1"]);
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const { MONGO_URL, ADMIN_KEY, PORT = 5000 } = process.env;

if (!MONGO_URL || !ADMIN_KEY) {
  console.error(".env faylida MONGO_URL va ADMIN_KEY bo'lishi kerak");
  process.exit(1);
}

// Javobda "_id" bilan birga "id" ham chiqsin
mongoose.set("toJSON", { virtuals: true });

// ---------- Modellar ----------
const Player = mongoose.model(
  "Player",
  new mongoose.Schema({
    name: { type: String, required: true },
    number: { type: Number, required: true },
    position: String,
    goals: { type: Number, default: 0 },
    assists: { type: Number, default: 0 },
    image: String,
  }),
);

const Match = mongoose.model(
  "Match",
  new mongoose.Schema({
    opponent: { type: String, required: true },
    date: { type: Date, required: true },
    stadium: String,
    competition: String,
    ourScore: Number,
    theirScore: Number,
  }),
);

const Trophy = mongoose.model(
  "Trophy",
  new mongoose.Schema({
    title: { type: String, required: true },
    count: { type: Number, required: true },
    years: [Number],
  }),
);

const app = express();
app.use(cors());
app.use(express.json());

// Faqat admin qo'shishi, o'zgartirishi va o'chirishi mumkin
function adminOnly(req, res, next) {
  if (req.get("x-api-key") !== ADMIN_KEY) {
    return res.status(401).json({ error: "Ruxsat yo'q" });
  }
  next();
}

const notFound = (res) => res.status(404).json({ error: "Topilmadi" });

// Keyingi o'yin
app.get("/api/matches/next", async (req, res) => {
  const match = await Match.findOne({ date: { $gte: new Date() } }).sort({
    date: 1,
  });
  if (!match) return notFound(res);
  res.json(match);
});

// Bitta model uchun GET, POST, PUT, DELETE
function crud(path, Model, sort) {
  app.get(path, async (req, res) => {
    res.json(await Model.find().sort(sort));
  });

  app.get(`${path}/:id`, async (req, res) => {
    const item = await Model.findById(req.params.id);
    if (!item) return notFound(res);
    res.json(item);
  });

  app.post(path, adminOnly, async (req, res) => {
    res.status(201).json(await Model.create(req.body || {}));
  });

  app.put(`${path}/:id`, adminOnly, async (req, res) => {
    const item = await Model.findByIdAndUpdate(req.params.id, req.body || {}, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!item) return notFound(res);
    res.json(item);
  });

  app.delete(`${path}/:id`, adminOnly, async (req, res) => {
    const item = await Model.findByIdAndDelete(req.params.id);
    if (!item) return notFound(res);
    res.json({ message: "O'chirildi" });
  });
}

crud("/api/players", Player, { number: 1 });
crud("/api/matches", Match, { date: 1 });
crud("/api/trophies", Trophy, { count: -1 });

// Xatolarni ushlash
app.use((err, req, res, next) => {
  if (
    err.name === "ValidationError" ||
    err.name === "CastError" ||
    err.status === 400
  ) {
    return res.status(400).json({ error: err.message });
  }
  console.error(err);
  res.status(500).json({ error: "Serverda xatolik" });
});

mongoose
  .connect(MONGO_URL)
  .then(() => {
    console.log("Bazaga ulandi");
    app.listen(PORT, () => console.log(`Server ${PORT}-portda ishlayapti`));
  })
  .catch((err) => {
    console.error("Bazaga ulanmadi:", err.message);
    process.exit(1);
  });
