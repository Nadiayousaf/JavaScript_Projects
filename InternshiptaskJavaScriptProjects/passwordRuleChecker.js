function hasMinimumLength(password) {
  return password.length >= 8;
}

function hasNumber(password) {
  for (let char of password) {
    if (char >= "0" && char <= "9") {
      return true;
    }
  }
  return false;
}

function hasUppercaseLetter(password) {
  for (let char of password) {
    if (char >= "A" && char <= "Z") {
      return true;
    }
  }
  return false;
}

function getFailedRules(password) {
  const failedRules = [];

  if (!hasMinimumLength(password)) {
    failedRules.push("minimumLength");
  }

  if (!hasNumber(password)) {
    failedRules.push("number");
  }

  if (!hasUppercaseLetter(password)) {
    failedRules.push("uppercase");
  }

  return failedRules;
}

function validatePassword(password) {
  const failedRules = getFailedRules(password);

  return {
    valid: failedRules.length === 0,
    failedRules: failedRules
  };
}