// demo/utils.js
// General utility functions
// NOTE: This file contains intentional flaws for skill demonstration purposes.

// FLAW 1: Vague function name, no input validation
function do_thing(x) {
  // FLAW 2: Off-by-one — should be i < x.length, not i <= x.length
  let result = [];
  for (let i = 0; i <= x.length; i++) {
    result.push(x[i].toUpperCase());
  }
  return result;
}

// FLAW 3: Unused variable
function calculateDiscount(price, percent) {
  const taxRate = 0.08;
  const discount = price * (percent / 100);
  return price - discount;
}

// FLAW 4: Magic numbers with no explanation
function getRiskLevel(score) {
  if (score > 85) return 'low';
  if (score > 60) return 'medium';
  return 'high';
}

// FLAW 5: Deeply nested logic, hard to follow
function processOrder(order) {
  if (order) {
    if (order.items) {
      if (order.items.length > 0) {
        if (order.user) {
          if (order.user.verified) {
            return true;
          }
        }
      }
    }
  }
  return false;
}

module.exports = { do_thing, calculateDiscount, getRiskLevel, processOrder };
