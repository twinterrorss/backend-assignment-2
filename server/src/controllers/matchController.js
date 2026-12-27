import * as matchModel from "../models/matchModel.js";

function getMatchData(body) {
  return {
    match: body.match.trim(),
    sport: body.sport.trim(),
    time: body.time,
    note: body.note ? body.note.trim() : ""
  };
}

export function getMatches(req, res) {
  const search = String(req.query.search ?? "").trim();
  const sport = String(req.query.sport ?? "").trim();
  const limit = req.query.limit ? Number(req.query.limit) : undefined;

  if (limit !== undefined && (!Number.isInteger(limit) || limit < 1)) {
    return res.status(400).json({ message: "Limit must be a positive integer" });
  }

  res.status(200).json(matchModel.findAll({ search, sport, limit }));
}

export function getMatchById(req, res) {
  const match = matchModel.findById(req.matchId);

  if (!match) {
    return res.status(404).json({ message: "Match not found" });
  }

  res.status(200).json(match);
}

export function createMatch(req, res) {
  const newMatch = matchModel.create(getMatchData(req.body));
  res.status(201).json(newMatch);
}

export function updateMatch(req, res) {
  const match = matchModel.update(req.matchId, getMatchData(req.body));

  if (!match) {
    return res.status(404).json({ message: "Match not found" });
  }

  res.status(200).json(match);
}

export function deleteMatch(req, res) {
  const deleted = matchModel.remove(req.matchId);

  if (!deleted) {
    return res.status(404).json({ message: "Match not found" });
  }

  res.status(204).end();
}
