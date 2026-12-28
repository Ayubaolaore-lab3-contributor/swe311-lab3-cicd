function validateStudent(name, matricNumber) {
  return name.trim() !== '' && matricNumber.trim() !== '';
}

module.exports = { validateStudent };