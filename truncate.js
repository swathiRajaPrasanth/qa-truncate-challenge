/**
 * truncate(str, maxLength) - cuts str to maxLength characters if too long.
 * Returns the original string if it is within the limit.
 */
function truncate(str, maxLength) {
  // Bug 1: no null/undefined guard — crashes when str is null/undefined
  if (str.length <= maxLength) {
    return str;
  }
  // Bug 2: no guard against negative maxLength — slice(-1) returns last char
  // Bug 3: no type check on maxLength — "5" (string) passes the <= comparison
  //        inconsistently across JS coercion rules
  return str.slice(0, maxLength);
}

module.exports = truncate;
