const jwt = require('jsonwebtoken');

async function generateJWT(payload) {
    let token = jwt.sign(payload, "jwtsecretkey");
    return token;
}

async function verifyJWT(token) {
    try {
        let data = await jwt.verify(token, "jwtsecretkey");
        return data;
    }catch(error) {
        return false;
    }

}

async function decodeJWT(token) {
    try {
      const decoded = jwt.verify(token, "jwtsecretkey");
        return decoded;
    
    }catch(error) {
        return false;
    }

}
module.exports = { generateJWT, verifyJWT, decodeJWT }; 