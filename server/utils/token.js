const jwt = require("jsonwebtoken");
const generateToken = async (userId) => {
  try {
    const token = await jwt.sign({ userId }, process.env.JWT_TOKEN_SECRET_KEY, {
      expiresIn: "7d",
    });
    return token;
  } catch (error) {
    console.log(error);
  }
};
module.exports = generateToken;
