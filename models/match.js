const mongoose = require("mongoose");

const matchSchema = new mongoose.Schema({
  id: String,
  applied: Boolean,
  agari: String,
  timestamp: String,
  week: Number,
  game: Number,
  date: String,
  commentator: String,
  wind: {
    type: String,
    default: 'east'
  },
  round: Number,
  kyotaku: {type: Number, default: 0},
  honba: Number,
  honbaPoints: Number,
  kiriage: String,
  dora: [String],
  teamE: String,
  playerE: String,
  pointsE: String,
  openRiichiE: String,
  riichiE: String,
  tenpaiE: String,
  waitsE: [String],
  teamS: String,
  playerS: String,
  pointsS: String,
  openRiichiS: String,
  riichiS: String,
  tenpaiS: String,
  waitsS: [String],
  teamW: String,
  playerW: String,
  pointsW: String,
  openRiichiW: String,
  riichiW: String,
  tenpaiW: String,
  waitsW: [String],
  teamN: String,
  playerN: String,
  pointsN: String,
  openRiichiN: String,
  riichiN: String,
  tenpaiN: String,
  waitsN: [String],
  oya: String,
  playerHidden: {
    type: Boolean,
    default: false,
  },
  matchInfoHidden: {
    type: Boolean,
    default: false,
  },
  mute: {
    type: Boolean,
    default: false,
  },
  standing: {
    type: Boolean,
    default: false,
  },
  term: {
    type: String,
    default: "",
  },
  definition: {
    type: String,
    default: "",
  },
  final: Boolean,
  t2wind: {
    type: String,
    default: "east",
  },
  t2round: {
    type: Number,
    default: 1,
  },
  t2teamE: String,
  t2playerE: String,
  t2pointsE: {
    type: String,
    default: "25,000",
  },
  t2teamS: String,
  t2playerS: String,
  t2pointsS: {
    type: String,
    default: "25,000",
  },
  t2teamW: String,
  t2playerW: String,
  t2pointsW: {
    type: String,
    default: "25,000",
  },
  t2teamN: String,
  t2playerN: String,
  t2pointsN: {
    type: String,
    default: "25,000",
  },
  t2show: {
    type: Boolean,
    default: false,
  },
});

const Match = mongoose.model("Match", matchSchema);

module.exports = Match;
