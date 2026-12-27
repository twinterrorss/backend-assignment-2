function isEmpty(value) {
  return typeof value !== "string" || value.trim() === "";
}

export function validateMatch(req, res, next) {
  const { match, sport, time, note } = req.body ?? {};

  if (isEmpty(match)) {
    return res.status(400).json({ message: "Match is required and must be a string" });
  }

  if (isEmpty(sport)) {
    return res.status(400).json({ message: "Sport is required and must be a string" });
  }

  if (isEmpty(time) || Number.isNaN(Date.parse(time))) {
    return res.status(400).json({ message: "Time is required and must be a valid date" });
  }

  if (note !== undefined && typeof note !== "string") {
    return res.status(400).json({ message: "Note must be a string" });
  }

  next();
}
