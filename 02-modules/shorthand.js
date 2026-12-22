// TOPIC: "exports" is a short name for the same object as module.exports

exports.course = "Node.js"; // adds one property to the object being shared
exports.sayCourse = () => "Learning " + exports.course; // adds a function to the same object
// Careful: "exports = something" does NOT work, it only re-points the short name. Use module.exports for that.
